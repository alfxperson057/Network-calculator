// Dipakai oleh tes-ujian.html dan informasi.html (sinkron tema + tinggi otomatis di dalam index.html)
try { var t = localStorage.getItem('netcalc-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
if (parent !== window) document.documentElement.classList.add('in-embed');
function report() {
  if (parent !== window) parent.postMessage({ type: 'height', height: Math.ceil(document.body.getBoundingClientRect().height) }, '*');
}
addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'theme') document.documentElement.dataset.theme = d.theme;
  if (d.type === 'lang' && window.Bahasa) Bahasa.set(d.lang);
  if (d.type === 'measure') report();
});
addEventListener('load', report);
new ResizeObserver(report).observe(document.body);
