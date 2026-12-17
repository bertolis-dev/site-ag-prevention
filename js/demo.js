// Démonstration AG-Connect : données fictives, aucune donnée réelle ni envoi.
(function () {
  var demo = document.getElementById('demo');
  if (!demo) return;
  demo.classList.add('on');
  var tabs = demo.querySelectorAll('[role="tab"]');
  var panels = demo.querySelectorAll('[role="tabpanel"]');

  function show(i) {
    Array.prototype.forEach.call(tabs, function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
  }
  Array.prototype.forEach.call(tabs, function (t, k) {
    t.addEventListener('click', function () { show(k); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : -1;
      if (n < 0 && e.key !== 'ArrowLeft') return;
      n = (n + tabs.length) % tabs.length;
      tabs[n].focus();
      show(n);
    });
  });
  show(0);

  // Étape 1 : consigner les observations
  var count = demo.querySelector('#demo-count');
  var cr = demo.querySelector('#demo-cr');
  function refresh() {
    var done = demo.querySelectorAll('.obs.done');
    count.textContent = done.length + ' observation' + (done.length > 1 ? 's' : '') + ' consignée' + (done.length > 1 ? 's' : '');
    cr.innerHTML = '';
    Array.prototype.forEach.call(done, function (o) {
      var li = document.createElement('li');
      li.textContent = o.getAttribute('data-txt');
      cr.appendChild(li);
    });
    if (!done.length) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'Consignez au moins une observation à l’étape « Visite ».';
      cr.appendChild(li);
    }
  }
  Array.prototype.forEach.call(demo.querySelectorAll('.obs button'), function (b) {
    b.addEventListener('click', function () {
      var o = b.closest('.obs');
      var on = !o.classList.contains('done');
      o.classList.toggle('done', on);
      b.textContent = on ? 'Consignée à ' + b.getAttribute('data-h') : 'Consigner';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      refresh();
    });
  });
  refresh();

  var next = demo.querySelectorAll('[data-next]');
  Array.prototype.forEach.call(next, function (b) {
    b.addEventListener('click', function () { show(+b.getAttribute('data-next')); tabs[+b.getAttribute('data-next')].focus(); });
  });

  var exp = demo.querySelector('#demo-export');
  var msg = demo.querySelector('#demo-msg');
  if (exp) exp.addEventListener('click', function () {
    msg.textContent = 'Démonstration : dans AG-Connect, cet export produit un PDF horodaté du dossier complet.';
  });
})();
