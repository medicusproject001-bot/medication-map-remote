// The night-pharmacy shelves: instanced medicines lit by an analytic strip light under each shelf.
import * as T from 'three';
const WALL=3.7;
export const flip={value:1},eye={value:new T.Vector3()};
const sheet={value:null},pal={value:[]};let L,geoms;
const LIGHT=`uniform float flip;uniform vec3 eye;vec3 shelf(vec3 p,vec3 n){float d=3.7-abs(p.x),nd=-n.x*sign(p.x),z=p.y;vec3 warm=vec3(1.,.70,.42);float e;
if(z>1.049&&z<2.85){float h=mod(z-1.0495,.6);vec2 l=vec2(.228-d,.555-h);float r=length(l);l/=max(r,.001);e=.185/(r+.07)*(max(dot(vec2(nd,n.y),l),0.)*.85+.11);if(d>.258)e=.16+.10*nd;}
else if(z<=1.05)e=.12+.10*max(nd,0.);else{e=.10;warm=vec3(.75,.75,.9);}return warm*e;}`;
const uni=()=>({flip,eye,sheet,pal}),END=`gl_FragColor=vec4(o,1.);
#include <colorspace_fragment>
}`;
export const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const VB=`varying vec3 p,n,q;varying float id;uniform float flip;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;p.y*=flip;n=normal;q=p;id=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.98,78.2,37.7)))*4375.5);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FB={wood:`float g=ns(vec3(q.x*28.,q.y*28.,q.z*1.9)+id*31.);g=.6*g+.4*ns(vec3(q.x*90.,q.y*90.,q.z*5.)+id*17.);vec3 c=mix(vec3(.050,.018,.008),vec3(.20,.078,.033),g)*(.75+.5*id);o=(c+pow(1.-abs(dot(normalize(eye-p),n)),4.)*.10)*shelf(p,n)*2.;`,brass:`o=vec3(.62,.36,.14)*(shelf(p,n)*1.6+.05+.25*pow(abs(dot(normalize(eye-p),n)),6.));`,glow:`o=vec3(1.,.75,.46)*1.5;`};
const bm={};for(const k in FB)bm[k]=new T.ShaderMaterial({uniforms:uni(),vertexShader:VB,fragmentShader:`varying vec3 p,n,q;varying float id;${LIGHT}${NOISE}void main(){vec3 o;${FB[k]}${END}`});
const VM=`attribute vec3 color3,uvk;attribute float cell;varying vec3 p,n,c,u;varying vec2 ce;uniform float flip;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);p=w.xyz;p.y*=flip;n=normalize(mat3(m)*normal);n.y*=flip;c=color3;u=uvk;ce=vec2(mod(cell,8.),floor(cell/8.));gl_Position=projectionMatrix*viewMatrix*w;}`;
const mMed=new T.ShaderMaterial({uniforms:uni(),vertexShader:VM,side:T.DoubleSide,fragmentShader:`varying vec3 p,n,c,u;varying vec2 ce;uniform sampler2D sheet;uniform vec3 pal[16];${LIGHT}void main(){vec3 N=normalize(n),V=normalize(eye-p),o,b=c,E=shelf(p,N)*2.,F=shelf(p,vec3(-sign(p.x)*.8,.6,0.))*2.;float nv=abs(dot(N,V));
if(u.z>5.5)o=b*(E*.95+.02)+vec3(1.,.9,.78)*pow(max(dot(N,normalize(V+vec3(0,.7,0))),0.),12.)*.3*E;
else if(u.z>3.5){int k=int(ce.y*8.+ce.x+.5)-32;b=pal[clamp(k*2+(u.z>4.5&&u.x>0.?1:0),0,15)];o=b*(E*.95+.02)+vec3(1.,.88,.7)*pow(max(dot(N,normalize(V+vec3(0,.9,0))),0.),40.)*.7*E;}
else if(u.z>2.5)o=b*(E*1.1+.05)+vec3(1.,.75,.42)*pow(max(dot(N,normalize(V+vec3(0,1.2,0))),0.),24.)*.5*E;
else if(u.z>1.5){vec2 t=(ce+vec2(.008+.984*u.x,1.-(.008+.984*u.y)))/vec2(8.,4.);b=texture2D(sheet,vec2(t.x,1.-t.y)).rgb;o=b*(E*.9+F*.10);}
else if(u.z>.5){b=pow(b,vec3(1.25));o=b*(E*.42+F*(.06+.46*nv*nv*nv))+vec3(1.,.82,.6)*(pow(max(dot(N,normalize(V+vec3(0,.9,0))),0.),50.)*.55+pow(1.-nv,4.)*.16)*F;}
else o=b*E;${END}`});
const GL={amber:1,cobalt:1,green:1,red:1};
function lathe(prof,col,seg,o,kind){const b=o.pos.length/3,n=prof.length;
  for(let k=0;k<n;k++){const a=prof[Math.max(0,k-1)],c=prof[Math.min(n-1,k+1)],dr=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dr,dz)||1;for(let i=0;i<=seg;i++){const t=i/seg*2*Math.PI,x=Math.cos(t),y=Math.sin(t);o.pos.push(prof[k][0]*x,prof[k][1],-prof[k][0]*y);o.nor.push(dz/l*x,-dr/l,-dz/l*y);o.col.push(...col);o.uvk.push(0,0,kind)}}
  for(let k=0;k<n-1;k++)for(let i=0;i<seg;i++){const p=b+k*(seg+1)+i,q=p+seg+1;o.idx.push(p,p+1,q+1,p,q+1,q)}}
function product(t,seg){const o={pos:[],nor:[],col:[],uvk:[],idx:[]},C=L.colors;
  const bx=(d,h,w,c,k)=>{const g=new T.BoxGeometry(d,h,w),a=g.attributes;for(let i=0;i<a.position.count;i++){o.pos.push(a.position.getX(i),a.position.getY(i)+h/2,a.position.getZ(i));o.nor.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));o.col.push(...c);o.uvk.push(0,0,k)}o.idx.push(...g.index.array)};
  if(t==='box'||t==='flat'){const[w,d,h]=t==='box'?[.108,.075,.205]:[.205,.10,.075];bx(d,h,w,C.card,0);const b=o.pos.length/3,x=d/2+.0008;[[0,1],[0,-1],[1,-1],[1,1]].forEach(([y,z])=>{o.pos.push(x,y*h,z*w/2);o.nor.push(1,0,0);o.col.push(1,1,1);const u=z>0?0:1;o.uvk.push(...(t==='box'?[u,y]:[1-y,u]),2)});o.idx.push(b,b+1,b+2,b,b+2,b+3)}
  else if(t==='strip'||t==='caps'){const W=.088,H=.178,S=seg>12?14:6;bx(.0024,H,W,[.42,.43,.47],6);const[ra,rb,e]=t==='strip'?[.0135,.0135,1]:[.0175,.0088,.55],sp=x=>Math.sign(x)*Math.abs(x)**e;
    for(let k=0;k<5;k++)for(const c of[-1,1]){const cy=c*W*.24,cz=H*(.115+.1925*k),n=o.pos.length/3;
      for(const[q,h,nx]of[[1,.001,.15],[.92,.0052,.5],[.62,.0082,.88]])for(let i=0;i<S;i++){const w=2*Math.PI*(i+.5)/S,y=sp(Math.cos(w)),z=sp(Math.sin(w)),m=Math.sqrt(1-nx*nx);o.pos.push(h,cz+rb*q*z,-(cy+ra*q*y));o.nor.push(nx,m*Math.sin(w),-m*Math.cos(w));o.col.push(1,1,1);o.uvk.push(y*q,0,t==='caps'?5:4)}
      o.pos.push(.0088,cz,-cy);o.nor.push(1,0,0);o.col.push(1,1,1);o.uvk.push(0,0,t==='caps'?5:4);
      for(let l=0;l<2;l++)for(let i=0;i<S;i++){const j=(i+1)%S,u=n+l*S;o.idx.push(u+i,u+j,u+S+j,u+i,u+S+j,u+S+i)}for(let i=0;i<S;i++)o.idx.push(n+2*S+i,n+2*S+(i+1)%S,n+3*S)}}
  else{const[body,bc,cap,cc,[z0,z1,r,arc]]=L.types[t];lathe(body,C[bc],seg,o,GL[bc]?1:0);lathe(cap,C[cc],seg,o,cc==='gold'?3:0);const b=o.pos.length/3,K=Math.max(4,seg>>1);
    for(let i=0;i<=K;i++){const g=arc*Math.PI/180*(i/K-.5),x=Math.cos(g),y=Math.sin(g);for(const[z,v]of[[z0,0],[z1,1]]){o.pos.push(r*x,z,-r*y);o.nor.push(x,0,-y);o.col.push(1,1,1);o.uvk.push(i/K,v,2)}}for(let i=0;i<K;i++){const p=b+2*i;o.idx.push(p,p+2,p+3,p,p+3,p+1)}}
  const g=new T.BufferGeometry();for(const[n,a]of[['position',o.pos],['normal',o.nor],['color3',o.col],['uvk',o.uvk]])g.setAttribute(n,new T.Float32BufferAttribute(a,3));g.setIndex(o.idx);return g}
export function initShelves(data,tex){L=data;sheet.value=tex;pal.value=L.strips.flat().map(c=>new T.Vector3(...c));geoms={};for(const t of[...Object.keys(L.types),'box','flat','strip','caps'])geoms[t]=[product(t,22),product(t,8)]}
const E3=new T.Euler(),Q=new T.Quaternion(),ONE=new T.Vector3(1,1,1),cube=new T.BoxGeometry(1,1,1);
export function unit(j,s){const G=new T.Group(),near=new T.Group(),far=new T.Group(),M4=new T.Matrix4();G.add(near,far);
  for(const k in L.boxes){const a=L.boxes[k],m=new T.InstancedMesh(cube,bm[k],a.length);a.forEach(([x0,x1,y0,y1,z0,z1],i)=>{M4.makeScale(x1-x0,z1-z0,y1-y0);M4.setPosition(s*(WALL-(x0+x1)/2),(z0+z1)/2,-(y0+y1)/2);m.setMatrixAt(i,M4)});m.frustumCulled=false;G.add(m)}
  const by={};for(const i of L.units[j%L.units.length])(by[i[0]]??=[]).push(i);
  for(const t in by)geoms[t].forEach((g,l)=>{const a=by[t],h=g.clone();h.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(a.map(i=>i[1])),1));const m=new T.InstancedMesh(h,mMed,a.length);a.forEach(([,,d,y,z,turn,tilt],i)=>m.setMatrixAt(i,new T.Matrix4().compose(new T.Vector3(s*(WALL-d),z,-y),Q.setFromEuler(E3.set(0,(s>0?Math.PI:0)+turn,tilt,'YZX')),ONE)));m.frustumCulled=false;(l?far:near).add(m)});
  G.userData.lod=n=>{near.visible=n;far.visible=!n};G.userData.lod(false);return G}
