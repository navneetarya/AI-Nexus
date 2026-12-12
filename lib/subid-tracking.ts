// lib/subid-tracking.ts
//
import type { MouseEvent } from 'react';
//
// PartnerStack SubID tracking (GA audit fix, Sep 2026) ──────────────────────
//
// PROBLEM: PartnerStack's dashboard and GA4 are two islands. PartnerStack
// shows clicks and commissions; GA4 shows sessions, sources, and on-site
// behavior. There was no shared ID between them, so a signup in PartnerStack
// could never be traced back to which page, session, or traffic source
// produced it in GA4 — making it impossible to tell which content actually
// converts.
//
// FIX: PartnerStack lets any referral link carry a `sid` query param that is
// captured at click time and shown against the resulting commission in the
// PartnerStack dashboard (see: support.partnerstack.com — "Tracking
// conversions via Sub IDs", article 360044949774). We use the visitor's GA4
// Client ID as that Sub ID — it's already unique per browser (set by gtag.js
// in the standard `_ga` cookie), free, and needs no extra library.
//
// FLOW THIS ENABLES:
//   1. Visitor clicks an affiliate CTA → trackAffiliateClick() reads their
//      existing GA4 Client ID from the `_ga` cookie and rewrites the link's
//      href to append `sid=<client_id>` before the browser navigates.
//   2. The same Client ID is sent as a custom `sid` param on the
//      affiliate_click GA4 event, so GA4 and PartnerStack now share one join
//      key for that click.
//   3. When a signup/commission later appears in PartnerStack, its Sub ID
//      column shows that same Client ID. Cross-reference it in GA4 (Explore
//      report → filter by that Client ID as a dimension) to see the exact
//      session, landing page, and traffic source that produced it.
//
// CAVEAT — confirmed directly from PartnerStack's own docs: "Sub IDs may not
// work for all companies you are partnered with." Before relying on this for
// real attribution, click through with `sid` present in the URL, wait for it
// to register, then check the PartnerStack dashboard's Detailed Commissions
// Breakdown to confirm the sid value actually shows up for the ElevenLabs and
// Murf AI programs specifically. If it doesn't appear after a real
// conversion, contact support@partnerstack.com — some individual company
// programs disable Sub ID capture on their end.

/**
 * Reads the GA4 Client ID from the `_ga` cookie that gtag.js sets
 * automatically on every page. Cookie value format is `GA1.1.<part1>.<part2>`
 * — the Client ID itself is `<part1>.<part2>`.
 * Returns null if gtag.js hasn't run yet (extremely rare after the first
 * pageview) or if the visitor blocks analytics cookies — callers must
 * degrade gracefully when this is null (see appendSubId below).
 */
export function getGaClientId(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|;\s*)_ga=([^;]+)/);
  if (!match) return null;
  const parts = match[1].split('.');
  if (parts.length < 4) return null;
  return `${parts[2]}.${parts[3]}`;
}

/** Affiliate networks each use their own Sub ID query param. Sending the
 *  wrong one means the value is silently dropped and attribution is lost.
 *
 *  - PartnerStack  → `sid`     (ElevenLabs, Murf AI, etc.)
 *  - impact.com    → `subId1`  (InVideo, Lovable, Creao AI, Flowith, Wegic,
 *                               Transkriptor, PopAi Sheets — all Impact)
 *                    Confirmed: help.impact.com "Sub ID & Shared ID
 *                    Parameters Explained for Partners" — the documented
 *                    format is `...?subId1=<value>`. Impact ignores `sid`.
 *
 *  Impact issues each brand its own vanity tracking domain, so detection is
 *  by known Impact domain suffix rather than by a single hostname. */
// Keep this list identical to the impact.com pattern in scripts/check-affiliate-links.mjs.
// Oct 2026 fix: `mno8.net` (Domain.com) and `8odi.net` (AppSumo) were missing here, so clicks
// on those two programs were tagged with `sid`, which impact.com silently ignores.
const IMPACT_TRACKING_DOMAINS = [
  'sjv.io',
  'pxf.io',
  'ojrq.net',
  '7eer.net',
  'evyy.net',
  'ojmp.net',
  'prf.hn',
  'mno8.net',
  '8odi.net',
];

/** Hosts known to be PartnerStack-tracked in this repo. Anything else that is not impact.com is
 *  reported as `direct` (programs with their own `?via=` / `?ref=` style links). */
