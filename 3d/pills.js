// Close-up glossy pills and a realistic blister strip that pass the camera while you walk.
import * as T from 'three';
import {canvas,txt,caps,INK} from './engine.js';
const P=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1,...o});
const m={};const mat=(c,k='g')=>m[c+k]??=k==='g'?P(c):k==='s'?P(c,{roughness:.55,clearcoat:.35,clearcoatRoughness:.4}):P(c,{roughness:.06,transparent:true,opacity:.80,emissive:new T.Color(c).multiplyScalar(.25)});
const half=(L,r,s)=>{const p=[new T.Vector2(r,0)];for(let i=0;i<=20;i++){const t=i/20*Math.PI/2;p.push(new T.Vector2(Math.cos(t)*r,L/2-r+Math.sin(t)*r))}return new T.LatheGeometry(p,56)};
export function cap(a,b,L=.52,r=.095){const g=new T.Group(),h1=new T.Mesh(half(L,r),mat(a)),h2=new T.Mesh(half(L,r*.955),mat(b)),lip=new T.Mesh(new T.TorusGeometry(r*.985,r*.022,10,56),mat(a));h2.rotation.x=Math.PI;lip.rotation.x=Math.PI/2;g.add(h1,h2,lip);return g}
export function round(c,r=.17,h=.085){const p=[[0,h/2],[r*.74,h/2],[r*.78,h*.47],[r*.96,h*.30],[r,h*.18],[r,-h*.18],[r*.96,-h*.30],[r*.78,-h*.47],[r*.74,-h/2],[0,-h/2]].reverse().map(a=>new T.Vector2(...a));return new T.Mesh(new T.LatheGeometry(p,72),mat(c,'s'))}
export function caplet(c,L=.44,W=.19,H=.05){const r=W/2,mk=()=>{const s=new T.Shape();s.moveTo(.004,-r);s.lineTo(L/2-r,-r);s.absarc(L/2-r,0,r,-Math.PI/2,Math.PI/2);s.lineTo(.004,r);s.lineTo(.004,-r);const g=new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:true,bevelThickness:.026,bevelSize:.024,bevelOffset:-.022,bevelSegments:8,curveSegments:28});g.translate(0,0,-H/2);return new T.Mesh(g,mat(c,'s'))},g=new T.Group(),a=mk(),b=mk();b.rotation.z=Math.PI;const core=new T.Mesh(new T.BoxGeometry(.05,W*.9,H*.9),mat(c,'s'));g.add(a,b,core);return g}
export function gel(c,L=.17,r=.10){const g=new T.Mesh(new T.SphereGeometry(1,48,32),mat(c,'t'));g.scale.set(r,L,r);return g}
/* blister strip: embossed foil, moulded clear pockets, glossy pills */
let bump;const emboss=()=>{if(bump)return bump;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=0;x<64;x+=16){const o=(y/16%2)*8,s=g.createRadialGradient(x+8+o,y+8,1,x+8+o,y+8,8);s.addColorStop(0,'#fff');s.addColorStop(1,'#606060');g.fillStyle=s;g.beginPath();g.arc((x+8+o)%64,y+8,7,0,7);g.fill()}bump=new T.CanvasTexture(c);bump.wrapS=bump.wrapT=T.RepeatWrapping;bump.repeat.set(18,18);return bump};
export function strip(kind=0,c1='#d8301f',c2='#f4efe6'){const g=new T.Group(),W=.50,H=1.02,r=.03,s=new T.Shape();s.moveTo(-W/2+r,-H/2);s.lineTo(W/2-r,-H/2);s.quadraticCurveTo(W/2,-H/2,W/2,-H/2+r);s.lineTo(W/2,H/2-r);s.quadraticCurveTo(W/2,H/2,W/2-r,H/2);s.lineTo(-W/2+r,H/2);s.quadraticCurveTo(-W/2,H/2,-W/2,H/2-r);s.lineTo(-W/2,-H/2+r);s.quadraticCurveTo(-W/2,-H/2,-W/2+r,-H/2);
  const foil=new T.MeshPhysicalMaterial({color:0xc9ccd4,metalness:.92,roughness:.30,bumpMap:emboss(),bumpScale:1.2,envMapIntensity:1.2,side:T.DoubleSide}),pvc=new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.17,roughness:.03,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.4,depthWrite:false,side:T.DoubleSide});
  g.add(new T.Mesh(new T.ShapeGeometry(s),foil));const film=new T.Mesh(new T.ShapeGeometry(s),pvc);film.position.z=.006;film.renderOrder=4;
  const prof=[[1.24,0],[1.16,.012],[1.12,.04],[1.06,.075],[.90,.10],[.55,.112],[0,.114]],R=.078,dome=new T.LatheGeometry(prof.map(a=>new T.Vector2(a[0]*R,a[1])),48);dome.rotateX(Math.PI/2);
  for(let i=0;i<5;i++)for(const k of[-1,1]){const x=k*.118,y=(i-2)*.188;let p;if(kind){p=cap(c1,c2,.165,.040);p.rotation.z=Math.PI/2;p.position.set(x,y,.046)}else{p=round(c1,.070,.062);p.rotation.x=Math.PI/2;p.position.set(x,y,.036)}
    const d=new T.Mesh(dome,pvc);d.position.set(x,y,.004);d.renderOrder=5;if(kind)d.scale.set(1.12,.72,.86);g.add(p,d)}
  for(let i=0;i<4;i++){const l=new T.Mesh(new T.BoxGeometry(W,.0022,.002),new T.MeshBasicMaterial({color:0x767b88}));l.position.set(0,(i-1.5)*.188,.004);g.add(l)}g.add(film);return g}
