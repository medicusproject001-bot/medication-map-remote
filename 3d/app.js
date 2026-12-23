import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {url,V,vids,M,setup,INK,CREAM,txt,caps,face,frame,box,cyl,grp,at,board,video,capsule,chain,person,paint,glow,F} from './engine.js';
import {count} from './count.js';import './film.js';import './arrows.js';import {INTRO} from './intro.js';import {S,HALLS} from './exhibits.js';
import {initShelves,unit,flip,eye,NOISE} from './shelf.js';
import {hero,writer} from './pills.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,WALL=3.7,GAP=3.9,PI=Math.PI;
const CH={'c-thumb':.722,'c-teach':1.014,'c-cool':.417,'c-shock':.842,'c-think':.619,'c-shrug':1.021,'c-tired':1.101,'c-fall':1.783,'c-lab':.992,'c-read':.917,'c-drip':.692,'c-cheer':.852,'c-run':.925,'c-peek':.626,'c-rest':1.11};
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
let n=0,N=13;const tick=()=>{$('msg').textContent=`Hanging the exhibits, ${Math.min(++n,N)} of ${N}`};
const json=u=>self.ASSETS?Promise.resolve(JSON.parse($(u).textContent)):fetch(u).then(r=>r.json()),TL=new T.TextureLoader();
const tex=async u=>{const t=await TL.loadAsync(url(u));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;tick();return t};
for(const v of['v-elder','v-pills','v-doctor','v-ward','v-prescription','v-pharmacy','v-monitor','v-tablets','v-orbit']){const e=document.createElement('video');e.muted=true;e.playsInline=true;e.loop=v!=='v-count';e.preload='auto';vids[v+'.mp4']=e;const t=new T.VideoTexture(e);t.colorSpace=T.SRGBColorSpace;V[v+'.mp4']=t}
const fonts=Promise.all(['600 40px "Playfair Display"','italic 600 40px "Playfair Display"','500 40px "EB Garamond"','italic 500 40px "EB Garamond"','600 40px "EB Garamond"'].map(f=>document.fonts.load(f)).concat([document.fonts.load('500 40px "EB Garamond"','φάρμακον')],['400 40px Amiri','700 40px Amiri'].map(f=>document.fonts.load(f,'دوا')))).catch(()=>{}).then(tick);
const [layout,lily,notes,labels,deckT,endT,gltf]=await Promise.all([json('layout.json'),json('lily.json'),json('notes.json'),tex('labels.jpg'),tex('deck-l0.jpg'),tex('end.jpg'),(self.ASSETS?new GLTFLoader().loadAsync(url('device.glb')):json('device.json').then(([b])=>new GLTFLoader().parseAsync(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,''))).then(g=>(tick(),g)),fonts]);
/* every wall film is fetched whole, two at a time, so no picture is ever left waiting for the network */
{const ks=Object.keys(vids),one=async()=>{for(let k;k=ks.shift();){const e=vids[k];try{e.src=self.ASSETS?url(k):URL.createObjectURL(await(await fetch(url(k))).blob())}catch{e.src=url(k)}e.load();await new Promise(r=>{const d=()=>r();e.addEventListener('loadeddata',d,{once:true});e.addEventListener('error',d,{once:true});setTimeout(d,6000)})}};await Promise.all([one(),one()]);tick()}
initShelves(layout,labels);

/* ---------- where everything stands ---------- */
let y=7,side=-1;const gates=[];
S.forEach((s,i)=>{if(s.type==='count'){s.y=y;gates.push(s);y+=10.5}else if(s.type==='title'){s.y=y;y+=6.2}else if(s.type==='gate'){y+=3.4;s.y=y;gates.push(s);y+=4.4;side=-1}else{s.y=y;s.side=side;side=-side;y+=GAP}});
const END=y+7,time={value:0};
let D=3.45,GD=6.1;
function pose(i){const s=S[i];if(s.side)return[s.side*(WALL-D),1.80,s.y,-s.side*PI/2,0,D-.1];if(s.type==='title')return[0,1.75,s.y-GD+1.0,0,.0,GD-1.2];return[0,s.fin?2.05:2.15,s.y-GD,0,.03,GD-.4]}   // x,h,y,yaw,pitch,focus
/* half-way pose: pills in the foreground, a detail of the place behind them */
function mid(i){const a=S[i],b=S[i+1];if(b.type==='device')return[b.side*(WALL-1.95),1.62,b.y+b.side*1.12,-b.side*(PI/2),-.10,1.35];
 const s=a.side||0;if(s&&b.side)return[-s*.35,1.62+(i%3-1)*.22,a.y+1.35,-s*(.62+(i%2)*.2),(i%3-1)*-.05,1.25];
 if(!a.side&&b.side)return[0,1.75,a.y+(a.type==='title'?1.0:1.6),b.side*.45*(a.type==='title'?1:1),0,1.25];
 if(b.type==='gate'||b.type==='title')return[0,1.7,b.y-GD-(b.type==='title'?1.6:1.3)+(b.type==='title'?1:0),0,0,1.25];return[0,1.7,(a.y+b.y)/2,0,0,1.25]}

