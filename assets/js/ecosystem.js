/* Tools ecosystem page (/ecosystem/): the dot-lattice wave behind the page and the particle drawings
   that rearrange as the walkthrough scrolls. Motion stops under prefers-reduced-motion. */
{
const steps=[...document.querySelectorAll('.step')];
const rail=[...document.querySelectorAll('.rail li')];
const railBox=document.querySelector('.rail');
const lift=document.querySelector('.lift');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const gauss=()=>{let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283*Math.random())};
const COL={b:'#4facfe',w:'#e8f3ff',d:'#2f5f8c',m:'#9fd0ff',r:'#ff8a6b'};
const RGB={};for(const c in COL){const h=parseInt(COL[c].slice(1),16);RGB[c]=[h>>16,h>>8&255,h&255]}

/* ---------- shapes, in a 1000 x 625 drawing space ---------- */
const blob=(o,x,y,n,sg,c,a=1,s=1.6)=>{for(let i=0;i<n;i++)o.push([x+gauss()*sg,y+gauss()*sg,c,a,s])};
const seg=(o,x1,y1,x2,y2,n,c,a=1,s=1.4,j=0)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;o.push([x1+(x2-x1)*u+gauss()*j,y1+(y2-y1)*u+gauss()*j,c,a,s])}};
const PK=[[.08,1],[.17,.55],[.24,.82],[.33,.3],[.38,.62],[.47,.38],[.53,.26],[.6,.44],[.66,.2],[.72,.3],[.79,.16],[.84,.22],[.9,.12],[.95,.14]];
const pat=u=>{let y=.04+.03*Math.sin(u*9);for(const[p,a]of PK){const w=.006+.004*p;y+=a*Math.exp(-((u-p)**2)/(2*w*w))}return y/1.08};
const curve=(o,x0,x1,base,top,n,c,a,s)=>{const m=900,P=[];let L=0;for(let i=0;i<=m;i++){const u=i/m,x=x0+u*(x1-x0),y=base-pat(u)*(base-top);
 if(i)L+=Math.hypot(x-P[i-1][0],y-P[i-1][1]);P.push([x,y,L])}
 let k=0;for(let i=0;i<n;i++){const want=L*i/(n-1);while(k<m&&P[k+1][2]<want)k++;o.push([P[k][0],P[k][1],c,a,s])}};
const SH=[];
SH[0]={make(){const o=[],cx=260,cy=300,R=215,st=36;
 for(let h=-6;h<=6;h++)for(let k=-6;k<=6;k++){const x=cx+h*st,y=cy+k*st,r=Math.hypot(x-cx,y-cy);if(r>R-12||(!h&&!k))continue;const f=1-r/R;
  if((h+k)%2===0){blob(o,x,y,5,1.6,'w',.95,1.7);blob(o,x,y,5,4.5,'b',.45*f+.25,1.3)}else blob(o,x,y,2,1.3,'b',.5*f+.25,1.3)}
 for(let k=-5;k<=5;k++){const half=Math.sqrt(R*R-(k*st)**2);
  for(let i=0;i<20;i++){const u=Math.random()*2-1;o.push([cx+u*half,cy+k*st+gauss()*2.2,'d',.6,1.2]);o.push([cx+k*st+gauss()*2.2,cy+u*half,'d',.6,1.2])}}
 for(let i=0;i<130;i++){const a=i/130*6.283;o.push([cx+R*Math.cos(a),cy+R*Math.sin(a),'d',.7,1.2])}
 curve(o,560,950,470,110,560,'b',1,1.5);seg(o,560,486,950,486,70,'d',.6,1.2);return o}};
