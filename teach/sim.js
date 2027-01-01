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
/* ---------- 乳房攝影：胸壁在左，右側為乳頭 ---------- */
const MA={cc:{nx:218,ny:180},mlo:{nx:224,ny:232},ml:{nx:220,ny:225}};
/* 各投照的乳房右緣 x（<0 代表不在乳房內） */
const edge=(v,y)=>{if(v==="cc"){const u=(y-180)/168;return Math.abs(u)<1?214*Math.pow(1-u*u,.5):-1}
 const c=v==="mlo"?232:225,w=v==="mlo"?219:215;if(y>c){const u=(y-c)/118;return u<1?w*Math.pow(1-u*u,.5):(y<c+124?6:-1)}const k=y/c;return(v==="mlo"?104:58)+(w-(v==="mlo"?104:58))*Math.pow(Math.sin(k*1.5708),1.35)};
const AMT={a:.07,b:.34,c:.66,d:.93};
function mgField(o){ /* 回傳亮度陣列與工具 */
 const W=o.W,H=o.H,B=new Float32Array(W*H),n1=field(o.seed),n2=field(o.seed+4,32),n3=field(o.seed+9,40),A=MA[o.view],amt=AMT[o.dens],R=rng(o.seed+50);
 const L=5,lay=[];for(let i=0;i<L;i++)lay.push(field(o.seed*3+11*i+1,28));
 const pl=o.pec===undefined?252:o.pec; /* 胸大肌下緣高度 */
 const ten=(f,x,y)=>{const dx=A.nx+16-x,dy=y-A.ny,r=Math.sqrt(dx*dx+dy*dy),t=Math.atan2(dy,dx+8);return f(r*.032+3,t*7+9)*.55+f(x*.043+5,y*.05+2)*.3+f(x*.11,y*.12)*.15};
 for(let y=0;y<H;y++){const e=edge(o.view,y);if(e<0)continue;const px=o.view==="cc"?-1:(1-y/pl)*(o.view==="mlo"?112:52)*(1+.10*Math.sin(Math.min(1,y/pl)*3.14));
  for(let x=0;x<e+1&&x<W;x++){
   const dv=o.view==="cc"?168-Math.abs(y-180):(y>A.ny?118-(y-A.ny):999),d=Math.min(e-x,dv*.9+4),th=ss(-2,34,d);
   const cx=o.view==="cc"?104:o.view==="mlo"?112:108,cy=o.view==="cc"?172:o.view==="mlo"?182:184,rx=o.view==="cc"?106:100,ry=o.view==="cc"?118:112;
   const q=Math.hypot((x-cx)/rx,(y-cy)/ry)+.5*(n1(x*.03,y*.03)-.5),reg=(1-ss(.62,1.1,q))*ss(5,24,d);
   let T;if(o.slice===undefined){let s=0;for(let i=0;i<L;i++)s+=ten(lay[i],x,y);T=(s/L-.5)*2.1+.5}else{const k=ten(lay[o.slice],x,y),m=n1(x*.022+4,y*.022+1);T=((k*.68+m*.32)-.5)*1.5+.47}
   const g=ss(1-amt-.2,1-amt+.28,T);
   let v=.20+.05*n1(x*.05,y*.05);
   /* Cooper's ligament：脂肪裡的細線 */
   const ux=A.nx+30-x,uy=y-A.ny+9*(n1(x*.025,y*.02+9)-.5),ur=Math.sqrt(ux*ux+uy*uy),ut=Math.atan2(uy,ux)*1.9,rd=n3(ur*.016+2,ut*13+20),rd2=n2(ur*.03+6,ut*24+12),arc=1-Math.abs(2*n2(d*.07+2,y*.018+x*.006)-1);v+=.17*ss(.52,1,rd)*(.45+.8*n1(x*.04+5,y*.04))+.09*ss(.55,1,rd2)+.05*Math.pow(arc,12)*(1-reg*.6);
   v+=reg*g*(.34+.16*(o.dens==="d"?1:.7)+.10*(T-.5));
   if(px>0&&x<px){const m=ss(0,5,px-x);v=v*(1-m)+m*(.50+.06*n1(x*.05+y*.03,y*.02)+.05*(1-x/120))}
   v*=th*.93+.07;if(d<3.4&&d>.2)v=Math.max(v,.235);
   B[y*W+x]=v}}
 const inB=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&B[(y|0)*W+(x|0)]>0;
 const spot=(x,y,r,a,hx=1)=>{const k=Math.ceil(r*2.2);for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++){const X=Math.round(x)+i,Y=Math.round(y)+j;if(X<0||Y<0||X>=W||Y>=H)continue;const d=Math.hypot((X-x)/r,(Y-y)/(r*hx));B[Y*W+X]+=a*(1-ss(.55,1.35,d))}};
 const line=(p,w,a)=>{for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],n=Math.ceil(Math.hypot(x1-x0,y1-y0)/(w*.7));for(let k=0;k<n;k++)spot(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,w,a)}};
 /* 乳頭 */
 if(o.nip!==false)for(let y=-9;y<=9;y++)for(let x=-4;x<=13;x++){const d=Math.hypot((x-1)/12,y/8.5);if(d<1){const q=(A.ny+y)*W+A.nx+x-5;B[q]=Math.max(B[q],.30+.16*(1-d))}}
 else for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++){const d=Math.hypot(x/9,y/9);if(d<1)B[(A.ny+4+y)*W+A.nx-34+x]+=.16*(1-ss(.7,1,d))}
 /* 血管 */
 const vs=(y0,am)=>{const p=[];for(let x=4;x<150;x+=3)p.push([x,y0+am*Math.sin(x*.035)+x*.12]);return p};
 if(o.view==="cc")line(vs(258,7),1.3,.035);else line(vs(262,5),1.3,.035);
 return{B,W,H,spot,line,inB,R,n1,n2,A}}
