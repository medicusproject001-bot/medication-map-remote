import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {url,V,vids,M,setup,INK,CREAM,txt,caps,lines,face,frame,box,cyl,grp,at,board,video,capsule,chain,person,paint,glow,F} from './engine.js';
import {count} from './count.js';import './film.js';import './arrows.js';import {INTRO} from './intro.js';import {HALLS} from './exhibits.js';
import {D as S,REFS,QUEST,TABLE,GANTT} from './slides2.js';
import {initShelves,unit,flip,eye,NOISE} from './shelf.js';
import {hero,cap,round,caplet,gel} from './pills.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,WALL=3.7,GAP=3.9,PI=Math.PI;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* capsule cursor */
{const c=(a,b,o='')=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs><g transform="rotate(45 5 5) translate(3 -3)"><path d="M0 8a8 8 0 0 1 8-8h11v16H8a8 8 0 0 1-8-8z" fill="${a}"/><path d="M${o||19} 0h11a8 8 0 0 1 0 16H${o||19}z" fill="${b}"/><rect width="${o?41:38}" height="16" rx="8" fill="url(#g)"/><rect x=".5" y=".5" width="${o?40:37}" height="15" rx="7.5" fill="none" stroke="#0007"/></g></svg>`)}") 5 5,pointer`;
 const s=document.createElement('style');document.head.append(s);self.setCursor=a=>s.textContent=`html,body,button,canvas{cursor:${c(a,'#fbf7ee')}}canvas:active,button:active{cursor:${c(a,'#fbf7ee',22)}}`;setCursor('#e8472a')}

async function main(){
const R=new T.WebGLRenderer({canvas:$('c'),powerPreference:'high-performance',antialias:false});R.setClearColor(0x000000);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;setup(R);
const scene=new T.Scene(),world=new T.Group(),cam=new T.PerspectiveCamera(50,1.6,.04,90);scene.add(world);
/* studio reflections for gold, glass and pills */
const studio=()=>{const e=new T.Scene();e.background=new T.Color(.012,.018,.04);const p=(w,h,x,y,z,k,c=0xffffff)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};p(5,2.2,0,6,2,7);p(1.2,5,-6,1.5,3,5,0xdfe9ff);p(1.2,5,6,1.5,2,4,0xffd9ae);p(6,.7,0,1,7,2.4);p(8,1,0,-5,0,.5,0x8a5a30);p(3,3,0,2,-7,1.2,0x5a78c0);
 const g=new T.PMREMGenerator(R);scene.environment=g.fromScene(e,.02).texture;INTRO.init(scene.environment)};studio();
/* ---------- loading ---------- */
let n=0,N=13;const tick=()=>{$('msg').textContent=`Laying out the medicines, ${Math.min(++n,N)} of ${N}`};
const json=u=>self.ASSETS?Promise.resolve(JSON.parse($(u).textContent)):fetch(u).then(r=>r.json()),TL=new T.TextureLoader();
const tex=async u=>{const t=await TL.loadAsync(url(u));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;tick();return t};
for(const v of['v-elder','v-pills','v-doctor','v-ward','v-prescription','v-pharmacy','v-monitor','v-tablets','v-orbit']){const e=document.createElement('video');e.muted=true;e.playsInline=true;e.loop=v!=='v-count';e.preload='auto';vids[v+'.mp4']=e;const t=new T.VideoTexture(e);t.colorSpace=T.SRGBColorSpace;V[v+'.mp4']=t}
const fonts=Promise.all(['600 40px "Playfair Display"','italic 600 40px "Playfair Display"','500 40px "EB Garamond"','italic 500 40px "EB Garamond"','600 40px "EB Garamond"'].map(f=>document.fonts.load(f)).concat([document.fonts.load('500 40px "EB Garamond"','φάρμακον')],['400 40px Amiri','700 40px Amiri'].map(f=>document.fonts.load(f,'دوا')))).catch(()=>{}).then(tick);
const [layout,lily,notes,labels,deckT,endT,gltf]=await Promise.all([json('layout.json'),json('lily.json'),json('notes.json'),tex('labels.jpg'),tex('deck-l0.jpg'),tex('end.jpg'),(self.ASSETS?new GLTFLoader().loadAsync(url('device.glb')):json('device.json').then(([b])=>new GLTFLoader().parseAsync(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,''))).then(g=>(tick(),g)),fonts]);
/* every wall film is fetched whole, two at a time, so no picture is ever left waiting for the network */
{const ks=Object.keys(vids),one=async()=>{for(let k;k=ks.shift();){const e=vids[k];try{e.src=self.ASSETS?url(k):URL.createObjectURL(await(await fetch(url(k))).blob())}catch{e.src=url(k)}e.load();await new Promise(r=>{const d=()=>r();e.addEventListener('loadeddata',d,{once:true});e.addEventListener('error',d,{once:true});setTimeout(d,6000)})}};await Promise.all([one(),one()]);tick()}
initShelves(layout,labels);

/* ---------- the walk: one stop per slide, straight down the corridor ---------- */
const time={value:0},ACC={value:new T.Color('#dcb56a')};let GD=6.1,started=false,rebuild=0;
{let h=-1,y=0,k=0;S.forEach((s,i)=>{if(s.gate)h=s.fin?8:h+1;s.h=Math.max(0,h);s.y=y;y+=s.gate?10.4:7.4;if(s.gate){s.type=i?'gate':'count';s.name=s.t;s.x=0;s.w=0}else{const d=k++%2?-1:1;s.x=-.55*d;s.w=.27*d}})}
const DV=S.findIndex(s=>s.device),LAST=S.length-1,END=S[LAST].y+13;const gates=S.filter(s=>s.gate).map(s=>(s.stop=s.y,Object.assign(Object.create(s),{y:s.y+6.1,src:s})));
const WV=`varying vec3 p;uniform float flip;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;p.y*=flip;gl_Position=projectionMatrix*viewMatrix*w;}`;
const P0=4.3;
const wallMat=(y0)=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{flip,a:ACC,y0:{value:y0}},vertexShader:WV,fragmentShader:`varying vec3 p;uniform vec3 a;uniform float y0;${NOISE}
void main(){float y=-p.z,z=p.y,k=floor((y-y0)/4.2+.5),u=y-y0-k*4.2,ex=step(2.5,mod(k,4.));
float up=exp(-max(z-3.35,0.)*1.05),low=.18+.82*smoothstep(-.2,3.3,z),E=1.15*exp(-u*u/4.2)*up*low;
float sh=0.;for(int i=0;i<4;i++){float s=1.+.6*float(i),d=s-z;sh+=(d>0.?exp(-d*3.2):exp(d*9.))*.55;}sh+=.9*exp(-abs(z-3.35)*1.5);sh*=exp(-pow(abs(u)/1.25,4.));
vec3 L=mix(sh*vec3(.80,.86,1.),E*mix(vec3(.82,.90,1.),a,.30),ex);
vec3 c=vec3(.040,.060,.118);float m=abs(fract((y-y0)/1.95+.5)-.5)*1.95;c*=.35+.65*smoothstep(.004,.02,m);c*=.96+.08*ns(vec3(y,z,0.)*60.);if(z<.27)c*=.55+.3*smoothstep(.255,.27,z);
vec3 o=c*(L*1.45+.045+.05*a*exp(-z*.7));gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`});
const P=(x,y,z)=>new T.Vector3(x,z,-y);
function quad(a,b,c,d,m,ru=1,rv=1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a,b,c,d].flatMap(v=>v.toArray()),3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,ru,0,ru,rv,0,rv],2));g.setIndex([0,1,2,0,2,3]);const o=new T.Mesh(g,m);world.add(o);return o}
deckT.wrapT=T.MirroredRepeatWrapping;const deckM=new T.MeshBasicMaterial({map:deckT,color:0xd8d2cc,side:T.DoubleSide}),edge=new T.MeshBasicMaterial({color:0x060403,side:T.DoubleSide});