SH[1]={make(){const o=[],cx=500,cy=312,R=270,s=34;
 const inHex=(x,y)=>{const dx=Math.abs(x-cx),dy=Math.abs(y-cy);return dy<=R*.866-6&&dx*.866+dy*.5<=R*.866-6};
 const hot=(x,y)=>(x-cx)*.6-(y-cy)>0;
 for(let i=-12;i<=12;i++)for(let j=-9;j<=9;j++){const x=cx+s*(i+j*.5),y=cy+s*j*.866;if(!inHex(x,y))continue;
  if(hot(x,y))blob(o,x,y,6,5.5,'b',.5,1.4);else{blob(o,x,y,4,1.2,'w',.95,1.6);
   const mx=x+s*.5,my=y;if(inHex(mx,my)&&!hot(mx,my))blob(o,mx,my,2,.9,'m',.75,1.3)}}
 for(let c=0;c<420;){const x=cx+(Math.random()*2-1)*R,y=cy+(Math.random()*2-1)*R;if(inHex(x,y)&&hot(x,y)){o.push([x,y,'d',.4,1.1]);c++}}
 for(let e=0;e<6;e++){const a1=e*Math.PI/3,a2=(e+1)*Math.PI/3;seg(o,cx+R*Math.cos(a1),cy+R*Math.sin(a1),cx+R*Math.cos(a2),cy+R*Math.sin(a2),30,'d',.75,1.2)}
 const L=R*.86/Math.hypot(1,.6);seg(o,cx-L,cy-.6*L,cx+L,cy+.6*L,70,'w',.5,1.2);return o}};
SH[2]={make(){const o=[],x0=80,x1=930,base=420,top=70;
 for(let i=0;i<300;i++){const u=i/299;o.push([x0+u*(x1-x0),base-(pat(u)+gauss()*.01)*(base-top),'w',.85,1.7])}
 curve(o,x0,x1,base,top,700,'b',.9,1.2);
 for(const[p]of PK)seg(o,x0+p*(x1-x0),446,x0+p*(x1-x0),466,5,'b',.85,1.3);
 for(let i=0;i<300;i++){const u=i/299;let dv=0;for(const[p,a]of PK){const w=.006+.004*p;dv+=a*(u-p)/w*Math.exp(-((u-p)**2)/(2*w*w))}
  o.push([x0+u*(x1-x0),535-dv*11+gauss()*1.2,'m',.75,1.2])}
 seg(o,x0,base+8,x1,base+8,130,'d',.6,1.1);return o}};
SH[3]={make(){const o=[],cx=500,cy=312,s=30;
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){const r=Math.hypot(i,j);if(r>9.6||(!i&&!j))continue;
  const v=((i+j)%2?-1:1)*Math.exp(-r*r/30)*(1+.25*Math.cos(r*1.3)),n=Math.round(Math.abs(v)*14);if(n<1)continue;
  blob(o,cx+i*s,cy+j*s,n,3,v>0?'b':'r',.85,1.5)}
 for(const R of[222,266])for(let k=0;k<120;k++){const a=Math.random()*6.283;o.push([cx+R*Math.cos(a)+gauss()*3,cy+R*Math.sin(a)+gauss()*3,'d',.4,1.1])}
 return o}};
const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const A=nrm([.55,.7,.45]),B=nrm([-.7,-.2,.68]);
SH[4]={make(){const o=[],M=1500,R0=150;
 for(let i=0;i<M;i++){const y=1-2*(i+.5)/M,r=Math.sqrt(1-y*y),ph=i*2.39996,v=[Math.cos(ph)*r,y,Math.sin(ph)*r];
  const da=v[0]*A[0]+v[1]*A[1]+v[2]*A[2],db=v[0]*B[0]+v[1]*B[1]+v[2]*B[2];
  const rad=R0*(1+.55*Math.max(0,da)**4+.4*Math.max(0,db)**4+.3*Math.max(0,-da)**6)*(1+.025*gauss());
  o.push([500,312,rad>R0*1.22?'w':'b',.9,1.4,{X:v[0]*rad,Y:v[1]*rad,Z:v[2]*rad,a:.9}])}
 for(let ax=0;ax<3;ax++)for(let i=0;i<46;i++){const u=-270+i*12,v=[0,0,0];v[ax]=u;o.push([500,312,'d',.7,1.2,{X:v[0],Y:v[1],Z:v[2],a:.7}])}
 return o},
 dyn(p,t){const d=p.d,g=t*.16+.6,c=Math.cos(g),s=Math.sin(g),x=d.X*c+d.Z*s,z=-d.X*s+d.Z*c,tl=.38,y=d.Y*Math.cos(tl)-z*Math.sin(tl),zz=d.Y*Math.sin(tl)+z*Math.cos(tl);
  p.tx=500+x;p.ty=312-y;p.ta=d.a*(.28+.72*(zz/300+.5))}};