/* text that writes itself, line by line */
export function writer(k,t,a,W=1.75){const H=1.12;let n=1;const tex=canvas(W,H,(g,w,h)=>{let y=8;if(k)y=caps(g,k,0,y,{s:6.4,c:a,ls:.06,max:w-4})+6;let s=t.length>26?21:t.length>16?25:30;txt(g,t,0,y,{f:'t',s,c:INK,max:w-2,lh:1.08,maxh:h-y-6})});
  const u={map:{value:tex},p:{value:0},o:{value:1}},M=new T.Mesh(new T.PlaneGeometry(W,H),new T.ShaderMaterial({uniforms:u,transparent:true,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D map;uniform float p,o;void main(){vec4 c=texture2D(map,v);float row=floor((1.-v.y)*4.),q=(row+v.x)/4.,e=p*1.08;float a=1.-smoothstep(e-.02,e,q);gl_FragColor=vec4(c.rgb,c.a*a*o);if(c.a*a<.2)discard;
#include <colorspace_fragment>
}`}));M.renderOrder=9;M.userData.u=u;return M}
const SETS=[['#e8472a','#f7f4ee'],['#1f56d6','#f7f4ee'],['#f0a21c','#ffd34a'],['#e8472a','#f7f4ee'],['#1f56d6','#f7f4ee']];
/* a hero cluster; every third stop is the strip */
export function hero(i,accent){const G=new T.Group(),S=SETS[i%5];let main;
  if(i%3===1){main=strip(i%2,['#d8301f','#e8472a','#1f56d6','#ef9f1a'][i%4],'#f7f4ee');main.scale.setScalar(.80);main.rotation.set(-.18,.42,.24)}
  else main=[()=>cap(S[0],S[1],.62,.115),()=>round('#f2a08f',.23,.115),()=>caplet('#f6f4f0',.56,.25,.07),()=>cap(S[0],S[1],.62,.115)][i%4]();
  if(i%3!==1)i%4===1||i%4===2?main.rotation.set(i%4===2?-.35:1.0,.3,-.35):main.rotation.set(.5,.5,-.9);main.userData.r=main.rotation.clone();G.add(main);G.userData.main=main;const ex=[];
  [[-.30,.40,-.35,0],[.12,-.42,-.10,1],[-.42,-.28,.16,2],[.20,.46,-.6,3],[-.62,.10,-.8,4]].forEach(([x,y,z,k],n)=>{const T_=(i+k)%6,o=T_===0?cap('#e8472a','#f7f4ee',.30,.055):T_===1?round('#f2a08f',.10,.05):T_===2?cap('#1f56d6','#f7f4ee',.30,.055):T_===3?caplet('#f6f4f0',.24,.11,.03):T_===4?gel('#0fb3a2',.10,.058):cap('#f0a21c','#ffd34a',.30,.055);o.position.set(x,y,z);o.rotation.set(n*1.7+i,n*.9,n*2.3+i*.7);ex.push([o,x,y,z,n]);G.add(o)});
  G.userData.tick=(t,f)=>{const r=main.userData.r,q=f-.5;main.rotation.set(r.x+q*1.1,r.y+q*2.2+Math.sin(t*.6)*.08,r.z+q*.5);for(const[o,x,y,z,n]of ex){o.position.set(x+q*(n-2)*.22,y+Math.sin(t*.7+n*2)*.018+q*.3*(n%2?1:-1),z);}};return G}
