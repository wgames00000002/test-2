// ---------- Router (5 pages) ----------
var pages=["home","arsenal","tech","missions","contact"];
function route(){
  var id=(location.hash||"#home").slice(1);
  if(pages.indexOf(id)<0)id="home";
  pages.forEach(function(p){document.getElementById(p).classList.toggle("show",p===id)});
  document.querySelectorAll("nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+id)});
  window.scrollTo(0,0);
  if(id==="home")counters();
  if(id==="tech")setTimeout(function(){document.querySelectorAll(".fill").forEach(function(f){f.style.width=f.dataset.w+"%"})},100);
  else document.querySelectorAll(".fill").forEach(function(f){f.style.width=0});
}
window.addEventListener("hashchange",route);

// ---------- Counters ----------
var counterTimers=[];
function counters(){
  counterTimers.forEach(function(timer){clearInterval(timer)});
  counterTimers=[];
  document.querySelectorAll("[data-n]").forEach(function(el){
    var t=+el.dataset.n,c=0,s=Math.max(1,Math.ceil(t/40));
    el.textContent="0";
    var i=setInterval(function(){c+=s;if(c>=t){c=t;clearInterval(i)}el.textContent=c},35);
    counterTimers.push(i);
  });
}

// ---------- 3D tech ring ----------
var items=[["AI","Targeting"],["⚙","Alloy Frame"],["⚡","Energy Core"],["👁","Smart Vision"],["🛰","Uplink"],["🧠","Neural Link"]];
var ring=document.getElementById("ring");
items.forEach(function(d,i){
  var s=document.createElement("div");s.className="slide";
  s.style.transform="rotateY("+(i*60)+"deg) translateZ(260px)";
  s.innerHTML="<b>"+d[0]+"</b>"+d[1].toUpperCase();
  ring.appendChild(s);
});

// ---------- 3D tilt cards ----------
document.querySelectorAll(".tilt").forEach(function(c){
  c.addEventListener("mousemove",function(e){
    var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform="rotateY("+x*24+"deg) rotateX("+(-y*24)+"deg) scale(1.04)";
  });
  c.addEventListener("mouseleave",function(){c.style.transform=""});
});

// ---------- Cube follows mouse ----------
var scene=document.querySelector(".scene"),cube=document.getElementById("cube"),cubeWrap=document.getElementById("cube-wrap");
scene.addEventListener("mousemove",function(e){
  var r=scene.getBoundingClientRect();
  cube.style.animationPlayState="paused";
  var x=((e.clientX-r.left)/r.width-.5)*18;
  var y=-((e.clientY-r.top)/r.height-.5)*18;
  cubeWrap.style.transform="rotateX("+y+"deg) rotateY("+x+"deg)";
});
scene.addEventListener("mouseleave",function(){cubeWrap.style.transform="";cube.style.animationPlayState="running"});

// ---------- Contact ----------
document.getElementById("send").addEventListener("click",function(){
  var n=document.getElementById("nm").value.trim(),e=document.getElementById("em").value.trim(),t=document.getElementById("tx").value.trim();
  var m=document.getElementById("msg");
  m.textContent=(n&&e&&t)?"TRANSMISSION SENT. WELCOME, "+n.toUpperCase()+".":"ALL FIELDS ARE REQUIRED.";
});

route();