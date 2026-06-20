/* ليالي الجنوب — main.js (vanilla, guarded) */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia && window.matchMedia('(hover: none)').matches;

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---- preloader (guaranteed hide) ---- */
  function hidePreloader() {
    var p = $('#preloader');
    if (p) { p.style.opacity = '0'; p.style.transition = 'opacity .4s'; setTimeout(function () { p.style.display = 'none'; }, 420); }
  }
  window.addEventListener('load', hidePreloader);
  setTimeout(hidePreloader, 1200); // fallback

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

      /* ---- header scroll ---- */
      var header = $('#header');
      function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 30); }
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      /* ---- mobile menu ---- */
      var burger = $('#burger'), menu = $('#mobileMenu'), mmClose = $('#mmClose');
      function openMenu() { if (!menu) return; menu.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
      function closeMenu() { if (!menu) return; menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
      if (burger) burger.addEventListener('click', function () { menu.classList.contains('open') ? closeMenu() : openMenu(); });
      if (mmClose) mmClose.addEventListener('click', closeMenu);
      $$('.mm-link', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

      /* ---- smooth anchor (respect reduced motion) ---- */
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var id = a.getAttribute('href');
          if (id.length > 1) {
            var t = $(id);
            if (t) { e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
          }
        });
      });

      /* ---- scroll reveal ---- */
      var revealEls = $$('.reveal, .stagger');
      if ('IntersectionObserver' in window && !reduce) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
        }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
      } else {
        revealEls.forEach(function (el) { el.classList.add('in'); }); // safety fallback
      }

      /* ---- count-up ---- */
      function countUp(el) {
        var target = parseFloat(el.getAttribute('data-countup'));
        var suffix = el.getAttribute('data-suffix') || '';
        var decimals = (target % 1 !== 0) ? 1 : 0;
        var isThousands = target >= 1000;
        if (reduce) { el.textContent = format(target); return; }
        var start = null, dur = 1300;
        function format(v) {
          if (isThousands) return Math.round(v).toLocaleString('en-US') + suffix;
          return v.toFixed(decimals) + suffix;
        }
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = format(target * eased);
          if (p < 1) requestAnimationFrame(step); else el.textContent = format(target);
        }
        requestAnimationFrame(step);
      }
      var counters = $$('[data-countup]');
      if ('IntersectionObserver' in window) {
        var cio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } });
        }, { threshold: 0.6 });
        counters.forEach(function (el) { cio.observe(el); });
      } else { counters.forEach(countUp); }

      /* ---- hero parallax (pointer + scroll), off touch ---- */
      if (!reduce && !isTouch) {
        var layers = $$('[data-parallax]');
        var px = 0, py = 0, tx = 0, ty = 0, scrollY = 0;
        window.addEventListener('pointermove', function (e) {
          var cx = (e.clientX / window.innerWidth - 0.5);
          var cy = (e.clientY / window.innerHeight - 0.5);
          tx = cx; ty = cy;
        }, { passive: true });
        window.addEventListener('scroll', function () { scrollY = window.scrollY; }, { passive: true });
        (function raf() {
          px += (tx - px) * 0.06; py += (ty - py) * 0.06;
          layers.forEach(function (l) {
            var d = parseFloat(l.getAttribute('data-parallax')) || 6;
            var cap = Math.min(d, 12);
            var sy = scrollY * (d / 60);
            l.style.transform = 'translate3d(' + (-px * cap).toFixed(2) + 'px,' + (-py * cap - sy).toFixed(2) + 'px,0)';
          });
          requestAnimationFrame(raf);
        })();
      }

      /* ---- magnetic buttons ---- */
      if (!reduce && !isTouch) {
        $$('.btn-primary, .btn-gold').forEach(function (btn) {
          btn.addEventListener('pointermove', function (e) {
            var r = btn.getBoundingClientRect();
            var mx = (e.clientX - r.left - r.width / 2) * 0.18;
            var my = (e.clientY - r.top - r.height / 2) * 0.18;
            btn.style.setProperty('--mx', mx.toFixed(1) + 'px');
            btn.style.setProperty('--my', my.toFixed(1) + 'px');
          });
          btn.addEventListener('pointerleave', function () {
            btn.style.setProperty('--mx', '0px'); btn.style.setProperty('--my', '0px');
          });
        });
      }

      /* ---- lightbox ---- */
      var figures = $$('.gallery-grid figure');
      var lb = document.createElement('div');
      lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'عرض الصورة');
      lb.innerHTML = '<button class="lb-close" aria-label="إغلاق الصورة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button><img alt="">';
      document.body.appendChild(lb);
      var lbImg = $('img', lb), lbClose = $('.lb-close', lb);
      function openLb(src, alt) { lbImg.src = src; lbImg.alt = alt || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
      function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }
      figures.forEach(function (fig) {
        fig.setAttribute('tabindex', '0'); fig.setAttribute('role', 'button');
        var im = $('img', fig);
        fig.setAttribute('aria-label', 'تكبير: ' + (im ? im.alt : 'صورة'));
        function go() { openLb(fig.getAttribute('data-full'), im ? im.alt : ''); }
        fig.addEventListener('click', go);
        fig.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      lbClose.addEventListener('click', closeLb);
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

      /* ---- reservation form -> wa.me + localStorage + toast ---- */
      var form = $('#reserveForm'), toast = $('#toast'), toastMsg = $('#toastMsg');
      function showToast(msg) {
        if (!toast) return;
        if (msg) toastMsg.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toast._t); toast._t = setTimeout(function () { toast.classList.remove('show'); }, 4000);
      }
      function setErr(field, on) { field.classList.toggle('invalid', on); }
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var ok = true;
          var name = $('#rname'), phone = $('#rphone'), guests = $('#rguests'), date = $('#rdate'), time = $('#rtime'), note = $('#rnote');
          var nf = name.closest('.field'), pf = phone.closest('.field'), gf = guests.closest('.field'), df = date.closest('.field'), tf = time.closest('.field');
          setErr(nf, false); setErr(pf, false); setErr(gf, false); setErr(df, false); setErr(tf, false);

          if (!name.value.trim()) { setErr(nf, true); ok = false; }
          var phoneClean = phone.value.replace(/[\s-]/g, '');
          if (!/^(05\d{8}|9665\d{8}|\+9665\d{8})$/.test(phoneClean)) { setErr(pf, true); ok = false; }
          if (!guests.value) { setErr(gf, true); ok = false; }
          if (!date.value) { setErr(df, true); ok = false; }
          if (!time.value) { setErr(tf, true); ok = false; }
          if (!ok) {
            var firstBad = $('.field.invalid input, .field.invalid select', form);
            if (firstBad) firstBad.focus();
            return;
          }

          var data = { name: name.value.trim(), phone: phoneClean, guests: guests.value, date: date.value, time: time.value, note: note.value.trim(), ts: Date.now() };
          try {
            var all = JSON.parse(localStorage.getItem('lj_reservations') || '[]');
            all.push(data); localStorage.setItem('lj_reservations', JSON.stringify(all));
          } catch (err) {}

          var msg = 'السلام عليكم، أرغب بحجز طاولة في ليالي الجنوب%0A'
            + 'الاسم: ' + encodeURIComponent(data.name) + '%0A'
            + 'الجوال: ' + encodeURIComponent(data.phone) + '%0A'
            + 'عدد الأشخاص: ' + encodeURIComponent(data.guests) + '%0A'
            + 'التاريخ: ' + encodeURIComponent(data.date) + '%0A'
            + 'الوقت: ' + encodeURIComponent(data.time);
          if (data.note) msg += '%0Aملاحظة: ' + encodeURIComponent(data.note);

          showToast('تم! نفتح لك واتساب الآن لتأكيد الحجز.');
          var url = 'https://wa.me/966507227321?text=' + msg;
          setTimeout(function () { window.open(url, '_blank', 'noopener'); }, 700);
          form.reset();
        });
      }
    } catch (e) {
      // never let JS hide content
      $$('.reveal, .stagger').forEach(function (el) { el.classList.add('in'); });
      hidePreloader();
    }
  });
})();
