/* Onglets TSI / MPSI, filtres par thème et recherche (Accueil et Cours et TD) */
(function () {
  var onglets = document.querySelectorAll('.onglets button'),
      panneaux = document.querySelectorAll('.panneau');

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  function choisir(classe) {
    onglets.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.classe === classe)); });
    panneaux.forEach(function (p) { p.hidden = p.dataset.panneau !== classe; });
    /* Devoirs et Vers l'Excellence ne concernent que les TSI */
    document.querySelectorAll('[data-tsi]').forEach(function (e) { e.hidden = classe !== 'tsi'; });
  }

  panneaux.forEach(function (p) {
    var chips = p.querySelectorAll('.chip'), q = p.querySelector('.search'),
        lignes = p.querySelectorAll('.chapter'), vide = p.querySelector('.empty'), theme = 'all';
    function filtrer() {
      var t = norm(q.value.trim()), n = 0;
      lignes.forEach(function (r) {
        var ok = (theme === 'all' || r.dataset.theme === theme) && (!t || norm(r.dataset.search).indexOf(t) > -1);
        r.hidden = !ok;
        if (ok) n++;
      });
      vide.hidden = n > 0;
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        theme = c.dataset.filter;
        filtrer();
      });
    });
    q.addEventListener('input', filtrer);
    filtrer();
  });

  onglets.forEach(function (b) {
    b.addEventListener('click', function () {
      choisir(b.dataset.classe);
      history.replaceState(null, '', '#' + b.dataset.classe);
    });
  });

  /* Liens directs : #mpsi, #tsi, #ch13 (TSI) ou #mpsi08 */
  function depuisAdresse() {
    var h = location.hash.slice(1);
    if (/^mpsi(\d\d)?$/.test(h)) choisir('mpsi');
    else if (/^(tsi|ch\d\d)$/.test(h)) choisir('tsi');
    else return;
    var ligne = document.getElementById(h);
    if (ligne) ligne.scrollIntoView();
  }
  window.addEventListener('hashchange', depuisAdresse);
  depuisAdresse();
})();
