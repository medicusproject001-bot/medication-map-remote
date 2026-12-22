// Engine: materials, canvas lettering and the 3D pieces the exhibits are built from.
import * as T from 'three';
export {T};
export const url=n=>(self.ASSETS&&self.ASSETS[n])||n;
export const V={},vids={};                      // video textures by name
export const M={};                              // shared materials
export const F={t:'"Playfair Display",Georgia,serif',b:'"EB Garamond","Amiri",Georgia,serif'};
export const INK='#f6edda',DARK='#1d140c',CREAM='#efe4c8',NAVY='#0e1830';
let R,aniso=8;const PX=innerWidth<800?250:400;   // lettering resolution, pixels per metre
export function setup(renderer){R=renderer;aniso=Math.min(8,R.capabilities.getMaxAnisotropy());
  const S=(c,r,m,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
  M.gold=S(0xc08a3c,.30,1);M.brass=S(0xa9762f,.36,1);M.dark=S(0x14100c,.55,.1);M.wood=S(0x4a2412,.45,.05);M.paper=S(0xe9dcbd,.85,0);M.white=S(0xe6e4de,.4,0);M.foil=S(0xb9bcc6,.28,.85);M.navy=S(0x111c38,.5,.1);M.steel=S(0x8f97a8,.3,.9);
  M.glass=S(0xdfe9ff,.04,0,{transparent:true,opacity:.20,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.6})}
const cc={};export const paint=(c,r=.35,m=.05)=>cc[c+r+m]??=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
export const glow=(c,k=1)=>{const x=new T.Color(c);return cc['g'+c+k]??=new T.MeshBasicMaterial({color:x.multiplyScalar(k)})};

/* lettering. Units inside draw() are centimetres. */
export function canvas(w,h,draw){const k=Math.min(PX,4096/w,4096/h),c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const g=c.getContext('2d');g.scale(k/100,k/100);g.textBaseline='alphabetic';draw(g,w*100,h*100);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;return t}
export function lines(g,s,max){const o=[];for(const p of String(s).split('\n')){let l='';for(const w of p.split(' ')){const n=l?l+' '+w:w;if(l&&max&&g.measureText(n).width>max){o.push(l);l=w}else l=n}o.push(l)}return o}
/* text block: returns the y below it. o: s size, f font, w weight, c colour, a align, max, lh, fit lines, v middle */
export function txt(g,s,x,y,o={}){let z=o.s||10;const set=()=>g.font=`${o.i?'italic ':''}${o.w||(o.f==='t'?600:500)} ${z}px ${F[o.f||'b']}`;set();let L=lines(g,s,o.max);
  while((o.fit&&L.length>o.fit||o.max&&L.some(l=>g.measureText(l).width>o.max+.5)||o.maxh&&L.length*z*(o.lh||1.16)>o.maxh)&&z>3){z*=.95;set();L=lines(g,s,o.max)}
  g.fillStyle=o.c||INK;g.textAlign=o.a||'left';const lh=z*(o.lh||1.16);if(o.v)y-=L.length*lh/2-lh*.80;else y+=z*.8;for(const l of L){g.fillText(l,x,y);y+=lh}return y-lh*.8+z*.0}
export const caps=(g,s,x,y,o={})=>{g.letterSpacing=(o.ls??.12)*(o.s||6)+'px';const r=txt(g,s,x,y,{w:600,...o});g.letterSpacing='0px';return r};

const mesh=(g,m)=>new T.Mesh(g,m);
export const face=(w,h,draw,o={})=>{const m=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:canvas(w,h,draw),transparent:!o.solid,side:o.two?T.DoubleSide:T.FrontSide,depthWrite:!!o.solid}));if(!o.solid)m.renderOrder=2;return m};
export function frame(w,h,s=1,mat=M.gold){  // mitred classical moulding, inner opening w x h
  const p=[[0,0],[0,.022],[.012,.030],[.022,.026],[.034,.040],[.062,.066],[.082,.062],[.092,.045],[.104,.048],[.118,.030],[.120,0]].map(a=>[a[0]*s,a[1]*s]),v=[],n=p.length;
  for(let k=0;k<n-1;k++){const[a,za]=p[k],[b,zb]=p[k+1],q=(o,z)=>[[-w/2-o,-h/2-o,z],[w/2+o,-h/2-o,z],[w/2+o,h/2+o,z],[-w/2-o,h/2+o,z]],A=q(a,za),B=q(b,zb);for(let i=0;i<4;i++){const j=(i+1)%4;v.push(...A[i],...B[i],...B[j],...A[i],...B[j],...A[j])}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return mesh(g,mat)}
export const box=(w,h,d,m)=>mesh(new T.BoxGeometry(w,h,d),m);
export const cyl=(r,h,m,r2=r,s=40)=>mesh(new T.CylinderGeometry(r2,r,h,s),m);
export const grp=(...a)=>{const g=new T.Group();g.add(...a.flat().filter(Boolean));return g};
export const at=(o,x,y,z=0)=>(o.position.set(x,y,z),o);
/* a board with printed face and a slim frame */
export function board(w,h,bg,draw,o={}){const f=face(w,h,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);if(o.line){g.strokeStyle=o.line;g.lineWidth=.5;g.strokeRect(2.2,2.2,W-4.4,H-4.4)}draw(g,W,H)},{solid:true});f.position.z=(o.d||.03)+.002;
  return grp(f,at(box(w,h,o.d||.03,o.side||M.dark),0,0,(o.d||.03)/2),o.frame&&at(frame(w,h,o.frame,o.fm||M.gold),0,0,.012))}
