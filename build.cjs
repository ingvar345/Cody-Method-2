const fs=require('fs'),p=require('path'),es=require('esbuild'),tw=require('tailwindcss'),pc=require('postcss');
const root=process.argv[2],src=p.join(root,'src'),out=p.resolve('www');fs.mkdirSync(out,{recursive:true});fs.cpSync(p.join(root,'public'),out,{recursive:true});
(async()=>{
let conf=fs.readFileSync(p.join(root,'tailwind.config.ts'),'utf8').replace(/^import type.*$/m,'').replace('export default','module.exports =').replace('require("tailwindcss-animate")','').replace(' satisfies Config','');fs.writeFileSync('preview-theme.cjs',conf);let theme=require('./preview-theme.cjs');theme.content=[src.replaceAll('\\','/')+'/**/*.{ts,tsx}'];
let css=await pc([tw(theme)]).process(fs.readFileSync(p.join(src,'index.css'),'utf8'),{from:undefined});fs.writeFileSync(out+'/site.css',css.css);
const pages=['Index','About','Services','Conditions','Contact','Privacy','Terms'];
const code=pages.map(n=>'import '+n+' from "@/pages/'+n+'";').join('\n')+'\nimport {createRoot} from "react-dom/client";const pages={Index,About,Services,Conditions,Contact,Privacy,Terms};const page=location.pathname.split("/").filter(Boolean)[0]||"index";const Page=Object.entries(pages).find(([key])=>key.toLowerCase()===page)?.[1];if(Page)createRoot(document.getElementById("root")).render(<Page/>);';
await es.build({stdin:{contents:code,loader:'tsx',resolveDir:process.cwd()},bundle:true,minify:true,jsx:'automatic',outfile:out+'/site.js',publicPath:'/',alias:{'@':src},nodePaths:[p.resolve('node_modules')],loader:{'.webp':'file','.avif':'file','.jpg':'file','.png':'file'},assetNames:'images/[name]-[hash]'});
const html=fs.readFileSync(root+'/index.html','utf8').replace('/src/main.tsx','/site.js').replace('</head>','<link rel="stylesheet" href="/site.css"></head>');fs.writeFileSync(out+'/index.html',html);for(const name of pages.slice(1)){const dir=out+'/'+name.toLowerCase();fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/index.html',html);}
})().catch(e=>{console.error(e);process.exitCode=1})
