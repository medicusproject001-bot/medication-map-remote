// The opening countdown: gold ring and numerals on plain black, no footage behind it.
const el=document.createElement('div');el.id='cd';el.setAttribute('aria-hidden','true');
const ticks=Array.from({length:60},(_,i)=>{const a=i*Math.PI/30,r=i%5?121:125;return `M${(Math.sin(a)*116).toFixed(2)} ${(-Math.cos(a)*116).toFixed(2)}L${(Math.sin(a)*r).toFixed(2)} ${(-Math.cos(a)*r).toFixed(2)}`}).join('');
el.innerHTML=`<div id="cdi"><svg viewBox="-132 -132 264 264"><path d="${ticks}" stroke="#d8b36a" stroke-opacity=".55" stroke-width=".8"/><circle r="105" fill="none" stroke="#d8b36a" stroke-opacity=".16" stroke-width="2"/><circle id="cdr" r="105" fill="none" stroke="#e3bf74" stroke-width="2.6" stroke-linecap="round" transform="rotate(-90)" pathLength="1" stroke-dasharray="1 1"/></svg><b id="cdn">5</b><p>MED411 &nbsp;·&nbsp; The Medication Map</p><p>Project defense · 23 December 2026</p></div>`;
const css=document.createElement('style');css.textContent=`#cd{position:fixed;inset:0;z-index:2;background:#000;display:none;place-items:center;pointer-events:none}#cdi{position:relative;text-align:center;padding-bottom:3vh}#cdi svg{display:block;width:min(52vh,74vw);margin:0 auto 3vh}#cdn{position:absolute;left:0;right:0;top:0;height:min(52vh,74vw);display:grid;place-items:center;font:600 min(27vh,38vw)/1 "Playfair Display",Georgia,serif;font-variant-numeric:lining-nums;color:#f7f0e0}#cdi p{font:500 clamp(15px,2.5vh,28px)/1.5 "EB Garamond",Georgia,serif;color:#b9b3a6}#cdi p:first-of-type{color:#d8b36a;text-transform:uppercase;letter-spacing:.16em}`;
document.head.append(css);document.body.append(el);
const I=el.firstChild,N=el.querySelector('#cdn'),R=el.querySelector('#cdr'),cl=x=>Math.min(1,Math.max(0,x)),e=x=>{x=cl(x);return x*x*(3-2*x)};
let t0=-1,done=true;
export const count={start(){t0=performance.now();done=false},stop(){t0=performance.now()-9000;done=true;el.style.display='none'},
 // u is the position along the walk; returns true once, when the count has run out
 frame(u){const o=1-e(u/.55);if(o<=0||t0<0){el.style.display='none';return false}
  const t=(performance.now()-t0)/1000,k=Math.min(4,Math.floor(t)),f=t-k;el.style.display='grid';el.style.opacity=o;I.style.opacity=e(t/.5)*(1-e((t-5)/.6));N.textContent=5-k;
  N.style.opacity=k===4?1:e(f/.18)*(1-e((f-.84)/.16));N.style.transform=`scale(${(1.07-.07*e(f/.5)).toFixed(4)})`;R.setAttribute('stroke-dasharray',`${cl(1-f).toFixed(4)} 1`);
  if(t>5.7&&!done){done=true;return true}return false}};