/* ---------- walls, decks, gates ---------- */
const WV=`varying vec3 p;uniform float flip;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;p.y*=flip;gl_Position=projectionMatrix*viewMatrix*w;}`;
const hallSpan=[];{let a=-4;for(const g of gates.slice(0)){hallSpan.push([a,g.y,g===gates[0]?0:g.h?Math.max(0,g.h-(g.fin?1:1)):0]);a=g.y}hallSpan.push([a,END,8])}
const wallMat=(acc,y0,cnt,par)=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{flip,a:{value:new T.Color(acc)},y0:{value:y0},cnt:{value:cnt},par:{value:par}},vertexShader:WV,fragmentShader:`varying vec3 p;uniform vec3 a;uniform float y0,cnt,par;${NOISE}
void main(){float y=-p.z,z=p.y,k=clamp(floor((y-y0)/3.9+.5),0.,max(cnt-1.,0.)),u=y-y0-k*3.9,ex=step(.5,mod(k+par,2.));
float up=exp(-max(z-3.35,0.)*1.05),low=.18+.82*smoothstep(-.2,3.3,z),E=1.15*exp(-u*u/4.2)*up*low;
float sh=0.;for(int i=0;i<4;i++){float s=1.+.6*float(i),d=s-z;sh+=(d>0.?exp(-d*3.2):exp(d*9.))*.55;}sh+=.9*exp(-abs(z-3.35)*1.5);sh*=exp(-pow(abs(u)/1.25,4.));
vec3 L=cnt<.5?vec3(.10):mix(sh*vec3(.80,.86,1.),E*mix(vec3(.82,.90,1.),a,.30),ex);
vec3 c=vec3(.040,.060,.118);float m=abs(fract((y-y0)/1.95+.5)-.5)*1.95;c*=.35+.65*smoothstep(.004,.02,m);c*=.96+.08*ns(vec3(y,z,0.)*60.);if(z<.27)c*=.55+.3*smoothstep(.255,.27,z);
vec3 o=c*(L*1.45+.045+.05*a*exp(-z*.7));gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`});
const P=(x,y,z)=>new T.Vector3(x,z,-y);
function quad(a,b,c,d,m,ru=1,rv=1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a,b,c,d].flatMap(v=>v.toArray()),3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,ru,0,ru,rv,0,rv],2));g.setIndex([0,1,2,0,2,3]);const o=new T.Mesh(g,m);world.add(o);return o}
deckT.wrapT=T.MirroredRepeatWrapping;const deckM=new T.MeshBasicMaterial({map:deckT,color:0xd8d2cc,side:T.DoubleSide}),edge=new T.MeshBasicMaterial({color:0x060403,side:T.DoubleSide});
const people=[],halls=[];hallSpan.forEach(([a,b,h],q)=>{const ws=S.filter(s=>s.side&&s.y>a&&s.y<b),y0=ws[0]?.y??0,acc=HALLS[ws[0]?.h??0].a;for(const s of[-1,1])quad(P(s*WALL,a,0),P(s*WALL,b,0),P(s*WALL,b,9),P(s*WALL,a,9),wallMat(acc,y0,ws.length,s<0?1:0));
 for(const s of[-1,1]){quad(P(s<0?-3.7:2.36,a,.12),P(s<0?-2.36:3.7,a,.12),P(s<0?-2.36:3.7,b,.12),P(s<0?-3.7:2.36,b,.12),deckM,1,(b-a)/18.5);quad(P(s*2.36,a,0),P(s*2.36,b,0),P(s*2.36,b,.12),P(s*2.36,a,.12),edge)}
 halls.push([a,b])});
quad(P(-3.7,END,0),P(3.7,END,0),P(3.7,END,9),P(-3.7,END,9),new T.MeshBasicMaterial({map:endT}));
/* shelves opposite each exhibit; every third is a gilded film */
const units=[];S.forEach((s,i)=>{if(!s.side)return;const o=-s.side;if(i%3===2){const G=grp(at(video(HALLS[s.h].v,1.9,1.07,{fs:1.1}),0,1.85,.02));G.position.copy(P(o*WALL,s.y,0));G.rotation.y=-o*PI/2;world.add(G);units.push({G,y:s.y,vid:HALLS[s.h].v})}else{const G=unit(i,o);G.position.z=-s.y;world.add(G);units.push({G,y:s.y})}});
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
   else{caps(g,`Part ${+s.no} of 7`,w/2,4,{a:'center',s:11,c:'#f1e6d0'});txt(g,s.no,w/2,18,{f:'t',s:126,a:'center',c:a});const e=txt(g,s.name,w/2,156,{f:'t',s:38,a:'center',max:w-70,lh:1.08,fit:2});txt(g,s.q,w/2,e+10,{f:'b',i:1,s:19.5,a:'center',max:w-20,fit:1})}});f.position.set(0,s.fin?2.15:2.0,.95);f.material.depthWrite=true;f.material.alphaTest=.25;G.add(f);s.words=f}
 if(s.c)stand(G,s.c,2.95,1.25,1.85,.12,a)});
function stand(G,c,x,z,h,base,a){const ar=CH[c];h=Math.min(h,1.5*h/1.6/ar*1.0,h);const m=person(c,h,ar);m.position.set(x,base,z);G.add(m);m.userData.sway=x;people.push(m);return m}

