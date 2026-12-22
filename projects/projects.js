(function(){
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer:fine)').matches;
  var $ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var yr = document.getElementById('yr'); if(yr) yr.textContent = new Date().getFullYear();

  /* scroll progress */
  var prog = document.getElementById('prog');
  function onScroll(){
    var h = document.documentElement.scrollHeight - window.innerHeight, y = window.pageYOffset;
    if(prog) prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* chip numbering for the wave */
  $('.stack').forEach(function(st){ $('.tech', st).forEach(function(t, i){ t.style.setProperty('--i', i); }); });
  $('.pts').forEach(function(ul){ $('li', ul).forEach(function(li, i){ li.style.setProperty('--d', (i * 90) + 'ms'); }); });

  /* reveal on scroll */
  var targets = $('.rv, .side, .pcol .pts, .pcol .note, .pager-in .pg, .gal figure');
  targets.forEach(function(t){ if(!t.classList.contains('rv') && !t.classList.contains('pts') && !t.classList.contains('side')) t.classList.add('rv'); });
  $('.gal figure').forEach(function(f, i){ f.style.setProperty('--d', (i * 90) + 'ms'); });
  $('.pager-in .pg').forEach(function(f, i){ f.style.setProperty('--d', (i * 90) + 'ms'); });
  var all = $('.rv, .side, .pcol .pts');
  if('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -60px 0px', threshold:.08});
    all.forEach(function(el){ io.observe(el); });
    var st = $('.pc.stg');
    var so = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); so.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -40px 0px', threshold:.05});
    st.forEach(function(el){ el.style.setProperty('--d', ((st.indexOf(el) % 3) * 90) + 'ms'); so.observe(el); });
  } else { all.forEach(function(el){ el.classList.add('in'); }); $('.pc.stg').forEach(function(el){ el.classList.add('in'); }); }

  /* button ripple */
  if(!reduce){
    document.addEventListener('pointerdown', function(ev){
      var b = ev.target.closest ? ev.target.closest('.btn') : null; if(!b) return;
      var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span');
      s.className = 'rip'; s.style.width = s.style.height = d + 'px';
      s.style.left = (ev.clientX - r.left - d / 2) + 'px'; s.style.top = (ev.clientY - r.top - d / 2) + 'px';
      b.appendChild(s); setTimeout(function(){ if(s.parentNode) s.parentNode.removeChild(s); }, 700);
    });
  }

  /* tilt + spotlight on cards and the hero banner */
  if(fine && !reduce){
    $('.pc, .hero-shot').forEach(function(c){
      var amp = c.classList.contains('hero-shot') ? 3.5 : 6;
      c.addEventListener('pointermove', function(ev){
        var r = c.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width - .5, py = (ev.clientY - r.top) / r.height - .5;
        c.style.setProperty('--ry', (px * amp).toFixed(2) + 'deg');
        c.style.setProperty('--rx', (-py * amp).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
        c.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      });
      c.addEventListener('pointerleave', function(){ c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
    $('.hero-shot').forEach(function(c){ c.style.transform = 'perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))'; c.style.transition = 'transform .35s cubic-bezier(.22,.72,.28,1), box-shadow .4s'; });
  }

  /* platform filter on the hub */
  var fb = $('.fb'), cards = $('.pc'), hc = document.getElementById('hubCount');
  fb.forEach(function(b){
    b.addEventListener('click', function(){
      var f = b.getAttribute('data-f'), n = 0;
      fb.forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cards.forEach(function(c){
        var ok = f === 'all' || c.getAttribute('data-cat').split(' ').indexOf(f) > -1;
        c.hidden = !ok;
        if(ok){ c.classList.add('in'); c.style.setProperty('--d', (n * 70) + 'ms'); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; n++; }
      });
      $('.cat-sec').forEach(function(sec){ sec.hidden = !$('.pc', sec).some(function(c){ return !c.hidden; }); });
      if(hc) hc.textContent = 'Showing ' + n + ' of ' + cards.length;
    });
  });

  /* lightbox for screenshots */
  var zoomables = $('.imgw');
  if(zoomables.length){
    var lb = document.createElement('div'); lb.id = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Enlarged screenshot');
    lb.innerHTML = '<button id="lb-x" type="button" aria-label="Close">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lb);
    var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), x = lb.querySelector('#lb-x'), last = null;
    var open = function(src, alt, text, trig){
      img.src = src; img.alt = alt || ''; cap.textContent = text || ''; last = trig;
      lb.classList.add('open'); requestAnimationFrame(function(){ lb.classList.add('vis'); });
      document.body.style.overflow = 'hidden'; x.focus();
    };
    var close = function(){
      lb.classList.remove('vis'); document.body.style.overflow = '';
      setTimeout(function(){ lb.classList.remove('open'); img.src = ''; }, 300); if(last) last.focus();
    };
    zoomables.forEach(function(w){
      w.setAttribute('tabindex', '0'); w.setAttribute('role', 'button'); w.setAttribute('aria-label', 'Enlarge image');
      var go = function(){
        var i = w.querySelector('img'), f = w.parentNode.querySelector('figcaption');
        open(i.currentSrc || i.src, i.alt, f ? f.textContent : '', w);
      };
      w.addEventListener('click', go);
      w.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); } });
    });
    x.addEventListener('click', close);
    lb.addEventListener('click', function(e){ if(e.target === lb) close(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && lb.classList.contains('open')) close(); });
  }
})();
