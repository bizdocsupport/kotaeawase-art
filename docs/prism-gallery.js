/* PRISM Gallery / additive motion and daily artwork hints */
(()=>{'use strict';const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
const header=document.querySelector('.site-header,.column-header');if(header){const bar=document.createElement('div');bar.className='prism-scroll-progress';bar.setAttribute('aria-hidden','true');header.append(bar);const update=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.setProperty('--prism-scroll',`${h>0?Math.min(100,Math.max(0,scrollY/h*100)):0}%`)};addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});update()}
const hero=document.querySelector('.v4-home-hero'),daily=document.querySelector('[data-v4-daily]');if(!hero||!daily)return;
let observer;function enhance(){const a=daily.querySelector('.v4-daily__image'),img=a?.querySelector('img');if(!img||a.dataset.prismEnhanced)return;a.dataset.prismEnhanced='1';const light=document.createElement('span');light.className='prism-light';light.setAttribute('aria-hidden','true');a.append(light);
a.addEventListener('pointermove',e=>{if(reduce.matches||!fine.matches||e.pointerType!=='mouse')return;const r=a.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));a.style.setProperty('--prism-rx',`${(0.5-y)*7}deg`);a.style.setProperty('--prism-ry',`${(x-.5)*7}deg`);a.style.setProperty('--prism-lx',`${x*100}%`);a.style.setProperty('--prism-ly',`${y*100}%`)});a.addEventListener('pointerleave',()=>{for(const k of ['rx','ry','lx','ly'])a.style.removeProperty('--prism-'+k)});
const id=new URL(a.href,location.href).searchParams.get('work'),hints=window.ARTWORK_VISUAL_HINTS?.[id]?.hints;const points=[...daily.querySelectorAll('.v4-daily__points > span')];if(!hints||!points.length)return;
const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.classList.add('prism-hint-overlay');a.append(svg);let active=-1;const buttons=[];
function fit(){if(!img.naturalWidth)return;const cs=getComputedStyle(img),px=parseFloat(cs.paddingLeft)||0,py=parseFloat(cs.paddingTop)||0;const iw=img.clientWidth-2*px,ih=img.clientHeight-2*py,k=Math.min(iw/img.naturalWidth,ih/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;Object.assign(svg.style,{width:`${w}px`,height:`${h}px`,left:`${img.offsetLeft+px+(iw-w)/2}px`,top:`${img.offsetTop+py+(ih-h)/2}px`})}
function render(i){active=active===i?-1:i;svg.replaceChildren();buttons.forEach((b,j)=>b?.setAttribute('aria-pressed',String(j===active)));if(active<0)return;const hint=hints[active];for(const r of hint.regions||[]){const el=document.createElementNS(ns,r.type==='rect'?'rect':'ellipse');const attrs=r.type==='rect'?{x:r.x,y:r.y,width:r.w,height:r.h,rx:r.r||2}:{cx:r.x,cy:r.y,rx:r.w/2,ry:r.h/2};for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));svg.append(el)}if(hint.path?.length>1){const el=document.createElementNS(ns,'polyline');el.setAttribute('points',hint.path.map(p=>p.join(',')).join(' '));svg.append(el)}fit()}
points.forEach((p,i)=>{if(!hints[i]?.regions?.length)return;const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML=p.innerHTML;p.replaceWith(b);buttons[i]=b;b.addEventListener('click',()=>render(i))});img.addEventListener('load',fit);if('ResizeObserver' in window){observer?.disconnect();observer=new ResizeObserver(fit);observer.observe(img)}fit()}
enhance();new MutationObserver(enhance).observe(daily,{childList:true,subtree:true});
/* v1.5: gold and silver leaf falling from above. */
const canvas=document.createElement('canvas');canvas.className='prism-metal-dust';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
const ctx=canvas.getContext('2d');if(!ctx)return;
let w=0,h=0,raf=0,last=0,flakes=[];
function resize(){
  w=window.innerWidth;h=window.innerHeight;
  const d=Math.min(devicePixelRatio||1,1.5);
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
  const count=w<760?85:Math.min(220,Math.max(150,Math.round(w*h/6200)));
  flakes=Array.from({length:count},(_,i)=>({x:Math.random()*w,y:Math.random()*h,size:1.8+Math.random()*3.2,speed:19+Math.random()*28,phase:Math.random()*Math.PI*2,spin:(Math.random()-.5)*.8,sway:7+Math.random()*17,silver:i%2===0,alpha:.56+Math.random()*.36}));
}
function draw(t){raf=0;if(reduce.matches||document.hidden||!w||!h){last=0;return;}const dt=last?Math.min((t-last)/1000,.05):0;last=t;ctx.clearRect(0,0,w,h);
for(const f of flakes){f.y+=f.speed*dt;f.x+=Math.sin(t*.00065+f.phase)*f.sway*dt;if(f.y>h+12){f.y=-12;f.x=Math.random()*w}if(f.x< -12)f.x=w+12;if(f.x>w+12)f.x=-12;
  const a=f.phase+t*.0006,turn=f.phase+t*.001*f.spin,scale=.30+.70*Math.abs(Math.sin(turn));
  ctx.save();ctx.translate(f.x,f.y);ctx.rotate(a);ctx.scale(scale,1);ctx.globalAlpha=f.alpha;const r=f.size;
  const g=ctx.createLinearGradient(-r,-r,r,r);
  if(f.silver){g.addColorStop(0,'#fafcff');g.addColorStop(.42,'#c6cbd2');g.addColorStop(.72,'#79838d');g.addColorStop(1,'#f4f6f9');ctx.strokeStyle='#727d88'}else{g.addColorStop(0,'#fff2b2');g.addColorStop(.40,'#e3bc59');g.addColorStop(.73,'#aa792a');g.addColorStop(1,'#f3d98a');ctx.strokeStyle='#a67b2e'}
  ctx.fillStyle=g;ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(-r*.85,-r*.45);ctx.lineTo(r*.15,-r*.70);ctx.lineTo(r*.90,-r*.08);ctx.lineTo(r*.36,r*.75);ctx.lineTo(-r*.62,r*.40);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
}raf=requestAnimationFrame(draw)}
function startDust(){if(!raf&&!reduce.matches&&!document.hidden){last=0;raf=requestAnimationFrame(draw)}}
function stopDust(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;ctx.clearRect(0,0,w,h)}
addEventListener('resize',()=>{resize();startDust()},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDust();else startDust()});reduce.addEventListener?.('change',()=>{if(reduce.matches)stopDust();else startDust()});resize();startDust();})();
