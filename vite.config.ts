import { defineConfig } from "vite";
import {readFileSync,statSync} from "node:fs";
import {resolve,relative} from "node:path";
import react from "@vitejs/plugin-react";

export default defineConfig(({command})=>{
 const previewPath=process.env.MATHINKING_PRIVATE_ORIGINAL_PREVIEW;
 const diagramRoot=process.env.MATHINKING_PRIVATE_ORIGINAL_DIAGRAMS;
 if(previewPath&&(process.env.VERCEL||command==="build"&&process.env.MATHINKING_PRIVATE_ORIGINAL_BUILD!=="1"))throw Error("Private original registry cannot be used in a deployment/build");
 if(!previewPath&&diagramRoot)throw Error("Private diagram directory requires a private original registry");
 if(JSON.parse(readFileSync(resolve("src/data/original-private-preview.json"),"utf8")).length!==0)throw Error("Private preview sentinel must remain empty");
 return {
  define:{
   "import.meta.env.VITE_ORIGINAL_LOCAL_PREVIEW":JSON.stringify(!!previewPath),
   "import.meta.env.VITE_MATHINKING_PRODUCTION_TELEMETRY":JSON.stringify(command==="build"&&process.env.VERCEL_ENV==="production"&&!previewPath?"true":"false"),
   // QA events are memory-only and can never be enabled in a Vercel deployment.
   "import.meta.env.VITE_MATHINKING_FEATURE_EVENT_TEST":JSON.stringify(!process.env.VERCEL&&!process.env.VERCEL_ENV&&process.env.MATHINKING_FEATURE_EVENT_TEST==="1"?"true":"false"),
  },
  server: previewPath?{host:"127.0.0.1",strictPort:true}:undefined,
  plugins: [react(), {
    name:"private-original-candidate",
    enforce:"pre",
    configResolved(config){
     if(previewPath&&command==="build"&&!["private-original-dist",".private-original-seo-build"].includes(config.build.outDir.split("/").at(-1)!))throw Error("Private build cannot write to normal build directory");
    },
    resolveId(id){if(previewPath&&id.endsWith("/data/original-private-preview.json"))return "\0mathinking-private-original-candidate"},
    load(id){if(id==="\0mathinking-private-original-candidate")return "export default "+JSON.stringify(JSON.parse(readFileSync(resolve(previewPath!),"utf8")))},
    configureServer(server){
     if(!previewPath)return;
     // Local-only private candidate files. Never copy them to the public tree.
     const host=server.config.server.host;if(host!==undefined&&host!=="127.0.0.1"&&host!=="localhost")throw Error("Private original preview must bind loopback");
     server.middlewares.use((req,res,next)=>{
      const remote=req.socket.remoteAddress??"";if(!["127.0.0.1","::1","::ffff:127.0.0.1"].includes(remote)){res.statusCode=403;res.end("Local preview only");return}
      const path=new URL(req.url??"/","http://localhost").pathname;
      if(!diagramRoot||!/^\/original-diagrams\/[\w/-]+\.(svg|png)$/.test(path))return next();
      const root=resolve(diagramRoot),file=resolve(root,path.slice("/original-diagrams/".length));
      const rel=relative(root,file);if(rel.startsWith("..")||!rel)return next();
      try{if(!statSync(file).isFile())return next();res.setHeader("Content-Type",file.endsWith(".svg")?"image/svg+xml":"image/png");res.setHeader("Cache-Control","no-store");res.end(readFileSync(file))}catch{return next()}
     });
    },
  }, {
    name: "mathinking-public-data",
    configureServer(server) {
      server.middlewares.use(async (req,res,next) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        const match = url.pathname.match(/^\/content\/(lessons|problems)\/([A-Za-z0-9-]+)\.json$/);
        if (url.pathname !== "/__seo/page" && !match) return next();
        try {
          const module = await server.ssrLoadModule("/src/seo/catalog.server.ts");
          const data = match ? module.getInteractionData(match[1],match[2]) : module.createCatalog().resolve(url.searchParams.get("path") ?? "/");
          res.statusCode = data ? 200 : 404;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(data ?? { error: "Not found" }));
        } catch (error) { next(error as Error); }
      });
    },
  }],
};
});