/* title in the air */
{const s=S[1],G=new T.Group();G.position.copy(P(0,s.y,0));world.add(G);const f=face(5.2,2.7,(g,w,h)=>{g.shadowColor='#000c';g.shadowBlur=22;caps(g,'MED411 healthcare project · New Mansoura University',0,6,{s:9,c:'#dcb56a',ls:.05});const y=txt(g,'The Medication Map',0,30,{f:'t',s:67,max:w,lh:1.02});const u=txt(g,'Medication safety among older adults with polypharmacy',0,y+12,{s:22,max:w-120});txt(g,'Project defense · 23 December 2026',0,u+13,{s:14,i:1,c:'#dcb56a'})});f.position.set(-.35,2.0,0);f.material.depthWrite=true;f.material.alphaTest=.25;G.add(f);s.words=f;stand(G,s.c,2.35,.4,2.0,.12)}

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

/* ---------- lights that travel with you ---------- */
const key=new T.PointLight(0xffe2bd,9,9,1.6),fill=new T.PointLight(0xbcd0ff,4,9,1.6),amb=new T.HemisphereLight(0xcfdcff,0x3a2416,.55),spot=new T.SpotLight(0xfff4e4,0,7,.42,.55,1.2),rim=new T.PointLight(0x9fc0ff,0,5,1.4);world.add(key,fill,amb,spot,spot.target,rim);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.radius=5;spot.shadow.bias=-.0006;spot.shadow.camera.near=.6;spot.shadow.camera.far=6;R.shadowMap.autoUpdate=false;

/* ---------- MediBridge ---------- */
const dev=gltf.scene,dn={};dev.traverse(o=>{dn[o.name]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.material.envMapIntensity=.42;if(o.material.map)o.material.map.anisotropy=8}});
{const am=dn['Carton_Amlodipine'];if(am)am.visible=false;const ph=dn['Phone_+_app']||dn['Phone__app'];if(ph)ph.position.x-=.105}
function device(X){const G=new T.Group(),sc=2.9,top=.92;dev.scale.setScalar(sc);const turn=grp(dev);turn.position.y=top+.012;const ped=grp(at(cyl(.72,top-.12,M.navy),0,.12+(top-.12)/2,0),at(cyl(.74,.05,M.gold),0,top-.05,0),at(cyl(.725,.03,paint('#0d1326',.12,.3)),0,top-.012,0),at(new T.Mesh(new T.TorusGeometry(.74,.008,8,90),glow('#9fc6ff',1.6)),0,.16,0));ped.children[4-2].receiveShadow=true;ped.children[3].rotation.x=PI/2;
 const cone=new T.Mesh(new T.CylinderGeometry(.10,.70,2.3,48,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:`varying float h;varying vec3 n,v;void main(){h=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying float h;varying vec3 n,v;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(.75,.85,1.)*f*h*h*.05,1.);}`}));cone.position.y=top+1.17;
 G.add(ped,turn,cone);const car=dn['Carton_Metformin'],las=dn['Laser_scan_line'],ring=dn['Reminder_light_ring'],cy=car?.position.y,lz=las?.position.z;if(las){las.material=glow('#ff3524',2.2)}
 G.userData.tick=(t,p)=>{turn.rotation.y=Math.sin(t*.42)*.42+(1-p)*-2.6;if(car)car.position.y=cy+(1-ss(.35,.8,p))*.10;if(las){las.visible=p>.85;las.position.z=lz+Math.sin(t*2.2)*.018}if(ring?.material)ring.material.emissiveIntensity=1+Math.sin(t*2.4)*.7};X.add(G,-1.32,0,.62,'none',0);X.dev=1}

/* ---------- building exhibits ---------- */
function build(i){const s=S[i];if(!s.side||s.G)return;const G=new T.Group(),parts=[],a=HALLS[s.h].a;G.position.copy(P(s.side*WALL,s.y,0));G.rotation.y=-s.side*PI/2;
 const X={a,add(o,x,y,z,an,d){o.position.set(x,y,z);G.add(o);X.last=o;parts.push({o,an,d:d||0,p:o.position.clone(),r:o.rotation.clone(),s:o.scale.clone()});return o},device:()=>device(X),fix(){parts[parts.length-1].r.copy(X.last.rotation)}};
 const rail=grp(box(2.4,.03,.05,M.brass),at(box(2.34,.012,.03,glow('#ffe3bd',1.5)),0,-.02,0),at(cyl(.008,.42,M.brass),-.9,0,-.2),at(cyl(.008,.42,M.brass),.9,0,-.2));rail.children[2].rotation.x=rail.children[3].rotation.x=PI/2;X.add(rail,0,3.52,.44,'none',0);
 X.add(face(4.8,.56,(g,W,H)=>{g.shadowColor='#000a';g.shadowBlur=8;let y=2;if(s.k)caps(g,s.k,0,y,{s:8.2,c:a,ls:.05,max:W-6,fit:1});txt(g,s.t,0,14,{f:'t',s:31,max:W-6,fit:1})}),0,3.08,.02,'rise',0);
 s.b(X);if(s.c){const ar=CH[s.c],h=Math.min(1.52,1.22/ar),t=.60,m=person(s.c,h,ar);X.add(grp(at(cyl(.42,t-.12,M.navy),0,.12+(t-.12)/2,0),at(cyl(.45,.045,M.gold),0,t-.02,0),at(cyl(.44,.03,M.navy),0,.14,0)),1.80,0,.62,'none',0);X.add(m,1.80,t,.62,'pop',.5);people.push(m);m.userData.sway=i}
 s.G=G;s.parts=parts;s.t0=null;s.done=0;s.vs=new Set();G.traverse(o=>{if(o.userData.video)s.vs.add(o.userData.video)});world.add(G);pose_(s,0);R.compile(scene,cam);G.traverse(o=>{const m=o.material;if(m?.map&&!m.map.isVideoTexture&&m.map.image)R.initTexture(m.map)})}
