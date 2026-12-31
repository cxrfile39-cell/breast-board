/* 示意影像：全部由程式計算，不是病人影像。US＝灰階超音波，MR＝乳房 MRI。 */
const SIM=(()=>{
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.2832*r());
/* 常態亂數表：只算一次，每列從隨機位置取用，比逐點計算快很多 */
let GT=null;const gtab=()=>{if(!GT){GT=new Float32Array(131072);const r=rng(4711);for(let i=0;i<131072;i++)GT[i]=gauss(r)}return GT};
const cl=(v,a,b)=>v<a?a:v>b?b:v, ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* 平滑亂數場 */
function field(seed,n=24){const r=rng(seed),g=[];for(let i=0;i<n*n;i++)g.push(r());return(x,y)=>{x=((x%n)+n)%n;y=((y%n)+n)%n;const i=x|0,j=y|0,fx=ss(0,1,x-i),fy=ss(0,1,y-j),i2=(i+1)%n,j2=(j+1)%n;return(g[j*n+i]*(1-fx)+g[j*n+i2]*fx)*(1-fy)+(g[j2*n+i]*(1-fx)+g[j2*n+i2]*fx)*fy}}
/* 兩層、轉角度的平滑場，避免格狀感 */
const soft2=(n,f)=>(x,y)=>{const u=(x*.82+y*.57)*f,v=(y*.82-x*.57)*f;return cl((n(u,v)*.62+n(u*2.1+7,v*2.1+3)*.38-.5)*1.5+.5,0,1)};
/* 病灶輪廓：回傳正規化距離，<1 在內 */
function shapeFn(o){const a=o.a,b=o.b,s=o.shape,m=o.margin;
 return(x,y)=>{const u=(x-o.cx)/a,v=(y-o.cy)/b,t=Math.atan2(v,u);let R=1;
  if(s==="irregular")R=1+.17*Math.sin(3*t+.6)+.13*Math.sin(5*t+2)+.07*Math.sin(8*t);
  if(s==="lobulated")R=1+.08*Math.cos(3*t+.4);
  if(m==="angular")R*=1+.16*(2*Math.abs(((t/6.2832*7+9)%1)-.5)*2-1);
  if(m==="spiculated"){let k=((t/6.2832*13+19)%1)-.5;R*=1+.85*Math.exp(-k*k*90)*(0.7+.3*Math.sin(t*4+1))}
  return Math.sqrt(u*u+v*v)/R}}
/* ---------- 超音波 ---------- */
function us(cv,o){
 o=Object.assign({W:400,H:320,mm:40,dep:36,freq:12,focus:14,gain:0,dr:62,harm:true,comp:true,seed:7,scene:"mass",cx:20,cy:15,a:6.5,b:4.2,shape:"oval",margin:"circumscribed",echo:"hypo",post:"none"},o);
 const W=o.W,H=o.H,N=W*H,E=new Float32Array(N),n1=field(o.seed),n2=field(o.seed+5),sf=shapeFn(o);
 const sx=o.mm/W,sy=o.dep/H,f1=x=>7.2+1.1*Math.sin(x*.21+o.seed)+.6*Math.sin(x*.47+1),f2=x=>25+1.1*Math.sin(x*.27+2),pe=x=>28.5+.5*Math.sin(x*.2),pl=x=>33.5+.6*Math.sin(x*.16+1);
 const soft=o.margin==="indistinct"?.42:.07, EV={anechoic:.0008,comp:.022,hypo:.045,iso:.15,hyper:1.1};
 const post=new Float32Array(W).fill(1);
 for(let i=0;i<W;i++){const x=i*sx;
  for(let j=0;j<H;j++){const y=j*sy;let e;const nz=n1(x*.9,y*1.4),nb=n2(x*.35,y*.8);
   if(y<.35)e=1.4;else if(y<1.7)e=.75+.3*nz;else if(y<f1(x)){e=.13+.07*nz;const k=Math.abs(((x+.5*Math.sin(y*.9)+y*.35)/6.5+9)%1-.5);if(k<.03)e=.75}
   else if(y<f2(x)){e=.55+.42*nz;if(nb>.66)e*=.42;if(Math.abs(y-f1(x))<.25)e=1.1}
   else if(y<pe(x)){e=.13+.05*nz}
   else if(y<pl(x)){e=.17+.2*(Math.sin(y*6+x*.25)>.72?1:.15);if(Math.abs(y-pe(x))<.25)e=.9}
   else{e=Math.abs(y-pl(x))<.45?2.4:.02+.03*nz}
   const L=o.scene;
   if(L==="mass"||L==="debris"||L==="mixed"){let d=sf(x,y),w=1-ss(1-soft,1+soft,d);
     let ev=EV[o.echo]??.05;
     if(L==="debris")ev=y>o.cy+o.b*.25?.12:.001;
     if(L==="mixed"){const q=Math.hypot((x-o.cx-o.a*.42)/(o.a*.42),(y-o.cy-o.b*.3)/(o.b*.55));ev=q<1?.1:.001;if(d>.86&&d<1.02&&x>o.cx)ev=.22}
     if(o.echo==="hypo"&&L==="mass"&&o.shape==="irregular")ev*=.55+.9*nz;
     if(o.echo==="anechoic"&&L==="mass"&&!o.harm&&y<o.cy-o.b*.25)ev+=.035*(Math.sin(y*7)>.1?1:.15);
     e=e*(1-w)+ev*w;
     if(o.margin==="circumscribed"&&Math.abs(d-1.04)<.05)e=.95;
     if(o.halo&&d>1.02&&d<1.5)e=Math.max(e,.9*(1-ss(1.2,1.5,d)));
     if(y>o.cy+o.b*.7&&d>1){const u=Math.abs(x-o.cx)/(o.a*.86);if(u<1){const g=1-ss(.7,1,u),am=o.comp?.72:1;if(o.post==="enh")e*=1+1.9*g*am;if(o.post==="shadow")e*=1-.93*g*am}}
   }
   if(L==="cluster"){for(const[qx,qy,qr]of[[-3,0,1.6],[-1,-1.3,1.4],[1,-.4,1.7],[3,.2,1.4],[-1.4,1.3,1.3],[1.4,1.7,1.2]]){const d=Math.hypot(x-o.cx-qx,(y-o.cy-qy)*1.1)/qr;if(d<1)e=.001;else if(d<1.15)e=.6}}
   if(L==="nonmass"){const v=Math.abs(y-o.cy)/(1.2+.27*Math.max(0,x-6))+.5*(n2(x*.5+9,y*.7)-.5),u=ss(6,11,x)*(1-ss(27,34,x+4*(n1(3,y*.6)-.5)));if(u>0&&y>f1(x)&&y<f2(x)){const w=u*(1-ss(.65,1.1,v)),q=n2(x*.9+3,y*1.5);e*=1-w*(q>.34?.9:.45);if(o.calc&&w>.6&&n1(x*3.1,y*3.3)>.965)e=4}}
   if(L==="duct"){const c=o.cy+1.2*Math.sin(x*.2),d=Math.abs(y-c)/1.5;if(x>6&&x<34){if(d<1){e=.001;const q=Math.hypot((x-22)/3.2,(y-c-.35)/1.15);if(q<1)e=.12}else if(d<1.18)e=1.1}}
   if(L==="distort"){const dx=x-o.cx,dy=y-o.cy,r=Math.hypot(dx,dy),t=Math.atan2(dy,dx);if(r<11){const k=Math.abs(((t/6.2832*15+20)%1)-.5);const w=1-ss(6,11,r);e=e*(1-w)+w*(k<.12?1:.16)}if(dy>1&&Math.abs(dx)<2.6)e*=.35}
   if(L==="fatlob"){const d=Math.hypot((x-o.cx)/7,(y-o.cy)/3.4);if(d<1)e=.13+.07*nz;else if(d<1.06)e=.95}
   if(L==="node"){const d=Math.hypot((x-o.cx)/9,(y-o.cy)/5.2),ct=(o.cortex||2)/5.2,hil=o.hilum!==false&&d<1-ct;if(y>f1(x)-3)e=Math.max(.15,e*.45);if(d<1)e=hil?.8+.3*nz:.05;else if(d<1.05)e=.9;if(o.bulge){const q=Math.hypot(x-o.cx-4,y-o.cy+4.3)/2.6;if(q<1&&!(d<.75))e=.05}}
   if(o.deep){const d=Math.hypot((x-31)/3.6,(y-25.5)/2.9)/(1+.12*Math.sin(3*Math.atan2(y-25.5,x-31)+1)),w=1-ss(.85,1.15,d);e=e*(1-w)+.035*w}
   E[j*W+i]=Math.max(e,.0008)}}
 /* 斑點、解析度、衰減、壓縮 */
 const reps=o.comp?4:1,mag=new Float32Array(N),R=rng(o.seed*31+3),re=new Float32Array(N),tmp=new Float32Array(N),acc=new Float32Array(N);
 const ax=cl(16/o.freq,.8,4),G=gtab();
 for(let k=0;k<reps;k++){acc.fill(0);
  for(let c=0;c<2;c++){for(let j=0;j<H;j++){const of=R()*131071|0,p=j*W;for(let i=0;i<W;i++)re[p+i]=G[(of+i)&131071]*E[p+i]}
   for(let j=0;j<H;j++){const y=j*sy,w=cl(1.1*(12/o.freq)*(1+.17*Math.abs(y-o.focus)),.8,14),h=Math.max(1,Math.round(w));let s=0,p=j*W;for(let i=-h;i<W;i++){if(i+h<W)s+=re[p+i+h];if(i-h-1>=0)s-=re[p+i-h-1];if(i>=0)tmp[p+i]=s/Math.sqrt(2*h+1)}}
   const h=Math.max(1,Math.round(ax));for(let i=0;i<W;i++){let s=0;for(let j=-h;j<H;j++){if(j+h<H)s+=tmp[(j+h)*W+i];if(j-h-1>=0)s-=tmp[(j-h-1)*W+i];if(j>=0){const v=s/Math.sqrt(2*h+1);acc[j*W+i]+=v*v}}}}
  for(let q=0;q<N;q++)mag[q]+=Math.sqrt(acc[q])/reps}
 cv.width=W;cv.height=H;const g=cv.getContext("2d"),im=g.createImageData(W,H),noise=o.harm?.0016:.009;
 for(let j=0;j<H;j++){const y=j*sy,at=-.105*Math.max(0,o.freq-9)*Math.max(0,y-13)*.75,att=Math.pow(10,at/20),ns=noise*(1+y*.03);for(let i=0;i<W;i++){const q=j*W+i;let m=mag[q]*att;m=Math.sqrt(m*m+ns*ns);let v=(20*Math.log10(m+1e-5)+o.gain+3+o.dr*.63)/o.dr;v=cl(v,0,1);const p=q*4;im.data[p]=im.data[p+1]=im.data[p+2]=v*245;im.data[p+3]=255}}
 g.putImageData(im,0,0);
 if(o.foc){g.fillStyle="#ffd34d";const y=o.focus/sy;g.beginPath();g.moveTo(W-3,y-6);g.lineTo(W-13,y);g.lineTo(W-3,y+6);g.fill()}
 if(o.lab){g.font="600 13px sans-serif";g.textAlign="right";for(const[t,y]of o.lab){g.fillStyle="rgba(0,0,0,.6)";const w=g.measureText(t).width;g.fillRect(W-w-14,y/sy-10,w+10,19);g.fillStyle="#ffe08a";g.fillText(t,W-9,y/sy+4)}}
}
/* ---------- MRI：軸狀切面，前方朝上 ---------- */
const CURVE={persistent:[0,55,78,92,104,114,122],plateau:[0,108,122,124,123,123,122],washout:[0,150,158,140,126,115,106],none:[0,0,0,0,0,0,0]};
const BPE={minimal:[0,4,7,9,11,12,13],mild:[0,12,20,26,31,34,36],moderate:[0,26,42,54,62,68,72],marked:[0,44,70,88,100,108,112]};
const at=(c,t)=>{const i=Math.min(5,Math.floor(t));return c[i]+(c[i+1]-c[i])*(t-i)};
function mr(cv,o){
 o=Object.assign({W:300,H:260,kind:"sub",t:1.5,type:"mass",cx:165,cy:122,a:24,b:20,shape:"oval",margin:"circumscribed",internal:"homogeneous",curve:"persistent",bpe:"mild",t2:"iso",adc:1.6,edema:false,seed:11,dist:"segmental"},o);
 const W=o.W,H=o.H,g=cv.getContext("2d");cv.width=W;cv.height=H;const im=g.createImageData(W,H),n1=field(o.seed),n2=field(o.seed+3,32),R=rng(o.seed+77),A=soft2(n1,.075),B=soft2(n2,.11),sf=shapeFn(o),cu=CURVE[o.curve],bp=BPE[o.bpe];
 const lesion=(x,y)=>{ /* 回傳 {w:佔比, k:強化倍率(隨時間)} */
  if(o.type==="none")return null;
  if(o.type==="mass"||o.type==="cyst"){const d=sf(x,y),soft=o.margin==="indistinct"?.3:.06,w=1-ss(1-soft,1+soft,d);if(w<=0)return null;let k=1;
   if(o.type==="cyst"){k=d>.82?1.15:0}
   else if(o.internal==="heterogeneous")k=.3+1.25*soft2(n2,.15)(x,y);
   else if(o.internal==="rim"){const z=.18+.13*Math.max(0,o.t-1);k=d>.62?1.12:cl(z,.1,.75)}
   else if(o.internal==="septa"){k=(Math.abs(((x+y*.4)/15+20)%1-.5)<.055||Math.abs(((y-x*.25)/17+20)%1-.5)<.05)?.12:1}
   else if(o.internal==="centrifugal"){k=d<.3+.16*o.t?1:.14}
   return{w,k,d}}
  /* NME */
  const dx=x-150,dy=y-60;let inn=false;
  if(o.dist==="segmental"){const ang=Math.atan2(dx,dy),r=Math.hypot(dx,dy);inn=r>16+6*B(x,y)&&r<104+14*(A(x,y)-.5)&&Math.abs(ang-.36)<.17+.12*A(x*1.6,y*1.6)}
  if(o.dist==="linear"){inn=Math.abs(dx-(dy*.42+5*Math.sin(dy*.07)))<3.4&&dy>12&&dy<104}
  if(o.dist==="focal"){inn=Math.hypot((x-172)/17,(y-128)/13)+1.1*(A(x*2.4,y*2.4)-.5)<.95}
  if(o.dist==="regional"){inn=Math.hypot((x-178)/44,(y-130)/40)+1.3*(A(x*1.3,y*1.3)-.5)<.9}
  if(!inn)return null;
  const q=soft2(n2,.17)(x,y);let k=1;
  if(o.internal==="clumped")k=.12+1.15*ss(.38,.52,q);
  if(o.internal==="clustered"){const gx=((x+5*Math.sin(y*.12))%13+13)%13-6.5,gy=((y+4*Math.sin(x*.1))%13+13)%13-6.5,r=Math.hypot(gx,gy);k=r>3&&r<5.8?1.25:.22}
  if(o.internal==="heterogeneous")k=.3+1.1*q;if(o.internal==="homogeneous")k=.62+.3*A(x*1.5,y*1.5);
  return{w:1,k,d:.5}};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=(x-150)/118,chest=196+10*Math.cos(u*2.2),top=30+150*Math.pow(Math.abs(u),2.4),nip=Math.hypot((x-150)/9,(y-30)/8)<1,inB=(y>top&&Math.abs(u)<1.05)||nip;
  let v=0,fat=0,fgt=0,mus=0;
  if(inB&&y<chest){const c=1-ss(.7,1.12,Math.hypot((x-150)/78,(y-118)/82)+.6*(A(x,y)-.5));fgt=y>36?c:0;fat=1-fgt}
  else if(y>=chest&&y<chest+26){mus=1}else if(y>=chest+26&&y<H){mus=.35}
  const skin=inB&&y<chest&&y-top<3.4,les=lesion(x,y),vess=inB&&y<chest&&Math.abs(y-(172+9*Math.sin(x*.05)-.0022*(x-150)*(x-150)))<1.1&&x>172;
  if(o.kind==="sub"){const f=.3+1.4*B(x,y);v=fgt*at(bp,o.t)*f*.95+mus*18+(skin?14:0)+(nip?60*Math.min(1,o.t):0)+(vess?85*Math.min(1,o.t):0);if(les)v=v*(1-les.w)+les.w*(les.k*at(cu,o.t))}
  else if(o.kind==="t1"){v=fat*62+fgt*66+mus*60+(skin?8:0);if(les)v=v*(1-les.w)+les.w*(o.type==="cyst"?30:62)}
  else if(o.kind==="t2"){v=fat*20+fgt*(56+38*B(x,y))+mus*34+(skin?20:0)+(nip?50:0);if(les){const m={high:185,iso:80,low:44,cyst:215}[o.type==="cyst"?"cyst":o.t2];let z=m;if(o.internal==="septa"&&les.k<.2)z=40;v=v*(1-les.w)+les.w*z}
    if(o.edema&&!les&&inB&&y<chest){const d=o.type==="mass"?sf(x,y):2;const e=(1-ss(1,2.1,d))*.9+(y>chest-9&&Math.abs(x-o.cx)<48?.8:0);v+=e*110*(.6+.6*n1(x*.2,y*.2))}}
  else if(o.kind==="adc"){v=inB&&y<chest?fgt*(112+42*B(x,y))+fat*14:mus*70;if(les&&o.type!=="none")v=v*(1-les.w)+les.w*(o.type==="cyst"?200:o.adc*62)}
  else if(o.kind==="dwi"){v=fgt*36+mus*24+fat*5;if(les)v=v*(1-les.w)+les.w*(o.type==="cyst"?48:cl(235-o.adc*105,25,200))}
  v+=(R()+R()-1)*(o.kind==="adc"?13:9);v=cl(v*(o.kind==="sub"?1.45:1.18),0,255);const p=(y*W+x)*4;im.data[p]=im.data[p+1]=im.data[p+2]=v;im.data[p+3]=255}
 g.putImageData(im,0,0)}
