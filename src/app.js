const TR={p:{name:"Primaire staging",desc:"Eerste MRI bij een nieuw rectumcarcinoom.",steps:PRIMARY},r:{name:"Restaging na (chemo)radiatie",desc:"MRI na (chemo)radiatie of TNT, vergeleken met de uitgangs-MRI.",steps:RESTAGE}};

/* toestand */
const KEY="rcmri4";
let S={tr:null,cur:0,done:{},img:0};
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&TR[o.tr]&&TR[o.tr].steps[o.cur]&&typeof o.done==="object"&&o.done)S={...S,...o}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const svg=(d,w,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ARROW=svg("M4 12h15M13 6l6 6-6 6",2.6),PREV=svg("M15 5l-7 7 7 7",2.4,20),NEXT=svg("M9 5l7 7-7 7",2.4,20),CLOSE=svg("M6 6l12 12M18 6L6 18",2.4,20);
const num=i=>String(i+1).padStart(2,"0");
const badges=keys=>keys.filter(Boolean).map(k=>`<a class="src" href="${esc(SRC[k].url)}" target="_blank" rel="noopener" title="${esc(SRC[k].full)}">${esc(SRC[k].label)}</a>`).join("");
const step=()=>TR[S.tr].steps[S.cur];

/* leesblad */
const h3=t=>t?`<h3>${esc(t)}</h3>`:"";
const list=a=>`<ul class="look">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
const tiles=(a,legend)=>`<div class="tiles${legend?" c":""}">${a.map(([k,v,hi,...src])=>`<div class="${hi?"hi":""}"><b>${esc(k)}</b><span>${esc(v)}</span>${src.length?`<span class="tsrc">${badges(src)}</span>`:""}</div>`).join("")}</div>${legend?`<p class="legend"><span><i></i>${esc(legend[0])}</span><span><i class="hi"></i>${esc(legend[1])}</span></p>`:""}`;
const note=([t,...src])=>`<p class="q">${esc(t)}${badges(src)}</p>`;
const chips=t=>{const parts=t.split(" · ").map(x=>/^[A-Z][a-zë-ï]/.test(x)?x[0].toLowerCase()+x.slice(1):x);return parts.length>1&&parts.every(x=>x.length<=34)?`<span class="chips">${parts.map(x=>`<i>${esc(x)}</i>`).join("")}</span>`:`<span class="dt">${esc(t)}</span>`};
const doList=a=>`<ol class="do">${a.map(([k,v,...src])=>`<li><span class="dn" aria-hidden="true"></span><div><b>${esc(k)}</b>${v?chips(v):""}${src.length?`<span class="dsrc">${badges(src)}</span>`:""}</div></li>`).join("")}</ol>`;
function sheet(st,i){
 const G=st.tgroups?`<div class="pick">${h3("")}${st.tilesH?`<h3><span aria-hidden="true">→</span> ${esc(st.tilesH)}</h3>`:""}<div class="tg">${st.tgroups.map(g=>`<div class="tgr"><div class="tgh"><b>${esc(g.h)}</b><span>${esc(g.d)}</span>${g.src?`<span class="tsrc">${badges(g.src)}</span>`:""}</div>${g.tiles?`<div>${tiles(g.tiles)}${g.n?note(g.n):""}</div>`:"<div></div>"}</div>`).join("")}</div>${st.note?note(st.note):""}</div>`:"";
 const T=st.tgroups?G:st.tiles?`<div class="pick">${st.tilesH?`<h3><span aria-hidden="true">→</span> ${esc(st.tilesH)}</h3>`:""}${tiles(st.tiles,st.legend)}${st.note?note(st.note):""}</div>`:"";
 const D=st.diff?`<div class="diff"><h3>${esc(st.diff.h)}</h3><div class="dc">${[st.diff.a,st.diff.b].map(([t,v,...src])=>`<div><i>${esc(t)}</i><p>${esc(v)}</p>${badges(src)}</div>`).join("")}</div><p class="dn">${esc(st.diff.n)}</p></div>`:"";
 const N=st.tnm?`<div class="diff"><h3>TNM 9.1 (UICC-9.1.2027): wat is nieuw, en wat zegt ESGAR 2026?</h3><table class="crit tnm"><thead><tr><th scope="col">Nieuw in TNM 9.1</th><th scope="col">ESGAR 2026 (leidend)</th></tr></thead><tbody>${st.tnm.map(r=>`<tr><td>${esc(r[0])}</td><td><b class="${r[2]}">${esc(r[1])}</b></td></tr>`).join("")}</tbody></table><p class="q">Volg ESGAR; benoem TNM 9.1 waar het afwijkt.${badges(["tnm","esgar1"])}</p></div>`:"";
 const O=st.outcome?`<div class="outc"><h3>→ ${esc(st.outcome.h)}${badges([st.outcome.src])}</h3>${tiles(st.outcome.tiles)}</div>`:"";
 const L=st.do?`<div>${h3("Zo beoordeel je")}${doList(st.do)}</div>`:"";
 const P=st.rep?`<div>${h3(st.repH)}${list(st.rep)}</div>`:"";
 const table=(t,a)=>a?`<div class="info">${h3(t)}<table class="crit"><tbody>${a.map(([k,v,...src])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}${badges(src)}</td></tr>`).join("")}</tbody></table></div>`:"";
 const W=st.warn?`<div class="warn"><b>${esc(st.warnH||"Let op")}</b><ul>${st.warn.map(([t,...src])=>`<li>${esc(t)}${badges(src)}</li>`).join("")}</ul></div>`:"";
 const I=table("Achtergrond",st.info)+table(st.extraH,st.extra);
 const Dq=st.diffLast?"":D,Dl=st.diffLast?D:"";
 const body=st.rep?[P,T,N]:[L,T,O,Dq,W,Dl,I];
 return`<div class="anim"><div class="num" aria-hidden="true">${num(i)}</div><h1>${esc(st.t)}</h1>${st.one?`<p class="one">${esc(st.one)}</p>`:""}${st.seq?`<div class="seq">${st.seq.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}${body.join("")}</div>`}

/* beeldvak */
function box(st){
 const ids=st.figs,k=Math.min(Math.max(S.img,0),ids.length-1),id=ids[k],many=ids.length>1;
 const main=id==="refs"?`<div class="refs" tabindex="0"><h2>Bronnen</h2><ol>${Object.values(SRC).map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.full)}</a></li>`).join("")}</ol></div><div></div>`
  :`<div class="stage"><button class="view" data-zoom aria-label="Vergroot: ${esc(FIGS[id][0])}"><img src="${FIG[id]}" alt="${esc(FIGS[id][0])}"></button>${many?`<button class="navimg p" data-img="${k-1}" aria-label="Vorig beeld">${PREV}</button><button class="navimg n" data-img="${k+1}" aria-label="Volgend beeld">${NEXT}</button>`:""}</div>
 <div class="cap"><b>${esc(FIGS[id][0])}${many?` <span style="color:var(--dim);font-weight:500">${k+1}/${ids.length}</span>`:""}</b>${esc(FIGS[id][1])}${badges(FIGS[id].slice(2))}</div>`;
 return main+(many?`<div class="film" role="group" aria-label="Beelden bij deze stap">${ids.map((d,j)=>`<button data-img="${j}" aria-current="${j===k}" aria-label="${d==="refs"?"Bronnen":esc(FIGS[d][0])}">${d==="refs"?`<span class="txt">Bronnen</span>`:`<img src="${FIG[d]}" alt="">`}</button>`).join("")}</div>`:"<div></div>")}

