/* Wiki search: loads the small index on first focus and filters as you type. */
(function () {
  var box = document.getElementById('wiki-search'), out = document.getElementById('wiki-results');
  if (!box || !out) return;
  var root = document.querySelector('link[href*="assets/css/style.css"]').getAttribute('href').replace('assets/css/style.css', '');
  var loaded = false;
  function load(cb) {
    if (loaded || window.WIKI_INDEX) { loaded = true; return cb(); }
    var s = document.createElement('script'); s.src = root + 'assets/js/search-index.js'; s.onload = function () { loaded = true; cb(); }; document.head.appendChild(s);
  }
  function run() {
    var q = box.value.trim().toLowerCase();
    if (q.length < 2) { out.style.display = 'none'; out.innerHTML = ''; return; }
    var hits = window.WIKI_INDEX.map(function (p) {
      var score = (p.t.toLowerCase().indexOf(q) >= 0 ? 10 : 0) + (p.x.toLowerCase().indexOf(q) >= 0 ? 1 : 0);
      return { p: p, score: score };
    }).filter(function (h) { return h.score > 0; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 8);
    out.innerHTML = hits.length ? hits.map(function (h) {
      var a = document.createElement('a'); a.href = root + h.p.u; a.textContent = h.p.t;
      var sm = document.createElement('small'); sm.textContent = h.p.s.slice(0, 70); a.appendChild(sm); return a.outerHTML;
    }).join('') : '<a href="#" onclick="return false">No results</a>';
    out.style.display = 'block';
  }
  box.addEventListener('input', function () { load(run); });
})();
