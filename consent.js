/* Cookie consent + Google Analytics 4 (loaded only after consent). anastasiiazernova.com */
(function () {
  var GA_ID = 'G-9BVNVEMME5';
  var KEY = 'az_consent_v1';
  var MAX_AGE = 365 * 24 * 3600 * 1000; // ask again after 12 months
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var pre = lang === 'en' ? '' : '/' + lang;
  var T = {
    en: { t: 'Cookies and web analytics', p: 'With your consent, this website uses Google Analytics to understand how visitors use it. Data may be transferred to Google in the USA. Without your consent, no analytics cookies are set. Regardless of your choice, we count page views in aggregate without cookies (Cloudflare Web Analytics). You can change your choice at any time via “Cookie settings”.', a: 'Accept', d: 'Decline', m: 'Privacy Policy', s: 'Cookie settings' },
    de: { t: 'Cookies und Webanalyse', p: 'Mit Ihrer Einwilligung verwendet diese Website Google Analytics, um zu verstehen, wie Besucher sie nutzen. Daten können an Google in die USA übermittelt werden. Ohne Ihre Einwilligung werden keine Analyse-Cookies gesetzt. Unabhängig von Ihrer Wahl zählen wir Seitenaufrufe zusammengefasst und ohne Cookies (Cloudflare Web Analytics). Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ ändern.', a: 'Akzeptieren', d: 'Ablehnen', m: 'Datenschutzerklärung', s: 'Cookie-Einstellungen' },
    uk: { t: 'Cookies і вебаналітика', p: 'За вашою згодою цей сайт використовує Google Analytics, щоб розуміти, як відвідувачі ним користуються. Дані можуть передаватися Google у США. Без вашої згоди аналітичні cookies не встановлюються. Незалежно від вашого вибору ми рахуємо перегляди сторінок узагальнено і без cookies (Cloudflare Web Analytics). Ви можете змінити свій вибір будь-коли через «Налаштування cookies».', a: 'Прийняти', d: 'Відхилити', m: 'Політика конфіденційності', s: 'Налаштування cookies' },
    ru: { t: 'Cookies и веб-аналитика', p: 'С вашего согласия этот сайт использует Google Analytics, чтобы понимать, как посетители им пользуются. Данные могут передаваться Google в США. Без вашего согласия аналитические cookies не устанавливаются. Независимо от вашего выбора мы считаем просмотры страниц обобщённо и без cookies (Cloudflare Web Analytics). Вы можете изменить свой выбор в любое время через «Настройки cookies».', a: 'Принять', d: 'Отклонить', m: 'Политика конфиденциальности', s: 'Настройки cookies' }
  };
  var L = T[lang] || T.en;

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && Date.now() - v.t < MAX_AGE) return v.c; } catch (e) {}
    return null;
  }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {} }

  var loaded = false;
  function loadGA() {
    if (loaded || !/^G-[A-Z0-9]+$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function clearGA() {
    var host = location.hostname, doms = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n) || n === '_gid' || n === '_gat') doms.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
    window['ga-disable-' + GA_ID] = true;
  }

  var css = '#azcb{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#0E2238;border:1px solid #D5DEE8;border-radius:12px;box-shadow:0 10px 30px rgba(14,34,56,.18);padding:20px 22px;font-family:inherit;font-size:14px;line-height:1.55}' +
    '#azcb h2{font-size:16px;margin:0 0 6px;font-weight:700;letter-spacing:0}#azcb p{margin:0 0 14px}#azcb a{color:inherit;text-decoration:underline}' +
    '#azcb .b{display:flex;gap:10px;flex-wrap:wrap}#azcb button{flex:1 1 140px;font:inherit;font-weight:600;font-size:14px;min-height:44px;border-radius:8px;cursor:pointer;border:1px solid #0E2238;background:#fff;color:#0E2238}' +
    '#azcb button:focus-visible{outline:2px solid #7FA8D1;outline-offset:2px}' +
    '.azcs{background:none;border:0;font:inherit;color:#fff;font-weight:700;font-size:15px;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border-radius:6px;cursor:pointer}.azcs:hover,.azcs:focus-visible{background:var(--navy2,#1B3550)}';

  function banner() {
    if (document.getElementById('azcb')) return;
    var d = document.createElement('div');
    d.id = 'azcb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-live', 'polite'); d.setAttribute('aria-labelledby', 'azcb-t');
    d.innerHTML = '<h2 id="azcb-t"></h2><p><span></span> <a></a></p><div class="b"><button type="button" data-c="denied"></button><button type="button" data-c="granted"></button></div>';
    d.querySelector('h2').textContent = L.t;
    d.querySelector('p span').textContent = L.p;
    var a = d.querySelector('p a'); a.textContent = L.m; a.href = '/privacy.html#analytics';
    var bs = d.querySelectorAll('button'); bs[0].textContent = L.d; bs[1].textContent = L.a;
    for (var i = 0; i < bs.length; i++) bs[i].addEventListener('click', function () {
      var c = this.getAttribute('data-c'); save(c); d.remove();
      if (c === 'granted') loadGA(); else { clearGA(); if (loaded) location.reload(); }
    });
    document.body.appendChild(d);
  }

  function footerLink() {
    var priv = document.querySelector('footer a[href*="privacy.html"]');
    if (!priv || document.querySelector('.azcs')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'azcs'; b.textContent = L.s;
    b.addEventListener('click', banner);
    priv.parentNode.insertBefore(b, priv.nextSibling);
  }

  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    footerLink();
    var c = read();
    if (c === 'granted') loadGA(); else if (c === null) banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
