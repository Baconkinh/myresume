// Shared TH/EN switcher. Elements with data-i18n="key" are filled from window.STR[key].
(function () {
  var KEY = 'lang';
  function safeGet() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function safeSet(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var lang = safeGet();
  if (lang !== 'th' && lang !== 'en') {
    lang = (navigator.language || 'en').toLowerCase().indexOf('th') === 0 ? 'th' : 'en';
  }

  window.getLang = function () { return lang; };
  window.t = function (key) {
    var s = (window.STR || {})[key];
    return s ? (s[lang] || s.en || '') : key;
  };
  window.pick = function (obj) { // obj = {en, th}
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  };

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = window.t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      document.title = window.t(el.getAttribute('data-i18n-title'));
    });
    document.querySelectorAll('.lang-toggle .opt').forEach(function (o) {
      o.classList.toggle('on', o.getAttribute('data-lang') === lang);
    });
  }

  window.setLang = function (l) {
    if (l !== 'th' && l !== 'en') return;
    lang = l; safeSet(l); apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  };

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.lang-toggle');
    if (btn) btn.addEventListener('click', function () { window.setLang(lang === 'th' ? 'en' : 'th'); });
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  });
})();
