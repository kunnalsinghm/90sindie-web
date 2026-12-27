/* Wide-screen layout helpers: page hooks, about-page photos, second widget column, empty-desktop welcome card */
(()=>{
const el=h=>{const d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const v=showcase.view,desk=document.getElementById("desk"),w2=document.getElementById("widgets2");
if(w2&&desk)desk.appendChild(w2);

/* second widget column only when widgets are on and the screen is very wide */
const sync=()=>document.body.classList.toggle("wg2",document.body.classList.contains("wg")&&innerWidth>=1900);
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["class"]});
addEventListener("resize",sync);sync();

/* every page gets data-p so CSS can lay it out; the About page gets a photo column */
const SIDE=[[1,"Medals.jpg",-3],[2,"RaceDay.jpg",2],[4,"LaceUp.bmp",-1]];
const _r=window.render;
window.render=function(){_r.apply(this,arguments);
 const m=v.querySelector("main");if(!m)return;m.dataset.p=page;
 if(page==="about"&&!m.querySelector(".ab-side")&&ATHLETE_PHOTOS.length>4){
  const s=el(`<div class="ab-side">${SIDE.map(([i,t,r])=>`<div class="ab-pic" style="--r:${r}deg"><b>${esc(t)}</b><img src="${esc(ATHLETE_PHOTOS[i].src)}" alt="" loading="lazy"></div>`).join("")}<p>Builder, filmmaker, athlete, writer. <a href="#" data-go="athlete">More photos</a></p></div>`);
  s.querySelectorAll("[data-go]").forEach(e=>e.onclick=ev=>{ev.preventDefault();render(e.dataset.go)});
  m.appendChild(s)}};
render(page);

/* welcome card on the desktop whenever no window is open */
if(desk){
 const dh=el(`<div id="dh"><h1>Kunal Singh Munda</h1><p>Developer. Filmmaker. Athlete. Creator.</p><div class="dhb"><button class="hm-b hm-p" data-a="show">🗂️ Open My Showcase</button><button class="hm-b" data-a="films">🎬 Watch my films</button><button class="hm-b" data-a="msn">🗨️ Ask Kunal</button></div><small>Tip: double-click any icon, or open the Start menu.</small></div>`);
 desk.appendChild(dh);
 dh.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(a==="show")openWin("show");else if(a==="films")openWin("show","films");else if(a==="msn")apps.msn()};
 const anyOpen=()=>Object.values(wins).some(w=>w.btn.style.display!=="none"&&!w.el.classList.contains("hide"));
 setInterval(()=>{const lg=document.getElementById("login"),locked=lg&&!lg.classList.contains("gone");dh.classList.toggle("on",!anyOpen()&&!locked)},400);
}
})();