const shell=[];
for(const s of[-1,1]){shell.push(quad(P(s*WALL,-37,0),P(s*WALL,74,0),P(s*WALL,74,9),P(s*WALL,-37,9),wallMat(P0+(s>0?2.1:0))),quad(P(s<0?-3.7:2.36,-37,.12),P(s<0?-2.36:3.7,-37,.12),P(s<0?-2.36:3.7,74,.12),P(s<0?-3.7:2.36,74,.12),deckM,1,6),quad(P(s*2.36,-37,0),P(s*2.36,74,0),P(s*2.36,74,.12),P(s*2.36,-37,.12),edge))}
shell.forEach(m=>m.frustumCulled=false);const endW=quad(P(-3.7,END,0),P(3.7,END,0),P(3.7,END,9),P(-3.7,END,9),new T.MeshBasicMaterial({map:endT}));
/* shelves and films on the walls: a small set that leapfrogs ahead of you */
const wallSet=[];for(const s of[-1,1]){for(let j=0;j<12;j++)if(j%4!==3){const G=unit(j+(s>0?5:0),s);world.add(G);wallSet.push({G,s,j})}else{const v=video('v-elder.mp4',1.9,1.07,{fs:1.1}),G=grp(at(v,0,1.85,.02));G.rotation.y=-s*PI/2;world.add(G);wallSet.push({G,s,j,film:v.children[0]})}}
const hallAt=y=>{let h=0;for(const g of gates)if(y>g.y)h=g.h;return h};
/* gates */
const AR=2.35,AH=5.42;gates.forEach(s=>{const a=HALLS[s.fin?0:s.h].a,sh=new T.Shape();sh.moveTo(-WALL,0);sh.lineTo(-AR,0);sh.lineTo(-AR,AH-AR);sh.absarc(0,AH-AR,AR,PI,0,true);sh.lineTo(AR,0);sh.lineTo(WALL,0);sh.lineTo(WALL,9);sh.lineTo(-WALL,9);
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{flip,a:{value:new T.Color(a)}},vertexShader:WV,fragmentShader:`varying vec3 p;uniform vec3 a;void main(){float d=p.y>${(AH-AR).toFixed(2)}?length(vec2(p.x,p.y-${(AH-AR).toFixed(2)}))-${AR.toFixed(2)}:abs(p.x)-${AR.toFixed(2)};float g=exp(-max(d,0.)*1.7);vec3 c=vec3(.040,.060,.118)*(.10+1.2*g)+a*.10*g*g;c*=smoothstep(9.,5.,p.y);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}),w=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false,curveSegments:48}),m);
 const pts=[];for(let i=0;i<=6;i++)pts.push(new T.Vector3(-AR,(AH-AR)*i/6,0));for(let i=1;i<=40;i++){const t=PI-i/40*PI;pts.push(new T.Vector3(Math.cos(t)*AR,AH-AR+Math.sin(t)*AR,0))}for(let i=5;i>=0;i--)pts.push(new T.Vector3(AR,(AH-AR)*i/6,0));const cv=new T.CatmullRomCurve3(pts,false,'centripetal'),G=grp(w,at(new T.Mesh(new T.TubeGeometry(cv,140,.075,12),M.gold),0,0,.37),at(new T.Mesh(new T.TubeGeometry(cv,140,.028,8),M.brass),0,0,.45));
 const v=video(s.fin?'v-elder.mp4':HALLS[s.h].v,AR*2,AH,{arch:1,bare:1,k:s.fin?.36:.40,ox:s.fin?-.02:0});v.position.set(0,AH/2,.12);G.add(v);s.film=v;
 G.position.copy(P(0,s.y,0));world.add(G);s.gate=G;
 if(s.type!=='count'){const W=4.9,H=3.1,f=face(W,H,(g,w,h)=>{const sh=k=>{g.shadowColor='#000b';g.shadowBlur=k};sh(26);
   if(s.fin){caps(g,'Take-home message',w/2,26,{a:'center',s:11,c:a});txt(g,'Every medicine, mapped.',w/2,46,{f:'t',s:33,a:'center',max:w});const u=txt(g,'Accurate lists + patient education + a team that reviews and deprescribes = safer medicines for older adults.',w/2,112,{s:19,a:'center',max:w-90});txt(g,'Thank you. Questions?',w/2,u+16,{f:'t',i:1,s:26,a:'center',c:a})}
   else{caps(g,`Part ${+s.no} of 7`,w/2,4,{a:'center',s:11,c:'#f1e6d0'});txt(g,s.no,w/2,18,{f:'t',s:126,a:'center',c:a});const e=txt(g,s.name,w/2,156,{f:'t',s:38,a:'center',max:w-70,lh:1.08,fit:2});txt(g,s.q,w/2,e+10,{f:'b',i:1,s:19.5,a:'center',max:w-20,fit:1})}});f.position.set(0,s.fin?2.15:2.0,.95);f.material.depthWrite=true;f.material.alphaTest=.25;G.add(f);f.layers.set(1);f.material.depthTest=false;s.words=f}});

gates.forEach(g=>{const s=g.src;s.gateG=g.gate;s.film=g.film;s.words=g.words;s.gy=g.y});
/* ---------- lilies and water ---------- */
{const pk=[[.98,.80,.84],[.93,.56,.69],[.84,.26,.46]],lg=new T.BufferGeometry(),lp=[],lc=[];for(let i=0;i<lily.t.length;i++){const t=lily.t[i],y=lily.p[i*3+2];lp.push(lily.p[i*3],y,-lily.p[i*3+1]);const a=t<.45?0:1,f=t<.45?t/.45:(t-.45)/.55,sh=.22+.42*Math.min(1,y*1.1);lc.push(...(i>=lily.s?[.57,.33,.05]:pk[a].map((q,n)=>(q+(pk[a+1][n]-q)*f)*sh)))}lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));lg.setAttribute('color',new T.Float32BufferAttribute(lc,3));lg.setIndex(lily.f);
 const cnt=Math.floor(END/2.7),A=new T.InstancedMesh(lg,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),cnt),B=new T.InstancedMesh(new T.CircleGeometry(1,40,.15,6).rotateX(-PI/2),new T.MeshBasicMaterial({color:new T.Color(.022,.055,.017),side:T.DoubleSide}),cnt),q=new T.Matrix4(),o=new T.Object3D();for(let i=0;i<cnt;i++){const y=3+i*2.7,x=(i%2?1:-1)*(1.1+((i*37)%10)/9);o.position.copy(P(x,y,.02));o.scale.setScalar(.15+(i%4)*.015);o.rotation.y=i*1.7;o.updateMatrix();A.setMatrixAt(i,o.matrix);o.position.copy(P(x-.2,y+.12,.012));o.scale.setScalar(.22);o.updateMatrix();B.setMatrixAt(i,o.matrix)}A.frustumCulled=B.frustumCulled=false;world.add(A,B)}
const res=new T.Vector2(),rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
const water=new T.Mesh(new T.PlaneGeometry(4.72,80).rotateX(-PI/2),new T.ShaderMaterial({uniforms:{time,eye:{value:cam.position},mir:{value:rt.texture},res:{value:res},vm:{value:cam.matrixWorldInverse},pm:{value:cam.projectionMatrix}},vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
fragmentShader:`varying vec3 w;uniform float time;uniform vec3 eye;uniform sampler2D mir;uniform vec2 res;uniform mat4 vm,pm;${NOISE}
float hgt(vec2 q){return(ns(vec3(q*vec2(1.6,2.1),time*.42))*.72+ns(vec3(q*vec2(3.3,4.2)+7.,time*.6))*.28)*.058+ns(vec3(q*vec2(5.,10.),time*1.1))*.0042;}
vec2 pr(vec3 d){vec4 c=pm*vec4(mat3(vm)*d,0.);return c.xy/c.w*.5;}
void main(){vec2 q=vec2(w.x,mod(-w.z,61.));vec3 I=normalize(w-eye);float D=distance(w,eye),e=.012+.004*D,h=hgt(q);vec2 g=vec2(hgt(q+vec2(e,0))-h,hgt(q+vec2(0,e))-h)/e*.62/(1.+D*.07);
vec3 N=normalize(vec3(-g.x,1.,g.y)),r=reflect(I,N);r.y=max(r.y,.004);vec2 uv=clamp(gl_FragCoord.xy/res+pr(vec3(r.x,-r.y,r.z))-pr(I),.002,.998);vec3 m=texture2D(mir,uv,.6).rgb;float ct=clamp(dot(-I,N),0.,1.),fr=.02+.98*pow(1.-ct,5.);vec3 o=min(m,2.)*.8*mix(.34,.9,clamp(fr*2.,0.,1.))+.0012;
vec2 k=q*vec2(3.,8.);k+=1.4*vec2(ns(vec3(k*.6,time*.12)),ns(vec3(k*.6+9.,time*.12)));float v=abs(ns(vec3(k,time*.16))*.6+ns(vec3(k*2.1,time*.2))*.4-.5),fw=fwidth(v);o+=vec3(1.,.74,.48)*.036*(1.-smoothstep(0.,.018+fw,v))*smoothstep(.3,.65,ns(vec3(q*1.4,time*.1)))*(1.-smoothstep(3.,16.,D));gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`}));scene.add(water);
/* dust */
const dg=new T.BufferGeometry(),dp=[];{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<150;i++)dp.push((r()-.5)*6.6,.3+r()*4.6,r()*24)}dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
const dust=new T.Points(dg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time,cz:{value:0},px:{value:1}},vertexShader:`uniform float time,cz,px;varying float a;void main(){vec3 q=position;float s=q.x*9.+q.z;q.z=cz+2.-mod(cz+q.z,24.);q+=vec3(sin(time*.21+s),sin(time*.17+s*1.7),0.)*.16;vec4 v=viewMatrix*vec4(q,1.);a=(.25+.4*fract(s*3.3))*smoothstep(22.,6.,-v.z)*smoothstep(.5,1.4,-v.z);gl_PointSize=clamp(px*7./-v.z,1.3*px,4.*px);gl_Position=projectionMatrix*v;}`,fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.93,.82,a*smoothstep(.5,.2,r));}`}));dust.frustumCulled=false;scene.add(dust);


