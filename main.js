/* main.js
   Handles interactions: nav toggle, counters, skill bars, lightbox, filters, testimonials and form validation
*/

document.addEventListener('DOMContentLoaded', function(){
  // Set year in footers
  const yrs = new Date().getFullYear();
  ['year','year2','year3','year4','year5','year6'].forEach(id=>{const el=document.getElementById(id); if(el) el.textContent=yrs});

  // Mobile nav toggle
  document.querySelectorAll('.nav-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const nav = btn.closest('.main-nav');
      nav.classList.toggle('open');
      nav.querySelector('.nav-links').classList.toggle('open');
    })
  })

  // Smooth counters (About preview)
  const counters = document.querySelectorAll('.counter');
  const runCounters = ()=>{
    counters.forEach(c=>{
      const target = +c.dataset.target; let current=0; const step=Math.max(1, Math.floor(target/60));
      const timer = setInterval(()=>{current+=step; if(current>=target){c.textContent=target; clearInterval(timer)} else c.textContent=current}, 20)
    })
  }
  // Trigger counters when visible
  const obs = new IntersectionObserver((entries, observer)=>{entries.forEach(e=>{if(e.isIntersecting){runCounters(); observer.disconnect()}})}, {threshold:0.6});
  if(counters.length) obs.observe(counters[0]);

  // Skill bars (animate when in view)
  const skillBars = document.querySelectorAll('.skill-bar');
  const skillObs = new IntersectionObserver((entries, observer)=>{entries.forEach(e=>{if(e.isIntersecting){const el = e.target; const percent = el.dataset.percent; el.style.width = percent + '%'; observer.unobserve(el)}})}, {threshold:0.4});
  skillBars.forEach(sb=>skillObs.observe(sb));

  // Portfolio lightbox
  const lb = document.getElementById('lightbox') || document.getElementById('lightbox2');
  const lbContent = lb ? lb.querySelector('.lb-content') : null;
  const openLB = (html)=>{
    if(!lb) return;
    lbContent.innerHTML = html;
    lb.setAttribute('aria-hidden','false');
    lb.querySelector('.lb-close').focus();
  }
  const closeLB = ()=>{ if(!lb) return; lb.setAttribute('aria-hidden','true'); lbContent.innerHTML=''; }
  document.addEventListener('click', function(e){
    const a = e.target.closest('.gallery-item');
    if(a){ e.preventDefault(); const title = a.dataset.title || ''; const svg = a.querySelector('svg'); openLB('<div class="lightbox-inner">'+svg.outerHTML+'<h3 style="color:#fff;margin-top:1rem">'+title+'</h3></div>'); }
    if(e.target.matches('.lb-close')) closeLB();
    if(e.target.matches('.lightbox')) closeLB();
  })
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ closeLB() }})

  // Filters
  const filters = document.querySelectorAll('.filters button');
  const grid = document.getElementById('portfolioGrid');
  if(filters.length && grid){
    filters.forEach(btn=>btn.addEventListener('click', ()=>{
      filters.forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const f = btn.dataset.filter;
      grid.querySelectorAll('.gallery-item').forEach(it=>{ if(f==='all' || it.dataset.type===f){ it.style.display='block' } else it.style.display='none' })
    }))
  }

  // Testimonials slider
  const slider = document.querySelector('.testimonials-slider');
  if(slider){
    const items = slider.querySelectorAll('.testimonial'); let idx=0;
    const show = i=>{ items.forEach((it,j)=>it.classList.toggle('active', i===j)) }
    slider.querySelector('.next').addEventListener('click', ()=>{ idx=(idx+1)%items.length; show(idx) })
    slider.querySelector('.prev').addEventListener('click', ()=>{ idx=(idx-1+items.length)%items.length; show(idx) })
    setInterval(()=>{ idx=(idx+1)%items.length; show(idx)}, 6000);
  }

  // Contact form validation & success (no backend) - show success message
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault(); const msg = document.getElementById('formMessage');
      // simple HTML5 validation
      if(!form.checkValidity()){ msg.textContent = 'Please complete the required fields.'; msg.style.color='#fca5a5'; return }
      // simulate sending
      msg.style.color = '#cdecc5'; msg.textContent='Sending...';
      setTimeout(()=>{ msg.style.color = '#c3f7d8'; msg.textContent='Message sent successfully! I will reply soon.'; form.reset() }, 900)
    })
  }

  // Lazy image behavior for potential <img loading="lazy"> elements - no-op but kept for future use
  // Accessibility: ensure focusable elements are reachable

});
