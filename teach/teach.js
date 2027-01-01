/* 共用：引用、目錄、程度切換、題目。內容在 us.js／mri.js 的 PAGE。引用寫 [[PMID PMID]]，編者整理寫 [[x]]。 */
(()=>{
const $=s=>document.querySelector(s),E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS={get(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const order=[];const num=k=>{let i=order.indexOf(k);if(i<0){order.push(k);i=order.length-1}return i+1};
const cite=h=>String(h).replace(/\s*\[\[([^\]]+)\]\]/g,(m,s)=>{const a=s.trim().split(/\s+/);return"<sup>"+a.filter(k=>k!=="x").map(k=>{if(!REFS[k]){console.error("missing ref",k)}return`<button type="button" class="rf" data-r="${k}" aria-label="文獻 ${num(k)}">${num(k)}</button>`}).join(",")+"</sup>"+(a.includes("x")?'<sup class="x" title="編者整理，無直接文獻">編</sup>':"")});
const LV={f:"Fellow 進階",v:"年輕 VS 臨床決策"};
const block=b=>{ if(typeof b==="string")return cite(b);
 if(b.f||b.v){const k=b.f?"f":"v";return`<div class="L ${k}"><em>${LV[k]}</em>${cite(b[k])}</div>`}
 if(b.th)return`<div class="tw"><table class="cd"><thead><tr>${b.th.map(x=>`<th>${cite(x)}</th>`).join("")}</tr></thead><tbody>${b.tr.map(r=>`<tr>${r.map((c,i)=>`<td data-h="${E(b.th[i])}">${cite(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
 if(b.lab)return`<div class="lab" data-lab="${b.lab}"></div>`;
 if(b.quiz)return b.quiz.map((q,i)=>`<div class="q" data-q="${i}"><div class="h">第 ${i+1} 題　${cite(q.h)}</div><div class="two"><div>${q.im?`<div class="${q.im.length>1?"im":""}">${q.im.map((m,j)=>`<figure style="margin:0"><canvas data-i="${i}" data-j="${j}" width="300" height="${PAGE.mod==="us"?240:260}"></canvas><figcaption class="cap">${E(m.c)}</figcaption></figure>`).join("")}</div>`:""}</div><div><p style="margin-top:0">${cite(q.s)}</p><div class="op">${q.o.map((o,j)=>`<button type="button" data-o="${j}">${E(o)}</button>`).join("")}</div><div class="ex" hidden>${cite(q.x)}</div></div></div></div>`).join("");
 return""};
const labRefs=JSON.stringify(Object.values(PAGE.labs).map(l=>l.refs||[]));let g="",toc="",jump="";
$("#m").insertAdjacentHTML("beforeend",PAGE.ch.map(c=>{if(c.g){toc+=(`<b>${c.g}</b>`);jump+=(g?"</optgroup>":"")+`<optgroup label="${c.g}">`;g=c.g}toc+=`<a href="#${c.id}">${c.t}</a>`;jump+=`<option value="${c.id}">${c.t}</option>`;return`<section class="ch" id="${c.id}"><h2>${c.t}</h2>${c.b.map(block).join("")}</section>`}).join(""));
JSON.parse(labRefs).flat().forEach(num);
$("#m").insertAdjacentHTML("beforeend",`<section class="ch" id="refs"><h2>參考文獻</h2><p class="sm">「全文」與「摘要」是撰寫時實際讀到的範圍。標「編」的句子是編者整理的操作經驗或說明，沒有直接文獻。</p><ol class="refs">${order.map(k=>{const r=REFS[k];return`<li id="r-${k}"><a href="${r.u||"https://pubmed.ncbi.nlm.nih.gov/"+k+"/"}" target="_blank" rel="noopener">${E(r.t)}</a> ${E(r.s)}${r.lv?`（${r.lv}）`:""}</li>`}).join("")}</ol></section>`);
$("#toc").innerHTML=toc+'<b>其他</b><a href="#refs">參考文獻</a>';$("#jump").innerHTML=jump+'</optgroup><option value="refs">參考文獻</option>';
$("#jump").onchange=e=>{location.hash="#"+e.target.value};
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;document.querySelectorAll("#toc a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+id));$("#jump").value=id}})},{rootMargin:"-70px 0px -75% 0px"});document.querySelectorAll("section.ch").forEach(s=>io.observe(s));
addEventListener("scroll",()=>{if(scrollY<120)document.querySelectorAll("#toc a").forEach((a,i)=>a.classList.toggle("on",!i))},{passive:true});
/* 點引用編號：在原處跳出文獻，不離開正在讀的位置 */
const pop=document.createElement("div");pop.id="cp";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","參考文獻");document.body.append(pop);let from=null;
const shut=f=>{if(pop.hidden)return;pop.hidden=true;if(f)from?.focus({preventScroll:true});from=null};
const open=(el,h)=>{from=el;pop.innerHTML=`<div>${h}</div><button type="button" class="btn">關閉</button>`;pop.hidden=false;pop.scrollTop=0;
 if(innerWidth>700){const r=el.getBoundingClientRect(),w=pop.offsetWidth,t=pop.offsetHeight;pop.style.left=Math.max(12,Math.min(r.left-20,innerWidth-w-12))+"px";pop.style.top=(r.bottom+t+14<innerHeight?r.bottom+8:Math.max(12,r.top-t-8))+"px"}else pop.style.left=pop.style.top="";
 pop.querySelector("button").focus({preventScroll:true})};
addEventListener("click",e=>{const a=e.target.closest("button.rf"),x=e.target.closest("sup.x");
 if(a){e.preventDefault();if(from===a)return shut();const s=a.closest("sup");open(a,[...s.querySelectorAll(".rf")].map(l=>{const k=l.dataset.r,r=REFS[k];return`<p><b>${l.textContent}</b> ${E(r.t)}<br><span>${E(r.s)}${r.lv?`（${r.lv}）`:""}</span><br><a href="${r.u||"https://pubmed.ncbi.nlm.nih.gov/"+k+"/"}" target="_blank" rel="noopener">${r.u?"開啟原文網站":"開啟 PubMed"} ↗</a></p>`}).join(""))}
 else if(x)open(x,"<p><b>編</b> 編者整理的操作經驗或說明，沒有直接文獻。</p>");
 else if(!pop.hidden&&(e.target.closest("#cp button")||!e.target.closest("#cp")))shut(!!e.target.closest("#cp button"))});
addEventListener("keydown",e=>{if(e.key==="Escape")shut(1)});if(innerWidth>700)addEventListener("scroll",()=>shut(),{passive:true});
/* 程度 */
const setLv=v=>{document.body.dataset.lv=v;LS.set("bb_tlv",v);document.querySelectorAll("#lv button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v))};
$("#lv").innerHTML=[["r","Resident"],["f","Fellow"],["v","年輕 VS"]].map(([k,l])=>`<button type="button" data-v="${k}">${l}</button>`).join("");
$("#lv").onclick=e=>{const b=e.target.closest("button");if(b)setLv(b.dataset.v)};setLv(LS.get("bb_tlv","v"));
/* 深色 */
$("#th").onclick=()=>{const d=document.documentElement.classList.toggle("dk");LS.set("bb_theme",d?"dark":"light");$("#th").textContent=d?"淺色":"深色"};$("#th").textContent=document.documentElement.classList.contains("dk")?"淺色":"深色";
/* 影像很花計算時間：先出文字，捲到附近才畫，一次只畫一張 */
const jobs=new Map(),queue=[];let busy=0;
const pump=()=>{const f=queue.shift();if(!f){busy=0;return}busy=1;f();setTimeout(pump,0)};
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);queue.push(jobs.get(e.target));if(!busy){busy=1;requestAnimationFrame(()=>setTimeout(pump,0))}}}),{rootMargin:"700px 0px"});
const lazy=(el,f)=>{jobs.set(el,f);near.observe(el)};
/* 題目 */
const Q=PAGE.ch.flatMap(c=>c.b).find(b=>b&&b.quiz)?.quiz||[];let right=0,done=0;
document.querySelectorAll(".q").forEach(el=>{const q=Q[+el.dataset.q];el.querySelectorAll("canvas").forEach(c=>{const m=q.im[+c.dataset.j];lazy(c,()=>SIM[PAGE.mod](c,m))});
 el.querySelector(".op").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const k=+b.dataset.o;el.querySelectorAll(".op button").forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add("y")});if(k!==q.a)b.classList.add("n");else right++;done++;const x=el.querySelector(".ex");x.hidden=false;x.insertAdjacentHTML("afterbegin",`<b class="${k===q.a?"ok":"bad"}">${k===q.a?"答對了。":"正確答案是「"+E(q.o[q.a])+"」。"}</b> `);if(done===Q.length)$("#score").textContent=`完成 ${Q.length} 題，答對 ${right} 題。`}});