/* a medicine carton that fronts the room */
export function carton(w,h,d,col,draw){return grp(at(face(w,h,draw,{solid:true}),0,0,d/2+.001),box(w,h,d,paint(col,.55)))}
/* video in a gilded frame. shape: rect, round, arch */
export function video(n,w,h,o={}){const a=16/9,r=w/h,u=r<a?r/a:1,v=r<a?1:a/r;let g;
  if(o.round)g=new T.CircleGeometry(w/2,64);else if(o.arch){const s=new T.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2-w/2);s.absarc(0,h/2-w/2,w/2,0,Math.PI);s.lineTo(-w/2,-h/2);g=new T.ShapeGeometry(s,40)}else g=new T.PlaneGeometry(w,h);
  const p=g.attributes.position,q=g.attributes.uv;for(let i=0;i<p.count;i++)q.setXY(i,.5+(p.getX(i)/w)*u+(o.ox||0),.5+(p.getY(i)/h)*v);
  const m=mesh(g,new T.MeshBasicMaterial({map:V[n],color:new T.Color().setScalar(o.k??.92),transparent:!!o.arch}));m.position.z=.02;m.userData.video=n;
  if(o.bare)return m;const G=grp(m);if(o.round){const t=mesh(new T.TorusGeometry(w/2+.03,.045,18,72),M.gold),t2=mesh(new T.TorusGeometry(w/2-.012,.012,10,72),M.brass);t.position.z=.03;t2.position.z=.05;G.add(t,t2)}else G.add(frame(w,h,o.fs||1));G.userData.video=n;return G}
/* capsule lying along x. left and right colours */
export function capsule(L,r,a,b,rough=.22){const mk=(s,c)=>{const p=[];for(let i=0;i<=12;i++){const t=i/12*Math.PI/2;p.push(new T.Vector2(Math.cos(t)*r*(s>0?1:.965),L/2-r+Math.sin(t)*r))}p.unshift(new T.Vector2(r*(s>0?1:.965),0));const m=mesh(new T.LatheGeometry(p,36),paint(c,rough,.02));m.rotation.z=s>0?-Math.PI/2:Math.PI/2;return m};return grp(mk(-1,a),mk(1,b))}
/* apothecary jar: glass, liquid at level 0..1, printed label */
export function jar(r,h,level,col,draw){const G=new T.Group(),gl=mesh(new T.LatheGeometry([[0,0],[r*.94,0],[r,.02],[r,h*.80],[r*.86,h*.9],[r*.70,h*.94],[r*.70,h]].map(a=>new T.Vector2(...a)),48),M.glass),H=h*.82,li=cyl(r*.93,1,paint(col,.15),r*.93,48),top=at(cyl(r*.76,h*.05,M.gold),0,h*1.02),knob=at(mesh(new T.SphereGeometry(r*.2,24,16),M.gold),0,h*1.09);
  gl.renderOrder=3;li.geometry.translate(0,.5,0);li.position.y=.015;li.scale.y=.001;G.add(li,gl,top,knob);
  if(draw){const a=1.75,w=r*a,lh=h*.42,l=mesh(new T.CylinderGeometry(r+.004,r+.004,lh,32,1,true,-a/2,a),new T.MeshBasicMaterial({map:canvas(w,lh,draw)}));l.position.y=h*.40;G.add(l)}
  li.visible=level>0;G.userData.tick=(t,p)=>{li.scale.y=Math.max(.001,level*H*Math.min(1,p*1.05))};return G}
