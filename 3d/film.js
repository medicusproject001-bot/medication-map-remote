// The MediBridge explainer film: full screen, with sound, only when the presenter asks for it.
import {url} from './engine.js';
const css=document.createElement('style');css.textContent=`#film{position:fixed;inset:0;z-index:5;background:#05060a;visibility:hidden;opacity:0;transition:opacity .6s,visibility .6s}#film.on{visibility:visible;opacity:1}#film video{width:100%;height:100%;object-fit:contain;display:block;transform:scale(.94);transition:transform .9s cubic-bezier(.2,.7,.2,1)}#film.on video{transform:none}#film i{position:absolute;left:0;bottom:0;height:4px;width:0;background:#d8b36a}#film button{position:absolute;right:max(14px,2vw);top:max(14px,2vw);min-height:44px;padding:0 18px;background:#0a0f1dd9;border:1px solid #56648f;color:#f4ead6;font:500 17px "EB Garamond",Georgia,serif;transition:opacity .4s}.idle #film button{opacity:0}#bv{color:#1a1208!important;background:#d8b36a!important;font-weight:600!important;margin-right:8px}#bv[hidden]{display:none}#secs~#n+#bv{order:0}`;document.head.append(css);
const F=document.createElement('section');F.id='film';F.setAttribute('aria-label','MediBridge film');F.innerHTML='<video playsinline preload="none"></video><button type="button">Close film</button><i></i>';document.body.append(F);
const v=F.querySelector('video'),bar=F.querySelector('i'),b=document.createElement('button');b.type='button';b.id='bv';b.textContent='Play film';b.title='Play the MediBridge film (V)';b.hidden=true;document.getElementById('n').after(b);v.src=url('film-medibridge.mp4');
let on=false;const here=()=>{const S=self.SHOW;return!!S&&/MediBridge/.test(S.list[S.state().i]?.[0]||'')},tell=()=>dispatchEvent(new Event('film'));
async function open(){if(on)return;on=true;F.classList.add('on');v.currentTime=0;v.volume=1;v.muted=false;tell();try{await v.play()}catch{v.muted=true;try{await v.play()}catch{close()}}}
function close(){if(!on)return;on=false;F.classList.remove('on');setTimeout(()=>{if(!on)v.pause()},500);const t=setInterval(()=>{if(on){clearInterval(t);v.volume=1}else if(v.volume>.12)v.volume-=.1;else clearInterval(t)},45);b.blur();tell()}
const pause=()=>{v.paused?v.play().catch(()=>{}):v.pause()};
self.FILM={open,close,toggle:()=>on?close():open(),back:()=>{v.currentTime=Math.max(0,v.currentTime-10)},pause,on:()=>on,here};
b.onclick=open;F.querySelector('button').onclick=close;v.onclick=pause;v.onended=()=>setTimeout(close,900);v.ontimeupdate=()=>{bar.style.width=v.currentTime/(v.duration||1)*100+'%'};
addEventListener('show',()=>{b.hidden=!here();if(here())v.preload='auto'});
for(const n of['wheel','pointerdown','pointerup','touchstart','touchend'])F.addEventListener(n,e=>e.stopPropagation(),{passive:true});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(!on){if(e.code==='KeyV'&&here()){e.preventDefault();open()}return}
 if(e.code==='KeyV'||['Escape','ArrowRight','ArrowDown','PageDown'].includes(k))close();else if(k===' '||k==='Enter')pause();else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k))FILM.back();else if(!['Home','End'].includes(k)&&!['KeyM','KeyN'].includes(e.code))return;
 e.preventDefault();e.stopImmediatePropagation()},true);
