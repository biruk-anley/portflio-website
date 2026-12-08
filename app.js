/* ===== EDIT HERE ===== */
const LINKEDIN_URL = "";   // paste the full profile URL
// One object per project. image: "images/my-photo.jpg"  link: video / article URL
const PROJECTS = [
  {category:"Documentary & Video Production", art:"video", text:"Placeholder. Add the story, who it was about, and your role in directing and producing it."},
  {category:"Radio & Broadcasting",           art:"radio", text:"Placeholder. Add the programme, its audience, and what you produced or hosted."},
  {category:"Podcast Production",             art:"pod",   text:"Placeholder. Add the series, episode theme and a listening link."},
  {category:"Social Impact Campaigns",        art:"sbc",   text:"Placeholder. Add the campaign goal, languages and materials you made."},
  {category:"Creative Direction & Photography",art:"photo",text:"Placeholder. Add the shoot or concept and a few selected frames."}
].map(p => Object.assign({title:"Project title to be added", org:"Organization / client to be added", image:"", link:""}, p));
/* ===================== */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// Neutral line drawings that stand in until real thumbnails exist
const bars = Array.from({length:41},(_,i)=>{const h=14+Math.abs(Math.sin(i*.7)*Math.cos(i*.23))*120;return `<path d="M${60+i*7} ${150-h/2}v${h}"/>`}).join("");
const ART = {
  video:'<rect x="90" y="60" width="220" height="180" rx="4"/><path d="M90 120h220M90 180h220M163 60v180M237 60v180" opacity=".35"/><circle cx="200" cy="150" r="30" fill="#fff"/><path d="M192 136l22 14-22 14z" fill="#1D61E7" stroke="none"/>',
  radio:bars+'<path d="M200 50v200" stroke="#1D61E7" stroke-width="2"/>',
  pod:'<circle cx="200" cy="150" r="34"/><circle cx="200" cy="150" r="62" opacity=".6"/><circle cx="200" cy="150" r="92" opacity=".35"/><circle cx="200" cy="150" r="9" fill="#1D61E7" stroke="none"/>',
  sbc:'<path d="M200 80L120 200h160zM200 80v72M120 200l80-48 80 48"/><circle cx="200" cy="80" r="14" fill="#fff"/><circle cx="120" cy="200" r="14" fill="#fff"/><circle cx="280" cy="200" r="14" fill="#fff"/><circle cx="200" cy="152" r="12" fill="#1D61E7" stroke="none"/>',
  photo:'<path d="M100 105V70h40M260 70h40v35M300 195v35h-40M140 230h-40v-35"/><circle cx="200" cy="150" r="52"/><circle cx="200" cy="150" r="26" opacity=".5"/><circle cx="200" cy="150" r="5" fill="#1D61E7" stroke="none"/>'
};
function media(p){
  if(p.image) return `<img src="${p.image}" alt="${p.title}" loading="lazy">`;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#9EA3AE" stroke-width="1.5" aria-hidden="true">${ART[p.art]||ART.photo}</svg><span class="tag">Placeholder image</span>`;
}

const grid = $("#grid"), dlg = $("#dlg");
PROJECTS.forEach(p=>{
  const b = document.createElement("button");
  b.className = "card reveal";
  b.innerHTML = `<span class="thumb">${media(p)}</span><span class="label">${p.category}</span><h3>${p.title}</h3><span class="org">${p.org}</span><p>${p.text}</p><span class="view">View Project <span aria-hidden="true">↗</span></span>`;
  b.onclick = ()=>{
    $("#dlg-media").innerHTML = media(p);
    $("#dlg-cat").textContent = p.category;
    $("#dlg-title").textContent = p.title;
    $("#dlg-org").textContent = p.org;
    $("#dlg-text").textContent = p.text;
    const l = $("#dlg-link"); l.hidden = !p.link; if(p.link) l.href = p.link;
    dlg.showModal();
  };
  grid.appendChild(b);
});
$("#dlg-close").onclick = ()=>dlg.close();
dlg.addEventListener("click", e=>{ if(e.target===dlg) dlg.close(); });

if(LINKEDIN_URL){
  const a=document.createElement("a"); a.href=LINKEDIN_URL; a.target="_blank"; a.rel="noopener"; a.className="email"; a.textContent="View profile ↗";
  $("#linkedin").replaceWith(a);
}

$("#copy").onclick = async e=>{
  try{ await navigator.clipboard.writeText("samrawitmolla127@gmail.com"); e.target.textContent="Email copied"; }
  catch(_){ const r=document.createRange(); r.selectNodeContents($("#email")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); e.target.textContent="Email selected, copy it now"; }
};

// mobile menu
const menu=$("#menu"), mb=$(".menu-btn");
const setMenu=o=>{menu.classList.toggle("open",o); mb.setAttribute("aria-expanded",o)};
mb.onclick=()=>setMenu(!menu.classList.contains("open"));
menu.addEventListener("click",e=>{ if(e.target.closest("a")) setMenu(false); });
addEventListener("keydown",e=>{ if(e.key==="Escape") setMenu(false); });

// active section + header rule
const links=$$(".links a"), secs=links.map(a=>$(a.getAttribute("href")));
function spy(){
  $("header").classList.toggle("scrolled", scrollY>8);
  let cur=secs[0];
  secs.forEach(s=>{ if(s.getBoundingClientRect().top < innerHeight*.4) cur=s; });
  if(innerHeight+scrollY >= document.documentElement.scrollHeight-4) cur=secs[secs.length-1];
  links.forEach(a=> a.getAttribute("href")==="#"+cur.id ? a.setAttribute("aria-current","true") : a.removeAttribute("aria-current"));
}
addEventListener("scroll",spy,{passive:true}); spy();

// fade-up as content arrives (never hides anything while waiting)
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>{
    let n=0;
    es.forEach(e=>{ if(!e.isIntersecting) return;
      const el=e.target; el.style.setProperty("--d",(n++*.1)+"s"); el.classList.add("in");
      el.addEventListener("animationend",()=>el.classList.remove("in"),{once:true});
      io.unobserve(el);
    });
  },{rootMargin:"0px 0px -5% 0px"});
  $$(".reveal").forEach(el=>{ if(el.getBoundingClientRect().top>innerHeight) io.observe(el); });
}