const PARTNERSTACK_HOSTS = ['try.elevenlabs.io', 'get.murf.ai', 'partnerlinks.io'];

export type AffiliateNetwork = 'impact' | 'partnerstack' | 'direct';

/** Own-domain redirect (`/go/<slug>`, served by go-worker/) that forwards to a PartnerStack link. */
const GO_HOSTS = ['ainexustools.online', 'www.ainexustools.online'];

function isGoLink(u: URL): boolean {
  return GO_HOSTS.includes(u.hostname.toLowerCase()) && /^\/go\/[^/]+/.test(u.pathname);
}

export function getAffiliateNetwork(url: string): AffiliateNetwork {
  try {
    const parsed = new URL(url);
    if (isGoLink(parsed)) return 'partnerstack';
    const host = parsed.hostname.toLowerCase();
    if (IMPACT_TRACKING_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))) return 'impact';
    if (
      PARTNERSTACK_HOSTS.includes(host) ||
      host === 'partnerstack.com' ||
      host.endsWith('.partnerstack.com')
    ) {
      return 'partnerstack';
    }
    return 'direct';
  } catch {
    return 'direct';
  }
}

/** Stable tool name for GA4 reporting. Every affiliate link on the site carries
 *  `utm_source=<slug>`, so prefer that. The hostname fallback is only for legacy links:
 *  impact.com vanity hosts like `bigrock-in.sjv.io` or `textintelfze.pxf.io` would otherwise
 *  show up in GA4 under the company's tracking subdomain instead of the tool's name. */
export function deriveToolName(url: string): string {
  try {
    const u = new URL(url);
    if (isGoLink(u)) return u.pathname.split('/')[2].toLowerCase();
    const utm = u.searchParams.get('utm_source');
    if (utm) return utm.toLowerCase();
    return u.hostname.replace(/^(www|try|get|app)\./, '').split('.')[0] || 'unknown';
  } catch {
    return 'unknown';
  }
}

/** GA4 `link_domain` for a link. /go/ links report the destination host they redirect to
 *  so reports stay comparable with the pre-redirect data. */
const GO_DESTINATION_HOSTS: Record<string, string> = { murf: 'get.murf.ai', elevenlabs: 'try.elevenlabs.io' };

export function reportedLinkDomain(url: string): string {
  try {
    const u = new URL(url);
    if (isGoLink(u)) return GO_DESTINATION_HOSTS[u.pathname.split('/')[2].toLowerCase()] ?? u.hostname.toLowerCase();
    return u.hostname.toLowerCase();
  } catch {
    return 'unknown';
  }
}

export function getSubIdParam(url: string): string {
  try {
    const host = new URL(url).hostname.toLowerCase();
    const isImpact = IMPACT_TRACKING_DOMAINS.some(
      (d) => host === d || host.endsWith(`.${d}`)
    );
    if (isImpact) return 'subId1';
    // PartnerStack documents sid1, sid2, sid3 (support.partnerstack.com article 360044949774); plain `sid` is not documented.
    return getAffiliateNetwork(url) === 'partnerstack' ? 'sid1' : 'sid';
  } catch {
    return 'sid';
  }
}

function setQueryParam(url: string, param: string, value: string): string {
  if (new RegExp(`[?&]${param}=`).test(url)) return url;
  return `${url}${url.includes('?') ? '&' : '?'}${param}=${encodeURIComponent(value)}`;
}

/** Appends the network-correct Sub ID param to a URL, respecting any existing
 *  query string (e.g. `https://gamma.app?via=ainexus` becomes
 *  `https://gamma.app?via=ainexus&sid=...`, while
 *  `https://invideo.sjv.io/k42zM3` becomes
 *  `https://invideo.sjv.io/k42zM3?subId1=...`). */
// Hosts whose programs do not document a Sub ID parameter. Appending `sid` there is unverified, so the
// link is left exactly as issued. WebTwizz (direct program, `?atp=` code): re-check in the partner
// dashboard, and remove it from this list only once a sub-ID parameter is confirmed.
const NO_SUBID_HOSTS = ['webtwizz.com'];

