import assert from "node:assert/strict";
import {createServer} from "vite";

const vite=await createServer({server:{middlewareMode:true},appType:"custom",optimizeDeps:{noDiscovery:true,include:[]}});
try {
 const {featureEvents,validatedFeatureEvent,productionAnalyticsAllowed,sanitizeAnalyticsUrl,recordFeatureEvent,mayTrackPageViews}=await vite.ssrLoadModule("/src/lib/featureAnalytics.ts");
 assert.equal(featureEvents.length,11);
 for(const name of featureEvents){
   if(name==="share_completed"||name==="related_learning_opened")assert.equal(validatedFeatureEvent(name),null);
   else {
     assert.deepEqual(validatedFeatureEvent(name),{name});
     assert.equal(validatedFeatureEvent(name,{name:"Test name",answer:"A"}),null);
   }
 }
 for(const method of ["native","copy"])assert.deepEqual(validatedFeatureEvent("share_completed",method),{name:"share_completed",method});
 for(const destination of ["lesson","topic","practice","exam","daily","next_problem"])assert.deepEqual(validatedFeatureEvent("related_learning_opened",destination),{name:"related_learning_opened",destination});
 for(const detail of ["https://www.mathinking.org/learn/F1","A","amc8-2026-01","user@domain.test",123,["native"],{method:"native"}]) {
   assert.equal(validatedFeatureEvent("share_completed",detail),null);
   assert.equal(validatedFeatureEvent("related_learning_opened",detail),null);
 }
 for(const name of ["unknown",null,{},undefined,"toString","__proto__"])assert.equal(validatedFeatureEvent(name),null);
 assert.equal(productionAnalyticsAllowed("https://www.mathinking.org",true),true);
 for(const origin of ["http://www.mathinking.org","https://mathinking.org","https://preview.vercel.app","http://127.0.0.1","https://www.mathinking.org.evil.test"])assert.equal(productionAnalyticsAllowed(origin,true),false);
 assert.equal(productionAnalyticsAllowed("https://www.mathinking.org",false),false);
 assert.equal(mayTrackPageViews("https://www.mathinking.org"),false);
 assert.equal(sanitizeAnalyticsUrl("https://www.mathinking.org/problems?text=free-form#attempt-id"),"https://www.mathinking.org/problems");
 assert.equal(sanitizeAnalyticsUrl("/dashboard#study-task=secret"),"https://www.mathinking.org/dashboard");
 assert.equal(sanitizeAnalyticsUrl("/problems/amc8-2026-12"),"https://www.mathinking.org/problems/amc8-2026-12");
 assert.equal(sanitizeAnalyticsUrl("https://www.mathinking.org.evil.test/x"),null);
 assert.equal(sanitizeAnalyticsUrl("invalid://scheme"),null);
 // SSR or node validation never sends anything; SDK is not injected.
 assert.doesNotThrow(()=>recordFeatureEvent("lesson_started"));
 console.log("Feature analytics allowlist (11 events), fixed enum properties, invalid names/payload rejection, canonical-origin and deployment gate, URL scrub, SSR no-op: PASS.");
}finally{await vite.close();}
