/* Boot splash, welcome screen, day/sunset/night, deep links (?open=resume), copy-link menu items */
(()=>{
const ss=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch(e){return null}};
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const el=h=>{const d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild};
const root=document.documentElement,desk=document.getElementById("desk"),login=document.getElementById("login");

/* ---- boot splash (click or any key skips it) ---- */
const boot=document.getElementById("boot");
if(boot&&root.classList.contains("booting")){
 let done=false;
 const end=e=>{if(e&&e.type==="keydown"){e.stopPropagation();e.preventDefault()}
  if(done)return;done=true;boot.classList.add("out");removeEventListener("keydown",end,true);setTimeout(()=>root.classList.remove("booting"),420)};
 boot.addEventListener("click",()=>end());addEventListener("keydown",end,true);setTimeout(end,2800);
}

/* ---- time of day ---- */
const resolve=m=>{if(m!=="auto")return m;const h=new Date().getHours();return h>=19||h<6?"night":h>=17?"sunset":"day"};
let tod=ls("tod")||"day";
const tEl=el('<div id="tod"></div>');if(desk)desk.prepend(tEl);
const applyTod=m=>{tod=m;ls("tod",m);root.dataset.tod=resolve(m);document.querySelectorAll("[data-tod]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tod===m)))};

/* ---- login screen extras ---- */
if(login){
 const lt=login.querySelector(".lt");
 if(lt){const sw=el('<div class="todsw" role="group" aria-label="Time of day"><button data-tod="day">☀️ Day</button><button data-tod="sunset">🌇 Sunset</button><button data-tod="night">🌙 Night</button></div>');
  sw.onclick=e=>{const m=e.target.dataset&&e.target.dataset.tod;if(m)applyTod(m)};lt.appendChild(sw)}
 const ll=login.querySelector(".ll");if(ll)ll.appendChild(el('<p class="hint2">After you log on, my résumé is one double-click away.</p>'));
 const off=login.querySelector(".lb span");
 if(off){off.style.cursor="pointer";off.onclick=()=>{const so=document.getElementById("so");if(so)so.click()}}
}
applyTod(tod);

/* ---- welcome screen after clicking the user name ---- */
const welcome=()=>{const w=el('<div id="welcome"><div class="wtop"></div><div class="wmid"><div class="wl"><h1>welcome</h1></div><div class="wr"><i>🧑‍💻</i><div><b>Kunal Singh Munda</b><span>Loading your personal settings…</span></div></div></div><div class="wbot"></div></div>');
 document.body.appendChild(w);setTimeout(()=>w.classList.add("out"),1500);setTimeout(()=>w.remove(),2050)};
const lu=login&&login.querySelector(".lu");
if(lu){lu.addEventListener("click",welcome);lu.addEventListener("keydown",e=>{if(e.key==="Enter")welcome()})}

/* ---- Time of Day window (Start menu) ---- */
app("tod","Time of Day","🌅",340,220,v=>{
 v.innerHTML='<div class="thm"><b>Time of day</b><div class="tb2"><button data-tod="day" style="background:#3a8bf0">☀️ Day</button><button data-tod="sunset" style="background:#e8743c">🌇 Sunset</button><button data-tod="night" style="background:#1b2a6b">🌙 Night</button><button data-tod="auto" style="background:#6b7a99">⏱ Auto</button></div><small>Auto follows the clock on your device.</small></div>';
 v.onclick=e=>{const m=e.target.dataset&&e.target.dataset.tod;if(m)applyTod(m)};applyTod(tod)});
addMenu("l","🌅","Time of Day",apps.tod);

/* ---- toast + copy-link items in the right-click menu ---- */
const toast=t=>{let e=document.getElementById("toast");if(!e){e=el('<div id="toast"></div>');document.body.appendChild(e)}e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),2400)};
const copy=async u=>{try{await navigator.clipboard.writeText(u);toast("Link copied: "+u)}catch(e){toast(u)}};
const base=location.origin+"/",_x=window.XTRA;
window.XTRA=()=>[...(_x?_x():[]),["Copy link to this page",()=>copy(page&&page!=="home"?base+"?open="+page:base)],["Copy link to my resume",()=>copy(base+"?open=resume")]];

/* ---- deep links: /?open=resume, ?open=films, ?open=chat ... skip boot and login ---- */
const want=new URLSearchParams(location.search).get("open");
if(want){
 ss("booted","1");if(login)login.classList.add("gone");
 const PAGES=["about","experience","projects","software","films","creator","leadership","athlete","writing","skills","now","contact"];
 const APPS={resume:"resume",case:"case",chat:"msn",messenger:"msn",terminal:"term",cmd:"term",paint:"paint",player:"wmp",mail:"mail",links:"links",blog:"blog",explorer:"explorer"};
 const key=want.toLowerCase();
 setTimeout(()=>{if(PAGES.includes(key))openWin("show",key);else if(APPS[key]&&apps[APPS[key]])apps[APPS[key]]()},80);
}
})();
