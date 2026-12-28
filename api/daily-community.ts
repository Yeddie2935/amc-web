// Vercel Node function. No database credentials are sent to the client.
import {createHash} from "node:crypto";
import {easternDate,resolveChallenge} from "../src/lib/dailySchedule.js";
import {dailyContent} from "../src/lib/dailyData.js";
import {COMMUNITY_CHOICES,dailyTimeBin,publishCommunityCounts,usableCommunityTime,validCommunityToken} from "../src/lib/dailyCommunity.js";
import {validDailyElapsed} from "../src/lib/dailyTiming.js";

// A single atomic operation deduplicates and increments counters; no answer
// events or cross-day user identifiers are retained. Both keys expire.
export const COUNT_SCRIPT=`
-- Bound allocation from anonymous clients; ordinary replays still work.
if redis.call("SISMEMBER", KEYS[1], ARGV[1]) == 0 and redis.call("SCARD", KEYS[1]) >= 20000 then
 return redis.error_reply("Daily submission limit")
end
local seen = redis.call("SADD", KEYS[1], ARGV[1])
if seen == 1 then
 redis.call("HINCRBY", KEYS[2], ARGV[2], 1)
 if ARGV[3] ~= "" then redis.call("HINCRBY", KEYS[2], ARGV[3], 1) end
 redis.call("EXPIRE", KEYS[1], 172800)
 redis.call("EXPIRE", KEYS[2], 172800)
end
local values = redis.call("HMGET", KEYS[2], "A","B","C","D","E","t0","t1","t2","t3","t4","t5")
local result = {}
for i=1,11 do result[i] = tonumber(values[i]) or 0 end
return result
`;
type RequestLike={method?:string;headers:Record<string,string|string[]|undefined>;body?:unknown};
type ResponseLike={setHeader:(name:string,value:string)=>unknown;status:(code:number)=>{json:(data:unknown)=>unknown}};
export function validateSubmission(body:unknown,now=Date.now()){
 if(!body||typeof body!=="object"||Array.isArray(body))return null;
 const b=body as Record<string,unknown>;
 if(b.date!==easternDate(now)||typeof b.date!=="string"||!validCommunityToken(b.token)||typeof b.choice!=="string"||!COMMUNITY_CHOICES.some(c=>c===b.choice)||(b.elapsedMs!==undefined&&!validDailyElapsed(b.elapsedMs)))return null;
 const challenge=resolveChallenge(b.date);
 if(!challenge||challenge.id!==b.challengeId)return null;
 const content=dailyContent(challenge);
 if(!content?.problem.choices?.some(c=>c.label===b.choice))return null;
 return {
  date:b.date,challengeId:challenge.id,choice:b.choice,
  receipt:createHash("sha256").update(b.date+":"+b.token).digest("hex"),
  bin:b.choice===content.problem.answer&&usableCommunityTime(b.elapsedMs)?"t"+dailyTimeBin(b.elapsedMs):"",
 };
}
type Submission=NonNullable<ReturnType<typeof validateSubmission>>;
export async function countSubmission(s:Submission,env:Record<string,string|undefined>=process.env,request=fetch){
 const url=env.UPSTASH_REDIS_REST_URL??env.KV_REST_API_URL,token=env.UPSTASH_REDIS_REST_TOKEN??env.KV_REST_API_TOKEN;
 if(!url||!token)throw Error("Storage not configured");
 // Preview submissions must not skew production statistics.
 const namespace=env.VERCEL_ENV==="production"?"production":("preview:"+ (env.VERCEL_URL??"local"));
 const base="mathinking:daily:v1:"+namespace+":"+s.challengeId;
 const response=await request(url.replace(/\/$/,""),{
  method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
  body:JSON.stringify(["EVAL",COUNT_SCRIPT,2,base+":seen",base+":counts",s.receipt,s.choice,s.bin]),
  signal:AbortSignal.timeout(5000),
 });
 if(!response.ok)throw Error("Storage request failed");
 const payload=await response.json();
 return publishCommunityCounts(payload.result);
}
export default async function handler(req:RequestLike,res:ResponseLike){
 res.setHeader("Cache-Control","no-store");
 res.setHeader("X-Robots-Tag","noindex");
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"POST required"})}
 const origin=req.headers.origin,host=req.headers.host;
 if(typeof origin!=="string"||typeof host!=="string"||origin!=="https://"+host&&origin!=="http://"+host)return res.status(403).json({error:"Same origin required"});
 if(typeof req.headers["content-type"]!=="string"||!req.headers["content-type"].startsWith("application/json"))return res.status(415).json({error:"JSON required"});
 let body=req.body;
 try{if(typeof body==="string"){if(body.length>1024)return res.status(400).json({error:"Invalid submission"});body=JSON.parse(body)}if(JSON.stringify(body)?.length>1024)return res.status(400).json({error:"Invalid submission"})}catch{return res.status(400).json({error:"Invalid submission"})}
 const submission=validateSubmission(body);
 if(!submission)return res.status(400).json({error:"Invalid or expired challenge"});
 // UX previews are read-only with respect to community storage. A deliberately
 // isolated preview database can be tested only with an explicit server opt-in.
 if(process.env.VERCEL_ENV==="preview"&&process.env.MATHINKING_ALLOW_PREVIEW_COMMUNITY!=="1")return res.status(503).json({error:"Community statistics unavailable in preview"});
 try{return res.status(200).json(await countSubmission(submission))}catch{return res.status(503).json({error:"Community statistics unavailable"})}
}