export function appendSubId(url: string, clientId: string, postSlug?: string): string {
  try {
    const host = new URL(url).hostname.toLowerCase();
    if (NO_SUBID_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return url;
  } catch { /* fall through to the default behaviour */ }
  // Idempotent: the click handler rewrites the anchor's href in place, so a second click on the
  // same link must not append the Sub ID twice.
  let out = setQueryParam(url, getSubIdParam(url), clientId);
  if (postSlug && getAffiliateNetwork(url) === 'partnerstack') {
    out = setQueryParam(out, 'sid2', postSlug);
  }
  return out;
}

// ── Click classification & position (T2/T3, Oct 2026) ───────────────────────
// Blog posts mark some NON-affiliate links with rel="sponsored" too (e.g. a plain
// https://www.lindy.ai/ link). Those used to be indistinguishable from real affiliate links in
// GA4. `link_type` lets reports filter to real affiliate clicks. The event NAME stays
// `affiliate_click` for every sponsored link, so existing reports keep working.

export type LinkType = 'affiliate' | 'plain';

/** Query params that mark a link as a referral/affiliate link. Best-effort heuristic. */
const AFFILIATE_QUERY_PARAMS = [
  'via', 'ref', 'pc', 'fpr', 'aff', 'affid', 'aff_id', 'affiliate', 'affiliateid',
  'referral', 'referrer', 'utm_source', 'atp',
];

/**
 * Best-effort classification. Impact.com and PartnerStack hosts are always `affiliate`. For other
 * hosts a known referral query param or a /refer/-style path counts as `affiliate`, anything else
 * is `plain`. Override any single link in post HTML with data-link-type="affiliate" | "plain".
 * Classification only labels the GA4 event; it never changes the link or its rel attribute.
 */
/** One GA4 tool_name per tool: ToolPage passes the display name ("Murf AI") while blog links
 *  derive it from the URL ("murf"), which split one tool into two reporting rows. */
const TOOL_NAME_ALIASES: Record<string, string> = { murf: 'murf', murfai: 'murf', elevenlabs: 'elevenlabs' };

export function normalizeToolName(name: string): string {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return TOOL_NAME_ALIASES[key] ?? name;
}

/** PartnerStack referral links have an ID path (get.murf.ai/<id>); plain pages such as
 *  get.murf.ai/pricing are not referral links. */
function isPartnerStackReferral(u: URL): boolean {
  return isGoLink(u) || /^\/[a-z0-9]{10,}\/?$/i.test(u.pathname) || u.hostname.toLowerCase().endsWith('partnerstack.com');
}

export function classifyLinkType(link: HTMLAnchorElement): LinkType {
  const override = link.getAttribute('data-link-type');
  if (override === 'affiliate' || override === 'plain') return override;
  const url = link.href;
  const network = getAffiliateNetwork(url);
  if (network === 'impact') return 'affiliate';
  if (network === 'partnerstack') {
    try {
      if (isPartnerStackReferral(new URL(url))) return 'affiliate';
    } catch { /* fall through */ }
  }
  try {
    const u = new URL(url);
    for (const key of u.searchParams.keys()) {
      if (AFFILIATE_QUERY_PARAMS.includes(key.toLowerCase())) return 'affiliate';
    }
    if (/\/(refer|referral|ref|invite)\//i.test(u.pathname)) return 'affiliate';
  } catch { /* fall through */ }
  return 'plain';
}

export type ContentPositionBucket = '0_15' | '15_50' | '50_85' | '85_100' | 'unknown';

/**
 * Where a link sits within the whole article body, as a percentage bucket. A blog post's body is
 * rendered in up to two `.blog-content` blocks (split around the comparison table), so the span
 * is measured from the top of the first block to the bottom of the last one.
 */
export function getContentPositionBucket(link: HTMLElement): ContentPositionBucket {
  try {
    const article = link.closest('article');
    if (!article) return 'unknown';
    const blocks = article.querySelectorAll<HTMLElement>('.blog-content');
    if (blocks.length === 0) return 'unknown';
    const start = blocks[0].getBoundingClientRect().top;
    const end = blocks[blocks.length - 1].getBoundingClientRect().bottom;
    const span = end - start;
    if (span <= 0) return 'unknown';
    const pct = ((link.getBoundingClientRect().top - start) / span) * 100;
    if (pct < 15) return '0_15';
    if (pct < 50) return '15_50';
    if (pct < 85) return '50_85';
    return '85_100';
  } catch {
    return 'unknown';
  }
}

/** Hostnames that count as this site even when written as absolute URLs inside post HTML. */
const OWN_HOSTS = ['ainexustools.online'];

/** True for http(s) links that leave this site. */
export function isExternalLink(link: HTMLAnchorElement): boolean {
  try {
    const u = new URL(link.href);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    const strip = (h: string) => h.toLowerCase().replace(/^www\./, '');
    const host = strip(u.hostname);
    if (isGoLink(u)) return true;
    if (OWN_HOSTS.includes(host)) return false;
    return host !== strip(window.location.hostname);
  } catch {
    return false;
  }
}

interface TrackArgs {
  toolName: string;
  ctaPosition: string;
  /** Blog post slug, when the click originated from inside blog content. */
  postSlug?: string;
  /** Position bucket of the link within the article body (see getContentPositionBucket). */
  contentPosition?: string;
}

/**
 * Core tracking logic, shared by both call shapes below. Mutates the given
 * anchor element's href in place to carry the SubID (so PartnerStack
 * captures it on landing) and fires the affiliate_click GA4 event with the
 * same value, so GA4 and PartnerStack can be cross-referenced by `sid`
 * later. Safe to call even if gtag isn't loaded (ad blockers) — the href
 * rewrite still happens so PartnerStack's own tracking isn't affected
 * either way.
 */
function applyTracking(link: HTMLAnchorElement, args: TrackArgs): void {
  // Classify BEFORE the href is rewritten with the Sub ID below.
  const linkType = classifyLinkType(link);
  const clientId = getGaClientId();
  const finalUrl = clientId ? appendSubId(link.href, clientId, args.postSlug) : link.href;
  link.href = finalUrl;
  const toolName = normalizeToolName(
    args.toolName && args.toolName !== 'unknown' ? args.toolName : deriveToolName(finalUrl)
  );
  const linkDomain = reportedLinkDomain(finalUrl);
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'affiliate_click', {
      tool_name: toolName,
      network: getAffiliateNetwork(finalUrl),
      link_domain: linkDomain,
      link_url: finalUrl,
      cta_position: args.ctaPosition,
      link_type: linkType,
      ...(args.contentPosition ? { content_position: args.contentPosition } : {}),
      sid: clientId || 'unavailable',
      sid_param: getSubIdParam(link.href),
      ...(args.postSlug ? { post_slug: args.postSlug } : {}),
      page_path: window.location.pathname,
    });
  }
}

