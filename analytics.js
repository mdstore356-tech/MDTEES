// Vercel Web Analytics
// This script initializes Vercel Analytics for the static HTML site
(function() {
  // Inject Vercel Analytics script
  var script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.appendChild(script);
})();
