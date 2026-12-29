const TR={p:{name:"Primaire staging",desc:"Eerste MRI bij een nieuw rectumcarcinoom.",steps:PRIMARY,pic:"san13"},r:{name:"Restaging na neoadjuvante behandeling",desc:"MRI na (chemo)radiatie, TNT of systemische therapie, vergeleken met de uitgangs-MRI.",steps:RESTAGE,pic:"jip22"}};

/* toestand */
const KEY="rcmri4";
let S={tr:null,cur:0,done:{},img:0};
try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&TR[o.tr]&&TR[o.tr].steps[o.cur]&&typeof o.done==="object"&&o.done)S={...S,...o}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const svg=(d,w,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ARROW=svg("M4 12h15M13 6l6 6-6 6",2.6),PREV=svg("M15 5l-7 7 7 7",2.4,20),NEXT=svg("M9 5l7 7-7 7",2.4,20),CLOSE=svg("M6 6l12 12M18 6L6 18",2.4,20),CHECK=svg("M4 13l5 5L20 6",3,14);
const badges=keys=>keys.filter(Boolean).map(k=>`<a class="src" href="${esc(SRC[k].url)}" target="_blank" rel="noopener" title="${esc(SRC[k].full)}">${esc(SRC[k].label)}</a>`).join("");
const step=()=>TR[S.tr].steps[S.cur];

/* leesblad: alles staat in één raster, met de bronnen in de rechterkolom */
const h3=t=>t?`<h3>${esc(t)}</h3>`:"";
const source=(src,tag="div")=>`<${tag} class="sc">${badges(src)}</${tag}>`;
const note=([t,...src])=>`<p class="note">${esc(t)}${badges(src)}</p>`;
/* een opsomming "0 … · 1 … · 2 …" krijgt per graad een eigen regel */
const lines=v=>/^\d .+ · \d /.test(v)?v.split(" · ").map(x=>`<p>${esc(x)}</p>`).join(""):esc(v);
const cats=(a,legend)=>{const any=a.some(r=>r.length>3);
 return`<table class="cat"><tbody>${a.map(([k,v,hi,...src])=>`<tr${hi?' class="hi"':""}><th scope="row">${esc(k)}</th><td>${lines(v)}</td>${any?source(src,"td"):""}</tr>`).join("")}</tbody></table>${legend?`<p class="legend"><span><i></i>${esc(legend[1])}</span><span>Zonder blokje: ${esc(legend[0])}</span></p>`:""}`};
const detail=t=>{const parts=t.split(" · ").map(x=>/^[A-Z][a-zë-ï]/.test(x)?x[0].toLowerCase()+x.slice(1):x);
 return parts.length>1&&parts.every(x=>x.length<=34)?`<ul class="opts">${parts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p>${esc(t)}</p>`};
const doList=a=>`<ol class="do">${a.map(([k,v,...src])=>`<li><div><b>${esc(k)}</b>${v?detail(v):""}</div>${source(src)}</li>`).join("")}</ol>`;
const group=g=>`<div class="tgr"><h4>${esc(g.h)}</h4><div>${esc(g.d)}${g.tiles?`<div class="depth">${g.tiles.map(([k,v,,...src])=>`<div><b>${esc(k)}</b>${esc(v)}${badges(src)}</div>`).join("")}</div>`:""}${g.n?note(g.n):""}</div>${source(g.src||[])}</div>`;
const refTable=(t,a)=>a?`${h3(t)}<table class="cat ref"><tbody>${a.map(([k,v,...src])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td>${source(src,"td")}</tr>`).join("")}</tbody></table>`:"";
function sheet(st,i){
 const T=st.tgroups||st.tiles?h3(st.tilesH)+(st.tgroups?`<div class="tg">${st.tgroups.map(group).join("")}</div>`:cats(st.tiles,st.legend))+(st.note?note(st.note):""):"";
 const D=st.diff?`${h3(st.diff.h)}<table class="cmp"><thead><tr><th scope="col">${esc(st.diff.a[0])}</th><th scope="col">${esc(st.diff.b[0])}</th></tr></thead><tbody><tr>${[st.diff.a,st.diff.b].map(([,v,...src])=>`<td>${esc(v)}<div>${badges(src)}</div></td>`).join("")}</tr></tbody></table><p class="do-this">${esc(st.diff.n)}</p>`:"";
 const N=st.tnm?`${h3("TNM 9.1 (UICC-9.1.2027): wat is nieuw, en wat zegt ESGAR 2026?")}<table class="cmp"><thead><tr><th scope="col">Nieuw in TNM 9.1</th><th scope="col">ESGAR 2026 (leidend)</th></tr></thead><tbody>${st.tnm.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[2]==="x"?`<b>${esc(r[1])}</b>`:esc(r[1])}</td></tr>`).join("")}</tbody></table><p class="note">Volg ESGAR; benoem TNM 9.1 waar het afwijkt.${badges(["tnm","esgar1"])}</p>`:"";
 const O=st.outcome?`<h3>${esc(st.outcome.h)}</h3>${cats(st.outcome.tiles)}<p class="note">${badges([st.outcome.src])}</p>`:"";
 const L=st.do?h3("Zo beoordeel je")+doList(st.do):"";
 const P=st.rep?`${h3(st.repH)}<ul class="rep">${st.rep.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
 const W=st.warn?`<div class="warn">${h3(st.warnH||"Let op")}<ul>${st.warn.map(([t,...src])=>`<li><div>${esc(t)}</div>${source(src)}</li>`).join("")}</ul></div>`:"";
 const I=refTable("Achtergrond",st.info)+refTable(st.extraH,st.extra);
 const body=st.rep?[P,T,N]:[L,T,O,st.diffLast?"":D,W,st.diffLast?D:"",I];
 return`<h1>${esc(st.t)}</h1>${st.seq?`<p class="seq">${st.seq.map(x=>`<span>${esc(x)}</span>`).join("")}</p>`:""}${st.one?`<p class="one">${esc(st.one)}</p>`:""}${body.join("")}`}

/* beeldvak */
function box(st){
 const ids=st.figs,k=Math.min(Math.max(S.img,0),ids.length-1),id=ids[k],many=ids.length>1;
 const nav=many?`<div class="nav"><button class="navimg p" data-img="${k-1}" aria-label="Vorig beeld">${PREV}</button><span>${k+1} / ${ids.length}</span><button class="navimg n" data-img="${k+1}" aria-label="Volgend beeld">${NEXT}</button></div>`:"";
 const main=id==="refs"?`<div class="refs" tabindex="0"><h2>Bronnen</h2><ol>${Object.values(SRC).map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.full)}</a></li>`).join("")}</ol></div><div class="cap"><div></div>${nav}</div>`
  :`<div class="stage"><button class="view" data-zoom aria-label="Vergroot: ${esc(FIGS[id][0])}"><img src="${FIG[id]}" alt="${esc(FIGS[id][0])}"></button></div>
 <div class="cap"><div><b>${esc(FIGS[id][0])}</b><p>${esc(FIGS[id][1])}${badges(FIGS[id].slice(2))}</p></div>${nav}</div>`;
 return main+(many?`<div class="film" role="group" aria-label="Beelden bij deze stap">${ids.map((d,j)=>`<button data-img="${j}" aria-current="${j===k}" aria-label="${d==="refs"?"Bronnen":esc(FIGS[d][0])}">${d==="refs"?"<span>Bronnen</span>":`<img src="${FIG[d]}" alt="">`}</button>`).join("")}</div>`:"<div></div>")}

