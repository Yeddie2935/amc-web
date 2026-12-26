// Editorial starting targets, not measured student averages. Update these
// benchmarks as a versioned configuration; existing attempts retain their targets.
export const DIAGNOSTIC_BENCHMARK_SECONDS = {1:45,2:90,3:150,4:210,5:300} as const;
export const DIAGNOSTIC_SLOW_RATIO = 1.5;
export const DIAGNOSTIC_TIMING_VERSION = 1;
export type TimingSample = {elapsedMs:number;benchmarkMs:number;slowRatio:number};
export type DiagnosticTiming = {version:1;questions:Record<string,TimingSample>};
export function validTimingSample(x:unknown):x is TimingSample {
 if(!x||typeof x!=="object")return false;
 const s=x as TimingSample;
 return Number.isSafeInteger(s.elapsedMs)&&s.elapsedMs>=0&&Number.isSafeInteger(s.benchmarkMs)&&s.benchmarkMs>0&&Number.isFinite(s.slowRatio)&&s.slowRatio>=1;
}
export function validDiagnosticTiming(x:unknown,ids:readonly string[]):x is DiagnosticTiming {
 if(!x||typeof x!=="object")return false;
 const t=x as DiagnosticTiming;
 return t.version===1&&!!t.questions&&typeof t.questions==="object"&&Object.keys(t.questions).length===ids.length&&ids.every(id=>Object.hasOwn(t.questions,id)&&validTimingSample(t.questions[id]));
}
export const isSlowCorrect=(sample?:TimingSample)=>!!sample&&sample.elapsedMs>0&&sample.elapsedMs/sample.benchmarkMs>=sample.slowRatio;
export function formatSolveTime(ms:number){const s=Math.round(ms/1000);return s<60?s+"s":Math.floor(s/60)+"m "+String(s%60).padStart(2,"0")+"s"}
