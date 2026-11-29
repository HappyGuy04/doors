(function(){
var d=document.getElementById("door");if(d)d.addEventListener("click",function(){d.classList.toggle("open")});
var list=document.getElementById("list");if(!list)return;
var K="doors-badges",saved={};try{saved=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
var items=[].slice.call(list.children),cat="all",f=document.getElementById("f");
function save(){try{localStorage.setItem(K,JSON.stringify(saved))}catch(e){}}
function apply(){var v=f.value.trim().toLowerCase(),n=0,done=0;
items.forEach(function(li){var on=!!saved[li.dataset.id];if(on)done++;
var ok=(cat==="all"||(cat==="todo"?!on:li.dataset.cat===cat))&&li.dataset.s.indexOf(v)>-1;li.hidden=!ok;if(ok)n++;li.classList.toggle("got",on)});
document.getElementById("none").hidden=n>0;
document.getElementById("count").textContent=done+" of "+items.length+" collected";
document.getElementById("fill").style.width=(done/items.length*100)+"%"}
items.forEach(function(li){var c=li.querySelector("input");c.checked=!!saved[li.dataset.id];
c.addEventListener("change",function(){if(c.checked)saved[li.dataset.id]=1;else delete saved[li.dataset.id];save();apply()})});
f.addEventListener("input",apply);
document.querySelectorAll(".chip").forEach(function(b){b.addEventListener("click",function(){
document.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});b.classList.add("on");cat=b.dataset.c;apply()})});
apply()})();