function mgOut(cv,F,o){const{B,W,H}=F,R=rng(o.seed+5),g=cv.getContext("2d");cv.width=W;cv.height=H;const im=g.createImageData(W,H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=y*W+x,p=(y*W+(o.flip?W-1-x:x))*4;let v=B[q];if(v>0){v+=(R()-.5)*.035;v=cl((v-.10)/.86,0,1);v=255*Math.pow(v,.86)}im.data[p]=im.data[p+1]=im.data[p+2]=v;im.data[p+3]=255}
 g.putImageData(im,0,0);
 if(o.tag){g.font="600 15px sans-serif";g.fillStyle="#fff";g.textAlign=o.flip?"left":"right";g.fillText(o.tag,o.flip?8:W-8,20)}
 if(o.mark){g.strokeStyle="#ffd34d";g.lineWidth=2;for(const[x,y,r]of o.mark){g.beginPath();g.arc(o.flip?W-1-x:x,y,r,0,7);g.stroke()}}
 if(o.seg){g.strokeStyle="#ffd34d";g.fillStyle="#ffd34d";g.lineWidth=1.6;g.setLineDash([6,4]);for(const[x0,y0,x1,y1]of o.seg){g.beginPath();g.moveTo(o.flip?W-1-x0:x0,y0);g.lineTo(o.flip?W-1-x1:x1,y1);g.stroke()}g.setLineDash([])}}
