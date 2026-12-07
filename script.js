'use strict';
// Menu and accordion handlers live in motion.js.



/* tisvike-testimonials:start */
;(() => {
  const section=document.getElementById('testimonials');
  if(!section)return;
  const cards=Array.from(section.querySelectorAll('.testimonial-card'));
  const controls=section.querySelector('.testimonial-controls');
  if(cards.length<2||!controls)return;
  const prev=controls.querySelector('[data-testimonial-prev]');
  const next=controls.querySelector('[data-testimonial-next]');
  const status=controls.querySelector('[data-testimonial-status]');
  const track=section.querySelector('.testimonial-cards');
  if(!prev||!next||!status||!track)return;
  const small=matchMedia('(max-width: 640px)'), medium=matchMedia('(max-width: 1000px)');
  const count=()=>small.matches?1:medium.matches?2:3;
  let active=0;
  function show(index,animate=true){
    const n=count(), last=Math.max(0,cards.length-n);
    active=index<0?last:index>last?0:index;
    cards.forEach((card,i)=>{card.hidden=i<active||i>=active+n;card.classList.remove('is-entering');if(animate&&!card.hidden)card.classList.add('is-entering');});
    status.textContent=(active+1)+'–'+Math.min(active+n,cards.length)+' of '+cards.length;
    controls.hidden=cards.length<=n;
  }
  prev.addEventListener('click',()=>show(active-1));
  next.addEventListener('click',()=>show(active+1));
  controls.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));}});
  const resize=()=>show(Math.min(active,Math.max(0,cards.length-count())),false);
  small.addEventListener('change',resize);medium.addEventListener('change',resize);
  let start=null;
  track.addEventListener('touchstart',e=>{start=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
  track.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)show(active+(dx<0?1:-1));},{passive:true});
  track.addEventListener('touchcancel',()=>{start=null;},{passive:true});
  show(0,false);
})();
/* tisvike-testimonials:end */




/* tisvike-contact-repair-v2 */
;(() => {
  const form=document.getElementById('feedback');
  if(!form)return;
  const status=document.getElementById('form-status');
  const email=document.getElementById('send-email');
  const whatsapp=document.getElementById('send-whatsapp');
  const consent=document.getElementById('contact-consent');
  const message=form.elements.namedItem('message');
  if(!status||!email||!whatsapp||!consent||!message)return;
  function ready(){
    message.setCustomValidity(message.value.trim()?'':'Please enter a message.');
    return form.reportValidity();
  }
  message.addEventListener('input',()=>message.setCustomValidity(''));
  function compose(channel){
    if(!ready())return;
    const data=new FormData(form);
    const topic=String(data.get('topic')||'Message');
    const body=['Hello TISVIKE team,','','Topic: '+topic,
      'Name: '+(String(data.get('name')||'').trim()||'Not provided'),
      'Email: '+(String(data.get('email')||'').trim()||'Not provided'),
      '',String(data.get('message')||'').trim()].join('\n');
    const url=channel==='email'
      ? 'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent('phoenixsean69@gmail.com')+'&su='+encodeURIComponent('TISVIKE website — '+topic)+'&body='+encodeURIComponent(body)
      : 'https://wa.me/263771144469?text='+encodeURIComponent(body);
    // A normal link opened during the click event preserves the current page.
    const link=document.createElement('a');
    link.href=url;link.target='_blank';link.rel='noopener noreferrer';
    document.body.append(link);link.click();link.remove();
    status.textContent=channel==='email'
      ? 'Review your message in Gmail and press Send. If the tab did not open, allow pop-ups or contact us at the address below.'
      : 'Review your message in WhatsApp and press Send. If the tab did not open, use the contact number below.';
  }
  form.addEventListener('submit',event=>{event.preventDefault();compose('email');});
  email.addEventListener('click',()=>compose('email'));
  whatsapp.addEventListener('click',()=>compose('whatsapp'));
  email.disabled=false;whatsapp.disabled=false;
  status.textContent='Choose how you would like to send your message.';
})();
/* tisvike-contact-repair-v2:end */

/* tisvike-download-placeholder-v1 */
;(() => {
  const button=document.getElementById('download-tisvike');
  if(!button)return;
  
function onDownload() {
    window.location.assign("https://github.com/phoenixsean69-hash/tissvike-web/releases/download/v3.4.0/application-53029e0a-cf9e-4136-9f92-fc562446748b.apk");
}

  button.addEventListener('click',onDownload);
})();