function top(){return`<header class="top"><div class="brand">MRI rectumcarcinoom</div>${S.tr?`<div class="seg" role="group" aria-label="Kies traject">${Object.keys(TR).map(k=>`<button data-tr="${k}" aria-pressed="${S.tr===k}">${k==="p"?"Primaire staging":"Restaging"}</button>`).join("")}</div>`:""}<div class="keys">${S.tr?`Stap <kbd>←</kbd> <kbd>→</kbd> &emsp;Beeld <kbd>,</kbd> <kbd>.</kbd>`:`Kies met <kbd>1</kbd> of <kbd>2</kbd>`}</div></header>`}

function render(focus){
 const app=$("app");save();
 if(!S.tr){
  app.innerHTML=top()+`<main class="start" id="main" tabindex="-1"><div class="tracks">${Object.values(TR).map((v,j)=>`<button class="track" data-tr="${Object.keys(TR)[j]}"><span class="pic"><img src="${FIG[v.pic]}" alt="${esc(FIGS[v.pic][0])}"></span><div class="in"><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p></div><ol>${v.steps.map(s=>`<li>${esc(s.t)}</li>`).join("")}</ol><div class="act"><span class="go">Begin met ${esc(v.steps[0].t.toLowerCase())} ${ARROW}</span></div></button>`).join("")}</div>
  <p class="srcline">ESGAR 2026 is leidend. Waar de CRC-richtlijn of TNM 9.1 afwijkt, staat dat erbij. Verder gebruikt: de RadReference-kaart van Jip Prince, radiologyassistant.nl en open-access beelden (CC BY). Beelden hierboven: ${Object.values(TR).map(v=>FIGS[v.pic].slice(2,3).map(k=>esc(SRC[k].label)).join(", ")).join("; ")}. Bijgewerkt op ${VERSION}.</p></main>`;
 }else{
  const steps=TR[S.tr].steps,d=S.done,n=steps.length,i=S.cur,st=steps[i];
  app.innerHTML=top()+`<nav class="strip" aria-label="Stappen">${steps.map((s,j)=>`<button class="${j===i?"cur":""} ${d[s.id]?"done":""}" data-go="${j}" ${j===i?`aria-current="step"`:""} aria-label="Stap ${j+1}: ${esc(s.t)}${d[s.id]?" (beoordeeld)":""}"><b>${d[s.id]&&j!==i?CHECK:j+1}</b><span>${esc(s.t)}</span></button>`).join("")}</nav>
 <div class="work"><main class="sheet" id="main" tabindex="-1">${sheet(st,i)}</main><section class="box" aria-label="Voorbeeldbeelden">${box(st)}</section></div>
 <footer class="foot">${i?`<button class="btn" data-prev>Vorige</button>`:""}<button class="btn" data-home>Nieuwe casus</button><span class="pos">Stap ${i+1} van ${n}</span>${i===n-1?`<button class="go" data-home>Klaar, terug naar start</button>`:`<button class="go" data-next>Beoordeeld ${ARROW}</button>`}</footer>`;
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
 lb.innerHTML=`<img class="big" src="${FIG[id]}" alt="${esc(FIGS[id][0])}"><button class="navimg p" data-lb="-1" aria-label="Vorig beeld">${PREV}</button><button class="navimg n" data-lb="1" aria-label="Volgend beeld">${NEXT}</button><button class="navimg x" aria-label="Sluiten" autofocus>${CLOSE}</button>`;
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
