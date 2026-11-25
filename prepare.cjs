const fs=require('fs'),path=require('path');
const tar=require(path.join(process.env.NPM_BUNDLED,'tar')),sv=require(path.join(process.env.NPM_BUNDLED,'semver'));
const cache='C:/Users/admin/AppData/Local/npm-cache/_cacache', catalog={};
for(const entry of fs.readdirSync(cache+'/index-v5',{recursive:true})){
const file=path.join(cache,'index-v5',entry); if(!fs.statSync(file).isFile())continue;
for(const line of fs.readFileSync(file,'utf8').split('\n')){try{const r=JSON.parse(line.split('\t')[1]);const m=r.key.match(/registry\.npmjs\.org\/(.+?)\/-\/[^/]+?-(\d+\.\d+\.\d+(?:-[\w.-]+)?)\.tgz$/);if(!m||!r.integrity)continue;const [algo,digest]=r.integrity.split('-');const hex=Buffer.from(digest,'base64').toString('hex');(catalog[m[1]]??={})[m[2]]=path.join(cache,'content-v2',algo,hex.slice(0,2),hex.slice(2,4),hex.slice(4));}catch{}}
}
const installed={},missing=new Set();
async function install(name,range,parent){const versions=Object.keys(catalog[name]||{});const ver=sv.maxSatisfying(versions,range)||sv.maxSatisfying(versions,'*');if(!ver){missing.add(name);return}const root='node_modules/'+name;let dest=root;if(installed[root]&&installed[root]!==ver)dest=parent+'/node_modules/'+name;if(installed[dest])return;installed[dest]=ver;fs.mkdirSync(dest,{recursive:true});await tar.x({file:catalog[name][ver],cwd:dest,strip:1});const pkg=JSON.parse(fs.readFileSync(dest+'/package.json'));for(const [n,r] of Object.entries(pkg.dependencies||{}))await install(n,r,dest);}
(async()=>{for(const [n,r] of Object.entries({'tailwindcss':'3.4.19','esbuild':'0.27.3','@esbuild/win32-x64':'0.27.3',react:'19.2.8','react-dom':'19.2.8','lucide-react':'0.544.0','@radix-ui/react-dialog':'*','@radix-ui/react-slot':'*','class-variance-authority':'*',clsx:'*','tailwind-merge':'*'}))await install(n,r,'.');console.log('Missing', [...missing])})().catch(e=>{console.error(e);process.exitCode=1});
