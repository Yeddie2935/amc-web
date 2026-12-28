import {useEffect,useRef,useState} from "react";
import {recordFeatureEvent} from "../../lib/featureAnalytics";
import {Copy,Share2} from "lucide-react";
import {copyDaily,dailyShareText,shareDaily} from "../../lib/dailyShare";

type Props={date:string;status:"solved"|"attempted"|null;preview:boolean;elapsedMs?:number;streak?:number};
const messages={shared:"Shared.",copied:"Spoiler-free text copied.",cancelled:"Sharing cancelled.",manual:"Copy the selected text below."};
export function DailyShare({date,status,preview,elapsedMs,streak}:Props){
 const [message,setMessage]=useState("");
 const [manual,setManual]=useState(false);
 const [busy,setBusy]=useState(false);
 const inFlight=useRef(false);
 const manualText=useRef<HTMLTextAreaElement>(null);
 const text=dailyShareText(date,status,preview,elapsedMs,streak);
 useEffect(()=>{
  if(manual){manualText.current?.focus();manualText.current?.select()}
 },[manual]);
 async function share(mode:"share"|"copy"){
  if(inFlight.current)return;
  inFlight.current=true;setBusy(true);
  try{
   const outcome=await (mode==="share"?shareDaily(text,navigator):copyDaily(text,navigator));
   if(!preview&&outcome==="shared")recordFeatureEvent("share_completed","native");
   if(!preview&&outcome==="copied")recordFeatureEvent("share_completed","copy");
   setManual(outcome==="manual");setMessage(messages[outcome]);
  }finally{inFlight.current=false;setBusy(false)}
 }
 return <section className="fmj-daily-share" aria-label={status?"Share your challenge result":"Invite friends to the challenge"}>
  <div className="fmj-daily-share-header"><div className="fmj-daily-share-icon" aria-hidden="true"><Share2 size={19}/></div><div><h3>{status?"Challenge a friend":"Solve it with a friend"}</h3><p>{preview?"Preview the spoiler-free message. It won’t contain a live link.":`Share a spoiler-free ${status?"result":"link"} to this exact challenge, even after today.`}</p></div></div>
  {status&&<pre className="fmj-daily-share-preview" aria-label="Share message preview"><strong>{text.split("\n")[0]}</strong>{"\n"+text.split("\n").slice(1).join("\n")}</pre>}
  <div className="fmj-daily-share-actions">
   <button type="button" className="fmj-daily-share-main" disabled={busy} onClick={()=>share("share")}><Share2 size={16} aria-hidden="true"/>{status?"Share result":"Share challenge"}</button>
   <button type="button" disabled={busy} onClick={()=>share("copy")}><Copy size={16} aria-hidden="true"/>Copy text</button>
  </div>
  <p className="fmj-daily-note" role="status">{message}</p>
  {manual&&<textarea ref={manualText} aria-label="Spoiler-free share text" readOnly value={text} onFocus={e=>e.currentTarget.select()}/>}
 </section>;
}
