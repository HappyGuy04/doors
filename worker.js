// Optional: Cloudflare Worker that lets the site call Roblox. Deploy it, then put its URL in WORKER at the top of script.js.
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS"};
export default{async fetch(req){const u=new URL(req.url);
if(req.method==="OPTIONS")return new Response(null,{headers:cors});
const m=u.pathname.match(/^\/(badges|users|thumbnails)(\/.*)$/);
if(!m)return new Response("Not found",{status:404,headers:cors});
const r=await fetch("https://"+m[1]+".roblox.com"+m[2]+u.search,{method:req.method,headers:{"Content-Type":"application/json"},body:req.method==="POST"?await req.text():undefined});
return new Response(r.body,{status:r.status,headers:{...cors,"Content-Type":"application/json"}})}}
