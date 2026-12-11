/*
 * Cookie consent for Peter's Guitar Class (UK GDPR / PECR).
 * Uses Google Consent Mode v2: Google tags load on every page, but they store
 * no advertising/analytics cookies until the visitor presses "Accept".
 * Must be included BEFORE the gtag.js script on every page.
 */
(function () {
    var KEY = 'pgc_cookie_consent'; // 'granted' | 'denied'
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;

    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}

    var granted = saved === 'granted';
    var state = granted ? 'granted' : 'denied';

    gtag('consent', 'default', {
        ad_storage: state,
        ad_user_data: state,
        ad_personalization: state,
        analytics_storage: state,
        functionality_storage: 'granted',
        security_storage: 'granted',
        wait_for_update: 500
    });
    gtag('set', 'ads_data_redaction', !granted);
    gtag('set', 'url_passthrough', true);

    function save(value) {
        try { localStorage.setItem(KEY, value); } catch (e) {}
        var s = value === 'granted' ? 'granted' : 'denied';
        gtag('consent', 'update', {
            ad_storage: s,
            ad_user_data: s,
            ad_personalization: s,
            analytics_storage: s
        });
        gtag('set', 'ads_data_redaction', s !== 'granted');
        hide();
    }

    var banner = null;

    function hide() {
        if (banner) { banner.remove(); banner = null; }
    }

    function privacyHref() {
        return window.location.protocol === 'file:' ? 'privacy.html' : 'privacy';
    }

    // Light card in the style of the site's light sections (white card, warm border).
    function injectStyle() {
        if (document.getElementById('pgc-cookie-style')) return;
        var css =
            '.pgc-cookie{position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:400px;width:calc(100% - 32px);box-sizing:border-box;' +
            'background:#FAF6F0;color:#463020;border:1px solid #E8DDD1;border-radius:16px;padding:18px 18px 16px;' +
            'box-shadow:0 16px 40px -12px rgba(18,12,8,0.45);font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-size:14px;line-height:1.5}' +
            '.pgc-cookie__title{margin:0 0 4px;font-weight:700;color:#1C130D;font-size:15px}' +
            '.pgc-cookie__text{margin:0 0 14px;color:#63442D}' +
            '.pgc-cookie__text a{color:#B45309;text-decoration:underline}' +
            '.pgc-cookie__actions{display:flex;gap:10px}' +
            '.pgc-cookie button{flex:1;cursor:pointer;border-radius:10px;padding:10px 14px;font:inherit;font-size:14px}' +
            '.pgc-cookie__accept{border:0;font-weight:700 !important;background:#FBBF24;color:#120C08}' +
            '.pgc-cookie__accept:hover{background:#FCD34D}' +
            '.pgc-cookie__reject{border:1px solid #D6C6B3;font-weight:600 !important;background:#fff;color:#463020}' +
            '.pgc-cookie__reject:hover{background:#F4EDE4}' +
            '@media (max-width:639px){.pgc-cookie{left:0;bottom:0;width:100%;max-width:none;border-radius:16px 16px 0 0;' +
            'border-width:1px 0 0;padding:14px 16px calc(14px + env(safe-area-inset-bottom));font-size:13px}' +
            '.pgc-cookie__title{font-size:14px}.pgc-cookie__text{margin-bottom:12px}.pgc-cookie button{padding:9px 12px}}';
        var st = document.createElement('style');
        st.id = 'pgc-cookie-style';
        st.textContent = css;
        document.head.appendChild(st);
    }

    function show() {
        if (banner) return;
        injectStyle();
        banner = document.createElement('div');
        banner.className = 'pgc-cookie';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Cookie consent');
        banner.innerHTML =
            '<p class="pgc-cookie__title">Cookies</p>' +
            '<p class="pgc-cookie__text">I use cookies from Google to see which adverts bring students to this site. ' +
            'They are only used if you accept. <a href="' + privacyHref() + '">Privacy Policy</a></p>' +
            '<div class="pgc-cookie__actions">' +
            '<button type="button" data-consent="granted" class="pgc-cookie__accept">Accept</button>' +
            '<button type="button" data-consent="denied" class="pgc-cookie__reject">Reject</button>' +
            '</div>';
        banner.addEventListener('click', function (e) {
            var v = e.target && e.target.getAttribute && e.target.getAttribute('data-consent');
            if (v) save(v);
        });
        document.body.appendChild(banner);
    }

    // Any element with data-cookie-settings reopens the banner.
    document.addEventListener('click', function (e) {
        var el = e.target && e.target.closest && e.target.closest('[data-cookie-settings]');
        if (el) { e.preventDefault(); show(); }
    });

    if (saved !== 'granted' && saved !== 'denied') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', show);
        } else {
            show();
        }
    }
})();
