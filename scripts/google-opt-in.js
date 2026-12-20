// A consent manager must call these hooks after the corresponding choice.
(() => {
  const {ga, ads} = document.currentScript.dataset;
  const loaded = new Set();
  function load(src) {
    if (loaded.has(src)) return;
    loaded.add(src);
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }
  window.handbookGoogle = {
    analytics() {
      if (!ga || window['ga-disable-' + ga] || loaded.has('analytics')) return;
      loaded.add('analytics');
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      gtag('js', new Date());
      gtag('config', ga, {allow_google_signals: false, allow_ad_personalization_signals: false});
      load('https://www.googletagmanager.com/gtag/js?id=' + ga);
    },
    advertising() {
      if (ads) load('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ads);
    }
  };
})();