function mg(cv,o){o=Object.assign({W:300,H:360,view:"cc",dens:"b",seed:5,find:[]},o);const F=mgField(o),{B,W,H,spot,line,R,n2}=F;
 for(const f of o.find){
  if(f.k==="mass"){const sf=shapeFn({cx:f.x,cy:f.y,a:f.a||15,b:f.b||f.a||12,shape:f.shape||"oval",margin:"circumscribed"}),a=f.a||15,soft=f.margin==="indistinct"?.55:f.margin==="obscured"?.1:.07,den={high:.42,equal:.24,low:.12,fat:-.13}[f.den||"equal"];
   for(let y=f.y-a*2.6|0;y<f.y+a*2.6;y++)for(let x=Math.max(0,f.x-a*2.6|0);x<f.x+a*2.6&&x<W;x++){const q=y*W+x;if(!(B[q]>0))continue;let d=sf(x,y),w=1-ss(1-soft,1+soft,d);if(f.margin==="obscured")w*=1-.8*ss(.0,.75,(x-f.x)/a*.8+.45*(n2(x*.09,y*.09)-.5)+.1);
     const hump=Math.sqrt(Math.max(0,1-d*d*.55));if(f.den==="fat"){B[q]+=w*(.02+(.16-B[q])*.75);if(Math.abs(d-1)<.1)B[q]+=.13}else B[q]=Math.max(B[q],B[q]*(1-w*.55)+w*(.22+den)*(.62+.5*hump)+w*.05*(n2(x*.13,y*.13)-.5))}
   if(f.margin==="spiculated")for(let i=0;i<26;i++){const t=i/26*6.283+R()*.26,r0=a*.7,r1=a*(1.55+R()*1.5),p=[];for(let k=0;k<=6;k++){const r=r0+(r1-r0)*k/6;p.push([f.x+r*Math.cos(t+.05*k*(R()-.5)),f.y+r*Math.sin(t+.03*k)*.95])}for(let k=1;k<p.length;k++)line([p[k-1],p[k]],1.15-.09*k,.075-.009*k)}
   if(f.node){for(let y=-9;y<9;y++)for(let x=-9;x<9;x++){const d=Math.hypot((x-3)/(a*.42),y/(a*.4));if(d<1){const q=(f.y+y)*W+f.x+x+1|0;B[q]-=.24*(1-ss(.6,1,d))}}}}
  if(f.k==="ad"){const C=new Float32Array(B),r0=f.r||40;for(let y=-r0;y<r0;y++)for(let x=-r0;x<r0;x++){const r=Math.hypot(x,y),X=f.x+x,Y=f.y+y;if(r>=r0||X<0||X>=W||Y<0||Y>=H||!(C[Y*W+X]>0))continue;const w=1-ss(r0*.45,r0,r),t=Math.atan2(y,x),k=Math.abs(((t/6.283*13+.17*Math.sin(t*3)+r*.006+20)%1)-.5),li=Math.exp(-k*k*210*(.25+r/22));B[Y*W+X]=C[Y*W+X]*(1-w*.38)+w*(.155+.30*li*(1-.35*r/r0))-(f.lucent&&r<7?.10*(1-r/7):0)+(f.lucent?0:.16*(1-ss(0,8,r)))}}
  if(f.k==="asym"){const a=f.a||24;for(let y=f.y-a*2|0;y<f.y+a*2;y++)for(let x=Math.max(0,f.x-a*2|0);x<f.x+a*2&&x<W;x++){const q=y*W+x;if(!(B[q]>0))continue;const d=Math.hypot((x-f.x)/a,(y-f.y)/(f.b||a*.75))+.8*(n2(x*.07,y*.07)-.5),w=1-ss(.45,1.15,d);B[q]+=w*(f.amp||.21)*(.55+.8*n2(x*.16+3,y*.16))}}
  if(f.k==="calc"){const n=f.n||14;for(let i=0;i<n;i++){let x,y;const u=R(),v=R();
    if(f.dist==="linear"){x=f.x+(u-.5)*58;y=f.y+(u-.5)*-16+(v-.5)*3}
    else if(f.dist==="segmental"){const r=18+u*92,t=(v-.5)*.5+(f.ang||.25);x=F.A.nx-14-r*Math.cos(t);y=F.A.ny-r*Math.sin(t)}
    else if(f.dist==="regional"){const r=Math.sqrt(u)*46,t=v*6.283;x=f.x+r*Math.cos(t)*1.1;y=f.y+r*Math.sin(t)}
    else if(f.dist==="diffuse"){x=20+u*170;y=70+v*215}
    else{const r=Math.sqrt(u)*9,t=v*6.283;x=f.x+r*Math.cos(t);y=f.y+r*Math.sin(t)}
    if(F.inB(x,y))spot(x,y,f.r||.85,f.amp||.34*(.7+.6*R()))}}
  if(f.k==="vasc"){for(const s of[-2.4,2.4])for(let x=8;x<135;x+=1.6){if(R()<.3)continue;const y=f.y+7*Math.sin(x*.035)+x*.12;spot(x,y+s,.8,.28)}}
  if(f.k==="pop")for(let i=0;i<16;i++){const t=R()*6.283,r=Math.sqrt(R())*(f.a||10);spot(f.x+r*Math.cos(t),f.y+r*Math.sin(t),2.2+R()*2,.42)}
  if(f.k==="clip")spot(f.x,f.y,2,1.2)}
 if(o.fold)for(let y=40;y<180;y++){const x=Math.round(96+30*Math.sin(y*.02));for(let k=0;k<7;k++)B[y*W+x+k]+=k<5?.16:-.05}
 mgOut(cv,F,o)}
