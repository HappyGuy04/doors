(function(){
var d=document.getElementById("door");if(d)d.addEventListener("click",function(){d.classList.toggle("open")});
var list=document.getElementById("list");if(!list)return;
var G={default:[["b49a80",0]],unique:[["f4ffa9",0],["ff8f63",100]],survive:[["c7837a",0],["c76868",100]],surviverare:[["be97c7",0],["fe5d5d",100]],rareencounter:[["ff989a",0],["bb6aec",100]],
crucifix:[["ffd7b7",0],["c8ff8d",20],["b2eaff",60],["a6b9e3",88],["ffd7b7",100]],crucifixrare:[["ffd7b7",0],["a9f4ff",25],["8eacff",61],["f4b8ff",79],["f4ca71",89],["8d645a",100]],
escape:[["e5ffff",0],["87cdff",100]],escapeunique:[["fff36f",0],["dba3a6",59],["b3a4ff",80],["81beff",100]],escapeinsane:[["66e3ff",0],["7b61ff",16],["db6790",37],["fbe572",57],["42ffb7",81],["81beff",100]],
escapeblue:[["b2c3ff",0],["7494ff",61],["5670e5",100]],archives:[["99b1ff",0],["98d5cc",17],["96ff90",26],["89c7e3",35],["85b4ff",52],["8adac2",68],["8eff86",75],["8396ff",100]],
stairwell:[["4b4b55",0],["313136",4],["545457",30],["1d1d1d",69],["afafaf",100]],battle:[["dde6ff",0],["cbf6ff",25],["ffffff",53],["e6beff",77],["553cba",100]],
battlecool:[["dde6ff",0],["ffffff",16],["70ffff",32],["ffec58",47],["ff93dd",68],["553cba",100]],glitchpurple:[["b264b9",0],["ff8fff",27],["943aa6",75],["903f9e",100]],vision:[["32f84f",0]],
scary:[["ffedab",0],["ffb580",39],["c46de1",85],["9876ba",100]],scary2:[["ffe761",0],["ff7530",41],["d149e1",83],["553cba",100]],thquest:[["ffa6ea",0],["d0d3ff",100]],
shinyred:[["ffffff",0],["ffd6d6",42],["ff6868",57],["ff4141",100]],rush:[["7d97c7",0],["836efe",100]],holiday:[["ffa4a6",0],["fffed3",39],["b7eeff",69],["b9ffa4",100]],
holidaycool:[["ffc5c6",0],["dbcb90",20],["e9b88f",41],["b7eeff",56],["42ffb7",72],["b9ffa4",100]],escapehollow:[["ff3131",0],["8243ff",61],["384994",100]],thhard:[["ef7d69",0],["ef735d",100]],
thadventure:[["fece92",0],["fe8c25",100]],thvoid:[["fefefe",0],["4b4b4b",100]],utg:[["ffffff",0],["f3feff",29],["a5f6ff",49],["8299ff",63],["ed888e",81],["ff6c6c",100]],
groupmember:[["f4ffa9",0],["7caeff",50],["eec37e",100]],special:[["f4ffa9",0],["f1c5ff",30],["b6eaf5",61],["ff4e9e",100]],supporter:[["ffffff",0],["ffe296",15],["ffb45a",35],["ff737d",60],["d25abe",80],["8264ff",100]],friend:[["ddc163",0],["c1dd63",20],["63ddaa",40],["63c1dd",60],["a06edd",80],["dd63c1",100]],tester:[["2d3746",0],["4b647d",20],["6e96aa",40],["96b4be",60],["bec8be",80],["ebebdc",100]],contributor:[["ff78b4",0],["b464ff",100]],developer:[["6fcf76",0],["5ad2aa",20],["6fa1e2",40],["916eeb",60],["c85adc",80],["ff5cba",100]],owner:[["ffffff",0],["70a1e2",100]],doorstuber:[["4b321e",0],["825023",20],["be7d2d",40],["ebb441",60],["ffd75f",80],["fff09b",100]],youtuber:[["ffffff",0],["ffd2d2",15],["ff9696",35],["ff4646",55],["e11428",75],["b40000",100]]};
function grad(n){var s=G[String(n||"").toLowerCase().replace(/\s+/g,"")]||G.default;
if(s.length===1)return "#"+s[0][0];var a=/archives|stairwell/i.test(n||"")?"135deg":"180deg";
return "linear-gradient("+a+","+s.map(function(x){return "#"+x[0]+" "+x[1]+"%"}).join(",")+")"}
function parse(t){var out=[];t.split("\n").forEach(function(l){if(!/^\s*\{\s*BadgeId/.test(l))return;var o={},re=/(\w+)\s*=\s*("(?:[^"\\]|\\.)*"|[^,}\s]+)/g,m;
while((m=re.exec(l))){var v=m[2];o[m[1]]=v.charAt(0)==='"'?v.slice(1,-1).replace(/\\"/g,'"'):v}
if(o.Title)out.push(o)});return out}
var ORDER=["Extras","General","Entities","Items","Floors","Crucifix","Challenges","Battle","Visions","Collab","Events","Legacy","Upcoming","Unlisted","Untrackable"];
var K="doors-badges-v2",saved={},cat="all",items=[],f=document.getElementById("f");
try{saved=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(saved))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fix(c){return c==="Upcomming"?"Upcoming":c}
var WORKER="https://doors.isaac-brooks-mc.workers.dev";var API=WORKER?{badges:WORKER+"/badges",users:WORKER+"/users",thumbs:WORKER+"/thumbnails"}:{badges:"https://badges.roproxy.com",users:"https://users.roproxy.com",thumbs:"https://thumbnails.roproxy.com"};
function apply(){var v=f.value.trim().toLowerCase(),n=0,done=0,gt=0,gd=0;
items.forEach(function(it){var on=!!saved[it.key];if(on)done++;if(it.gold){gt++;if(on)gd++}
var ok=(cat==="all"||(cat==="todo"?!on:cat==="gold"?it.gold:it.cat===cat))&&it.s.indexOf(v)>-1;it.el.hidden=!ok;if(ok)n++;it.el.classList.toggle("got",on)});
document.getElementById("none").hidden=n>0;
var sec=document.getElementById("sec");if(sec)sec.textContent=(cat==="all"?"All badges":cat==="gold"?"Progress badges":cat==="todo"?"Not collected":cat)+" ("+n+")";
document.getElementById("count").textContent=done+" of "+items.length+" collected";
document.getElementById("gold").textContent="Progress badges: "+gd+" of "+gt;
document.getElementById("fill").style.width=(done/items.length*100)+"%"}
function say(t){document.getElementById("who-msg").textContent=t}
function j(u,o){return fetch(u,o).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function getUser(q){if(/^\d+$/.test(q))return Promise.resolve({id:q,name:"User "+q});
return j(API.users+"/v1/usernames/users",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({usernames:[q],excludeBannedUsers:false})}).then(function(r){var u=r.data&&r.data[0];if(!u)throw new Error("nouser");return {id:String(u.id),name:u.name}}).catch(function(e){if(e&&e.message==="nouser")throw e;
return j(API.users+"/v1/users/search?keyword="+encodeURIComponent(q)+"&limit=10").then(function(r){var l=(r.data||[]).filter(function(x){return String(x.name).toLowerCase()===q.toLowerCase()});if(!l.length)throw new Error("nouser");return {id:String(l[0].id),name:l[0].name}})})}
function owned(uid,ids){var ch=[];for(var i=0;i<ids.length;i+=100)ch.push(ids.slice(i,i+100));
return Promise.all(ch.map(function(c){return j(API.badges+"/v1/users/"+uid+"/badges/awarded-dates?badgeIds="+c.join(","))})).then(function(rs){var s={};rs.forEach(function(r){(r.data||[]).forEach(function(d){s[String(d.badgeId)]=1})});return s})}
function ownedPaged(uid){var s={};function page(c,n){return j(API.badges+"/v1/users/"+uid+"/badges?limit=100&sortOrder=Asc"+(c?"&cursor="+encodeURIComponent(c):"")).then(function(r){(r.data||[]).forEach(function(d){s[String(d.id)]=1});return r.nextPageCursor&&n<60?page(r.nextPageCursor,n+1):s})}return page("",0)}
function check(){var q=document.getElementById("who").value.trim();if(!q)return say("Enter a Roblox username or user ID.");
var ids=[],seen={};items.forEach(function(it){if(it.id&&!seen[it.id]){seen[it.id]=1;ids.push(it.id)}});
var stg="looking up the username";say("Checking…");
getUser(q).then(function(u){stg="reading the badge list";return owned(u.id,ids).catch(function(){return ownedPaged(u.id)}).then(function(s){var n=0,t=0;
items.forEach(function(it){if(!it.id)return;t++;if(s[it.id]){saved[it.key]=1;n++}else delete saved[it.key]});
save();apply();say(u.name+" has "+n+" of the "+t+" badges that can be checked. Badges without a Roblox ID can't be checked and were left alone.")})})
.catch(function(e){say(e&&e.message==="nouser"?"No Roblox user found with that name.":(WORKER?"Could not reach Roblox while "+stg+" ("+(e&&e.message||"network error")+"). The lookup service may be busy or blocked.":"The Roblox lookup isn't set up yet. The site owner needs to deploy worker.js and put its URL in WORKER at the top of script.js."))})}
var IK="doors-icons-v1",icons={};try{icons=JSON.parse(localStorage.getItem(IK)||"{}")}catch(e){}
function chunk(a,n){var r=[];for(var i=0;i<a.length;i+=n)r.push(a.slice(i,i+n));return r}
function thumbs(path,param,ids){return Promise.all(chunk(ids,100).map(function(c){return j(API.thumbs+path+"?"+param+"="+c.join(",")+"&size=150x150&format=Png&isCircular=false")})).then(function(rs){var m={};rs.forEach(function(r){(r.data||[]).forEach(function(d){if(d.imageUrl&&d.state==="Completed")m[String(d.targetId)]=d.imageUrl})});return m})}
function setIcon(it,u){var im=it.img;im.onload=function(){im.hidden=false;it.med.classList.add("hasimg")};im.onerror=function(){im.hidden=true;it.med.classList.remove("hasimg")};im.src=u}
function loadIcons(){var bi=[],ai=[];
items.forEach(function(it){if(it.local){it.ik="";return setIcon(it,it.local)}var k=it.asset?"a"+it.asset:it.id?"b"+it.id:"";it.ik=k;if(!k)return;if(icons[k])return setIcon(it,icons[k]);var L=it.asset?ai:bi,v=it.asset||it.id;if(L.indexOf(v)<0)L.push(v)});
function fill(p,m){var any=false;items.forEach(function(it){if(!it.ik||it.ik.charAt(0)!==p)return;var u=m[it.ik.slice(1)];if(u&&!icons[it.ik]){icons[it.ik]=u;any=true;setIcon(it,u)}});if(any)try{localStorage.setItem(IK,JSON.stringify(icons))}catch(e){}}
if(bi.length)thumbs("/v1/badges/icons","badgeIds",bi).then(function(m){fill("b",m)}).catch(function(){});
if(ai.length)thumbs("/v1/assets","assetIds",ai).then(function(m){fill("a",m)}).catch(function(){}).then(function(){items.forEach(function(it){if(it.asset&&!it.img.getAttribute("src"))setIcon(it,"https://www.roblox.com/asset-thumbnail/image?assetId="+it.asset+"&width=150&height=150&format=png")})})}
var EXT='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z"/></svg>';
function build(data){
data=data.filter(function(b){return b.Hidden!=="true"});
var cats={};data.forEach(function(b){var c=fix(b.Category||"Unlisted");cats[c]=(cats[c]||0)+1});
var names=ORDER.filter(function(c){return cats[c]}).concat(Object.keys(cats).filter(function(c){return ORDER.indexOf(c)<0}));
var ch=document.getElementById("chips");
ch.innerHTML='<button class="chip on" data-c="all">All ('+data.length+')</button>'+names.map(function(c){return '<button class="chip" data-c="'+esc(c)+'">'+esc(c)+' ('+cats[c]+')</button>'}).join("")+'<button class="chip" data-c="gold">★ Progress</button><button class="chip" data-c="todo">Not collected</button>';
ch.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;ch.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});b.classList.add("on");cat=b.dataset.c;apply()});
data.forEach(function(b){var c=fix(b.Category||"Unlisted"),key=c+"|"+b.Title,g=b.Guide&&b.Guide!=="N/A"?b.Guide:"",desc=b.Desc&&b.Desc!=="N/A"?b.Desc:"",gold=b.Progress==="true",id=Number(b.BadgeId)>1000?String(b.BadgeId):"",asset=(/rbxassetid:\/\/(\d+)/.exec(b.Icon||"")||[])[1]||"",local=b.Icon&&!/rbxassetid/.test(b.Icon)&&b.Icon!=="N/A"?(b.Icon.indexOf("/")<0?"images/":"")+b.Icon:"";
var tg='background:'+grad(b.Gradient)+';-webkit-background-clip:text;background-clip:text;color:transparent';
var li=document.createElement("li");li.className="badge";
li.innerHTML='<div class="card"><label class="tick"><input type="checkbox" aria-label="Collected: '+esc(b.Title)+'"><span class="medal" style="--g:'+grad(b.Gradient)+'" aria-hidden="true"><img class="ic" alt="" hidden><span class="ring'+(gold?' p':'')+'"></span></span></label><span class="txt"><span class="head">'+(id?'<a class="t" style="'+tg+'" href="https://www.roblox.com/badges/'+id+'" target="_blank" rel="noopener">'+esc(b.Title)+'</a><a class="ext" href="https://www.roblox.com/badges/'+id+'" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">'+EXT+'</a>':'<b class="t" style="'+tg+'">'+esc(b.Title)+'</b>')+'</span><span class="how">'+esc(desc||g||"No details yet.")+'</span>'+(desc&&g?'<em>'+esc(g)+'</em>':'')+'<span class="meta">'+esc(c)+'</span></span>'+(gold?'<span class="star" title="Counts toward your progress">\u2605 Progress</span>':'')+'</div>';
var cb=li.querySelector("input");cb.checked=!!saved[key];
cb.addEventListener("change",function(){if(cb.checked)saved[key]=1;else delete saved[key];save();apply()});
list.appendChild(li);items.push({key:key,cat:c,el:li,id:id,asset:asset,local:local,med:li.querySelector(".medal"),img:li.querySelector(".ic"),gold:gold,s:(b.Title+" "+g+" "+desc).toLowerCase()})});
f.addEventListener("input",apply);loadIcons();
document.getElementById("who-go").addEventListener("click",check);
document.getElementById("who").addEventListener("keydown",function(e){if(e.key==="Enter")check()});
document.getElementById("who-reset").addEventListener("click",function(){saved={};save();apply();say("All ticks cleared.")});
apply()}
fetch("badges.txt",{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){var d=parse(t);if(!d.length)throw 0;build(d)}).catch(function(){
document.getElementById("count").textContent="Could not load badges.txt. Make sure it is uploaded next to badges.html and holds the badge list."});
})();