function top(){return`<header class="top"><div class="brand"><i></i>MRI rectumcarcinoom <span>leesprotocol</span></div><div class="seg" role="group" aria-label="Kies traject">${Object.keys(TR).map(k=>`<button data-tr="${k}" aria-pressed="${S.tr===k}">${k==="p"?"Primaire staging":"Restaging"}</button>`).join("")}</div><div class="keys">${S.tr?`<kbd>←</kbd> <kbd>→</kbd> stap · <kbd>,</kbd> <kbd>.</kbd> beeld`:`<kbd>1</kbd> of <kbd>2</kbd> om te kiezen`}</div></header>`}

function render(focus){
 const app=$("app");save();
 if(!S.tr){
  app.innerHTML=top()+`<main class="start" id="main" tabindex="-1"><div class="anim"><h1>Wat beoordeel je?</h1><p class="lead">Stap voor stap door de MRI, naast je PACS. Per stap: wat je bekijkt, de criteria en een voorbeeldbeeld.</p>
  <div class="cards">${Object.entries(TR).map(([k,v],j)=>`<button class="card" data-tr="${k}"><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p><ol>${v.steps.map(s=>`<li>${esc(s.t)}</li>`).join("")}</ol><span class="cta">${v.steps.length} stappen <span style="display:flex;align-items:center;gap:10px"><kbd>${j+1}</kbd>${ARROW}</span></span></button>`).join("")}</div>
  <p class="srcline">Gebaseerd op ESGAR 2026 (leidend), de CRC-richtlijn, TNM 9.1, de RadReference-kaart van Jip Prince, radiologyassistant.nl en open-access beelden (CC BY), steeds met bronlabel. Bijgewerkt op ${VERSION}.</p></div></main>`;
 }else{
  const steps=TR[S.tr].steps,d=S.done,n=steps.length,i=S.cur,st=steps[i];
  app.innerHTML=top()+`<nav class="strip" aria-label="Stappen">${steps.map((s,j)=>`<button class="${j===i?"cur":""} ${d[s.id]?"done":""}" data-go="${j}" ${j===i?`aria-current="step"`:""} title="${esc(s.t)}"><span class="bar"></span><b>${d[s.id]&&j!==i?"✓ ":""}${num(j)}</b><span>${esc(s.t)}</span></button>`).join("")}</nav>
 <div class="work"><main class="sheet" id="main" tabindex="-1">${sheet(st,i)}</main><section class="box" aria-label="Voorbeeldbeelden">${box(st)}</section></div>
 <footer class="foot">${i?`<button class="back" data-prev>← Vorige</button>`:`<button class="back" data-home>← Andere keuze</button>`}<span class="pos">Stap <b>${i+1}</b> van ${n} · ${esc(TR[S.tr].name)}</span>${i===n-1?`<span class="new"></span><button class="go" data-home>Klaar, terug naar start</button>`:`<button class="new" data-home>Nieuwe casus</button><button class="go" data-next>Beoordeeld ${ARROW}</button>`}</footer>`;
  app.querySelector(".strip .cur").scrollIntoView({block:"nearest",inline:"nearest"});
 }
 if(focus)$("main").focus({preventScroll:true})}