SH[5]={make(){const o=[],s=62,x0=500-6*s,y0=312-3.5*s;
 const at=(x,y,n,sg,c,a,sz)=>{for(let i=0;i<n;i++){const bx=x+gauss()*sg,by=y+gauss()*sg;o.push([bx,by,c,a,sz,{bx,by}])}};
 for(let i=0;i<13;i++)for(let j=0;j<8;j++){at(x0+i*s,y0+j*s,6,2.8,'b',.95,1.5);
  if(i<12&&j<7){const x=x0+(i+.5)*s,y=y0+(j+.5)*s;at(x,y,3,1.2,'w',.95,1.6);
   for(const[dx,dy]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])for(let k=1;k<5;k++){const u=k/5,bx=x+dx*s*u,by=y+dy*s*u;o.push([bx,by,'d',.55,1.1,{bx,by}])}}}
 return o},
 dyn(p,t){const d=p.d,ph=d.bx*6.283/(6*62)-t*.55;p.tx=d.bx+4*Math.cos(ph);p.ty=d.by+15*Math.sin(ph);p.ta=p.ta||.8}};
SH[6]={make(){const o=[],s=104,X0=500-2.5*s,Y0=272-1.5*s;
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){const X=X0+i*s,Y=Y0+j*s,th=((i+j)%2?1:-1)*.16,V=[];
  for(let k=0;k<4;k++){const a=th+k*Math.PI/2;V.push([X+Math.cos(a)*s*.5,Y+Math.sin(a)*s*.5])}
  for(let k=0;k<4;k++){const[a,b]=[V[k],V[(k+1)%4]];seg(o,a[0],a[1],b[0],b[1],13,'w',.75,1.2)}
  seg(o,V[0][0],V[0][1],V[2][0],V[2][1],9,'m',.35,1.1);seg(o,V[1][0],V[1][1],V[3][0],V[3][1],9,'m',.35,1.1);
  for(let k=0;k<30;k++){const u=Math.random()-.5,v=Math.random()-.5,a=th+Math.PI/4;const r=s*.5*Math.SQRT1_2;
   o.push([X+(u*Math.cos(a)-v*Math.sin(a))*r*2*.98,Y+(u*Math.sin(a)+v*Math.cos(a))*r*2*.98,'b',.22,1.2])}
  blob(o,X,Y,7,2.6,'b',1,1.6);for(const v of V)blob(o,v[0],v[1],2,1,'w',.95,1.5)}
 seg(o,170,566,830,566,120,'d',.85,1.1);for(let k=0;k<=10;k++)seg(o,170+k*66,556,170+k*66,566,4,'d',.85,1.1);return o}};
SH[7]={make(){const o=[];for(let i=0;i<27;i++)for(let j=0;j<17;j++)o.push([110+i*30,72+j*30,(i+j)%9?'d':'b',(i+j)%9?.6:1,2.2]);return o}};
const cache=[];const pts=i=>cache[i]||(cache[i]=SH[i].make().sort(()=>Math.random()-.5));

/* ---------- a set of particles drawn on one canvas ---------- */
const fit=cv=>{const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=w*.625;cv.width=w*d;cv.height=h*d;cv.getContext('2d').setTransform(d,0,0,d,0,0)};
const make=(cv,N)=>({cv,cx:cv.getContext('2d'),N,dyn:null,ps:Array.from({length:N},()=>({x:500+gauss()*260,y:312+gauss()*160,tx:500,ty:312,a:0,ta:0,c:'b',s:1.4,d:null,k:RGB.b.slice(),k0:RGB.b,same:true}))});
/* a change of drawing: every dot eases from where it is to its new place, and from its colour to its new one,
   on the same curve. MOVE is one dot's travel time and SPREAD the spread of start times, in seconds, so a
   whole change takes about MOVE*1.2 + SPREAD */