const key=new T.PointLight(0xffe2bd,5,9,1.6),fill=new T.PointLight(0xbcd0ff,3,9,1.6),amb=new T.HemisphereLight(0xcfdcff,0x3a2416,.55),hl=new T.PointLight(0xfff1dc,3.2,3.4,1.5),hl2=new T.PointLight(0xaecbff,1.6,3.2,1.5),spot=new T.SpotLight(0xfff4e4,0,6,.45,.6,1.2);world.add(key,fill,amb,hl,hl2,spot,spot.target);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.radius=5;spot.shadow.bias=-.0006;spot.shadow.camera.near=.4;spot.shadow.camera.far=5;R.shadowMap.autoUpdate=false;
const dev=gltf.scene,dn={};dev.traverse(o=>{dn[o.name]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.material.envMapIntensity=.42;if(o.material.map)o.material.map.anisotropy=8}});
{const am=dn['Carton_Amlodipine'];if(am)am.visible=false;const ph=dn['Phone_+_app']||dn['Phone__app'];if(ph)ph.position.x-=.105}


/* ---------- a slide: pills close to the lens, words beside them ---------- */
const DIST=2.6,PAL=[['#e8472a','#f7f4ee'],['#1f56d6','#f7f4ee'],['#f0a21c','#ffd34a'],['#0f9d8d','#f7f4ee'],['#7d3fc4','#f7f4ee']];
const small=n=>{const q=[()=>cap(...PAL[0],.40,.074),()=>cap(...PAL[2],.40,.074),()=>cap(...PAL[1],.40,.074),()=>round('#f2a08f',.125,.066),()=>caplet('#f6f4f0',.32,.145,.042),()=>gel('#0fb3a2',.135,.082),()=>cap(...PAL[4],.40,.074)][n%7]();return q};
const plane=(w,h,draw)=>{const m=face(w,h,(g,W,H)=>{g.shadowColor='#000a';g.shadowBlur=14;draw(g,W,H)});m.layers.set(1);m.material.depthTest=false;m.material.opacity=0;m.renderOrder=9;return m};
/* capsule whose coloured part is the value */
const measure=(v,c,L=.66,r=.088)=>{const G=new T.Group(),e=cap('#f7f4ee','#f7f4ee',L,r),cut=r*2+ (L-r*2)*0,y=-L/2+L*v,m=new T.MeshPhysicalMaterial({color:c,roughness:.22,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1}),p=[];for(let i=0;i<=40;i++){const q=-L/2+(y+L/2)*i/40,a=L/2-r,d=Math.abs(q)>a?Math.sqrt(Math.max(0,r*r-(Math.abs(q)-a)**2)):r;p.push(new T.Vector2(d*1.018+.0005,q))}const t=new T.Mesh(new T.LatheGeometry(p,56),m);G.add(e,t);return G};
function build(i){const s=S[i];if(!s||s.gate||s.G)return;const tall=cam.aspect<1,a=HALLS[s.h].a,G=new T.Group(),hh=DIST*Math.tan(cam.fov*PI/360),hw=hh*cam.aspect,txts=[],objs=[];
 G.position.copy(P(s.x-Math.sin(s.w)*DIST,s.y+Math.cos(s.w)*DIST,1.7));G.rotation.y=s.w;
 /* words live in a 3.0 x 2.2 field, then fit the screen */
 const FW=s.wide?3.95:2.72,FH=2.16,sc=tall?Math.min(hw*1.86/FW,hh*1.12/FH):Math.min((s.wide?hw*1.86:hw*1.26)/FW,hh*1.80/FH),fx=tall?-hw*.93:s.wide?-hw*.93:hw*.97-FW*sc,fy=tall?hh*.20:hh*.92,F=new T.Group();F.scale.setScalar(sc);F.position.set(fx,fy,0);G.add(F);
 const T_=(w,h,x,y,d,draw)=>{const m=plane(w,h,draw);m.position.set(x+w/2,-y-h/2,0);F.add(m);txts.push({m,d,x:m.position.x,y:m.position.y});return m},O=(o,x,y,z,d,sc=1,r)=>{o.position.set(x,-y,z);o.scale.multiplyScalar(sc);if(r)o.rotation.set(...r);F.add(o);objs.push({o,d,p:o.position.clone(),r:o.rotation.clone(),n:objs.length});return o};
 let y=0;if(s.k){T_(FW,.13,0,y,0,(g,W)=>caps(g,s.k,0,2,{s:7.6,c:a,ls:.05,max:W-2,fit:1}));y+=.15}
 const ts=(s.ts||(s.title?.46:.27))*100;{const c=document.createElement('canvas').getContext('2d');let z=ts,n;const mx=FW*100-(s.wide?75:4);for(;;){c.font=`600 ${z}px "Playfair Display",Georgia,serif`;n=lines(c,s.t,mx).length;if(n<=(s.title?2:s.ts?3:s.wide?1:2)||z<12)break;z*=.95}if(n===2&&!s.title&&!s.ts&&z>23)z=23;c.font=`600 ${z}px "Playfair Display",Georgia,serif`;n=lines(c,s.t,mx).length;const h=(n*z*1.1+z*.32)/100;T_(FW,h,0,y,.06,(g,W)=>txt(g,s.t,0,1,{f:'t',s:z,max:mx,lh:1.1}));y+=h+.03}
 const para=(t,z,o={})=>{const c=document.createElement('canvas').getContext('2d');c.font=`${o.i?'italic ':''}${o.w||500} ${z}px "EB Garamond",Georgia,serif`;const n=lines(c,t,FW*100-4).length,h=(n*z*1.2+z*.4)/100;T_(FW,h,0,y,o.d||.2,(g,W)=>txt(g,t,0,1,{s:z,max:W-4,lh:1.2,...o}));y+=h+.03};
 if(s.lead)para(s.lead,s.title?19:12.4,{c:'#e9e0cd'});if(s.title&&s.foot){y+=.05;para(s.foot,13,{i:1,c:a,d:.3})}
 if(s.big1){const bw=Math.min(1.25,s.big1[0].length*.205+.06);T_(bw,.38,0,y,.14,(g,W)=>txt(g,s.big1[0],0,1,{f:'t',s:32,c:a,max:W-2,fit:1}));T_(FW-bw-.06,.38,bw+.04,y,.18,(g,W,H)=>txt(g,s.big1[1],0,H/2,{s:12,v:1,max:W-2,fit:3,maxh:H-3}));y+=.43}
 const fh=s.foot&&!s.title?.25:0,bh=s.box?.46:0;
 if(s.big){const w=FW/3,H=s.bars?.72:FH-y-fh-.05;s.big.forEach(([v,t,q,f],k)=>{const o=measure(f,k===1?'#f0a21c':k===2?'#1f56d6':'#e8472a',H*.72,.082);O(o,k*w+.10,y+H*.44,.05,.2+k*.07,1,[.12,0,-.07]);T_(w-.29-k*.012,H,k*w+.27+k*.024,y,.22+k*.07,(g,W)=>{const u=txt(g,v,0,2,{f:'t',s:22,c:a,max:W-1,fit:1}),z=s.bars?8.4:10.6;const e=txt(g,t,0,u+4,{s:z,max:W-1});txt(g,q,0,e+3,{s:z*.84,i:1,c:'#c9c3b6',max:W-1})})});y+=H+.03}
 if(s.bars){T_(FW,.14,0,y,.4,g=>caps(g,s.bars[0],0,2,{s:6.8,c:'#c9c3b6',ls:.04}));y+=.17;s.bars.slice(1).forEach(([t,v],k)=>{T_(1.28,.19,0,y,.44+k*.05,(g,W,H)=>txt(g,t,0,H/2,{s:9.4,v:1,max:W-2,fit:1}));const o=measure(v/100,'#1f56d6',1.0,.055);O(o,1.84,y+.095,.03,.44+k*.05,1,[0,0,-PI/2]);T_(.34,.19,2.40,y,.46+k*.05,(g,W,H)=>txt(g,v.toFixed(1),0,H/2,{f:'t',s:11.6,v:1}));y+=.205})}
 if(s.lights){s.lights.forEach(([t,c],k)=>{const b=new T.Mesh(new T.SphereGeometry(.05,24,16),glow(c,1.35));O(b,.07+k*.90,y+.09,0,.2+k*.05);T_(.76,.18,.16+k*.90,y,.2+k*.05,(g,W,H)=>txt(g,t,0,H/2,{s:10.6,w:600,v:1,max:W-1,fit:1}))});y+=.24}
 if(s.it){const c=tall&&0?1:s.col||1,rows=s.colFlow||Math.ceil(s.it.length/c);if(s.heads){s.heads.forEach((t,k)=>T_(FW/c-.05,.16,k*FW/c,y,.16,(g,W)=>txt(g,t,0,1,{f:'t',s:11.6,c:a,max:W,fit:1})));y+=.18}
  const rh=Math.min(.46,(FH-y-fh-bh)/rows),cw=FW/c;s.it.forEach((e,k)=>{const[t,q]=Array.isArray(e)?e:[e,''],C=s.colFlow?Math.floor(k/rows):k%c,r=s.colFlow?k%rows:Math.floor(k/c),x=C*cw,yy=y+r*rh,d=.22+(r*c+C)*.035,ps=Math.min(1,rh/.36)*(c>1?.80:1),ox=.21*ps;if(!s.device&&!s.plain)
   O(small(k+i),x+ox,yy+rh/2,.04,d,ps*.92,[.35+k*.7,.4+k*1.1,-.75+(k%3)*.45]);
   const gap=s.device||s.plain?.0:.44*ps+.02,tx=x+gap,w=cw-gap-.03;const m=T_(w,rh,tx,yy,d+.03,(g,W,H)=>{const n=s.num?(k+1)+'  ':'';if(s.arrow){const hf=W*.47;txt(g,t,0,H/2,{s:11.6,v:1,max:hf-8,fit:1,c:'#ddd4c1'});txt(g,'›',hf-3,H/2-1,{s:15,v:1,c:a});txt(g,q,hf+7,H/2,{f:'t',s:11.6,v:1,max:W-hf-8,fit:q.length>28?2:1,maxh:H-2})}
     else if(q){const hs=Math.min(13.4,H*.42),long=q.length*4.1>W*1.05,qs=Math.min(10,H*(long?.23:.30));let yv=(H-hs*1.16-qs*1.16*(long?2:1)-2)/2;const u=txt(g,n+t,0,yv,{f:'t',s:hs,max:W-1,fit:1});txt(g,q,0,u+2.5,{s:qs,c:'#d9d0be',max:W-1,fit:long?2:1})}
     else txt(g,n+t,0,H/2,{s:Math.min(13,H*(t.length*5>W?.36:.5)),v:1,max:W-1,fit:2,maxh:H-2})});if(s.go){m.userData.go=s.go[k]}});y+=rows*rh}
 if(s.box){T_(FW,.42,0,y+.03,.55,(g,W,H)=>{g.shadowBlur=0;g.fillStyle=s.red?'#a81c14':'#101b3aee';g.beginPath();g.roundRect(0,0,W,H,7);g.fill();g.strokeStyle=s.red?'#ff8d7c':a;g.lineWidth=.7;g.beginPath();g.roundRect(.6,.6,W-1.2,H-1.2,6.5);g.stroke();const u=txt(g,s.box[0],8,5,{f:'t',s:11.4,c:s.red?'#fff':a,max:W-16,fit:1});const e=txt(g,s.box[1],8,u+2,{s:10.6,max:W-16,fit:1});if(s.box[2])txt(g,s.box[2],8,e+1,{s:8.6,c:'#cfc8ba',max:W-16,fit:1})});y+=bh}
 if(fh)T_(FW,.25,0,FH-.24,.6,(g,W,H)=>txt(g,s.foot,0,H/2,{s:9.8,i:1,c:'#e3d8bf',v:1,max:W-2,fit:2,maxh:H-1}));
 if(s.refs)[0,1].forEach(k=>T_(FW/2-.1,FH-y,k*FW/2,y+.02,.2+k*.1,(g,W)=>{let v=2;REFS.slice(k*7,k?99:7).forEach((r,n)=>{txt(g,k*7+n+1,11,v,{f:'t',s:7.2,c:a,a:'right'});v=txt(g,r,17,v,{s:7,max:W-19,lh:1.06})+2.3})}));
 if(s.refs)T_(FW/2-.1,.2,FW/2,FH-.28,.5,(g,W)=>txt(g,'Photos: Pexels · Background videos: Mixkit · MediBridge concept and character: team',17,1,{s:7.4,i:1,c:'#d5cebf',max:W-19,fit:2}));
 if(s.quest){T_(1.55,1.3,0,y+.1,.2,(g,W)=>{let v=txt(g,'9 questions · Egyptian Arabic',0,2,{f:'t',s:12.6,c:a,max:W,fit:2});v=txt(g,'optional and anonymous\nfill in or answer aloud',0,v+6,{s:11.4});txt(g,'Q5 is open-ended: the right action after a missed dose depends on the medicine. Never automatically double the next dose.',0,v+7,{s:9.8,i:1,c:'#d5cebf',max:W-2})});T_(2.3,FH-y,1.65,y,.26,(g,W)=>{g.direction='rtl';QUEST.forEach((q,n)=>txt(g,q,W-2,n?21+(n-1)*(((FH-y)*100-34)/(QUEST.length-2)):1,{a:'right',s:n?10.8:14,w:n?500:700,c:n?INK:a,max:W-4,fit:1}))})}
 if(s.table)TABLE.forEach(([v,n,q],k)=>{const rw=(FH-.30-y)/TABLE.length,yy=y+k*rw;O(small(k),.10,yy+rw/2,.02,.2+k*.04,.42,[.3+k,.5,-.8]);T_(FW-.24,rw,.24,yy,.22+k*.04,(g,W,H)=>{txt(g,v,0,H/2,{f:'t',s:12.6,c:a,v:1,max:72,fit:1});txt(g,n,78,H/2,{s:10.2,w:600,v:1,max:142,fit:1});txt(g,q,224,H/2,{s:8.8,c:'#d5cebf',v:1,max:W-226,fit:1})})}),T_(FW,.22,0,FH-.27,.6,(g,W)=>txt(g,'Not used as headlines (source check pending): RR ~0.88, 10–20% PIM reduction, 35–40% STOPP/START improvement, OR 0.39, MD −0.57, RR 1.14.',0,1,{s:7.6,i:1,c:'#c9c3b6',max:W-2,fit:2}));
 if(s.gantt){const x0=1.72,w=.183,h=(FH-.24-y-.17)/9,cl=['#7d3fc4','#7d3fc4','#b8ad98','#f0a21c','#f0a21c','#0f9d8d','#0f9d8d','#e0567f','#e0567f'];T_(FW,.16,0,y,.14,(g)=>{txt(g,'after',134,3,{s:8,i:1,c:'#c9c3b6'});for(let k=0;k<12;k++)txt(g,k+1,(x0+(k+.5)*w)*100,2,{s:9.6,w:600,a:'center',c:'#e9dfc9'})});y+=.17;GANTT.forEach(([t,d,b,e],k)=>{T_(1.7,h,0,y+k*h,.18+k*.03,(g,W,H)=>{txt(g,t,0,H/2,{s:10.4,v:1,max:130,fit:1});txt(g,d,134,H/2,{s:9,v:1,c:a})});const L=(e-b+1)*w-.02;O(cap(cl[k],'#f7f4ee',Math.max(L,.165),.058),x0+(b-1)*w+L/2+.01,y+(k+.5)*h,.03,.2+k*.035,1,[0,0,-PI/2])});
  [[5,4],[12,8]].forEach(([k,r])=>O(new T.Mesh(new T.OctahedronGeometry(.045),M.gold),x0+(k-.5)*w,y+(r+.5)*h,.13,.55));T_(FW,.2,0,FH-.18,.6,(g,W)=>txt(g,'Gold marks: kit ready (W5), results shared (W12) · Week 1 = 3 January 2027',0,2,{s:9.6,i:1,c:'#e3d8bf',max:W,fit:1}))}
 /* the big medicines on the left */
 const H=new T.Group(),lw=tall?hw*2:hw*2-FW*sc-hw*.10,cx=tall?0:-hw+lw*.50,cy=tall?hh*.60:0,big=Math.min(1.25,tall?hw*.95:lw/.98)*(tall?.62:1);H.position.set(cx-(s.device?.02:0),cy-(s.device&&!tall?.10:0),.12);H.scale.setScalar(big*(s.device?.84:1));G.add(H);let tick,hero_;
 if(s.wide&&!tall){H.position.set(hw*.86,hh*.74,.1);H.scale.setScalar(.30)}else if(s.wide)H.scale.setScalar(.4);
 if(s.dots){const g0=new T.SphereGeometry(.0225,16,10);g0.scale(1,1,.55);const m=new T.InstancedMesh(g0,new T.MeshPhysicalMaterial({roughness:.22,clearcoat:1,envMapIntensity:1.1}),325),q=new T.Matrix4(),r=new T.Color('#d8301f'),w=new T.Color('#f4efe6');for(let k=0;k<325;k++){q.makeTranslation((k%13-6)*.056,(12-(k/13|0))*.056,0);m.setMatrixAt(k,q);m.setColorAt(k,k<99?r:w)}m.rotation.set(-.08,.30,.04);m.scale.setScalar(1.02);H.add(m);tick=(t,z)=>{m.rotation.y=.30+Math.sin(t*.4)*.06+z*.9}}
 else if(s.device){const D_=grp(dev);dev.scale.setScalar(2.45);D_.position.set(-.02,-.36,0);const st=grp(at(cyl(.56,.10,M.navy,.56,72),0,-.055,0),at(cyl(.575,.022,M.gold,.575,72),0,-.006,0),at(cyl(.558,.02,paint('#0d1326',.12,.3),.558,72),0,.0,0),at(new T.Mesh(new T.TorusGeometry(.575,.006,8,90),glow('#9fc6ff',1.6)),0,-.10,0));st.children[3].rotation.x=PI/2;st.children[2].receiveShadow=true;dev.position.y=.020;const tilt=grp(st,D_);st.position.copy(D_.position);tilt.rotation.x=.17;H.add(tilt);const car=dn['Carton_Metformin'],las=dn['Laser_scan_line'],lz=las?.position.z;if(las)las.material=glow('#ff3524',2.2);tick=(t,z)=>{D_.rotation.y=.42+Math.sin(t*.4)*.30+z*1.6;if(las)las.position.z=lz+Math.sin(t*2.2)*.018}}
 else{hero_=hero(i,a);if(s.vid){hero_.userData.main.visible=false;const v=video(s.vid,.68,.68,{round:1,ox:s.vid==='v-elder.mp4'?-.09:s.vid==='v-pharmacy.mp4'?.1:0,k:1});v.rotation.y=.16;H.add(v);const c=cap(...PAL[i%5],.44,.082);c.position.set(.30,-.44,.22);if(s.plain)hero_.visible=false;else H.add(c);tick=(t,z)=>{c.rotation.set(.5+z*2,.4+Math.sin(t*.5)*.15,-1+z);v.rotation.y=.16+Math.sin(t*.35)*.08+z*.6;hero_.userData.tick(t,.5+z*.8)}}else tick=(t,z)=>hero_.userData.tick(t,.5+z*.8);H.add(hero_)}
 s.G=G;s.txts=txts;s.objs=objs;s.H=H;s.F=F;s.hp=H.position.clone();s.tick=tick;world.add(G);G.traverse(o=>{if(o.material?.map&&!o.material.map.isVideoTexture&&o.layers.mask===2)R.initTexture(o.material.map)})}