function curveSVG(cu,bp,t){const X=m=>44+m*42,Y=v=>150-v*.78,pt=c=>c.map((v,i)=>`${X(i)},${Y(v)}`).join(" ");
 return`<svg class="dg" viewBox="0 0 316 186" role="img" aria-label="訊號強度時間曲線"><rect x="${X(0)}" y="14" width="84" height="136" fill="var(--soft)"/><text x="${X(1)}" y="28" text-anchor="middle">early</text><text x="${X(4)}" y="28" text-anchor="middle">delayed</text><path d="M44 14V150H300" fill="none" stroke="var(--mut)"/><polyline points="${pt(BPE[bp])}" fill="none" stroke="var(--mut)" stroke-width="1.6" stroke-dasharray="5 4"/><polyline points="${pt(CURVE[cu])}" fill="none" stroke="var(--acc)" stroke-width="2.6"/><line x1="${X(t)}" x2="${X(t)}" y1="34" y2="150" stroke="var(--ink)"/>${[0,1,2,3,4,5,6].map(i=>`<text x="${X(i)}" y="167" text-anchor="middle">${i}</text>`).join("")}<text x="300" y="183" text-anchor="end">注射後分鐘</text><text x="38" y="${Y(100)+4}" text-anchor="end">100%</text></svg>`}
return{us,mr,curveSVG}})();
