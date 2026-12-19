(function () {
  // mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // project filters
  var filters = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('[data-sector]');
  var grid = document.getElementById('project-grid');
  filters.forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-filter');
      filters.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var shown = 0;
      cards.forEach(function (c) {
        var ok = key === 'all' || c.getAttribute('data-sector') === key;
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (grid) grid.setAttribute('data-empty', shown ? 'false' : 'true');
    });
  });
  // open a filter from the URL, e.g. projects.html#industrial
  if (filters.length && location.hash) {
    var h = location.hash.slice(1);
    filters.forEach(function (b) { if (b.getAttribute('data-filter') === h) b.click(); });
  }

  // lightbox
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var dlg = document.getElementById('lb');
  if (items.length && dlg && dlg.showModal) {
    var img = dlg.querySelector('img');
    var cap = dlg.querySelector('.lb-cap');
    var idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      img.src = it.getAttribute('data-full');
      img.alt = it.getAttribute('data-cap') || '';
      cap.textContent = (idx + 1) + ' / ' + items.length + '  ' + (it.getAttribute('data-cap') || '');
    }
    items.forEach(function (it, i) {
      it.addEventListener('click', function () { show(i); dlg.showModal(); });
    });
    dlg.querySelector('[data-lb="close"]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-lb="prev"]').addEventListener('click', function () { show(idx - 1); });
    dlg.querySelector('[data-lb="next"]').addEventListener('click', function () { show(idx + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  // enquiry form: opens the visitor's email app with the message filled in
  var form = document.getElementById('enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = 'Name: ' + d.get('name') + '\n' +
        'Phone: ' + (d.get('phone') || '-') + '\n' +
        'Project type: ' + d.get('type') + '\n' +
        'Location: ' + (d.get('where') || '-') + '\n\n' + d.get('message');
      var to = form.getAttribute('data-to');
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Project enquiry from ' + d.get('name')) +
        '&body=' + encodeURIComponent(body);
    });
  }

  // header shadow on scroll
  var hd = document.querySelector('.site-header');
  if (hd) {
    var onS = function () { hd.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }

  // hero slideshow
  var slides = document.querySelectorAll('.hero-img .slide');
  var slideCap = document.querySelector('.slide-cap');
  if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var si = 0;
    setInterval(function () {
      slides[si].classList.remove('on');
      si = (si + 1) % slides.length;
      slides[si].classList.add('on');
      if (slideCap) {
        var n = slides[si].getAttribute('data-name');
        slideCap.textContent = n || 'Our projects';
        slideCap.setAttribute('href', slides[si].getAttribute('data-href') || 'projects.html');
      }
    }, 6500);
  }

  // project index hover preview
  var pop = document.querySelector('.idx-pop');
  if (pop && window.matchMedia('(hover:hover)').matches) {
    var pimg = pop.querySelector('img');
    document.querySelectorAll('.idx-row').forEach(function (r) {
      r.addEventListener('mouseenter', function () { pimg.src = r.getAttribute('data-img'); pop.classList.add('on'); });
      r.addEventListener('mousemove', function (e) {
        var x = Math.min(e.clientX + 24, window.innerWidth - 320);
        pop.style.left = x + 'px'; pop.style.top = Math.max(12, e.clientY - 100) + 'px';
      });
      r.addEventListener('mouseleave', function () { pop.classList.remove('on'); });
    });
  }

  // lightbox swipe
  var lbEl = document.getElementById('lb');
  if (lbEl) {
    var sx = null;
    lbEl.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lbEl.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) lbEl.querySelector('[data-lb="' + (dx < 0 ? 'next' : 'prev') + '"]').click();
    });
  }
})();