/* 互動 */
const UI={sel:(k,l,o,v)=>`<label>${l}<select data-k="${k}">${o.map(([a,b])=>`<option value="${a}"${a===v?" selected":""}>${b}</option>`).join("")}</select></label>`,rng:(k,l,a,b,s,v)=>`<label><span>${l} <output data-o="${k}"></output></span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`,chk:(k,l,v)=>`<label class="ck"><input type="checkbox" data-k="${k}"${v?" checked":""}>${l}</label>`};
document.querySelectorAll("[data-lab]").forEach(el=>{const L=PAGE.labs[el.dataset.lab];el.innerHTML=`<h3>${L.t}</h3><p>${L.d}</p>${L.pre?`<div class="pre">${L.pre.map((p,i)=>`<button type="button" data-p="${i}">${p[0]}</button>`).join("")}</div>`:""}<div class="lg"><div class="vw">${L.view}</div><div class="ct">${L.ct(UI)}</div></div><div class="out" aria-live="polite"></div>`;
 el.querySelectorAll("canvas").forEach(c=>{c.width=PAGE.mod==="us"?400:300;c.height=PAGE.mod==="us"?320:260});const rd=()=>{const s={};el.querySelectorAll("[data-k]").forEach(i=>s[i.dataset.k]=i.type==="checkbox"?i.checked:i.type==="range"?+i.value:i.value);return s};let f=0;
 const go=()=>{f=0;const s=rd();const r=L.run(el,s)||{};el.querySelectorAll("[data-o]").forEach(o=>o.textContent=(L.fmt?.[o.dataset.o]||(v=>v))(s[o.dataset.o],s));el.querySelector(".out").innerHTML=cite(r.out||"")};
 const q=()=>{if(!f)f=requestAnimationFrame(go)};el.querySelector(".ct").addEventListener("input",q);
 el.querySelector(".pre")?.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const p=L.pre[+b.dataset.p][1];for(const k in p){const i=el.querySelector(`[data-k="${k}"]`);if(i)i.type==="checkbox"?i.checked=p[k]:i.value=p[k]}go()});lazy(el,go)});
if(location.hash)setTimeout(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView(),60);
})();
