// Metricool web analytics (brand: joshuarossspence). Loaded on every page by Layout.astro.
// Lives in its own file because the Content-Security-Policy in _headers blocks inline scripts.
// Only counts the live site, so previews and local work don't inflate the numbers.
(function () {
  if (!/^(www\.)?joshuaspence\.co$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.src = 'https://tracker.metricool.com/resources/be.js';
  s.async = true;
  s.onload = function () {
    beTracker.t({ hash: 'f5921856c4c1b10f8ffb063fe2d176d7' });
  };
  document.head.appendChild(s);
})();