/* 對比攝影的重組影像：背景組織大致被扣掉，只剩顯影 */
function rc(cv,o){o=Object.assign({W:300,H:360,view:"cc",seed:5,bpe:"minimal",find:[]},o);
 const{W,H}=o,B=new Float32Array(W*H),n1=field(o.seed),n2=field(o.seed+4,32),n3=field(o.seed+6,40),A=MA[o.view],R=rng(o.seed+50),bp={minimal:.02,mild:.085,moderate:.17,marked:.27}[o.bpe];
 for(let y=0;y<H;y++){const e=edge(o.view,y);if(e<0)continue;const px=o.view==="cc"?-1:(1-y/252)*112;
  for(let x=0;x<e+1&&x<W;x++){const dv=o.view==="cc"?168-Math.abs(y-180):(y>A.ny?118-(y-A.ny):999),d=Math.min(e-x,dv*.9+4),q=Math.hypot((x-106)/104,(y-(o.view==="cc"?172:184))/116)+.5*(n1(x*.03,y*.03)-.5),reg=(1-ss(.62,1.1,q))*ss(5,24,d);
   let v=.33+.035*(n1(x*.03,y*.03)-.5)+.03*(n2(x*.09,y*.09)-.5);
   v+=reg*bp*(.25+1.5*ss(.42,.72,n2(x*.085+y*.03,y*.095)))*(.6+.8*n3(x*.2,y*.2));
   v+=(o.halo?.2:.07)*(1-ss(0,o.halo?5:7,Math.abs(d-13)))-.05*(1-ss(0,6,d)); /* 邊緣光暈 */
   if(px>0&&x<px)v+=.05*(1-ss(0,6,px-x))+.02;
   if(o.ripple)v+=.05*Math.sin(y*1.15+x*.05)*ss(150,20,x);
   B[y*W+x]=v*(.55+.45*ss(-2,8,d))}}
 const spot=(x,y,r,a)=>{const k=Math.ceil(r*2);for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++){const q=(Math.round(y)+j)*W+Math.round(x)+i;if(B[q]>0)B[q]+=a*(1-ss(.5,1.3,Math.hypot(i,j)/r))}};
 for(let y=A.ny-8;y<A.ny+8;y++)for(let x=A.nx-4;x<A.nx+12;x++){const d=Math.hypot((x-A.nx-3)/10,(y-A.ny)/7.5);if(d<1)B[y*W+x]=Math.max(B[y*W+x],.34+.06*(1-d))}
 for(const f of o.find){const a=f.a||15,b=f.b||a;
  if(f.k==="enh"||f.k==="cyst"){const sf=shapeFn({cx:f.x,cy:f.y,a,b,shape:f.shape||"oval",margin:f.margin==="spiculated"?"spiculated":""}),soft=f.margin==="indistinct"?.4:.1,am={low:.14,moderate:.27,high:.48}[f.con||"high"];
   for(let y=f.y-a*2.4|0;y<f.y+a*2.4;y++)for(let x=Math.max(0,f.x-a*2.4|0);x<f.x+a*2.4&&x<W;x++){const q=y*W+x;if(!(B[q]>0))continue;const d=sf(x,y),w=1-ss(1-soft,1+soft,d);
    if(f.k==="cyst"){B[q]=B[q]*(1-w)+w*.13;if(Math.abs(d-1.05)<.13)B[q]+=.15}
    else{let k=1;if(f.int==="heterogeneous")k=.45+1.05*n2(x*.16,y*.16);if(f.int==="rim")k=d>.6?1.05:.28;B[q]+=w*am*k}}}
  if(f.k==="nme"){for(let y=0;y<H;y++)for(let x=0;x<A.nx;x++){const q=y*W+x;if(!(B[q]>0))continue;const dx=A.nx-10-x,dy=A.ny-y,r=Math.hypot(dx,dy),t=Math.atan2(dy,dx);if(r<22||r>124)continue;const w=(1-ss(.75,1.15,Math.abs(t-(f.ang||.3))/(.17+.1*(n1(x*.06,y*.06)-.3))))*(1-ss(105,124,r))*ss(22,34,r);if(w>0)B[q]+=w*({low:.13,moderate:.24,high:.38}[f.con||"moderate"])*ss(.3,.6,n2(x*.15,y*.15))*1.25}}
  if(f.k==="splat"){for(let i=0;i<9;i++)spot(f.x+(R()-.5)*46,f.y+(R()-.5)*34,.9+R()*1.3,.6);for(let i=0;i<26;i++)spot(f.x-30+i*1.7,f.y+24+Math.sin(i*.4)*1.5,1,.5)}
  if(f.k==="skin")spot(f.x,f.y,5,.42);
  if(f.k==="clipring")for(let i=0;i<60;i++){const t=i/60*6.283;spot(f.x+13*Math.cos(t),f.y+12*Math.sin(t),1.8,.11)}}
 const g=cv.getContext("2d"),im=g.createImageData(W,H);cv.width=W;cv.height=H;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=y*W+x,p=(y*W+(o.flip?W-1-x:x))*4,v=B[q]>0?255*cl((B[q]-.05+(R()-.5)*.045)/.88,0,1):0;im.data[p]=im.data[p+1]=im.data[p+2]=v;im.data[p+3]=255}
 g.putImageData(im,0,0);if(o.tag){g.font="600 15px sans-serif";g.fillStyle="#fff";g.textAlign=o.flip?"left":"right";g.fillText(o.tag,o.flip?8:W-8,20)}
 if(o.mark){g.strokeStyle="#ffd34d";g.lineWidth=2;for(const[x,y,r]of o.mark){g.beginPath();g.arc(o.flip?W-1-x:x,y,r,0,7);g.stroke()}}}
