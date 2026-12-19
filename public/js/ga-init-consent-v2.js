window.dataLayer = window.dataLayer || [];
window.gtag = function gtag() {
  window.dataLayer.push(arguments);
};
window.gtag('js', new Date());

// Kept in sync with lib/affiliate-links.ts (constants.ts TOOLS +
// SUPPLEMENTARY_LINKS) — this must list the actual domain each tracked
// affiliate/referral URL resolves to, not just the tool's marketing
// domain. Two real bugs fixed here on 2026-08-10:
//   1. InVideo's real tracked link is on invideo.sjv.io (a CJ/sovrn
//      tracking domain), not invideo.io — the plain invideo.io domain
//      was listed instead, so every real revenue click on the CTA button
//      was silently missing the affiliate_click Key Event. invideo.io
//      itself is only ever used for plain, non-affiliate citation links
//      in blog prose, so it's intentionally left off this list.
//   2. getmunch.ai was misspelled here — the real tool is getmunch.com.
var affiliateDomains = [
  'get.murf.ai', 'try.elevenlabs.io',
  'rytr.me', 'podcastle.ai', 'ocoya.com', 'taskade.com',
  'writesonic.com', 'quillbot.com', 'frase.io', 'jasper.ai',
  'invideo.sjv.io', 'pictory.ai', 'opus.pro', 'descript.com',
  'leonardo.ai', 'photoroom.com', 'looka.com', 'gamma.app',
  'beautiful.ai', 'notion.so', 'perplexity.ai', 'canva.com',
  'replit.com', 'grammarly.com', 'cursor.com', 'lovable.dev',
  'getresponse.com', 'headshotpro.com',
  'fireflies.ai', 'narrato.io', 'make.com', 'lindy.ai',
  'relevanceai.com', 'n8n.io', 'windsurf.com',
  'tidio.com', 'getmunch.com', 'juicebox.ai', 'vidiq.com',
  'soundraw.io', 'motivaiprivatelimited.sjv.io'
];

function bindAffiliateClickTracking() {
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    var el = target.closest('a[href]');
    if (!el) {
      return;
    }

    var href = el.getAttribute('href') || '';

    // Only care about real outbound links — skip internal nav (#anchor,
    // /route, relative paths) and non-http schemes (mailto:, tel:, javascript:).
    if (!/^https?:\/\//i.test(href)) {
      return;
    }
    if (href.indexOf('ainexustools.online') !== -1) {
      return;
    }
    if (typeof window.gtag !== 'function') {
      return;
    }

    // C2 fix (GA4 audit, Nov 2026): React already handles tracking for this link via
    // lib/subid-tracking.ts's trackAffiliateClick / trackAffiliateClickOnElement, which fires
    // BOTH affiliate_click and (where applicable) outbound_click itself. This document-level
    // capture listener used to fire again on the exact same click — rel="sponsored" CTAs
    // (ToolPage, CompareArticlePage, CategoryPage, BlogPostPage's quick-answer CTA, etc.) and any
    // link inside a blog post's <article> body (handled by BlogPostPage's handleContentClick,
    // including its plain-link outbound_click case) were double-counted. Links carrying
    // data-quick-cta are the same quick-answer CTA, belt-and-braces in case rel ever changes.
    // Skip all three here; this listener remains the ONLY tracker for plain outbound/citation
    // links on pages with no React click handler of their own (e.g. GlossaryPage, docs links).
    var rel = (el.getAttribute('rel') || '').toLowerCase();
    if (rel.indexOf('sponsored') !== -1) {
      return;
    }
    if (el.hasAttribute('data-quick-cta')) {
      return;
    }
    if (el.closest('article')) {
      return;
    }

    var matched = affiliateDomains.find(function (domain) {
      return href.indexOf(domain) !== -1;
    });
    // Plain pages on the PartnerStack hosts (e.g. get.murf.ai/pricing) are not referral links;
    // only an ID path (get.murf.ai/<id>) counts as an affiliate click.
    if ((matched === 'get.murf.ai' || matched === 'try.elevenlabs.io') &&
        !/^https?:\/\/[^/]+\/[a-z0-9]{10,}\/?(?:[?#]|$)/i.test(href)) {
      matched = undefined;
    }

    // GENERIC CATCH-ALL: fire outbound_click for every external link,
    // affiliate or not. This is what closes the audit-script "untracked
    // domain" gap for good — citation/source links to github.com,
    // anthropic.com, docs sites, etc. get recorded too, instead of only
    // the handful of domains on the affiliateDomains allowlist. New
    // citation links you add later never need a code change to be tracked.
    window.gtag('event', 'outbound_click', {
      destination_domain: href.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0],
      page_path: window.location.pathname,
      destination_url: href,
      is_affiliate: !!matched,
    });

    // KEY/CONVERSION EVENT: only fires for domains on the affiliateDomains
    // allowlist (i.e. links that carry a referral param and earn revenue).
    // Mark this one — not outbound_click — as a Key Event in GA4 Admin.
    if (!matched) {
      return;
    }

    var toolName = matched
      .replace('.ai', '')
      .replace('.com', '')
      .replace('.io', '')
      .replace('.me', '')
      .replace('get.', '')
      .replace('try.', '');

    window.gtag('event', 'affiliate_click', {
      tool_name: toolName,
      page_path: window.location.pathname,
      destination_url: href,
    });
  }, true);
}

