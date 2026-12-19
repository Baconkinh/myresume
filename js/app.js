(function () {
  var state = { type: 'all', year: 'all', order: 'desc' };
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Experience / Education ---------- */
  function tl(item, alt) {
    var st = alt ? ' style="border-color:var(--pink-main);box-shadow:8px 8px 0 var(--blue-main)"' : '';
    var ic = alt ? ' style="border-color:var(--blue-main);color:var(--pink-main)"' : '';
    var h3 = alt ? ' style="color:var(--blue-main)"' : '';
    var h4 = alt ? ' style="color:var(--pink-main)"' : '';
    return '<div class="timeline-item"' + st + '><div class="timeline-icon"' + ic + '><i class="fas ' + esc(item.icon) + '"></i></div>' +
      '<h3' + h3 + '>' + esc(pick(item.title)) + '</h3>' +
      '<h4' + h4 + '>' + esc(pick(item.org)) + (item.period ? ' (' + esc(pick(item.period)) + ')' : '') + '</h4>' +
      '<p>' + esc(pick(item.desc)) + '</p></div>';
  }
  function renderTimeline() {
    $('#expList').innerHTML = window.EXPERIENCE.map(function (e) { return tl(e, false); }).join('');
    $('#eduList').innerHTML = window.EDUCATION.map(function (e) { return tl(e, true); }).join('');
    $('#courseList').innerHTML = (window.COURSEWORK || []).map(function (s, i) {
      var alt = i % 2 ? ' style="background-color:var(--blue-main);box-shadow:4px 4px 0 var(--pink-main)"' : ' style="background-color:var(--pink-main);box-shadow:4px 4px 0 var(--blue-main)"';
      return '<div class="skill-tag"' + alt + '>' + esc(pick(s)) + '</div>';
    }).join('');
    $('#interestList').innerHTML = (window.INTERESTS || []).map(function (s, i) {
      var alt = i % 2 ? ' style="background-color:var(--blue-main);box-shadow:4px 4px 0 var(--pink-main)"' : ' style="background-color:var(--pink-main);box-shadow:4px 4px 0 var(--blue-main)"';
      return '<div class="skill-tag"' + alt + '>' + esc(pick(s)) + '</div>';
    }).join('');
    var dl = $('#dlResume');
    if (dl) dl.setAttribute('href', 'docs/Atchara_Dangdee_Resume_' + (getLang() === 'th' ? 'TH' : 'EN') + '.pdf');
    $('#skillList').innerHTML = window.SKILLS.map(function (s, i) {
      var alt = i % 2 ? ' style="background-color:var(--pink-main);box-shadow:4px 4px 0 var(--blue-main)"' : '';
      return '<div class="skill-tag"' + alt + '>' + esc(pick(s)) + '</div>';
    }).join('');
  }

  /* ---------- Works: filter / sort / group by year ---------- */
  function years() {
    var set = {};
    window.WORKS.forEach(function (w) { if (w.year) set[w.year] = 1; });
    return Object.keys(set).map(Number).sort(function (a, b) { return b - a; });
  }
  function renderControls() {
    var chips = [['all', 'f_all'], ['project', 'f_project'], ['award', 'f_award']].map(function (c) {
      return '<button class="chip' + (state.type === c[0] ? ' on' : '') + '" data-type="' + c[0] + '">' + esc(t(c[1])) + '</button>';
    }).join('');
    var opts = '<option value="all">' + esc(t('f_allyears')) + '</option>' + years().map(function (y) {
      return '<option value="' + y + '"' + (String(state.year) === String(y) ? ' selected' : '') + '>' + y + '</option>';
    }).join('');
    $('#workControls').innerHTML =
      '<div class="chips">' + chips + '</div>' +
      '<label class="yearsel">' + esc(t('f_year')) + ' <select id="yearSel">' + opts + '</select></label>' +
      '<button class="chip sort" id="sortBtn">' + esc(t(state.order === 'desc' ? 'f_newest' : 'f_oldest')) + '</button>';
    document.querySelectorAll('#workControls [data-type]').forEach(function (b) {
      b.onclick = function () { state.type = b.getAttribute('data-type'); renderWorks(); };
    });
    $('#yearSel').onchange = function (e) { state.year = e.target.value; renderWorks(); };
    $('#sortBtn').onclick = function () { state.order = state.order === 'desc' ? 'asc' : 'desc'; renderWorks(); };
  }

  function card(w) {
    var media;
    if (w.images && w.images.length === 3) {
      media = '<div class="gallery-3"><img src="' + esc(w.images[0]) + '" class="main-img" alt=""><div class="sub-img-container">' +
        '<img src="' + esc(w.images[1]) + '" class="sub-img" alt=""><img src="' + esc(w.images[2]) + '" class="sub-img" alt=""></div></div>';
    } else if (w.img) {
      media = '<img src="' + esc(w.img) + '" alt="' + esc(pick(w.title)) + '" class="project-img" loading="lazy">';
    } else {
      media = '<div class="project-img ph"><i class="fas ' + esc(w.icon || 'fa-star') + '"></i><span>' + esc(t('img_soon')) + '</span></div>';
    }
    var badge = w.badge ? '<span class="badge">' + esc(pick(w.badge)) + '</span>' : '';
    var kind = '<span class="kind">' + esc(t(w.type === 'project' ? 'tag_project' : 'tag_award')) + '</span>';
    var links = (w.links || []).map(function (l) {
      return '<a href="' + esc(l.href) + '"' + (l.blank ? ' target="_blank" rel="noopener"' : '') + ' class="btn ' + (w.color === 'pink' ? '' : esc(w.color)) + '"><i class="fas ' + esc(l.icon || 'fa-link') + '"></i> ' + esc(pick(l.label)) + '</a>';
    }).join('');
    var tags = (w.tags || []).map(function (x) { return '<span class="mini">' + esc(x) + '</span>'; }).join('');
    return '<div class="project-card ' + (w.color === 'pink' ? '' : esc(w.color)) + '">' + media +
      '<div class="project-info">' + kind + badge + '<h3>' + esc(pick(w.title)) + '</h3><p>' + esc(pick(w.desc)) + '</p>' +
      (tags ? '<div class="minis">' + tags + '</div>' : '') + links + '</div></div>';
  }

  function renderWorks() {
    renderControls();
    var list = window.WORKS.filter(function (w) {
      return (state.type === 'all' || w.type === state.type) && (state.year === 'all' || String(w.year) === String(state.year));
    });
    list.sort(function (a, b) {
      var ay = a.year == null ? -Infinity : a.year, by = b.year == null ? -Infinity : b.year;
      if (a.year == null && b.year != null) return 1;      // unknown year always last
      if (b.year == null && a.year != null) return -1;
      return state.order === 'desc' ? by - ay : ay - by;
    });
    var out = '', last = '#';
    list.forEach(function (w) {
      var key = w.year == null ? 'tbd' : String(w.year);
      if (key !== last) {
        if (last !== '#') out += '</div>';
        out += '<h3 class="year-h">' + (w.year == null ? esc(t('year_tbd')) : w.year) + '</h3><div class="projects-grid">';
        last = key;
      }
      out += card(w);
    });
    if (last !== '#') out += '</div>';
    $('#worksOut').innerHTML = out || '<p class="empty">' + esc(t('f_empty')) + '</p>';
    $('#workCount').textContent = t('f_count').replace('{n}', list.length);
  }

  /* ---------- Contact (revealed only after Turnstile + Worker) ---------- */
  var contactRevealed = null;
  function showContact(data) {
    contactRevealed = data;
    paintContact();
  }
  function paintContact() {
    var box = $('#secret');
    if (!contactRevealed) return;
    box.innerHTML =
      '<a href="mailto:' + esc(contactRevealed.email) + '"><i class="fas fa-envelope"></i> ' + esc(contactRevealed.email) + '</a>' +
      '<a href="tel:' + esc(String(contactRevealed.phone).replace(/[^+\d]/g, '')) + '"><i class="fas fa-phone-alt"></i> ' + esc(contactRevealed.phone) + '</a>';
  }
  function setMsg(key) { $('#gateMsg').textContent = key ? t(key) : ''; $('#gateMsg').setAttribute('data-k', key || ''); }

  function loadTurnstile(cb) {
    if (window.turnstile) return cb();
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true; s.onload = cb; s.onerror = function () { setMsg('contact_err'); };
    document.head.appendChild(s);
  }
  function initContact() {
    var cfg = window.CONTACT_CONFIG || {};
    var btn = $('#revealBtn');
    if (!cfg.TURNSTILE_SITE_KEY || !cfg.WORKER_URL) {
      btn.classList.add('hidden'); $('#gateNote').classList.add('hidden'); setMsg('contact_off'); return;
    }
    btn.onclick = function () {
      btn.classList.add('hidden'); setMsg('contact_chk');
      loadTurnstile(function () {
        window.turnstile.render('#tsBox', {
          sitekey: cfg.TURNSTILE_SITE_KEY,
          callback: function (token) {
            fetch(cfg.WORKER_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: token }) })
              .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
              .then(function (d) { $('#tsBox').innerHTML = ''; setMsg(''); showContact(d); $('#gateNote').classList.add('hidden'); })
              .catch(function () { setMsg('contact_err'); btn.classList.remove('hidden'); try { window.turnstile.reset(); } catch (e) {} });
          },
          'error-callback': function () { setMsg('contact_err'); btn.classList.remove('hidden'); }
        });
      });
    };
  }

  /* ---------- Theme toggle (kept) ---------- */
  function initTheme() {
    var toggleBtn = $('#themeToggle'), icon = toggleBtn.querySelector('i'), body = document.body, saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    function upd(th) { icon.className = 'fas ' + (th === 'dark' ? 'fa-sun' : 'fa-moon'); }
    if (saved) { body.setAttribute('data-theme', saved); upd(saved); }
    toggleBtn.addEventListener('click', function () {
      var n = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      body.setAttribute('data-theme', n); try { localStorage.setItem('theme', n); } catch (e) {} upd(n);
    });
  }

  document.addEventListener('langchange', function () {
    renderTimeline(); renderWorks(); paintContact();
    var k = $('#gateMsg').getAttribute('data-k'); if (k) $('#gateMsg').textContent = t(k);
  });
  document.addEventListener('DOMContentLoaded', function () { initTheme(); initContact(); });
})();
