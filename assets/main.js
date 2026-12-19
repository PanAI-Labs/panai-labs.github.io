// PanAI landing page: scroll reveal and the hero's "reading" loop. No dependencies.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduce.matches) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Hero: step the highlighted row and the extracted-value card through the report
  var rows = [
    { name: 'Haemoglobin', value: '13.9', unit: 'g/dL', range: '12.0–15.5', flag: '' },
    { name: 'Ferritin', value: '11.2', unit: 'ng/mL', range: '13–150', flag: 'L' },
    { name: 'TSH', value: '2.10', unit: 'mIU/L', range: '0.4–4.0', flag: '' },
    { name: 'Vitamin D', value: '34', unit: 'ng/mL', range: '30–100', flag: '' },
    { name: 'Glucose', value: '5.1', unit: 'mmol/L', range: '3.9–5.8', flag: '' }
  ];
  var grid = document.getElementById('report-grid');
  var card = document.querySelector('.lift');
  var valueEl = document.getElementById('lift-value');
  var metaEl = document.getElementById('lift-meta');
  if (!grid || !card) return;

  var current = 1;
  var timer = null;

  function show(i) {
    grid.querySelectorAll('[data-row]').forEach(function (c) {
      c.classList.toggle('on', Number(c.getAttribute('data-row')) === i);
    });
    var r = rows[i];
    valueEl.textContent = r.name + ' ' + r.value + ' ' + r.unit;
    metaEl.textContent = 'Range ' + r.range + (r.flag ? ' · flag ' + r.flag : ' · no flag') + ' · page 2';
    card.classList.remove('swap');
    void card.offsetWidth;
    card.classList.add('swap');
  }

  function start() {
    if (timer || reduce.matches) return;
    timer = setInterval(function () {
      current = (current + 1) % rows.length;
      show(current);
    }, 2600);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    current = 1;
    show(current);
  }

  reduce.addEventListener('change', function () { reduce.matches ? stop() : start(); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { clearInterval(timer); timer = null; } else { start(); }
  });
  start();
})();
