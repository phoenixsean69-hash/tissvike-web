/* TISVIKE motion enhancement. No dependencies or network requests. */
(() => {
  'use strict';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width: 800px)');
  const menu=document.querySelector('.menu'), links=document.querySelector('.links');
  if(menu && links){
    function setMenu(open,focus=false){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));if(focus)menu.focus();}
    menu.addEventListener('click',()=>setMenu(!links.classList.contains('open')));
    links.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open'))setMenu(false,true);});
    document.addEventListener('pointerdown',e=>{if(links.classList.contains('open')&&!links.contains(e.target)&&!menu.contains(e.target))setMenu(false);});
    mobile.addEventListener('change',()=>setMenu(false));
  }
  const steps=[...document.querySelectorAll('details.step')];
  const states=new Map();
  for(const step of steps){
    const summary=step.querySelector('summary');if(!summary)continue;
    const panel=document.createElement('div');panel.className='step-panel';
    while(summary.nextSibling)panel.append(summary.nextSibling);step.append(panel);
    const state={step,panel,animation:null,target:step.open};states.set(step,state);
    summary.addEventListener('click',e=>{e.preventDefault();setStep(step,!state.target);});
  }
  function animateStep(state,open){
    const {step,panel}=state;const start=step.open?panel.getBoundingClientRect().height:0;
    state.animation?.cancel();state.animation=null;state.target=open;
    if(reduced.matches||typeof panel.animate!=='function'){step.open=open;return;}
    if(open)step.open=true;
    if(!step.open)return;
    const end=open?panel.scrollHeight:0;
    if(Math.abs(start-end)<1){step.open=open;return;}
    const a=panel.animate([{height:start+'px',opacity:open ? .5 : 1},{height:end+'px',opacity:open?1:.45}],{duration:300,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
    state.animation=a;
    a.onfinish=()=>{if(state.animation!==a)return;step.open=open;state.animation=null;a.cancel();};
  }
  function setStep(step,open){const state=states.get(step);if(!state)return;if(open)for(const other of states.values())if(other!==state&&other.target)animateStep(other,false);if(state.target!==open)animateStep(state,open);}
  function openHash(){const h=location.hash;if(!/^#step-\d+$/.test(h))return;const target=document.getElementById(h.slice(1));if(target)setStep(target,true);}
  document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#step-"]');if(!link)return;const target=document.getElementById(link.hash.slice(1));if(target)setStep(target,true);});
  window.addEventListener('hashchange',openHash);openHash();
  // Preserve carousel keyboard focus when the existing renderer replaces its dot buttons.
  const dots=document.querySelector('#dots');
  if(dots)dots.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const all=[...dots.querySelectorAll('button')],i=all.indexOf(document.activeElement);if(i<0)return;const n=(i+(e.key==='ArrowRight'?1:all.length-1))%all.length;all[n].click();dots.querySelectorAll('button')[n]?.focus();});
  const slides=document.querySelector('#slides');let start=null;
  if(slides){slides.addEventListener('touchstart',e=>{if(e.touches.length===1)start={x:e.touches[0].clientX,y:e.touches[0].clientY};else start=null;},{passive:true});slides.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)document.querySelector(dx<0?'#next':'#prev')?.click();},{passive:true});slides.addEventListener('touchcancel',()=>{start=null;},{passive:true});}
  // Reveal only elements below the first viewport; content stays readable if JS or IO fails.
  let observer=null;
  const elements=[...document.querySelectorAll('.hero h1,.hero p,.hero .button,.hero-art,.partner-strip,.section-title,.feature-card,.cta,.usecases,.step,.principle,.carousel,.contact,.footer')];
  function revealSetup(){observer?.disconnect();document.documentElement.classList.remove('motion-ready');if(reduced.matches||!('IntersectionObserver' in window)){elements.forEach(el=>el.classList.add('is-visible'));return;}
    observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}, {threshold:0,rootMargin:'0px 0px -24px 0px'});
    elements.forEach((el,i)=>{el.dataset.reveal='';el.style.setProperty('--reveal-delay',`${Math.min(i%2*55,55)}ms`);if(el.getBoundingClientRect().top<innerHeight||el.classList.contains('is-visible'))el.classList.add('is-visible');else observer.observe(el);});document.documentElement.classList.add('motion-ready');
  }
  revealSetup();reduced.addEventListener('change',revealSetup);
})();