function drop(i){const s=S[i];if(!s.G)return;world.remove(s.G);const keep=new Set(Object.values(M));s.G.traverse(o=>{if(o===dev||o.parent&&isDev(o))return;o.geometry?.dispose();const m=o.material;if(m&&m.map&&!m.map.isVideoTexture){m.map.dispose();if(!keep.has(m))m.dispose()}if(m?.uniforms)for(const q in m.uniforms){const x=m.uniforms[q].value;if(x?.isCanvasTexture)x.dispose()}const k=people.indexOf(o);if(k>=0)people.splice(k,1)});s.G=null}
const isDev=o=>{for(let q=o;q;q=q.parent)if(q===dev)return true;return false};
const back=x=>1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2),out=x=>1-Math.pow(1-x,3);
function pose_(s,t){let live=false;for(const q of s.parts){const{o,an}=q,dur=an==='slow'?2.2:an==='topple'?.9:.95,x=calm?1:clamp((t-q.d)/dur,0,1),e=out(x);q.v=x;if(x<1)live=true;o.position.copy(q.p);o.rotation.copy(q.r);o.scale.copy(q.s);const v=an==='none'||x>0;o.visible=v;if(!v)continue;
 switch(an){case'rise':o.position.y-=(1-e)*.22;o.position.z+=(1-e)*.25;fade(o,e);break;case'drop':{const b=x<.6?1-Math.pow(x/.6,2):Math.abs(Math.sin((x-.6)/.4*PI))*.06*(1-x);o.position.y+=b*1.5;break}case'pop':o.scale.multiplyScalar(Math.max(.001,back(x)));break;case'swing':o.rotation.x+=(1-e)*-1.35+Math.sin(x*11)*(1-x)*.16;break;case'slide':o.position.x-=(1-e)*1.0;fade(o,e);break;case'door':o.rotation.y+=(1-e)*1.35;fade(o,e);break;case'out':o.position.z-=(1-e)*.35;break;case'drawer':o.position.z-=(1-back(x))*.24;break;case'flip':o.rotation.x+=(1-back(x))*1.7;break;case'spin':o.rotation.y+=(1-e)*PI*1.5;o.scale.multiplyScalar(Math.max(.001,e));break;case'topple':o.rotation.z+=Math.sin(x*PI*3)*(1-x)*.34;o.position.y+=(1-e)*.9;break;case'light':fade(o,x<.25?x*2:x<.4?.15:x<.5?.8:x<.6?.3:1);break;case'unfurl':o.scale.x*=Math.max(.01,e);break;case'roll':o.position.x+=(1-e)*-2.6;o.rotation.x+=(1-e)*8;break;case'float':o.position.y+=(1-e)*1.2;break}}
 return live}
function fade(o,a){o.traverse(m=>{const q=m.material;if(q&&q.map&&q.isMeshBasicMaterial){if(m.userData.tr===undefined)m.userData.tr=q.transparent;q.transparent=m.userData.tr||a<1;q.opacity=a}})}

/* ---------- foreground pills ---------- */
const heroes=new Map();function heroAt(i){if(i<1||i>=S.length-1||S[i+1].type==='device')return null;let h=heroes.get(i);if(h)return h;const m=mid(i),d=S[i+1],G=new T.Group(),tall=cam.aspect<1,p=hero(i,HALLS[d.h].a),w=writer(d.type==='gate'&&!d.fin?`Part ${+d.no} of 7`:d.k||'',d.t,HALLS[d.h].a);const hw=1.25*Math.tan(cam.fov*PI/360)*cam.aspect;
 if(tall){p.position.set(0,.30,0);p.scale.setScalar(.62);w.position.set(0,-.36,.05);w.scale.setScalar(Math.min(1,hw*1.8/1.75))}else{p.position.set(-hw*.50,.0,0);const k=hw*.94/1.75;w.position.set(hw*.02+.875*k,-.02,.02);w.scale.setScalar(k);p.scale.setScalar(Math.min(1,hw/1.0)*.92)}G.add(p,w);G.position.copy(P(m[0]-Math.sin(m[3])*1.25,m[2]+Math.cos(m[3])*1.25,m[1]+Math.sin(m[4])*1.25));G.rotation.y=m[3];
 const L=new T.PointLight(0xfff1dc,2.6,2.6,1.5);L.position.set(-.6,.8,.75);h={G,p,w};G.visible=false;world.add(G);heroes.set(i,h);R.initTexture(w.userData.u.map.value);return h}
