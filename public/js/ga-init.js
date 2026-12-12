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
var scriptEl = document.createElement('script');
scriptEl.src = 'https://www.googletagmanager.com/gtag/js?id=G-9M7R4GGEEK';
scriptEl.async = true;
scriptEl.onload = function () {
  // Note: no `custom_map` here. That's Universal Analytics syntax for mapping
  // numbered dimension slots and does nothing in GA4 — GA4 custom dimensions
  // are registered in Admin > Custom definitions from the event parameter name
  // itself (e.g. `page_type`, `tool_name`), not via a config-time mapping.
  window.gtag('config', 'G-9M7R4GGEEK', {
    send_page_view: false,
  });
};
document.head.appendChild(scriptEl);