function drop(i){const s=S[i];if(!s?.G)return;world.remove(s.G);s.G.traverse(o=>{if(o.isMesh&&!isDev(o)){o.geometry.dispose();if(o.layers.mask===2){o.material.map.dispose();o.material.dispose()}}});if(s.device)dev.removeFromParent();s.G=null}
const isDev=o=>{for(let q=o;q;q=q.parent)if(q===dev)return true;return false};

/* ---------- picture ---------- */
let main,dofOn=!calm,ratio=1;const scr=new T.Scene(),ocam=new T.OrthographicCamera(-1,1,1,-1,0,1),fin=new T.ShaderMaterial({depthTest:false,uniforms:{t:{value:null},d:{value:null},res:{value:new T.Vector2()},foc:{value:3},ap:{value:1},near:{value:cam.near},far:{value:cam.far},dark:{value:0},sc:{value:new T.Vector4()},time},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D t,d;uniform vec2 res;uniform float foc,ap,near,far,dark,time;uniform vec4 sc;
float Z(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}float co(float z){return clamp(abs(1./z-1./foc)*ap*foc*.9-.10*ap,0.,1.);}
void main(){vec3 c=texture2D(t,v).rgb;if(ap>.01){float z=Z(v),k=co(z),W=1.;vec3 s=c;for(int i=1;i<26;i++){float f=float(i),r=sqrt(f/26.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r*res.y*.0115/res;vec2 u=v+o;float q=Z(u),b=co(q);float w=q<z-.05?b:min(b,k);w=smoothstep(r-.25,r+.25,w*1.1);s+=min(texture2D(t,u).rgb,vec3(1.8))*w;W+=w;}c=s/W;}
c=mix(c,.78+(1.-exp(-(c-.78)*2.2))*.24,step(.78,c));vec2 q=v-.5;c*=1.-dot(q,q)*.62;c*=1.-sc.x*smoothstep(sc.y,sc.z,mix(v.x,1.-v.y,sc.w))*smoothstep(2.9,3.6,Z(v));c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.0035;c*=1.-dark;gl_FragColor=vec4(max(c,0.),1.);
#include <colorspace_fragment>
}`});scr.add(new T.Mesh(new T.PlaneGeometry(2,2),fin));
function size(){if(started)rebuild=1;const w=innerWidth,h=innerHeight,a=w/h,dpr=Math.min(devicePixelRatio||1,1.75)*ratio;R.setPixelRatio(dpr);R.setSize(w,h,false);R.getDrawingBufferSize(res);const f=a<1?62:50;GD=clamp(3.35/(Math.tan(f*PI/360)*a),6.1,8.4);cam.fov=f;cam.aspect=a;cam.updateProjectionMatrix();
 main?.dispose();main=new T.WebGLRenderTarget(res.x,res.y,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(res.x,res.y)});fin.uniforms.t.value=main.texture;fin.uniforms.d.value=main.depthTexture;fin.uniforms.res.value.copy(res);rt.setSize(res.x*.5|0,res.y*.5|0);dust.material.uniforms.px.value=dpr;}

size();addEventListener('resize',size);


const TT=5;let cur=-1,mx=0,my=0,sx=0,sy=0,lx=0,ly=0,lxT=0,lyT=0;
/* ---------- motion: one spring moves everything, so nothing ever jerks ---------- */
let u=0,v=0,uT=0,soft=0,dark=1,fade=null,last=0,wheelT=0,busy=0;
const q5=x=>x*x*x*(x*(x*6-15)+10),lerp=(a,b,t)=>a+(b-a)*t;
function at_(q){const i=clamp(Math.floor(q),0,LAST-1),f=clamp(q-i,0,1),a=S[i],b=S[i+1],e=f*f*(3-2*f);return{y:lerp(a.y,b.y,f),x:lerp(a.x,b.x,e),w:lerp(a.w,b.w,e),f,i}}
function go(i,jump){INTRO.leave();i=clamp(i,0,LAST);if(jump||Math.abs(i-u)>2.6){if(Math.abs(i-u)<.01)return;fade={to:i,t:0};return}build(i);uT=i}
const next=()=>{if(!started)return start();if(INTRO.next(cur))return;if(fade)return;go(Math.min(Math.round(u)+2,Math.floor(uT+1e-3)+1))},prev=()=>{if(INTRO.prev())return;if(!fade)go(Math.ceil(uT-1e-3)-1)};
function move(dt){if(fade){fade.t+=dt;if(fade.t<.45)dark=Math.max(dark,q5(fade.t/.45));else{if(!fade.cut){fade.cut=1;const g=S[fade.to].gate;u=soft=Math.max(0,fade.to-(g?.25:.30));uT=fade.to;v=0;if(!fade.to)u=soft=0}dark=1-q5(clamp((fade.t-.45)/.8,0,1));if(fade.t>1.25)fade=null}if(fade&&!fade.cut)return}else dark+=(0-dark)*(1-Math.exp(-dt*3));
 if(calm){u=soft=uT;return}
 /* the target itself glides, then a critically damped spring follows it */
 soft+=(uT-soft)*(1-Math.exp(-dt*4.2));const w=3.4,n=4;for(let k=0;k<n;k++){const h=dt/n;v+=(w*w*(soft-u)-2*w*v)*h;u+=v*h}if(Math.abs(uT-u)<2e-4&&Math.abs(v)<2e-4){u=soft=uT;v=0}}

const secs=$('secs');HALLS.slice(0,8).forEach((h,i)=>{const b=document.createElement('button');b.type='button';b.textContent=h.n;b.onclick=()=>go(S.findIndex(s=>s.h===i),1);secs.append(b)});
S.forEach((s,i)=>{const l=document.createElement('li'),b=document.createElement('button'),k=document.createElement('i');b.type='button';k.textContent=i+1;b.append(k,s.t);b.onclick=()=>{$('map').classList.remove('show');go(i,1)};l.append(b);$('ml').append(l)});
const queue=[];function arrive(i){cur=i;setTimeout(()=>dispatchEvent(new Event('show')));const s=S[i];$('n').textContent=`${i+1} / ${S.length}`;[...secs.children].forEach((b,k)=>b.classList.toggle('on',k===s.h));document.documentElement.style.setProperty('--acc',HALLS[s.h].a);setCursor(HALLS[s.h].a);$('notes').textContent=notes[i]||'No notes for this one.';$('sr').textContent=`${i+1}. ${s.t}. ${notes[i]||''}`;try{history.replaceState(null,'','#s'+(i+1))}catch{}
 S.forEach((q,k)=>{if(q.G&&(k<i-2||k>i+3))drop(k)});build(i);queue.length=0;queue.push(i+1,i-1,i+2);const on=new Set([HALLS[s.h].v,HALLS[S[Math.min(LAST,i+3)].h].v]);S.slice(Math.max(0,i-1),i+3).forEach(q=>{if(q.vid)on.add(q.vid);if(q.fin)on.add('v-elder.mp4')});for(const k in vids)if(k!=='v-count.mp4'){if(on.has(k)&&started)vids[k].play().catch(()=>{});else vids[k].pause()}if(s.type==='count'&&started){count.start()}}

const tint=new T.Color();let slow=0,fc=0;
function render(dt){if(INTRO.on()){INTRO.frame();R.setRenderTarget(main);R.render(INTRO.scene,INTRO.cam);R.setRenderTarget(null);fin.uniforms.ap.value=0;fin.uniforms.dark.value=0;fin.uniforms.sc.value.set(0,0,1,0);R.render(scr,ocam);return}if(count.frame(u)&&cur===0&&uT===0&&!fade)next();time.value+=dt;const t=time.value;move(dt);if(wheelT>0&&(wheelT-=dt)<=0)uT=Math.round(uT+clamp(uT-busy,-.3,.3)*.9);
 const near=clamp(Math.round(u),0,LAST);if(rebuild){rebuild=0;S.forEach((q,k)=>drop(k));cur=-1}if(near!==cur)arrive(near);if(queue.length&&Math.abs(v)<.9){const k=queue.shift();if(S[k]&&Math.abs(k-near)<4)build(k)}
 const k=1-Math.exp(-dt*3);sx+=(mx-sx)*k;sy+=(my-sy)*k;lx+=(lxT-lx)*k;ly+=(lyT-ly)*k;const p=at_(u),sw=0,hum=Math.sin(PI*p.f),bank=clamp(v,-1,1);
 cam.position.set(p.x+sx*.10*sw+Math.sin(t*.23)*.012*sw,1.7-.05*hum*hum*(S[p.i].gate?.3:1)+Math.sin(t*.4)*.010*sw-sy*.05,-(p.y+Math.sin(t*.17)*.02*sw));cam.rotation.set(-sy*.022+ly+(S[near].gate?.05*(1-Math.min(1,Math.abs(u-near)*2.5)):0),p.w-sx*.03+lx,0,'YXZ');cam.updateMatrixWorld();
 const cy=-cam.position.z,snap=Math.floor(cy/37)*37;shell.forEach(m=>m.position.z=-snap);water.position.z=cam.position.z-20;dust.material.uniforms.cz.value=cam.position.z;tint.set(HALLS[hallAt(cy)].a);ACC.value.lerp(tint,1-Math.exp(-dt*1.6));
 for(const q of wallSet){const o=P0+(q.s>0?2.1:0),b=Math.ceil((cy-3-o)/4.2),n=b+(((q.j-b)%12)+12)%12,y=o+n*4.2,d=y-cy;q.G.visible=d<34&&y<END-1&&!gates.some(g=>Math.abs(g.y-y)<1.4)&&!(q.film&&S.some(s=>s.wide&&Math.abs(s.y+2-y)<4.5));if(q.film){q.G.position.copy(P(q.s*WALL,y,0));const m=V[HALLS[hallAt(y)].v];if(q.film.material.map!==m)q.film.material.map=m;if(q.s>0&&q.film.material.color)q.film.material.color.setScalar(.22+.78*q5(clamp((d-5)/6,0,1)))}else{q.G.position.z=-y;q.G.userData.lod(d<5)}}
 /* slides: everything is a smooth function of how far away you are */
 S.forEach((s,i)=>{if(!s.G)return;const z=u-i,on=z>-.72&&z<.5;s.G.visible=on;if(!on)return;const g=S[i-1]?.gate?.62:1;for(const q of s.txts){const a=q5(clamp((z+(.44-q.d*.30)*g)/(.24*g),0,1)),o=1-q5(clamp((z-.10-q.d*.10)/.20,0,1));q.m.material.opacity=a*o;q.m.visible=a*o>.004;q.m.position.x=q.x+(1-a)*.20;q.m.position.y=q.y-(1-a)*.03+(1-o)*.10}
  for(const q of s.objs){const a=q5(clamp((z+(.50-q.d*.30)*g)/(.32*g),0,1)),o=q5(clamp((z-.06)/.40,0,1)),e=1-a;q.o.position.set(q.p.x+e*(.5+q.n%3*.25)+o*(q.p.x-1)*.5,q.p.y+e*((q.n%2?1:-1)*.35)+Math.sin(TT*.7+q.n*1.3)*.010,q.p.z+e*-.5+o*.55);q.o.visible=a>.01;const f=s.gantt||s.bars||s.big?.12:1;q.o.rotation.set(q.r.x+(e*2.2-o*1.4)*f+Math.sin(TT*.45+q.n)*.10*f,q.r.y+(e*1.6+o)*f+TT*.10*(f===1?1:0),q.r.z+(e*1.2)*f+Math.sin(TT*.38+q.n*2)*.07*f)}
  const a=q5(clamp((z+.62*g)/(.50*g),0,1)),o=q5(clamp((z-.04)/.44,0,1));s.H.position.set(s.hp.x-(1-a)*.55-o*.35,s.hp.y-(1-a)*.42+o*.22,s.hp.z-(1-a)*.9+o*.5);s.H.visible=a>.01;s.tick?.(TT,z)});
 gates.forEach(s=>{const d=s.y-cy;s.gate.visible=d>-9&&d<34;s.film.material.opacity=d<0?0:q5(clamp((d-.7)/2.6,0,1));s.film.visible=d>.7;if(s.words){const z=u-S.indexOf(s.src);s.words.material.opacity=q5(clamp((z+.42)/.34,0,1))*(1-q5(clamp((z-.08)/.20,0,1)));s.words.visible=s.words.material.opacity>.004}});
 /* light follows the medicines */
 const L=S[near],r=1-Math.min(1,Math.abs(u-near)*2);hl.position.set(-.9,.75,.95);hl2.position.set(.8,-.5,.8);{const e=cam.matrixWorld;for(const q of[hl,hl2]){q.position.z-=DIST*.92;q.position.applyMatrix4(e)}}key.position.set(cam.position.x+.8,3.0,cam.position.z-1.6);fill.position.set(cam.position.x-1.6,1.4,cam.position.z-1.4);
 const dv=S[DV];if(dv.G&&Math.abs(u-DV)<.7){spot.intensity=9*r;hl.intensity=1.3;key.intensity=1.6;const c=new T.Vector3();dv.H.getWorldPosition(c);spot.target.position.copy(c);spot.position.set(c.x+.5,c.y+2.1,c.z+1.3);R.shadowMap.needsUpdate=true}else{spot.intensity=0;hl.intensity=3.4;key.intensity=4.2}
 water.visible=dust.visible=false;world.scale.y=-1;flip.value=-1;eye.value.set(cam.position.x,-cam.position.y,cam.position.z);world.updateMatrixWorld();cam.layers.set(0);R.setRenderTarget(rt);R.render(scene,cam);world.scale.y=1;flip.value=1;eye.value.copy(cam.position);world.updateMatrixWorld();water.visible=dust.visible=true;
 R.setRenderTarget(main);R.render(scene,cam);R.setRenderTarget(null);const U=fin.uniforms,tl=cam.aspect<1;U.foc.value=L.gate?lerp(2.5,5.7,r):2.45;U.ap.value=dofOn?1:0;U.dark.value=dark;const w=L.gate?0:q5(clamp(1-Math.abs(u-near)*3.2,0,1));U.sc.value.set(w*(L.wide?.80:.60),L.wide?-.2:tl?.30:.24,L.wide?.05:tl?.46:.48,tl?1:0);R.render(scr,ocam);
 R.autoClear=false;cam.layers.set(1);const op=1-dark;if(op<.98)S.forEach(s=>s.txts?.forEach(q=>q.m.material.opacity*=op));if(op>.02)R.render(scene,cam);cam.layers.set(0);R.autoClear=true}
function loop(t){requestAnimationFrame(loop);const raw=Math.min(.3,(t-last)/1000);last=t;if(document.hidden||self.FILM?.on())return;render(Math.min(.1,raw));if(R.info.programs.length!==held.size)hold();if(++fc>20){slow=slow*.93+raw*.07;if(slow>.030&&fc>60&&Math.abs(v)<.01){fc=0;if(dofOn&&ratio<.8)dofOn=false;else if(ratio>.55){ratio*=.82;size();rebuild=0}}}}
/* ---------- controls ---------- */
function start(){if(started||$('go').disabled)return;started=true;$('veil').classList.add('off');const h=+(location.hash.match(/^#s(\d+)$/)||[])[1];cur=-1;for(const k in vids){vids[k].play().then(()=>{if(k!=='v-count.mp4'&&k!=='v-elder.mp4')vids[k].pause()}).catch(()=>{})}if(h>1&&h<=S.length){u=uT=soft=h-1;dark=1}else dark=1;wake()}
let idle;const wake=()=>{document.body.classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>document.body.classList.add('idle'),3500)};
$('go').onclick=start;addEventListener('pointermove',e=>{wake();if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));}});
let drag=null;const cv=$('c');cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:0};try{cv.setPointerCapture(e.pointerId)}catch{}});
const ray=new T.Raycaster();cv.addEventListener('pointerup',e=>{const d=drag;drag=null;lxT=lyT=0;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(e.pointerType!=='mouse'&&d.m>40){(Math.abs(dx)>Math.abs(dy)?dx:dy)<0?next():prev();return}if(d.m>8)return;const s=S[cur];if(s?.G&&cur===2){ray.layers.set(1);ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);for(const h of ray.intersectObject(s.G,true)){let o=h.object;while(o&&!o.userData.go)o=o.parent;if(o){go(o.userData.go,1);return}}}e.clientX<innerWidth*.18?prev():next()});cv.addEventListener('pointercancel',()=>{drag=null;lxT=lyT=0});
addEventListener('wheel',e=>{if(e.target.closest('#map,#notes')||!started||fade)return;if(wheelT<=0)busy=Math.round(uT);uT=clamp(uT+clamp(e.deltaY*(e.deltaMode?30:1),-120,120)*.0011,Math.max(0,Math.round(u)-1),Math.min(LAST,Math.round(u)+1));wheelT=.30},{passive:true});
const tog=i=>$(i).classList.toggle('show'),full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});$('bn').onclick=()=>tog('notes');$('n').onclick=()=>tog('map');$('bf').onclick=full;
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='Escape'){$('map').classList.remove('show');$('notes').classList.remove('show');return}if(!started){if(k==='Enter'||k===' '||k==='ArrowRight'||k==='PageDown'){e.preventDefault();start()}return}
 if((k===' '||k==='Enter')&&e.target.closest?.('button'))return;if([' ','ArrowRight','ArrowDown','PageDown','Enter'].includes(k)){e.preventDefault();next()}else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}else if(k==='Home')go(0,1);else if(k==='End')go(LAST,1);else if(e.code==='KeyN')tog('notes');else if(e.code==='KeyM')tog('map');else if(e.code==='KeyF')full();else if(e.code==='KeyL'){dofOn=!dofOn;ratio=dofOn?1:.7;size();rebuild=0}});
/* walk the whole corridor once behind the curtain, so the graphics card has met every material before the audience does */
async function warm(){INTRO.warm(()=>{R.setRenderTarget(main);R.render(INTRO.scene,INTRO.cam);R.setRenderTarget(null)});const todo=S.map((_,i)=>i).filter(i=>i>0);let c=0;for(const i of todo){try{const k=i-1;build(k);build(i);dark=1;v=0;u=uT=soft=k+.5;cur=Math.round(u);queue.length=0;render(.0001);u=uT=soft=i;cur=i;dark=.5;queue.length=0;render(.0001)}catch(e){console.error('warm',i,e)}
 hold();S.forEach((q,k)=>{if(q.G&&k<i)drop(k)});$('msg').textContent=`Lighting the exhibits, ${++c} of ${todo.length}`;await new Promise(r=>setTimeout(r,0))}
 S.forEach((q,k)=>drop(k));u=uT=soft=0;v=0;cur=-1;dark=1;queue.length=0;time.value=1}
const held=new Set(),hold=()=>{for(const p of R.info.programs)if(!held.has(p)){held.add(p);p.usedTimes++}};
await warm();
$('msg').textContent='';$('go').disabled=false;arrive(0);
self.SHOW={next,prev,go:i=>{if(!started)start();go(i,1)},state:()=>({i:cur}),list:S.map(s=>[s.t,s.h])};dispatchEvent(new Event('show'));
self.__R=R;self.__t={intro(k){INTRO.begin();for(let i=0;i<=k;i++){INTRO.set(i);INTRO.frame(1)}render(0);INTRO.frame(1);render(0)},S,set(q){u=uT=soft=q;v=0;dark=0;fade=null;started=true;arrive(Math.round(q));[Math.floor(q),Math.ceil(q)].forEach(build);queue.length=0;render(.0001)},render,st:()=>({u:+u.toFixed(3),cur,anim:!!fade||Math.abs(u-uT)>.004,t:+time.value.toFixed(1),built:S.map((q,i)=>q.G?i:-1).filter(i=>i>=0),mem:R.info.memory,calls:R.info.render.calls})};
if(!location.hash.includes('still'))requestAnimationFrame(loop);document.body.dataset.ready=1}
main().catch(e=>{console.error(e);$('msg').textContent='The 3D exhibition could not start. Try Chrome or Edge with graphics acceleration turned on.'});

