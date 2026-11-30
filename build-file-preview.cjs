const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const React = require("react");
const {renderToString} = require("react-dom/server");
const source = path.resolve("thecodymethod-main/src");
const output = path.resolve("www");
for (const asset of ["services-menu.css", "services-menu.js"]) {
  fs.copyFileSync(path.resolve("thecodymethod-main/public",asset),path.join(output,asset));
}
const serviceSource = path.resolve("thecodymethod-main/public/services");
for (const folder of fs.readdirSync(serviceSource, {withFileTypes:true})) {
  if (!folder.isDirectory()) continue;
  const from = path.join(serviceSource, folder.name);
  const to = path.join(output, "services", folder.name);
  fs.cpSync(from, to, {recursive:true});
  const html = fs.readFileSync(path.join(from,"index.html"),"utf8");
  fs.writeFileSync(path.join(to,"index.html"), html.replace(
    /href="\/(about|services|conditions|contact|privacy|terms)?"/g,
    (_, slug) => 'href="../../' + (slug ? slug + "/" : "") + 'index.html"'
  ));
}
const areaSource = path.resolve("thecodymethod-main/public/areas-we-serve");
const areaOutput = path.join(output, "areas-we-serve");
fs.cpSync(areaSource, areaOutput, {recursive:true});
for (const entry of ["index.html", ...fs.readdirSync(areaSource, {withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name+"/index.html")]) {
  const target = path.join(areaOutput,entry);
  const prefix = entry === "index.html" ? "../" : "../../";
  const html = fs.readFileSync(target,"utf8").replace(/href="\/(about|services|conditions|contact|privacy|terms)?"/g,(_,slug)=>'href="'+prefix+(slug?slug+'/':'')+'index.html"');
  fs.writeFileSync(target,html);
}
const pages = ["Index", "About", "Services", "Conditions", "Contact", "Privacy", "Terms"];
const imports = pages.map(name => 'import '+name+' from "@/pages/'+name+'";').join("\n");
const options = {
  bundle: true, minify: true, jsx: "automatic", alias: {"@": source},
  nodePaths: [path.resolve("node_modules")], publicPath: "./",
  loader: Object.fromEntries([".webp",".jpg",".png",".avif"].map(ext => [ext,"file"])),
  assetNames: "images/[name]-[hash]",
  plugins: [{name:"preview-links",setup(build){
    build.onLoad({filter:/\.tsx$/}, args=>{
      if(!args.path.startsWith(source+path.sep)) return;
      const contents = fs.readFileSync(args.path,"utf8").replace(/"\/(about|services|conditions|contact|privacy|terms)?(#[\w-]+)?"/g, (_,slug,hash)=>'"'+(slug?slug+"/":"")+"index.html"+(hash||"")+'"');
      return {contents:contents.replaceAll('"/services/', '"services/').replaceAll('"/areas-we-serve/', '"areas-we-serve/'),loader:"tsx",resolveDir:path.dirname(args.path)};
    });
  }}]
};
(async()=>{
 const entry=contents=>({contents,resolveDir:process.cwd(),loader:"tsx"});
 const registry="const pages={"+pages.join(",")+"};";
 await esbuild.build({...options,stdin:entry(imports+'\nimport {createRoot} from "react-dom/client";'+registry+'const el=document.querySelector("#root");const Page=pages[el.dataset.page];createRoot(el).render(<Page/>);'),outfile:path.join(output,"site.js")});
 const rendered=await esbuild.build({...options,stdin:entry(imports+"\n"+registry+"module.exports=pages;"),platform:"node",format:"cjs",external:["react","react-dom","react/*","react-dom/*"],outfile:path.resolve("preview-render.cjs"),write:false});
 const mod=new module.constructor("preview-render",module);mod.paths=module.paths;mod._compile(rendered.outputFiles.find(f=>f.path.endsWith(".cjs")).text,path.resolve("preview-render.cjs"));
 for(const name of pages){
   const slug=name==="Index"?"":name.toLowerCase();
   const body=renderToString(React.createElement(mod.exports[name]));
   const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="'+(slug?"../":"./")+'"><title>'+ (slug?name+" | ":"")+'The Cody Method</title><link rel="icon" href="favicon.png"><link rel="stylesheet" href="site.css"><link rel="stylesheet" href="services-menu.css"><script defer src="services-menu.js"></script><script defer src="site.js"></script></head><body><div id="root" data-page="'+name+'">'+body+'</div></body></html>';
   for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){const url=match[1].split("#")[0];if(url&&!/^(?:[a-z]+:|\/\/)/i.test(url)&&!fs.existsSync(path.join(output,url)))throw Error(name+" missing "+url);}
   fs.writeFileSync(path.join(output,slug,"index.html"),html);
   console.log(name,html.length);
 }
})().catch(error=>{console.error(error);process.exitCode=1});