/* 鈣化放大攝影：視野約 30 mm */
function mag(cv,o){o=Object.assign({W:300,H:300,type:"fine",dist:"grouped",seed:3,ml:false},o);const{W,H}=o,B=new Float32Array(W*H),n1=field(o.seed),n2=field(o.seed+2),R=rng(o.seed+20);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)B[y*W+x]=.27+.17*n1(x*.014+y*.006,y*.016)+.07*n2(x*.04,y*.045)+.07*n1(x*.008+y*.02+3,y*.05-x*.03+9);
 const spot=(x,y,rx,a,ry=rx,rot=0,sh=.3)=>{const k=Math.ceil(Math.max(rx,ry)*1.8+1),c=Math.cos(rot),s=Math.sin(rot);for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++){const X=Math.round(x)+i,Y=Math.round(y)+j;if(X<0||Y<0||X>=W||Y>=H)continue;const u=((X-x)*c+(Y-y)*s)/rx,v=(-(X-x)*s+(Y-y)*c)/ry,d=Math.sqrt(u*u+v*v);const w=1-ss(1-sh,1+sh,d),q=Y*W+X;B[q]=Math.max(B[q],B[q]*(1-w)+w*(B[q]+a))}};
 const pos=()=>{const u=R(),v=R();if(o.dist==="linear")return[40+u*220,205-u*110+(v-.5)*14];if(o.dist==="segmental"){const r=30+u*225,t=.72+(v-.5)*.62;return[286-r*Math.cos(t)*1.05,278-r*Math.sin(t)]}if(o.dist==="regional"||o.dist==="diffuse")return[14+u*272,14+v*272];const r=Math.sqrt(u)*58,t=v*6.283;return[150+r*Math.cos(t),150+r*Math.sin(t)]};
 const spread=o.dist==="grouped"?1:1.35,N=n=>Math.round(n*spread);
 if(o.type==="amorphous")for(let i=0;i<N(36);i++){const[x,y]=pos();spot(x,y,2.2+R()*1.6,.085+.05*R(),2+R(),R()*3,.9)}
 if(o.type==="coarse")for(let i=0;i<N(13);i++){const[x,y]=pos();for(let k=0;k<4;k++)spot(x+(R()-.5)*6,y+(R()-.5)*6,2.4+R()*2.4,.42,1.8+R()*2,R()*3)}
 if(o.type==="fine")for(let i=0;i<N(30);i++){const[x,y]=pos(),b=.22+R()*.4;for(let k=0;k<2;k++)spot(x+(R()-.5)*2.6,y+(R()-.5)*2.6,.9+R()*1.7,b,.7+R(),R()*3)}
 if(o.type==="linear")for(let i=0;i<N(13);i++){let[x,y]=pos(),t=o.dist==="linear"?-.46+(R()-.5)*.5:.75+(R()-.5)*.9;const br=(x,y,t,n,w)=>{for(let k=0;k<n;k++){if(R()>.13)spot(x,y,w*(.75+R()*.6),.5,w*.9,t);x+=Math.cos(t)*1.9;y+=Math.sin(t)*1.9;t+=(R()-.5)*.28;if(k===(n>>1)&&n>8&&R()>.35)br(x,y,t+.75,n>>1,w*.85)}};br(x,y,t,6+R()*11|0,1.5)}
 if(o.type==="round")for(let i=0;i<N(15);i++){const[x,y]=pos(),r=1.6+R()*1.5;spot(x,y,r,.5,r,0,.2)}
 if(o.type==="rod")for(let i=0;i<7;i++){let x=18+R()*200,y=20+i*40,t=.32+(R()-.5)*.2;const n=10+R()*16|0;for(let k=0;k<n;k++){spot(x,y,4.6,.56,4.2,t,.18);x+=Math.cos(t)*3.4;y+=Math.sin(t)*3.4;t+=(R()-.5)*.04}}
 if(o.type==="pop")for(let i=0;i<30;i++){const t=R()*6.283,r=Math.sqrt(R())*44;spot(150+r*Math.cos(t),150+r*Math.sin(t)*.85,6+R()*8,.5,5+R()*7,R()*3,.2)}
 if(o.type==="rim")for(const[x,y,r]of[[118,132,40],[206,206,20]])for(let j=-r-4;j<r+4;j++)for(let i=-r-4;i<r+4;i++){const d=Math.hypot(i,j),q=(y+j)*W+x+i;if(d<r-2)B[q]=B[q]*.45+.06;else if(d<r+1.5)B[q]+=.42}
 if(o.type==="skin")for(let i=0;i<8;i++){const x=110+R()*90,y=105+R()*90,r=4.6+R()*1.6;for(let j=-8;j<=8;j++)for(let k=-8;k<=8;k++){const d=Math.hypot(k,j)/r,X=x+k|0,Y=y+j|0;if(d<1.15)B[Y*W+X]+=d<.5?.08:.38*(1-ss(.95,1.15,d))}}
 if(o.type==="vasc")for(const s of[-9,9])for(let x=6;x<294;x+=2.2){if(n2(x*.09+s,3)<.36)continue;spot(x,150+34*Math.sin(x*.014)+s,1.7,.42,1.5,0)}
 if(o.type==="layer")for(let i=0;i<13;i++){const r=Math.sqrt(R())*64,t=R()*6.283,x=150+r*Math.cos(t),y=150+r*Math.sin(t),w=4.5+R()*3.5;if(!o.ml)spot(x,y,w,.13,w*.9,0,.85);else for(let k=-w;k<=w;k+=.8){const dy=2.6*(1-(k/w)*(k/w));for(let j=0;j<dy;j+=.7)spot(x+k,y+j,.9,.5)}}
 const g=cv.getContext("2d"),im=g.createImageData(W,H);cv.width=W;cv.height=H;for(let q=0;q<W*H;q++){const v=255*Math.pow(cl((B[q]-.12+(R()-.5)*.04)/.86,0,1),.88);im.data[q*4]=im.data[q*4+1]=im.data[q*4+2]=v;im.data[q*4+3]=255}g.putImageData(im,0,0);
 if(o.bar!==false){g.strokeStyle=g.fillStyle="#fff";g.lineWidth=2;g.beginPath();g.moveTo(190,287);g.lineTo(290,287);g.stroke();g.font="600 13px sans-serif";g.textAlign="right";g.fillText("10 mm",290,281)}}
return{us,mr,mg,rc,mag,curveSVG}})();
