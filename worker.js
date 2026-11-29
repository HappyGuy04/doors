// Cloudflare Worker that lets the site call Roblox. Put its URL in WORKER at the top of script.js.
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Max-Age":"86400"};
const out=(o,s)=>new Response(JSON.stringify(o),{status:s,headers:{...cors,"Content-Type":"application/json"}});
export default{async fetch(req){
if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
try{
const u=new URL(req.url);
const m=u.pathname.match(/^\/(badges|users|thumbnails)(\/.*)$/);
if(!m)return out({error:"Not found"},404);
const init={method:req.method,headers:{"Accept":"application/json","Content-Type":"application/json","User-Agent":"Mozilla/5.0 (compatible; DoorsBadges)"}};
if(req.method==="POST")init.body=await req.text();
const r=await fetch("https://"+m[1]+".roblox.com"+m[2]+u.search,init);
return new Response(r.body,{status:r.status,headers:{...cors,"Content-Type":"application/json"}});
}catch(e){return out({error:String(e&&e.message||e)},502)}}}