const MOVE=1.7,SPREAD=.9;
const ease=u=>u<.5?4*u*u*u:1-(-2*u+2)**3/2;
const form=(S,i)=>{const P=pts(i);for(let j=0;j<S.N;j++){const p=S.ps[j],q=P[j];
 if(q){p.tx=q[0];p.ty=q[1];p.c=q[2];p.ta=q[3];p.s=q[4];p.d=q[5]||null}else{const r=P[j%P.length];p.tx=r[0];p.ty=r[1];p.ta=0;p.d=null}
 p.sx=p.x;p.sy=p.y;p.sa=p.a;p.k0=p.k.slice();const T=RGB[p.c];p.same=p.k0[0]===T[0]&&p.k0[1]===T[1]&&p.k0[2]===T[2];
 p.w=Math.random()*SPREAD;p.m=MOVE*(.8+.4*Math.random())}
 S.dyn=SH[i].dyn||null;S.t0=null};
const paint=(S,t,snap,now)=>{const{cx,cv,ps}=S,w=cv.clientWidth,h=w*.625,k=w/1000;cx.clearRect(0,0,w,h);
 if(!snap&&S.t0==null)S.t0=now;const age=snap?0:(now-S.t0)/1000;
 for(const p of ps){if(S.dyn&&p.d)S.dyn(p,t);
  const T=RGB[p.c],K=p.k;let col=COL[p.c];
  if(snap){p.x=p.tx;p.y=p.ty;p.a=p.ta;K[0]=T[0];K[1]=T[1];K[2]=T[2]}else{const e=ease(Math.min(1,Math.max(0,(age-p.w)/p.m)));
   p.x=p.sx+(p.tx-p.sx)*e;p.y=p.sy+(p.ty-p.sy)*e;p.a=p.sa+(p.ta-p.sa)*e;
   if(p.same||e>=1){K[0]=T[0];K[1]=T[1];K[2]=T[2]}else{const S0=p.k0;
    for(let i=0;i<3;i++)K[i]=S0[i]+(T[i]-S0[i])*e;col=`rgb(${K[0]|0},${K[1]|0},${K[2]|0})`}}
  if(p.a<.02)continue;const z=Math.max(1,p.s*k*1.15);cx.globalAlpha=p.a;cx.fillStyle=col;cx.fillRect(p.x*k-z/2,p.y*k-z/2,z,z)}
 cx.globalAlpha=1};

/* still drawings: the steps on narrow screens and the tool cards */
const still=cv=>{if(!cv.clientWidth)return;fit(cv);const S=cv._s||(cv._s=make(cv,+cv.dataset.n||1700));form(S,+cv.dataset.shape);paint(S,1.2,true)};
const ro=new ResizeObserver(es=>{for(const e of es)still(e.target)});
document.querySelectorAll('canvas[data-shape]').forEach(cv=>ro.observe(cv));

/* the pinned panel: one set of particles that moves from drawing to drawing */
const morph=document.getElementById('morph'),dotFig=document.getElementById('dotfig'),mapFig=document.getElementById('mapfig');
const cap=document.getElementById('cap'),lbls=[...dotFig.querySelectorAll('.lbls')];
const S=make(morph,2300);let inView=false,on=-1,st=0;
const fitMorph=()=>{if(morph.clientWidth){fit(morph);if(reduce.matches)paint(S,st,true)}};
new ResizeObserver(fitMorph).observe(morph);

/* the lattice behind the page: finer dots, a slow wave */
const P={hero:{a:1.2,n:.05,v:1,h:.62,g:1},measure:{a:.35,n:0,v:.6,h:.64,g:.5},look:{a:.3,n:0,v:.6,h:.64,g:.5},
refine:{a:.02,n:0,v:.3,h:.64,g:.5},local:{a:.03,n:1,v:.5,h:.64,g:.55},workbench:{a:.08,n:.6,v:.5,h:.64,g:.5},
phonon:{a:1.3,n:.04,v:1.2,h:.62,g:.6},figures:{a:.18,n:0,v:.4,h:.64,g:.5},all:{a:.8,n:.04,v:.9,h:.62,g:.6},
calm:{a:.45,n:.03,v:.6,h:.66,g:.45},end:{a:1.1,n:.04,v:.9,h:.56,g:.8}};
const bg=document.getElementById('waves'),bx=bg.getContext('2d');
let W=0,H=0,grid=[],t=0,cur={...P.hero},want=P.hero,run=false,sw=0,swT=0,last=0;
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;bg.width=W*d;bg.height=H*d;bx.setTransform(d,0,0,d,0,0);
 const nx=W<700?76:150,nz=W<700?32:56;grid=[];
 for(let j=nz-1;j>=0;j--)for(let i=0;i<nx;i++)grid.push({x:i/(nx-1)*2-1,z:j/(nz-1),r1:Math.random()*2-1,r2:Math.random()*2-1,ph:Math.random()*6.283});
 if(!run)wave()};