// FIX (2026-08-10): bindAffiliateClickTracking() used to run only after
// window.load + requestIdleCallback (up to ~1.5s after load). Any click
// before that point — very common on comparison posts where the reader
// already knows what they want — hit a listener that didn't exist yet,
// so the click was never tracked. window.gtag is already a safe queuing
// stub at this point (dataLayer.push), so it's safe to bind the listener
// immediately at script-parse time instead of waiting.
bindAffiliateClickTracking();

window.trackAffiliate = function trackAffiliate(toolName, destinationUrl) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'affiliate_click', {
      tool_name: toolName,
      page_path: window.location.pathname,
      destination_url: destinationUrl,
    });
  }

  setTimeout(function () {
    window.open(destinationUrl, '_blank', 'noopener,noreferrer');
  }, 150);
};

// FIX (2026-08-21): gtag.js used to load only after window.load + an idle
// callback (900ms-1.5s+ after load). Combined with send_page_view: false,
// any visitor who bounced before that idle callback fired — a fast-bouncing
// direct/organic/AI-assistant landing, exactly the sessions GA4 was showing
// as "(not set)" with 0% engagement — never got measured at all, because
// gtag() itself didn't exist yet when App.tsx tried to call it.
// This script already runs on `defer` (see index.html), so the DOM is
// already parsed by the time we get here — load gtag.js immediately instead
// of waiting for load+idle. dataLayer.push() calls made before this
// <script> finishes downloading are still safely queued and flushed once
// it's ready, so nothing is lost by loading it eagerly.
// Versioned filename avoids stale consent logic being served by the edge cache.
var GA_ID = 'G-9M7R4GGEEK';
var CONSENT_KEY = 'ainexus-analytics-consent';

function readConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
}

function saveConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* ignore */ }
}

// Analytics only loads after the visitor accepts. Until then gtag() calls just
// queue in dataLayer and nothing is sent or stored (no _ga cookie).
function loadAnalytics() {
  if (window.__gaLoaded) return;
  window.__gaLoaded = true;
  var scriptEl = document.createElement('script');
  scriptEl.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  scriptEl.async = true;
  scriptEl.onload = function () {
    // No `custom_map`: GA4 custom dimensions are registered in Admin from the
    // event parameter name itself.
    window.gtag('config', GA_ID, { send_page_view: false });
  };
  document.head.appendChild(scriptEl);
}

function removeAnalyticsCookies() {
  document.cookie.split(';').forEach(function (c) {
    var name = c.split('=')[0].trim();
    if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid') {
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + location.hostname.replace(/^www\./, '');
    }
  });
}

function showConsentBanner() {
  if (document.getElementById('ainexus-consent')) return;
  var bar = document.createElement('div');
  bar.id = 'ainexus-consent';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Analytics consent');
  bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:10001;max-width:560px;margin:0 auto;' +
    'background:#111827;color:#f3f4f6;border:1px solid #374151;border-radius:12px;padding:14px 16px;' +
    'font:13px/1.5 Inter,system-ui,sans-serif;box-shadow:0 8px 32px rgba(0,0,0,.4)';
  var text = document.createElement('p');
  text.style.cssText = 'margin:0 0 10px';
  text.appendChild(document.createTextNode('We use Google Analytics cookies to see which pages are useful. Nothing is loaded until you accept. '));
  var link = document.createElement('a');
  link.href = '/privacy';
  link.textContent = 'Privacy policy';
  link.style.cssText = 'color:#5eead4;text-decoration:underline';
  text.appendChild(link);
  bar.appendChild(text);

  function button(label, primary, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'cursor:pointer;border-radius:8px;padding:8px 16px;font:600 13px Inter,system-ui,sans-serif;margin-right:8px;' +
      (primary ? 'background:#08766E;color:#fff;border:1px solid #08766E' : 'background:transparent;color:#f3f4f6;border:1px solid #6b7280');
    b.addEventListener('click', onClick);
    return b;
  }
  bar.appendChild(button('Accept', true, function () {
    saveConsent('granted');
    bar.remove();
    loadAnalytics();
  }));
  bar.appendChild(button('Decline', false, function () {
    saveConsent('denied');
    removeAnalyticsCookies();
    bar.remove();
  }));
  document.body.appendChild(bar);
}

// Lets a visitor change their mind later (linked from the privacy page).
window.ainexusResetConsent = function () {
  try { localStorage.removeItem(CONSENT_KEY); } catch (e) { /* ignore */ }
  removeAnalyticsCookies();
  showConsentBanner();
};

if (readConsent() === 'granted') {
  loadAnalytics();
} else if (readConsent() !== 'denied') {
  if (document.body) showConsentBanner();
  else document.addEventListener('DOMContentLoaded', showConsentBanner);
}
