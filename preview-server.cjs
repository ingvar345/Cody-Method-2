const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'www');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.avif':'image/avif','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
const server=http.createServer((req,res)=>{try{let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)}catch{res.writeHead(404).end()}});
server.listen(8173,'127.0.0.1');