const wave=()=>{bx.clearRect(0,0,W,H);const hz=H*cur.h;
 for(const p of grid){const d=.34+p.z*2.9,X=(p.x+cur.n*p.r2*.02)*1.9+sw*.05;
  const w=.6*Math.sin(X*3.4+p.z*4.2-t*1.1)+.4*Math.sin(X*1.5-p.z*7+t*.7);
  const Y=(cur.a*w+cur.n*(p.r1*.9+.35*Math.sin(t*1.6+p.ph)))*.08;
  const sx=W/2+X*W*.5/d,sy=hz+(.34-Y)*H*.5/d;if(sx<-4||sx>W+4||sy>H+4)continue;
  const crest=Math.max(0,Math.min(1,.5+w*.5*Math.min(1,cur.a)));
  bx.globalAlpha=Math.min(1,(Math.pow(1-p.z,.75)*(.32+.68*crest)+.05)*cur.g);
  bx.fillStyle=crest>.8&&cur.a>.5?'#dbeeff':'#4facfe';
  const z=Math.max(.8,Math.min(2.3,.95/d));bx.fillRect(sx-z/2,sy-z/2,z,z)}
 bx.globalAlpha=1};
const loop=now=>{if(reduce.matches){run=false;last=0;return}
 const dt=last?Math.min(.05,(now-last)/1000):1/60,f=dt*60,step=r=>1-Math.pow(1-r,f);last=now;
 for(const k in cur)cur[k]+=(want[k]-cur[k])*step(.03);sw+=(swT-sw)*step(.02);t+=.96*dt*cur.v*.42;st+=.96*dt;
 const y=scrollY;if(lift&&y<H*1.2)lift.style.transform=`translate3d(0,${y*.2}px,0)`;
 wave();if(inView&&morph.clientWidth)paint(S,st,false,now);requestAnimationFrame(loop)};
const go=()=>{if(reduce.matches){cur={...want};if(lift)lift.style.transform='';wave();if(morph.clientWidth)paint(S,st,true)}else if(!run){run=true;requestAnimationFrame(loop)}};
const setWave=k=>{want=P[k]||P.calm;if(reduce.matches){cur={...want};wave()}};
addEventListener('resize',size);reduce.addEventListener('change',go);
addEventListener('pointermove',e=>{swT=(e.clientX/W-.5)*2},{passive:true});

/* which step is under the middle of the window */
const show=i=>{if(i===on)return;on=i;const s=+steps[i].dataset.stage,map=s===6;
 dotFig.classList.toggle('on',!map);mapFig.classList.toggle('on',map);
 if(!map){form(S,i);lbls.forEach((l,j)=>l.classList.toggle('on',j===i));cap.textContent=steps[i].querySelector('figcaption').textContent;
  dotFig.querySelector('.dotbox').setAttribute('aria-label',cap.textContent);if(reduce.matches&&morph.clientWidth)paint(S,st,true)}
 rail.forEach((r,j)=>{r.classList.toggle('on',j===s||map);r.classList.toggle('past',j<s||map)});
 railBox.style.setProperty('--p',Math.min(s,5)/5)};
show(0);
new IntersectionObserver(es=>{inView=es[0].isIntersecting},{rootMargin:'100px 0px'}).observe(document.querySelector('.story'));
const mid=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const el=e.target;setWave(el.dataset.wave);const i=steps.indexOf(el);if(i>=0)show(i)}},{rootMargin:'-50% 0px -50% 0px'});
document.querySelectorAll('[data-wave]').forEach(el=>mid.observe(el));
size();go();
}
