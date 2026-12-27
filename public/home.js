/* Rich home page: hero with typing line, photo stack, counters, films, featured cards, skills marquee */
(()=>{
const HERO=[{src:"/img/athlete/02.jpg",t:"Medals.jpg"},{src:"/img/athlete/03.jpg",t:"RaceDay.jpg"},{src:"/img/athlete/05.jpg",t:"LaceUp.bmp"}]; // change the hero photos here
const WORDS=["Developer.","Filmmaker.","Athlete.","Creator."];
const STATS=[[15,"+","brand partnerships"],["8–10M","","yearly engagements"],[2,"×","Best Athlete, NIT Durgapur"],[2500,"+","event registrations"],[700,"+","tests on Kivora Guard"],[95,"%+","test coverage at Zoho"]];
const SKILLS=["Python","TypeScript","Node.js","React","Next.js","PostgreSQL","RAG","AI Agents","LLM-as-Judge","Roadmapping","PRDs","Funnel Analysis","A/B Testing","Cinematic filmmaking","Video editing","Scripting","Copywriting","Event organizing","PR and outreach","Track events"];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const calm=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
let tm=0;

function homeHTML(){
 const pics=HERO.map(p=>`<div class="hm-pic"><b>${esc(p.t)}</b><img src="${esc(p.src)}" alt="" loading="lazy"></div>`).join("");
 const stats=STATS.map(([n,s,l])=>typeof n==="number"?`<div class="hm-st"><b data-n="${n}" data-s="${s}">${n.toLocaleString("en-US")}${s}</b><span>${l}</span></div>`:`<div class="hm-st"><b>${n}${s}</b><span>${l}</span></div>`).join("");
 const films=FILMS.map(f=>`<a href="#" class="hm-ft" data-go="films"><img loading="lazy" src="https://img.youtube.com/vi/${esc(f.id)}/hqdefault.jpg" alt="${esc(f.t)}"><span>▶</span><b>${esc(f.t)}</b></a>`).join("");
 const p=POSTS[0],ex=p.x.split("\n")[0].slice(0,170)+"…";
 const chips=SKILLS.map(s=>`<span>${esc(s)}</span>`).join("");
 const photo=ATHLETE_PHOTOS[0]?`<img src="${esc(ATHLETE_PHOTOS[0].src)}" alt="" loading="lazy">`:"";
 return `<div class="hm">
<section class="hm-hero"><div class="hm-l">
 <div class="hm-eye">👋 Welcome to my showcase</div>
 <h1 class="hm-name">Kunal Singh Munda</h1>
 <div class="hm-type"><span class="hm-tw">${calm()?"Developer. Filmmaker. Athlete. Creator.":""}</span><i></i></div>
 <p class="hm-lead">I’m a student at NIT Durgapur, driven by an obsession with building things that matter, whether that’s a product, a film, or a personal best.</p>
 <div class="hm-cta"><a href="#" class="hm-b hm-p" data-go="software">🖥️ See my work</a><a href="#" class="hm-b" data-go="films">🎬 Watch my films</a><a href="#" class="hm-b" data-app="resume">📄 Resume</a><a href="#" class="hm-b" data-go="contact">✉️ Get in touch</a></div>
 <div class="hm-open"><span class="hm-dot"></span>Open to Product and Technical Product Manager roles, brand collaborations and film projects</div>
</div><div class="hm-stack">${pics}</div></section>
<section class="hm-stats">${stats}</section>
<section class="hm-sides">
 <a href="#" class="hm-side" data-go="software"><em>🖥️</em><b>Builder</b><span>Kivora at Zuvoxia, OpenCounsel (live), internships at Zoho and MyCPTrainer.</span></a>
 <a href="#" class="hm-side" data-go="films"><em>🎬</em><b>Filmmaker and creator</b><span>Cinematic travel films and campaigns for 15+ brands since 2020.</span></a>
 <a href="#" class="hm-side" data-go="athlete"><em>🏃</em><b>Athlete</b><span>Best Athlete at NIT Durgapur two years running. Inter-NIT track events.</span></a>
 <a href="#" class="hm-side" data-go="leadership"><em>🏆</em><b>Leader and writer</b><span>PR and Outreach Head of The Literary Circle, Editor-in-Chief of NITMUN, essays and stories.</span></a>
</section>
<section><div class="hm-h"><h2>🎬 Travel films</h2><a href="#" data-go="films">Watch them all →</a></div><div class="hm-films">${films}</div></section>
<section class="hm-grid">
 <article class="hm-card"><h3>🚀 Featured: Kivora</h3><span class="bdg bd-warn">Pre-launch</span><span>AI cost-governance platform by Zuvoxia. Shows teams where their AI spend goes and keeps them within budget.</span><span>Honest status: Guard is built and tested in simulation, with no customers yet.</span><a href="#" class="hm-b" data-app="case">📘 Read the case study</a></article>
 <article class="hm-card"><h3>✍️ Latest writing</h3><b>${esc(p.t)}</b><span>${esc(ex)}</span><a href="#" class="hm-b" data-go="writing">Read more</a></article>
 <article class="hm-card"><h3>📌 Now</h3><ul><li>Preparing for PM and TPM roles</li><li>Building Kivora and FinOps Copilot</li><li>Buyer interviews planned for Dec 2026</li><li>Shipped OpenCounsel (live)</li></ul><a href="#" class="hm-b" data-go="now">See details</a></article>
 <article class="hm-card"><h3>🏅 On the track</h3>${photo}<span>Best Athlete, NIT Durgapur (2024-25 and 2025-26). Medals at school, district and state level.</span><a href="#" class="hm-b" data-go="athlete">See the gallery</a></article>
</section>
<section class="hm-mq"><div class="hm-mt">${chips}${chips}</div></section>
<footer class="hm-foot"><a href="${esc(LINKS.linkedin)}" class="hm-b" target="_blank" rel="noopener">in LinkedIn</a><a href="${esc(LINKS.github)}" class="hm-b" target="_blank" rel="noopener">GitHub</a><a href="${esc(LINKS.youtube)}" class="hm-b" target="_blank" rel="noopener">▶ YouTube</a><a href="${esc(LINKS.instagram)}" class="hm-b" target="_blank" rel="noopener">📸 Instagram</a><a href="#" class="hm-b" data-app="msn">🗨️ Ask Kunal</a><small>Tip: open the Start menu for Paint, the Command Prompt, my case study and more.</small></footer>
</div>`}

function typeLoop(el){let w=0,c=0,del=false;clearTimeout(tm);
 const tick=()=>{if(!document.body.contains(el))return;const word=WORDS[w];el.textContent=word.slice(0,c);
  if(!del&&c<word.length){c++;tm=setTimeout(tick,95)}else if(!del){del=true;tm=setTimeout(tick,1100)}else if(c>0){c--;tm=setTimeout(tick,45)}else{del=false;w=(w+1)%WORDS.length;tm=setTimeout(tick,250)}};
 tick()}
function count(el){const n=+el.dataset.n,s=el.dataset.s||"",t0=performance.now(),D=1400;
 const step=t=>{if(!document.body.contains(el))return;const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e).toLocaleString("en-US")+s;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}

const v=showcase.view,_r=window.render;
window.render=function(){_r.apply(this,arguments);
 if(page!=="home"||!v.querySelector(".home"))return;
 v.innerHTML=homeHTML();
 v.querySelectorAll("[data-go]").forEach(e=>e.onclick=ev=>{ev.preventDefault();render(e.dataset.go)});
 const tw=v.querySelector(".hm-tw");if(tw&&!calm())typeLoop(tw);
 if(!calm())v.querySelectorAll("[data-n]").forEach(count);
 v.scrollTop=0};
if(page==="home")render("home");
})();