/**
 * Use this directly as a React `onClick` on any affiliate `<a>` tag rendered
 * by JSX (ToolPage.tsx, CompareArticlePage.tsx). Since preventDefault() is
 * never called, the browser completes navigation using whatever href value
 * is on the element at the moment the click handler finishes — which is why
 * mutating e.currentTarget.href here still works.
 *
 *   <a href={tool.affiliateLink} target="_blank" rel="sponsored nofollow noopener noreferrer"
 *     onClick={(e) => trackAffiliateClick(e, { toolName: tool.name, ctaPosition: 'hero' })}>
 */
export function trackAffiliateClick(
  e: MouseEvent<HTMLAnchorElement>,
  args: TrackArgs
): void {
  applyTracking(e.currentTarget, args);
}

/**
 * Use this from a native/delegated DOM click handler instead of a React
 * onClick — specifically BlogPostPage.tsx's delegated listener on
 * dangerouslySetInnerHTML content, where the affiliate links are raw HTML
 * strings with no React event handlers of their own.
 */
export function trackAffiliateClickOnElement(
  link: HTMLAnchorElement,
  args: TrackArgs
): void {
  applyTracking(link, args);
}

/**
 * Fires `outbound_click` for a NON-sponsored external link inside blog content (e.g. a plain link
 * to a competitor). It does not touch the href and adds no Sub ID. This shows which alternatives
 * readers actually choose. Named differently from GA4's own enhanced-measurement `click` event.
 */
export function trackOutboundClickOnElement(
  link: HTMLAnchorElement,
  args: { postSlug?: string; contentPosition?: string; ctaPosition?: string }
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const linkDomain = reportedLinkDomain(link.href);
  window.gtag('event', 'outbound_click', {
    tool_name: deriveToolName(link.href),
    link_domain: linkDomain,
    link_url: link.href,
    cta_position: args.ctaPosition || 'blog_body',
    ...(args.contentPosition ? { content_position: args.contentPosition } : {}),
    ...(args.postSlug ? { post_slug: args.postSlug } : {}),
    page_path: window.location.pathname,
  });
}