const hl=new T.PointLight(0xfff1dc,0,3.2,1.5),hl2=new T.PointLight(0xaecbff,0,3,1.5);world.add(hl,hl2);

/* ---------- picture ---------- */
let main,dofOn=!calm,ratio=1;const scr=new T.Scene(),ocam=new T.OrthographicCamera(-1,1,1,-1,0,1),fin=new T.ShaderMaterial({depthTest:false,uniforms:{t:{value:null},d:{value:null},res:{value:new T.Vector2()},foc:{value:3},ap:{value:1},near:{value:cam.near},far:{value:cam.far},dark:{value:0},time},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D t,d;uniform vec2 res;uniform float foc,ap,near,far,dark,time;
float Z(vec2 u){float z=texture2D(d,u).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}float co(float z){return clamp(abs(1./z-1./foc)*ap*foc*.9-.10*ap,0.,1.);}
void main(){vec3 c=texture2D(t,v).rgb;if(ap>.01){float z=Z(v),k=co(z),W=1.;vec3 s=c;for(int i=1;i<26;i++){float f=float(i),r=sqrt(f/26.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r*res.y*.0115/res;vec2 u=v+o;float q=Z(u),b=co(q);float w=q<z-.05?b:min(b,k);w=smoothstep(r-.25,r+.25,w*1.1);s+=min(texture2D(t,u).rgb,vec3(1.8))*w;W+=w;}c=s/W;}
c=mix(c,.78+(1.-exp(-(c-.78)*2.2))*.24,step(.78,c));vec2 q=v-.5;c*=1.-dot(q,q)*.62;c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.0035;c*=1.-dark;gl_FragColor=vec4(max(c,0.),1.);
#include <colorspace_fragment>
}`});scr.add(new T.Mesh(new T.PlaneGeometry(2,2),fin));
function size(){const w=innerWidth,h=innerHeight,a=w/h,dpr=Math.min(devicePixelRatio||1,1.75)*ratio;R.setPixelRatio(dpr);R.setSize(w,h,false);R.getDrawingBufferSize(res);const tn=Math.tan(25*PI/180);D=clamp(2.62/(tn*a),3.45,6.3);let f=50;if(2.62/(tn*a)>6.3)f=2*Math.atan(2.62/(6.3*a))*180/PI;const tf=Math.tan(f*PI/360);GD=clamp(3.35/(tf*a),6.1,8.4);cam.fov=f;cam.aspect=a;cam.updateProjectionMatrix();
 main?.dispose();main=new T.WebGLRenderTarget(res.x,res.y,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(res.x,res.y)});fin.uniforms.t.value=main.texture;fin.uniforms.d.value=main.depthTexture;fin.uniforms.res.value.copy(res);rt.setSize(res.x*.5|0,res.y*.5|0);dust.material.uniforms.px.value=dpr;for(const[k,h]of heroes)toss(h);heroes.clear()}
function toss(h){world.remove(h.G);h.w.userData.u.map.value.dispose();h.G.traverse(o=>{o.geometry?.dispose()})}
size();addEventListener('resize',size);

/* ---------- walking: u is the slide you are at, 10.5 is half way to the next ---------- */
let u=0,uT=0,anim=null,cur=-1,mx=0,my=0,sx=0,sy=0,lx=0,ly=0,lxT=0,lyT=0,dark=1,last=0,wheelT=0,started=false;const LAST=S.length-1,DV=S.findIndex(s=>s.type==='device');
const sp=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function path(q){const i=clamp(Math.floor(q),0,LAST),f=q-i;if(f<1e-4||i>=LAST)return pose(i);const A=pose(i),B=mid(i),C=pose(i+1),o=[];
 const z=f<.5?0:1,t=z?(f-.5)*2:f*2,e=t*t*(3-2*t);for(let k=0;k<6;k++){const p0=z?A[k]:A[k],p1=z?B[k]:A[k],p2=z?C[k]:B[k],p3=z?C[k]:C[k];const h=z?ss(0,1,t)*.55+t*.45*(2-t):ss(0,1,t)*.55+t*t*.45;o[k]=p1+(p2-p1)*h}return o}
function go(i,jump){INTRO.leave();i=clamp(i,0,LAST);const c=Math.round(anim?anim.to:uT);if(i===c&&!anim&&Math.abs(u-i)<.01)return;if(jump||Math.abs(i-u)>1.6){anim={fade:1,t:0,to:i};return}build(i);const back=i<u;anim={from:u,to:i,t:0,T:calm?.01:back?1.5:3.1,back}}
const next=()=>{if(!started)return start();if(INTRO.next(cur))return;if(anim&&!anim.fade&&!anim.back&&anim.t<anim.T*.86){anim.rush=1;return}go(Math.round(anim?anim.to:Math.floor(u+1e-3))+1)},prev=()=>INTRO.prev()||go(Math.round(anim?anim.to:Math.ceil(u-1e-3))-1);
function stepAnim(dt){const a=anim;if(!a)return;if(a.fade){a.t+=dt;if(a.t<.35)dark=a.t/.35;else{if(!a.cut){a.cut=1;u=uT=Math.max(0,a.to-.42);if(S[a.to].type==='count')u=uT=a.to}dark=clamp(1-(a.t-.35)/.5,0,1);if(a.t>.5){anim={from:u,to:a.to,t:0,T:calm?.01:1.7,half:1};}}return}
 a.t+=dt*(a.rush?3.2:1);const x=clamp(a.t/a.T,0,1);let f;if(a.back||a.half)f=x*x*(3-2*x);else{const e=t=>t*t*(3-2*t);f=x<.40?.5*e(x/.40)*.96:x<.62?.48+.04*(x-.40)/.22:.52+.48*e((x-.62)/.38)}u=a.from+(a.to-a.from)*f;uT=u;if(x>=1){u=uT=a.to;anim=null}}
/* reaching a slide */
const secs=$('secs');HALLS.slice(0,8).forEach((h,i)=>{const b=document.createElement('button');b.type='button';b.textContent=h.n;b.onclick=()=>go(S.findIndex(s=>s.h===i),1);secs.append(b)});
S.forEach((s,i)=>{const l=document.createElement('li'),b=document.createElement('button'),k=document.createElement('i');b.type='button';k.textContent=i+1;b.append(k,s.t);b.onclick=()=>{$('map').classList.remove('show');go(i,1)};l.append(b);$('ml').append(l)});
function arrive(i){cur=i;setTimeout(()=>dispatchEvent(new Event('show')));const s=S[i];$('n').textContent=`${i+1} / ${S.length}`;[...secs.children].forEach((b,k)=>b.classList.toggle('on',k===s.h));document.documentElement.style.setProperty('--acc',HALLS[s.h].a);setCursor(HALLS[s.h].a);$('notes').textContent=notes[i]||'No notes for this one.';$('sr').textContent=`${i+1}. ${s.t}. ${notes[i]||''}`;try{history.replaceState(null,'','#s'+(i+1))}catch{}
 const want=[i,i+1,i-1,i+2];S.forEach((q,k)=>{if(q.G&&(k<i-2||k>i+3))drop(k)});for(const[k,h]of heroes)if(k<i-2||k>i+2){toss(h);heroes.delete(k)}want.forEach((k,j)=>{if(S[k]&&!S[k].G)j?queue.push(k):build(k)});queue.push(-i-1);
 const on=new Set();S.slice(Math.max(0,i-1),i+3).forEach(q=>{q.vs?.forEach(v=>on.add(v));if(q.gate)on.add(q.fin?'v-elder.mp4':HALLS[q.h].v);if(q.b)on.add(HALLS[q.h].v)});for(const k in vids)if(k!=='v-count.mp4'){if(on.has(k)&&started)vids[k].play().catch(()=>{});else vids[k].pause()}
 if(s.type==='count'&&started){count.start()}}
const queue=[];


/* ---------- frame ---------- */
const kv=new T.Vector3();let slow=0,fc=0;const TT=5;/* exhibits hold still: idle time is frozen, only entrances play */
function render(dt){if(INTRO.on()){INTRO.frame();R.setRenderTarget(main);R.render(INTRO.scene,INTRO.cam);R.setRenderTarget(null);fin.uniforms.ap.value=0;fin.uniforms.dark.value=0;R.render(scr,ocam);return}if(count.frame(u)&&cur===0&&!anim)next();time.value+=dt;const t=time.value;stepAnim(dt);if(!anim){if(wheelT>0&&(wheelT-=dt)<=0){const f=uT-Math.floor(uT);uT=f<.26?Math.floor(uT):f>.74?Math.ceil(uT):Math.floor(uT)+.5}u+=(uT-u)*(1-Math.exp(-dt*5));if(Math.abs(uT-u)<4e-4)u=uT;dark+=(0-dark)*(1-Math.exp(-dt*4))}
 const near=Math.round(u);if(near!==cur)arrive(near);if(queue.length&&(!anim||queue.length>2)){const k=queue.shift();if(k<0){heroAt(-k-1);heroAt(-k)}else if(Math.abs(k-near)<4)build(k)}
 const k=1-Math.exp(-dt*4);sx+=(mx-sx)*k*.5;sy+=(my-sy)*k*.5;lx+=(lxT-lx)*k;ly+=(lyT-ly)*k;
 const p=path(u),f=u-Math.floor(u),rest=1-Math.min(1,Math.min(f,1-f)*8),s0=S[near],sway=0,push=0;
 cam.position.set(p[0]+Math.sin(p[3])*-push+Math.cos(p[3])*sx*.10*sway,p[1]+Math.sin(t*.5)*.006*sway-sy*.05,-(p[2]+Math.cos(p[3])*push+Math.sin(p[3])*-0)-Math.sin(p[3])*sx*.10*sway);
 const roll=0;cam.rotation.set(p[4]-sy*.022+ly,p[3]-sx*.028+lx,roll,'YXZ');cam.updateMatrixWorld();
 const cy=-cam.position.z;water.position.z=cam.position.z-20;dust.material.uniforms.cz.value=cam.position.z;
 /* exhibits */
 S.forEach((s,i)=>{if(!s.G)return;const d=Math.abs(i-u);if(d<(s.type==='device'?.8:.62)&&s.t0===null)s.t0=t;if(s.t0!==null&&!s.done){if(!pose_(s,t-s.t0)&&t-s.t0>.2)s.done=1}for(const q of s.parts)if(q.o.visible||q.an==='none'){q.o.userData.tick?.(TT,s.t0===null?0:calm?1:clamp((t-s.t0-q.d)/(q.an==='slow'?2.4:1.5),0,1));if(q.an==='float')q.o.position.y=q.o.position.y+(s.done?0:0),q.o.rotation.z=q.d*4+.5;for(const c of q.o.children)c.userData?.tick?.(TT,s.t0===null?0:clamp((t-s.t0-q.d)/1.5,0,1))}s.G.visible=d<3.2});
 people.forEach((m,i)=>{m.rotation.z=Math.sin(t*1.1+i)*.012*sway;m.scale.y=m.scale.y>.5?1+Math.sin(t*1.7+i)*.006*sway:m.scale.y});
 for(const q of units){const d=q.y-cy;q.G.visible=d>-6&&d<30;q.G.userData.lod?.(Math.abs(d)<6)}
 gates.forEach(s=>{const d=s.y-cy;s.gate.visible=d>-9&&d<34;const a=ss(.9,3.2,d);s.film.material.opacity=d<0?0:a;s.film.visible=d>.9;if(s.words){s.words.material.opacity=ss(2.2,4.2,d-.9);s.words.visible=d>2.6}});{const s=S[1],d=s.y-cy;s.words.material.opacity=ss(1.6,3.4,d);s.words.visible=d>1.6}
 /* pills */
 const hi=Math.floor(u);let ha=0;for(const[i,h]of heroes){const g=i===hi?f:-1,o=g<0?0:ss(.10,.30,g)*(1-ss(.66,.86,g));h.G.visible=o>.01;if(o>.01){ha=o;h.p.userData.tick(t,g);const q=(1-ss(.08,.42,g)),r=ss(.60,.88,g);h.p.position.z=q*-.9+r*.55;h.p.position.y=(cam.aspect<1?.30:0)-q*.5+r*.45;h.p.visible=true;const U=h.w.userData.u;U.p.value=ss(.24,.50,g);U.o.value=1-ss(.60,.74,g);h.G.updateMatrixWorld();kv.set(-.7,.75,.8).applyMatrix4(h.G.matrixWorld);hl.position.copy(kv);kv.set(.7,-.3,.6).applyMatrix4(h.G.matrixWorld);hl2.position.copy(kv)}}hl.intensity=ha*3.4;hl2.intensity=ha*1.6;
 /* travelling light */
 const L=S[near];if(L.side){const s=L.side;key.position.set(s*1.55,3.0,-(L.y-1.0));fill.position.set(s*1.2,1.4,-(L.y+1.5));key.intensity=9*rest+3;fill.intensity=3.4}else{key.position.set(1.6,3.4,cam.position.z-3);fill.position.set(-1.8,1.6,cam.position.z-2.6);key.intensity=8;fill.intensity=3}
 const dv=S[DV],nd=Math.abs(u-DV)<1.1&&dv.G;spot.intensity=nd?15:0;rim.intensity=nd?3:0;if(nd){const s=dv.side,X=-1.62*-1,zy=dv.y+s*1.32;key.intensity*=.30;fill.intensity*=.45;spot.position.set(s*(WALL-1.95),3.7,-zy-.7);spot.target.position.set(s*(WALL-.62),1.1,-zy);rim.position.set(s*(WALL-.2),1.9,-zy-.45);R.shadowMap.needsUpdate=true}
 /* mirrored world, then the room */
 const hv=[];for(const[,h]of heroes){if(h.w.visible){h.w.visible=false;hv.push(h.w)}}water.visible=dust.visible=false;world.scale.y=-1;flip.value=-1;eye.value.set(cam.position.x,-cam.position.y,cam.position.z);world.updateMatrixWorld();const seeWater=Math.abs(Math.sin(cam.rotation.y))<.985||cam.fov>51;if(seeWater){R.setRenderTarget(rt);R.render(scene,cam)}world.scale.y=1;flip.value=1;eye.value.copy(cam.position);world.updateMatrixWorld();water.visible=dust.visible=true;hv.forEach(o=>o.visible=true);
 R.setRenderTarget(main);R.render(scene,cam);R.setRenderTarget(null);const U=fin.uniforms;U.foc.value=p[5];U.ap.value=dofOn?.55+.45*(1-rest):0;U.dark.value=dark;R.render(scr,ocam)}
function loop(t){requestAnimationFrame(loop);const raw=Math.min(.3,(t-last)/1000);last=t;if(document.hidden||self.FILM?.on())return;const dt=Math.min(.1,raw);render(dt);if(R.info.programs.length!==held.size)hold();if(++fc>20){slow=slow*.93+raw*.07;if(slow>.034&&fc>60&&!anim){fc=0;if(dofOn&&ratio<.8)dofOn=false;else if(ratio>.55){ratio*=.82;size()}}}}

/* ---------- controls ---------- */
function start(){if(started||$('go').disabled)return;started=true;$('veil').classList.add('off');const h=+(location.hash.match(/^#s(\d+)$/)||[])[1];cur=-1;for(const k in vids){vids[k].play().then(()=>{if(k!=='v-count.mp4'&&k!=='v-elder.mp4')vids[k].pause()}).catch(()=>{})}if(h>1&&h<=S.length){u=uT=h-1;dark=1}else dark=1;wake()}
let idle;const wake=()=>{document.body.classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>document.body.classList.add('idle'),3500)};
$('go').onclick=start;addEventListener('pointermove',e=>{wake();if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));}});
let drag=null;const cv=$('c');cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:0};try{cv.setPointerCapture(e.pointerId)}catch{}});
const ray=new T.Raycaster();cv.addEventListener('pointerup',e=>{const d=drag;drag=null;lxT=lyT=0;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(e.pointerType!=='mouse'&&d.m>40){(Math.abs(dx)>Math.abs(dy)?dx:dy)<0?next():prev();return}if(d.m>8)return;const s=S[cur];if(s?.G&&cur===2){ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);for(const h of ray.intersectObject(s.G,true)){let o=h.object;while(o&&!o.userData.go)o=o.parent;if(o){go(o.userData.go-1,1);return}}}e.clientX<innerWidth*.18?prev():next()});cv.addEventListener('pointercancel',()=>{drag=null;lxT=lyT=0});
addEventListener('wheel',e=>{if(e.target.closest('#map,#notes'))return;if(!started)return;if(anim){if(anim.fade)return;uT=u;anim=null}uT=clamp(uT+clamp(e.deltaY*(e.deltaMode?30:1),-160,160)*.00125,Math.max(0,Math.floor(u+1e-3)-1),Math.min(LAST,Math.ceil(u-1e-3)+1));wheelT=.55},{passive:true});
const tog=i=>$(i).classList.toggle('show'),full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});$('bn').onclick=()=>tog('notes');$('n').onclick=()=>tog('map');$('bf').onclick=full;
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='Escape'){$('map').classList.remove('show');$('notes').classList.remove('show');return}if(!started){if(k==='Enter'||k===' '||k==='ArrowRight'||k==='PageDown'){e.preventDefault();start()}return}
 if((k===' '||k==='Enter')&&e.target.closest?.('button'))return;if([' ','ArrowRight','ArrowDown','PageDown','Enter'].includes(k)){e.preventDefault();next()}else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}else if(k==='Home')go(0,1);else if(k==='End')go(LAST,1);else if(e.code==='KeyN')tog('notes');else if(e.code==='KeyM')tog('map');else if(e.code==='KeyF')full();else if(e.code==='KeyL'){dofOn=!dofOn;ratio=dofOn?1:.7;size();arrive(cur)}});
/* walk the whole corridor once behind the curtain, so the graphics card has met every material before the audience does */
async function warm(){INTRO.warm(()=>{R.setRenderTarget(main);R.render(INTRO.scene,INTRO.cam);R.setRenderTarget(null)});const todo=S.map((_,i)=>i).filter(i=>i>0);let c=0;for(const i of todo){try{const k=i-1;if(S[k])build(k);build(i);heroAt(k);S.forEach(e=>{if(e.G){e.t0=time.value-9;e.done=0}});dark=1;u=uT=k+.5;cur=Math.round(u);queue.length=0;render(.0001);u=uT=i;cur=i;queue.length=0;render(.0001)}catch(e){console.error('warm',i,e)}
 hold();S.forEach((q,k)=>{if(q.G&&k<i)drop(k)});for(const[k,h]of heroes)if(k<i){toss(h);heroes.delete(k)}$('msg').textContent=`Lighting the exhibits, ${++c} of ${todo.length}`;await new Promise(r=>setTimeout(r,0))}
 S.forEach((q,k)=>drop(k));for(const[,h]of heroes)toss(h);heroes.clear();u=uT=0;cur=-1;dark=1;queue.length=0;time.value=1}
const held=new Set(),hold=()=>{for(const p of R.info.programs)if(!held.has(p)){held.add(p);p.usedTimes++}};
await warm();
$('msg').textContent='';$('go').disabled=false;arrive(0);
self.SHOW={next,prev,go:i=>{if(!started)start();go(i,1)},state:()=>({i:cur}),list:S.map(s=>[s.t,s.h])};dispatchEvent(new Event('show'));
self.__R=R;self.__t={intro(k){INTRO.begin();for(let i=0;i<=k;i++){INTRO.set(i);INTRO.frame(1)}render(0);INTRO.frame(1);render(0)},S,set(q,s=3){u=uT=q;anim=null;dark=0;started=true;const i=Math.round(q);arrive(i);[i-1,i,i+1].forEach(k=>S[k]&&build(k));heroAt(Math.floor(q));queue.length=0;S.forEach(e=>{if(e.G&&S[i]===e){e.t0=time.value-s;e.done=0}});render(.0001)},render,st:()=>({u:+u.toFixed(3),cur,anim:!!anim,t:+time.value.toFixed(1),built:S.map((q,i)=>q.G?i:-1).filter(i=>i>=0),her:[...heroes.keys()],mem:R.info.memory})};
if(!location.hash.includes('still'))requestAnimationFrame(loop);document.body.dataset.ready=1}
main().catch(e=>{console.error(e);$('msg').textContent='The 3D exhibition could not start. Try Chrome or Edge with graphics acceleration turned on.'});
