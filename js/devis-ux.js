// Formulaire de devis : n'affiche que les sections utiles selon la mission cochée.
// Aucun champ n'est renommé ni retiré : les sections masquées restent dans le formulaire
// (vides), exactement comme sur la version précédente.
(function () {
  var form = document.getElementById('devis-form');
  if (!form) return;
  var cases = form.querySelectorAll('input[name="Mission souhaitee"]');
  var sps = form.querySelector('fieldset[data-for="sps"]');
  var prev = form.querySelector('fieldset[data-for="prev"]');
  if (!cases.length || !sps || !prev) return;
  function maj() {
    var v = [];
    Array.prototype.forEach.call(cases, function (c) { if (c.checked) v.push(c.value); });
    var aucun = !v.length || v.indexOf('Je ne sais pas encore') >= 0;
    var showSps = aucun || v.indexOf('Coordination SPS') >= 0;
    var showPrev = aucun || v.some(function (x) { return x !== 'Coordination SPS'; });
    sps.hidden = !showSps;
    prev.hidden = !showPrev;
  }
  Array.prototype.forEach.call(cases, function (c) { c.addEventListener('change', maj); });
  maj();
})();