export function gauge(r,lo,hi,max,col,label){const G=new T.Group(),A=v=>Math.PI*1.25-v/max*Math.PI*1.5;
  G.add(at(cyl(r,.05,M.brass),0,0,.025));G.children[0].rotation.x=Math.PI/2;const ring=at(mesh(new T.TorusGeometry(r,.032,16,72),M.gold),0,0,.05);
  const f=face(r*2,r*2,(g,W)=>{const c=W/2;g.fillStyle=CREAM;g.beginPath();g.arc(c,c,c-1,0,7);g.fill();g.lineCap='butt';g.strokeStyle='#cdbf9d';g.lineWidth=c*.13;g.beginPath();g.arc(c,c,c*.74,-A(0),-A(max));g.stroke();g.strokeStyle=col;g.beginPath();g.arc(c,c,c*.74,-A(lo),-A(hi));g.stroke();g.strokeStyle=DARK;for(let i=0;i<=10;i++){const a=-A(max*i/10);g.lineWidth=i%5?.4:.9;g.beginPath();g.moveTo(c+Math.cos(a)*c*.84,c+Math.sin(a)*c*.84);g.lineTo(c+Math.cos(a)*c*.93,c+Math.sin(a)*c*.93);g.stroke()}txt(g,label,c,W*.655,{f:'t',s:W*.15,c:DARK,a:'center',max:W*.52,fit:1})});f.position.z=.056;
  const nd=grp(at(box(r*.70,.016,.008,paint('#7a1512')),r*.27,0,0));nd.position.z=.075;const hub=at(cyl(.032,.03,M.gold),0,0,.075);hub.rotation.x=Math.PI/2;G.add(ring,f,nd,hub);
  G.userData.tick=(t,p)=>{nd.rotation.z=A(hi)*p+A(0)*(1-p)+Math.sin(t*2.1+r*40)*.012};return G}
export function flag(w,h,bg,draw){const g=new T.PlaneGeometry(w,h,18,10),m=mesh(g,new T.MeshBasicMaterial({map:canvas(w,h,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);const s=c.createLinearGradient(0,0,W,0);for(let i=0;i<=6;i++)s.addColorStop(i/6,i%2?'#ffffff16':'#00000030');draw(c,W,H);c.fillStyle=s;c.fillRect(0,0,W,H)}),side:T.DoubleSide})),b=g.attributes.position.array.slice();
  const pole=at(cyl(.014,h+.22,M.gold),-w/2-.01,.02),ball=at(mesh(new T.SphereGeometry(.03,16,12),M.gold),-w/2-.01,h/2+.14),G=grp(m,pole,ball);G.userData.tick=t=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=b[i*3],k=(x+w/2)/w;p.setZ(i,Math.sin(x*6-t*2.6+w*9)*.045*k);p.setY(i,b[i*3+1]+Math.sin(x*4-t*2)*.008*k)}p.needsUpdate=true};return G}
export function clock(r,hh,mm,num,name,q,col){const G=new T.Group(),f=face(r*2,r*2,(g,W)=>{const c=W/2;g.fillStyle=CREAM;g.beginPath();g.arc(c,c,c-1,0,7);g.fill();g.strokeStyle=DARK;for(let i=0;i<60;i++){const a=i*Math.PI/30;g.lineWidth=i%5?.3:1;g.beginPath();g.moveTo(c+Math.cos(a)*c*(i%5?.90:.84),c+Math.sin(a)*c*(i%5?.90:.84));g.lineTo(c+Math.cos(a)*c*.95,c+Math.sin(a)*c*.95);g.stroke()}[12,3,6,9].forEach((v,i)=>txt(g,v,c+Math.sin(i*Math.PI/2)*c*.68,c-Math.cos(i*Math.PI/2)*c*.68,{f:'t',s:W*.13,c:col,a:'center',v:1}))});f.position.z=.05;
  const back=at(cyl(r,.05,M.wood),0,0,.022);back.rotation.x=Math.PI/2;const h=(l,w,z)=>{const o=grp(at(box(w,l,.006,M.dark),0,l*.42));o.position.z=z;return o},a=h(r*.42,.02,.062),b=h(r*.66,.013,.068);G.add(back,f,at(mesh(new T.TorusGeometry(r,.035,16,64),M.gold),0,0,.045),a,b);
  G.userData.tick=(t,p)=>{const e=(1-p)*9;a.rotation.z=-(hh+mm/60)/6*Math.PI-e;b.rotation.z=-mm/30*Math.PI-e*4-t*.02};return G}
export const chain=(x,y0,y1,z)=>at(cyl(.006,y1-y0,M.brass,.006,8),x,(y0+y1)/2,z);
export const person=(n,h,ar)=>{const t=new T.TextureLoader().load(url(n+'.webp'));t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;const m=mesh(new T.PlaneGeometry(h*ar,h),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.35,side:T.DoubleSide,color:0xe9e4dc}));m.geometry.translate(0,h/2,0);return m};
export const picture=(n,w,h)=>{const t=new T.TextureLoader().load(url(n));t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso;return at(mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t})),0,0,.02)};
