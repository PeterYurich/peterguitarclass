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

    function show() {
        if (banner) return;
        banner = document.createElement('div');
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Cookie consent');
        banner.style.cssText = [
            'position:fixed', 'left:16px', 'bottom:16px', 'z-index:2147483000',
            'max-width:420px', 'width:calc(100% - 32px)', 'box-sizing:border-box',
            'background:#1C130D', 'color:#F4EDE4', 'border:1px solid rgba(217,119,6,0.45)',
            'border-radius:16px', 'padding:18px 18px 16px', 'box-shadow:0 20px 45px -10px rgba(0,0,0,0.7)',
            "font-family:'Plus Jakarta Sans',system-ui,sans-serif", 'font-size:14px', 'line-height:1.5'
        ].join(';');
        banner.innerHTML =
            '<p style="margin:0 0 6px;font-weight:700;color:#fff;font-size:15px">Cookies</p>' +
            '<p style="margin:0 0 14px;color:#E8DDD1">I use cookies from Google to see which adverts bring students to this site. ' +
            'They are only used if you accept. <a href="' + privacyHref() + '" style="color:#FBBF24;text-decoration:underline">Privacy Policy</a></p>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
            '<button type="button" data-consent="granted" style="flex:1;min-width:120px;cursor:pointer;border:0;border-radius:10px;padding:10px 14px;font-weight:700;font-size:14px;background:#FBBF24;color:#120C08">Accept</button>' +
            '<button type="button" data-consent="denied" style="flex:1;min-width:120px;cursor:pointer;border:1px solid rgba(217,119,6,0.45);border-radius:10px;padding:10px 14px;font-weight:600;font-size:14px;background:transparent;color:#F4EDE4">Reject</button>' +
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
