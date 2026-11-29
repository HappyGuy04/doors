
(function(){var q=document.getElementById("q"),r=document.getElementById("res");
q.addEventListener("input",function(){var v=q.value.trim().toLowerCase();r.innerHTML="";if(!v){r.hidden=true;return}
var m=window.IDX.filter(function(i){return (i.t+" "+i.d).toLowerCase().indexOf(v)>-1}).slice(0,8);
r.innerHTML=m.length?m.map(function(i){return '<li><a href="'+i.u+'"><b>'+i.t+'</b><span>'+i.d+'</span></a></li>'}).join(""):"<li class='none'>No results</li>";r.hidden=false});
document.addEventListener("click",function(e){if(!e.target.closest(".search"))r.hidden=true});
document.addEventListener("keydown",function(e){if(e.key==="/"&&document.activeElement.tagName!=="INPUT"){e.preventDefault();q.focus()}});
var d=document.getElementById("door");if(d)d.addEventListener("click",function(){d.classList.toggle("open")});
var chips=document.querySelectorAll(".chip");chips.forEach(function(c){c.addEventListener("click",function(){chips.forEach(function(x){x.classList.remove("on")});c.classList.add("on");var f=c.dataset.f;
document.querySelectorAll(".dev").forEach(function(a){a.hidden=!(f==="all"||a.dataset.t.split(" ").indexOf(f)>-1)})})});
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.classList.add("hit")}})();