/* bediening */
const go=i=>{S.cur=Math.max(0,Math.min(TR[S.tr].steps.length-1,i));S.img=0;render(true)};
const pick=k=>{if(S.tr!==k)S={tr:k,cur:0,done:{},img:0};render(true)};
const home=()=>{S={tr:null,cur:0,done:{},img:0};render(true)};
const next=()=>{if(S.cur<TR[S.tr].steps.length-1){S.done[step().id]=1;go(S.cur+1)}};
const setImg=k=>{const n=step().figs.length;S.img=(k+n)%n;save();document.querySelector(".box").innerHTML=box(step())};

/* vergroot beeld: dialog houdt de focus vast en sluit met Escape */
const lb=$("lb"),pics=()=>step().figs.filter(x=>x!=="refs");
function show(k){const ids=pics(),n=ids.length;S.img=(k+n)%n;const id=ids[S.img];lb.classList.toggle("single",n<2);
 lb.innerHTML=`<img class="big" src="${FIG[id]}" alt="${esc(FIGS[id][0])}"><button class="navimg p" data-lb="-1" aria-label="Vorig beeld">${PREV}</button><button class="navimg n" data-lb="1" aria-label="Volgend beeld">${NEXT}</button><button class="navimg x" style="transform:none" aria-label="Sluiten" autofocus>${CLOSE}</button>`;
 if(!lb.open)lb.showModal()}
lb.addEventListener("click",e=>{const b=e.target.closest("[data-lb]");if(b)show(S.img+ +b.dataset.lb);else lb.close()});
lb.addEventListener("close",()=>{setImg(S.img);document.querySelector(".view")?.focus()});

document.addEventListener("click",e=>{
 const b=e.target.closest("#app button");if(!b)return;const d=b.dataset;
 if(d.tr)pick(d.tr);
 else if("home" in d)home();
 else if("next" in d)next();
 else if("prev" in d)go(S.cur-1);
 else if("zoom" in d)show(S.img);
 else if(d.go)go(+d.go);
 else if(d.img){const f=b.closest(".film")?".film [aria-current=true]":b.matches(".n")?".navimg.n":".navimg.p";setImg(+d.img);document.querySelector(f)?.focus()}
});
document.addEventListener("keydown",e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const k=e.key;
 if(lb.open){if(k==="ArrowRight"||k===".")show(S.img+1);if(k==="ArrowLeft"||k===",")show(S.img-1);return}
 if(!S.tr){if(k==="1")pick("p");if(k==="2")pick("r");return}
 if(k==="ArrowRight"){e.preventDefault();next()}
 if(k==="ArrowLeft"){e.preventDefault();if(S.cur)go(S.cur-1)}
 if(k==="."||k==="]")setImg(S.img+1);
 if(k===","||k==="[")setImg(S.img-1);
});
render();
