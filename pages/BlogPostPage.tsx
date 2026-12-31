// pages/BlogPostPage.tsx
import React, { useEffect, useMemo, useState, lazy, Suspense } from 'react';
// Shield icon removed — T1.7 author strip now uses plain "About the reviewer →" anchor
import { SharedNav } from './SharedNav';
import type { BlogPost } from '../blog/types';
import { BLOG_POSTS_META } from '../blog/metadata';
import ANSWER_BLOCKS from '../blog/answer-blocks.json';
import { SITE_CONFIG, TOOLS } from '../constants';
import { AFFILIATE_LINKS } from '../lib/affiliate-links';
import { VerdictCard } from '../components/VerdictCard';
import { parseVerdictTokens, verdictDataForSlug } from '../lib/blog-verdict-token';
import {
  trackAffiliateClick,
  trackAffiliateClickOnElement,
  trackOutboundClickOnElement,
  deriveToolName,
  getContentPositionBucket,
  isExternalLink,
} from '../lib/subid-tracking';
const BeehiivForm = lazy(() => import('../components/BeehiivForm').then(m => ({ default: m.BeehiivForm })));

// ── W3-T16: Related tool reviews per blog post ─────────────────────────────
// Maps each blog slug → up to 3 tool slugs to surface as "Related Reviews"
// at the bottom of the post. Distributes PageRank from high-traffic blog posts
// to individual tool review pages. Keep the most relevant tools first.
const BLOG_RELATED_TOOLS: Record<string, string[]> = {
  'best-ai-writing-tools-for-beginners-2026':        ['grammarly', 'rytr', 'writesonic'],
  'best-ai-tools-for-freelancers-2026':              ['rytr', 'grammarly', 'notion-ai'],
  'best-grammarly-alternatives':                     ['quillbot', 'writesonic', 'rytr'],
  'best-podcastle-alternatives':                     ['podcastle', 'descript', 'murf-ai'],
  'best-notion-ai-alternatives-2026':                ['notion-ai', 'taskade', 'replit'],
  'best-invideo-alternatives-2026':                  ['invideo', 'opus-clip', 'pictory'],
  'best-ai-tools-for-social-media-2026':             ['ocoya', 'canva-ai', 'rytr'],
  'how-to-use-rytr-to-write-blog-posts':             ['rytr', 'grammarly', 'writesonic'],
  'ai-tools-for-students-free-2026':                 ['grammarly', 'quillbot', 'gamma'],
  'best-ai-podcast-tools-2026':                      ['podcastle', 'descript', 'murf-ai'],
  'jasper-ai-alternatives':                          ['rytr', 'writesonic', 'grammarly'],
  'chatgpt-alternatives-free-2026':                  ['perplexity', 'writesonic', 'rytr'],
  'best-ai-coding-tools-2026':                       ['replit', 'taskade', 'notion-ai'],
  'best-ai-logo-makers-free-2026':                   ['looka', 'canva-ai', 'gamma'],
  'best-ai-marketing-tools-2026':                    ['ocoya', 'writesonic', 'grammarly'],
  'ai-tools-for-teachers-2026':                      ['grammarly', 'gamma', 'notion-ai'],
  'best-midjourney-alternatives-2026':               ['leonardo-ai', 'photoroom', 'canva-ai'],
  'how-to-use-ai-for-content-creation-2026':         ['rytr', 'grammarly', 'canva-ai'],
  'best-ai-tools-in-india-2026':                     ['grammarly', 'canva-ai', 'photoroom'],
  'best-ai-tools-for-freelancers-india-2026':        ['rytr', 'grammarly', 'taskade'],
  'best-free-ai-tools-for-students-in-india-2026':   ['grammarly', 'canva-ai', 'gamma'],
  'best-ai-tools-for-content-creators-free-2026':    ['canva-ai', 'opus-clip', 'rytr'],
  'best-ai-tools-for-developers-2026':          ['replit', 'notion-ai', 'taskade'],
  'best-ai-tools-for-automation-engineers-2026': ['replit', 'notion-ai', 'taskade'],
  'best-ai-tools-for-youtubers-2026':            ['invideo', 'opus-clip', 'pictory'],
  'best-ai-tools-for-startups-2026':             ['notion-ai', 'canva-ai', 'gamma'],
  'taskade-vs-notion-vs-asana-2026':                 ['taskade', 'notion-ai', 'replit'],
  'leonardo-vs-midjourney-2026':                     ['leonardo-ai', 'photoroom', 'canva-ai'],
  'ai-api-pricing-comparison-2026':                  ['replit', 'notion-ai', 'taskade'],
  'best-free-ai-tool-plans-2026':                    ['grammarly', 'canva-ai', 'gamma'],
  'fastest-growing-ai-startups-2026':                ['perplexity', 'replit', 'taskade'],
  'cheapest-ai-coding-tools-2026':                   ['replit', 'notion-ai', 'taskade'],
  'ai-ecosystem-growth-report-2026':                 ['grammarly', 'canva-ai', 'leonardo-ai'],
  'best-ai-recruitment-tools-2026':                  ['juicebox'],
};

// ── Related blog posts (blog → blog cross-linking) ──────────────────────────
// Fixes the "orphan post" gap found by validate_engagement_tracking.py: posts
// with zero internal links to other blog content, which also means they can
// never contribute a second-pageview "engaged session" in GA4. Currently
// covers the posts the audit flagged as orphans; extend this as new posts
// are published so none launch with zero cross-links.
const MONEY_PAGE_CROSS_LINKS = [
  'ai-tools-cost-roi-calculator-2026', 'ai-tools-for-teachers-2026',
  'ai-voice-cloning-pricing-comparison-2026', 'best-ai-ad-creative-generator-tools-2026',
  'best-ai-dubbing-tools-2026', 'best-ai-email-marketing-tools-2026',
  'best-ai-headshot-tools-linkedin-2026', 'best-ai-logo-makers-free-2026',
  'best-ai-photo-retouching-tools-2026', 'best-ai-photo-upscaler-tools-2026',
  'best-ai-tools-for-freelancers-india-2026', 'best-ai-tools-for-youtubers-2026',
  'best-ai-transcription-software-2026', 'best-ai-voice-for-faceless-youtube-channels',
  'best-ai-voice-generators-for-podcasts-2026', 'best-ai-voice-generators-for-voiceovers-2026',
  'best-ai-voice-generators-for-youtube-2026', 'best-ai-website-builders-2026',
  'best-free-ai-tool-plans-2026', 'best-invideo-alternatives-2026',
  'best-nano-banana-pro-alternatives-2026', 'best-notion-ai-alternatives-2026',
  'best-podcastle-alternatives', 'chatgpt-alternatives-free-2026',
  'chatgpt-atlas-vs-perplexity-comet-vs-dia-2026', 'domain-renewal-prices-compared-2026',
  'lovable-vs-wegic-vs-readdy-vs-creao-2026', 'perplexity-ai-review-2026',
  'perplexity-pro-vs-chatgpt-plus-vs-claude-pro-freelancers-2026', 'taskade-vs-notion-vs-asana-2026',
];
const BLOG_RELATED_POSTS: Record<string, string[]> = {
  'best-ai-tools-2026':                         ['ai-voice-cloning-pricing-comparison-2026', 'best-ai-ad-creative-generator-tools-2026', 'best-ai-dubbing-tools-2026'],
  'best-ai-video-generators-2026':              ['best-ai-meeting-tools-2026', 'best-ai-photo-retouching-tools-2026', 'best-ai-tools-for-youtubers-2026'],
  'best-ai-tools-for-developers-2026':          ['best-ai-tools-for-automation-engineers-2026', 'best-ai-tools-for-social-media-2026', 'best-ai-transcription-software-2026'],
  'best-ai-receptionist-small-business-2026':   MONEY_PAGE_CROSS_LINKS,
  'best-ai-spreadsheet-tools-2026':             MONEY_PAGE_CROSS_LINKS,
  'best-no-code-ai-automation-tools-2026':      MONEY_PAGE_CROSS_LINKS,
  'ai-agents-vs-ai-automation-difference-2026': MONEY_PAGE_CROSS_LINKS,
  'best-ai-agents-for-small-business-2026':     MONEY_PAGE_CROSS_LINKS,
  'best-ai-podcast-tools-2026':                 MONEY_PAGE_CROSS_LINKS,
  'elevenlabs-alternatives-2026':               MONEY_PAGE_CROSS_LINKS,
  'best-ai-coding-tools-2026':                  MONEY_PAGE_CROSS_LINKS,
  'best-ai-writing-tools-2026':                 MONEY_PAGE_CROSS_LINKS,
  'best-ai-tools-for-youtubers-2026':           ['best-ai-voice-for-faceless-youtube-channels', 'best-ai-voice-generators-for-podcasts-2026', 'best-ai-voice-generators-for-voiceovers-2026'],
  'best-ai-tools-for-freelancers-2026':         ['best-free-ai-tool-plans-2026', 'best-nano-banana-pro-alternatives-2026', 'best-notion-ai-alternatives-2026'],
  'best-ai-tools-for-startups-2026':            ['best-podcastle-alternatives', 'chatgpt-alternatives-free-2026', 'murf-ai-pricing-2026'],
  'best-ai-tools-in-india-2026':                ['best-ai-voice-cloning-tools-2026', 'best-ai-voice-cloning-for-podcasts-2026', 'perplexity-ai-review-2026'],
  'ai-tools-for-students-free-2026':                ['best-free-ai-tools-for-students-in-india-2026', 'ai-tools-for-teachers-2026', 'best-free-ai-writing-tools-2026'],
  'best-ai-marketing-tools-2026':                   ['best-ai-email-marketing-tools-2026', 'best-ai-tools-for-social-media-2026', 'best-ai-sales-tools-for-founders-2026', 'best-ai-seo-content-optimization-tools-2026', 'best-ai-ad-creative-generator-tools-2026'],
  'best-ai-tools-for-content-creators-free-2026':   ['best-ai-tools-for-youtube-creators-2026', 'best-ai-tools-for-social-media-2026', 'how-to-use-ai-for-content-creation-2026'],
  'best-ai-tools-for-social-media-2026':            ['best-ai-marketing-tools-2026', 'best-ai-tools-for-content-creators-free-2026', 'best-ai-video-generators-2026', 'best-ai-ad-creative-generator-tools-2026'],
  'best-free-ai-tool-plans-2026':                   ['best-free-ai-writing-tools-2026', 'chatgpt-free-vs-claude-free-vs-gemini-free-2026', 'best-free-ai-tools-for-students-in-india-2026', 'ai-ecosystem-growth-report-2026'],
  'best-grammarly-alternatives':                    ['is-grammarly-premium-worth-it-2026', 'best-ai-writing-tools-2026', 'best-free-ai-writing-tools-2026'],
  'best-invideo-alternatives-2026':                 ['best-ai-video-generators-2026', 'best-ai-tools-for-youtubers-2026', 'leonardo-vs-midjourney-2026'],
  'best-notion-ai-alternatives-2026':               ['taskade-vs-notion-vs-asana-2026', 'best-ai-tools-for-freelancers-2026', 'best-ai-tools-for-startups-2026'],
  'chatgpt-alternatives-free-2026':                 ['chatgpt-free-vs-claude-free-vs-gemini-free-2026', 'perplexity-ai-review-2026', 'best-ai-chatbot-2026'],
  'how-to-use-ai-for-content-creation-2026':        ['best-ai-tools-for-content-creators-free-2026', 'best-ai-writing-tools-2026', 'how-to-use-rytr-to-write-blog-posts'],
  'how-to-use-rytr-to-write-blog-posts':            ['best-ai-writing-tools-2026', 'jasper-ai-alternatives', 'best-grammarly-alternatives'],
  'taskade-vs-notion-vs-asana-2026':                ['best-notion-ai-alternatives-2026', 'best-ai-tools-for-freelancers-2026', 'best-ai-tools-for-startups-2026'],
  'ai-tools-cost-roi-calculator-2026':              ['best-ai-receptionist-small-business-2026', 'ai-ecosystem-growth-report-2026', 'best-ai-spreadsheet-tools-2026'],
  'ai-tools-for-solopreneurs-2026':                 ['best-ai-spreadsheet-tools-2026', 'emergent-ai-explained-2026', 'best-ai-receptionist-small-business-2026'],
  'best-ai-headshot-tools-linkedin-2026':           ['best-ai-photo-retouching-tools-2026', 'best-ai-photo-upscaler-tools-2026'],
  'best-ai-photo-upscaler-tools-2026':              ['best-ai-photo-retouching-tools-2026', 'best-ai-headshot-tools-linkedin-2026'],
  'best-ai-tools-for-youtube-creators-2026':        ['ai-voice-cloning-pricing-comparison-2026', 'best-ai-dubbing-tools-2026', 'best-ai-tools-for-youtubers-2026'],
  'best-ai-voice-cloning-tools-2026':               ['best-ai-voice-cloning-for-podcasts-2026', 'ai-voice-cloning-pricing-comparison-2026', 'best-ai-dubbing-tools-2026', 'elevenlabs-alternatives-2026'],
  'best-ai-voice-generators-2026':                  MONEY_PAGE_CROSS_LINKS,
  'best-ai-voice-generators-for-podcasts-2026':     ['best-ai-voice-cloning-for-podcasts-2026', 'best-ai-podcast-tools-2026', 'ai-voice-cloning-pricing-comparison-2026'],
  'best-nano-banana-pro-alternatives-2026':         ['best-ai-photo-retouching-tools-2026', 'best-ai-ad-creative-generator-tools-2026'],
};

// ── H5 (SEO-High): Auto-link tool name mentions to /tools/{slug} pages ────────
// Passes PageRank from blog content to monetisable tool review pages.
// Keys are the display name (or alias) as it appears in blog prose;
// values are the corresponding URL slug.
const TOOL_MENTION_MAP: Record<string, string> = {
  // Writing
  'Grammarly':    'grammarly',
  'Writesonic':   'writesonic',
  'Rytr':         'rytr',
  'QuillBot':     'quillbot',
  'Quillbot':     'quillbot',
  'Frase':        'frase',
  'Frase.io':     'frase',
  'Jasper':       'jasper',
  // Image
  'Leonardo.ai':  'leonardo-ai',
  'PhotoRoom':    'photoroom',
  'Photoroom':    'photoroom',
  'Looka':        'looka',
  // Video
  'Pictory':      'pictory',
  'Opus Clip':    'opus-clip',
  'InVideo AI':   'invideo',
  'InVideo':      'invideo',
  // Audio
  'Murf AI':      'murf-ai',
  'Murf':         'murf-ai',
  'Podcastle':    'podcastle',
  'ElevenLabs':   'elevenlabs',
  'Descript':     'descript',
  // Design / Productivity
  'Gamma':        'gamma',
  'Beautiful.ai': 'beautiful-ai',
  'Ocoya':        'ocoya',
  'Canva AI':     'canva-ai',
  'Notion AI':    'notion-ai',
  'Taskade':      'taskade',
  // Coding / Other
  'Replit':       'replit',
  'Perplexity':   'perplexity',
};

/**
 * Wraps the first occurrence of each tool name in blog HTML with an anchor.
 *
 * Uses DOM-tree walking instead of regex on raw HTML strings, which avoids:
 *   - Matching text already inside <a> tags (nested-link bug)
 *   - Case-sensitivity issues with mixed-case replacements
 *   - First-mention detection failures when the first occurrence is in a table
 *     header that already has a link
 *
 * Strategy:
 *   1. Parse the HTML string into a real DOM element.
 *   2. Walk all text nodes, skipping those inside <a>, <code>, <script>, <style>.
 *   3. For each text node, find every unlinked tool name (longest names first to
 *      handle "InVideo AI" before "InVideo") and replace them in one pass.
 *   4. Serialise back to innerHTML.
 */
function autoLinkToolMentions(html: string, accentColor: string): string {
  const container = document.createElement('div');
  container.innerHTML = html;

  // Track which names have already been linked (one link per tool)
  const linked = new Set<string>();

  // Sort longest-first so "InVideo AI" matches before "InVideo", etc.
  const entries = Object.entries(TOOL_MENTION_MAP)
    .sort(([a], [b]) => b.length - a.length);

  /**
   * Recursively walk the DOM. Process leaf text nodes; recurse into elements
   * that are NOT anchors/code/script/style (those are skip zones).
   */
  function processNode(node: Node): void {
    if (node.nodeType === Node.TEXT_NODE) {
      const textNode = node as Text;
      const text = textNode.nodeValue ?? '';
      if (!text.trim()) return;

      // Collect all unlinked matches in this text node
      type MatchInfo = { start: number; end: number; name: string; slug: string; original: string };
      const matches: MatchInfo[] = [];

      for (const [name, slug] of entries) {
        if (linked.has(name)) continue;
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\$&');
        const m = new RegExp(`\\b${escaped}\\b`, 'i').exec(text);
        if (m) {
          matches.push({ start: m.index, end: m.index + m[0].length, name, slug, original: m[0] });
        }
      }

      if (matches.length === 0) return;

      // Sort by position, remove overlapping entries (keep the earlier one)
      matches.sort((a, b) => a.start - b.start);
      const nonOverlapping: MatchInfo[] = [];
      let lastEnd = 0;
      for (const m of matches) {
        if (m.start >= lastEnd) { nonOverlapping.push(m); lastEnd = m.end; }
      }

      // Rebuild the text node as a mix of text nodes + anchor elements
      const parent = textNode.parentNode!;
      let cursor = 0;
      for (const m of nonOverlapping) {
        if (m.start > cursor) {
          parent.insertBefore(document.createTextNode(text.slice(cursor, m.start)), textNode);
        }
        const a = document.createElement('a');
        a.href = `/tools/${m.slug}/`;
        a.style.cssText = `color:${accentColor};text-decoration:underline;text-underline-offset:2px;font-weight:600;`;
        a.title = `${m.name} review — AI Nexus`;
        a.textContent = m.original;
        parent.insertBefore(a, textNode);
        linked.add(m.name);
        cursor = m.end;
      }
      if (cursor < text.length) {
        parent.insertBefore(document.createTextNode(text.slice(cursor)), textNode);
      }
      parent.removeChild(textNode);
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = (node as Element).tagName.toLowerCase();
      // Skip entire subtree for these elements
      if (tag === 'a' || tag === 'code' || tag === 'script' || tag === 'style') return;
    }

    // Snapshot childNodes before mutation (insertBefore can shift live NodeList)
    const children = Array.from(node.childNodes);
    for (const child of children) processNode(child);
  }

  processNode(container);
  return container.innerHTML;
}

interface BlogPostPageProps {
  post:        BlogPost;
  navigate:    (to: string) => void;
  isDark:      boolean;
  toggleTheme: () => void;
}

// Collapsible FAQ row — click the +/− control to expand or collapse the answer.
function FAQAccordionItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void; key?: React.Key }) {
  return (
    <div
      style={{
        background: C.surf,
        border: `1px solid ${open ? C.a1brd : C.brd}`,
        borderRadius: 12,
        overflow: 'hidden',
        transition: 'border-color .15s',
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        style={{
          width: '100%', textAlign: 'left' as const, padding: '18px 22px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'none', border: 'none', cursor: 'pointer', gap: 12,
          fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 700, color: C.txt,
        }}
      >
        <span>{q}</span>
        <span style={{ color: C.a1, fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{open ? '\u2212' : '+'}</span>
      </button>
      {open && (
        <p style={{ fontSize: 14, color: C.mut, lineHeight: 1.65, margin: 0, padding: '0 22px 18px' }}>
          {a}
        </p>
      )}
    </div>
  );
}

const C = {
  bg:   'var(--bg)',
  surf: 'var(--surf)',
  txt:  'var(--txt)',
  mut:  'var(--mut)',
  mut2: 'var(--mut2)',
  a1:   'var(--a1)',
  a1card: 'var(--a1-card)',
  a1brd:  'var(--a1-brd)',
  brd:    'var(--brd)',
  brdSm:  'var(--brd-sm)'
};

/** Puts a short "(affiliate link)" label right after every sponsored link in post HTML. */
export function labelSponsoredLinks(html: string): string {
  return html.replace(
    /(<a\b[^>]*\brel="[^"]*\bsponsored\b[^"]*"[^>]*>[\s\S]*?<\/a>)(?!\s*<span class="aff-note")/gi,
    '$1<span class="aff-note" style="font-size:11px;opacity:.7;margin-left:4px;">(affiliate link)</span>'
  );
}

export function TokenizedBlogContent({
  html,
  navigate,
  onClick,
  onAuxClick,
  isDark = false,
}: {
  html: string;
  navigate: (to: string) => void;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  onAuxClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  isDark?: boolean;
}) {
  return (
    <>
      {parseVerdictTokens(html).map((segment, index) => {
        if (segment.type === 'verdict') {
          const { facts, affiliateLink } = verdictDataForSlug(segment.value);
          return <React.Fragment key={`verdict-${index}`}><VerdictCard facts={facts} affiliateLink={affiliateLink} navigate={navigate} /></React.Fragment>;
        }
        if (!segment.value) return null;
        return (
          <div
            key={`html-${index}`}
            style={{ color: C.txt, lineHeight: 1.75, fontSize: 16 }}
            className={`blog-content ${isDark ? 'blog-content-dark' : 'blog-content-light'}`}
            onClick={onClick}
            onAuxClick={onAuxClick}
            dangerouslySetInnerHTML={{ __html: labelSponsoredLinks(segment.value) }}
          />
        );
      })}
    </>
  );
}

export function BlogPostPage({ post, navigate, isDark, toggleTheme }: BlogPostPageProps) {
  // Phase 5: curated direct-answer block + 'last verified' date (blog/answer-blocks.json)
  const answerBlock = (ANSWER_BLOCKS as Record<string, any>)[post.slug] as { answer?: string; verified?: string | null; cta?: { tool: string; label: string } } | undefined;
  // Oct 2026 (T5): optional single "quick pick" CTA under the Quick Answer box. The URL always comes from
  // AFFILIATE_LINKS (never from the JSON), so link changes stay a one-place edit.
  const quickCta = answerBlock?.cta && AFFILIATE_LINKS[answerBlock.cta.tool]
    ? { href: AFFILIATE_LINKS[answerBlock.cta.tool], label: answerBlock.cta.label, tool: answerBlock.cta.tool }
    : null;
  // Which FAQ accordion row is expanded (null = all collapsed)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // H5 + T1: auto-linked blog content, plus an id on every H2/H3 and the Table of Contents list.
  // Memoised so it only re-runs when the post changes. Mirrors addHeadingIdsAndToc() in
  // scripts/prerender.mjs: hand-written ids are kept (the old code appended a second id attribute,
  // so the TOC link could point at an id that did not exist), generated ids are de-duplicated,
  // and H3s get ids too.
  const { tocItems, linkedContent } = useMemo(() => {
    const withLinks = autoLinkToolMentions(post.content, C.a1);
    const used = new Set<string>();
    for (const m of withLinks.matchAll(/<h[23]\b[^>]*\bid\s*=\s*["']([^"']+)["']/gi)) used.add(m[1]);
    const toc: { text: string; id: string }[] = [];
    const html = withLinks.replace(/<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (full: string, tag: string, attrs: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, '').trim();
      const existing = /\bid\s*=\s*["']([^"']+)["']/i.exec(attrs);
      let id: string;
      let out = full;
      if (existing) {
        id = existing[1];
      } else {
        const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
        id = base;
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        out = `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
      }
      if (tag.toLowerCase() === 'h2' && text) toc.push({ text, id });
      return out;
    });
    return { tocItems: toc, linkedContent: html };
  }, [post.slug, post.content]);
  // Bounce-audit fix: Pros & Cons should sit directly after the comparison table —
  // the point where a reader actually forms a decision — instead of always at the
  // bottom of the article. Split the rendered content right after the first
  // </table> (plus its wrapping </div>, if the table is wrapped for scroll) so we
  // can inject the Pros & Cons block there. Posts with no table simply render as
  // one block, same as before.
  const [contentBeforeTable, contentAfterTable] = useMemo(() => {
    const match = /<\/table>\s*(<\/div>)?/i.exec(linkedContent);
    if (!match) return [linkedContent, ''];
    const splitIndex = match.index + match[0].length;
    return [linkedContent.slice(0, splitIndex), linkedContent.slice(splitIndex)];
  }, [linkedContent]);

  // Inject Article + FAQPage JSON-LD schema into <head>
  useEffect(() => {
    const canonical = `${SITE_CONFIG.siteUrl}/blog/${post.slug}/`;

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      url: canonical,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      // FIX 2 (SEO-High): wordCount + image added — recommended by Google's Article rich result spec
      wordCount: post.wordCount || post.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
      image: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
      },
      // W4-T2: @id links this Person entity to the canonical About page URL so Google's
      // Knowledge Graph can reliably associate "Navneet Arya" with ainexustools.online.
      // sameAs array cross-links the author's LinkedIn, Twitter, and GitHub profiles —
      // AI engines (Perplexity, ChatGPT, Google AIO) use these to verify author identity
      // and boost E-E-A-T signals on every blog post. Mirrors the AUTHOR_SAME_AS array
      // used in prerender.mjs so static and client-side schemas stay in sync.
      author: {
        '@type': 'Person',
        '@id': `${SITE_CONFIG.siteUrl}/about/#author`,
        name: post.author,
        url: `${SITE_CONFIG.siteUrl}/about`,
        jobTitle: 'Independent AI Tools Researcher',
        worksFor: [
          { '@type': 'Organization', name: 'AI Nexus', url: SITE_CONFIG.siteUrl },
          {
            '@type': 'Organization',
            name: 'BOLD',
            url: 'https://www.bold.com',
            description: 'AI Automation & Performance Testing — Navneet Arya\'s primary employer, where AI tools are evaluated for real production workflows.',
          },
        ],
        sameAs: [
          'https://www.linkedin.com/in/navneetarya/',
          'https://twitter.com/ainexustools',
          `${SITE_CONFIG.siteUrl}/about/`,
          'https://github.com/navneetarya',
        ],
      },
      publisher: {
        '@type': 'Organization',
        name: 'AI Nexus',
        url: SITE_CONFIG.siteUrl,
      },
      inLanguage: 'en-US',
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AI Nexus', item: SITE_CONFIG.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_CONFIG.siteUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
      ],
    };

    // NOTE: FAQPage schema is already injected by the prerender script into the static HTML.
    // Do NOT add a second FAQPage here — Google will flag it as "Duplicate field 'FAQPage'".
    const schemas = [articleSchema, breadcrumbSchema];

    // Remove any previously injected blog schemas
    document.querySelectorAll('script[data-blog-schema]').forEach(el => el.remove());

    schemas.forEach(schema => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-blog-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-blog-schema]').forEach(el => el.remove());
    };
  }, [post]);

  // GA4-5 Fix: Scroll milestone tracking — measures content engagement depth
  useEffect(() => {
    const milestones = [25, 50, 75, 90];
    const fired = new Set<number>();
    const handleScroll = () => {
      const scrollPct = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
      for (const m of milestones) {
        if (scrollPct >= m && !fired.has(m)) {
          fired.add(m);
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'content_milestone', {
              milestone: `scroll_${m}`,
              post_slug: post.slug,
              page_path: window.location.pathname,
            });
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post.slug]);

  // GA-audit fix (Sep 2026): blog-body affiliate CTAs (the teal gradient buttons
  // inside post.content, rendered via dangerouslySetInnerHTML) previously had
  // ZERO click tracking — a plain <a rel="sponsored ..."> has no onClick handler
  // to attach in raw HTML. This delegates from the rendered container so every
  // affiliate/sponsored link inside blog content fires affiliate_click with the
  // actual link_url, closing the PartnerStack-vs-GA4 click-count gap for blog posts.
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const link = (e.target as HTMLElement).closest('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const contentPosition = getContentPositionBucket(link);
    const rel = (link.getAttribute('rel') || '').toLowerCase();
    if (rel.includes('sponsored')) {
      // Oct 2026: use utm_source (set on every affiliate link) instead of the hostname, so impact.com
      // vanity hosts such as bigrock-in.sjv.io report as `bigrock`, not the tracking subdomain.
      // Every sponsored link keeps firing `affiliate_click`; the event now also carries `link_type`
      // (affiliate | plain) and `content_position` (0_15 | 15_50 | 50_85 | 85_100).
      const toolName = deriveToolName(link.href);
      trackAffiliateClickOnElement(link, { toolName, ctaPosition: 'blog_body', contentPosition, postSlug: post.slug });
      return;
    }
    // Non-sponsored external links (plain competitor links, citations) fire `outbound_click`.
    if (isExternalLink(link)) {
      trackOutboundClickOnElement(link, { contentPosition, postSlug: post.slug });
    }
  };

  // Middle-click ("open in new tab") fires auxclick, not click, so it was never tracked.
  const handleContentAuxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button === 1) handleContentClick(e);
  };

  return (
    <div style={{ minHeight: '100vh', background: C.bg }}>
      <SharedNav
        navigate={navigate}
        isDark={isDark}
        toggleTheme={toggleTheme}
        activePage="blog"
      />

      <article style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px 80px' }}>

        {/* Breadcrumb */}
        <nav style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontSize: 13, color: C.mut2, marginBottom: 28,
        }}>
          <span
            onClick={() => navigate('/')}
            style={{ cursor: 'pointer', color: C.a1 }}
          >
            AI Nexus
          </span>
          <span>›</span>
          <span
            onClick={() => navigate('/blog')}
            style={{ cursor: 'pointer', color: C.a1 }}
          >
            Blog
          </span>
          <span>›</span>
          <span style={{ color: C.mut }}>{post.category}</span>
        </nav>

        {/* Category + meta */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18, flexWrap: 'wrap' as const }}>
          <span style={{
            padding: '3px 12px', borderRadius: 100,
            background: C.a1card, color: C.a1,
            border: `1px solid ${C.a1brd}`,
            fontSize: 11, fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase' as const,
          }}>
            {post.category}
          </span>
          <span style={{ fontSize: 13, color: C.mut2 }}>{post.readTime}</span>
          <span style={{ fontSize: 13, color: C.mut2 }}>
            Updated {new Date(post.dateModified).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(26px, 5vw, 38px)',
          fontWeight: 800,
          color: C.txt,
          lineHeight: 1.2,
          marginBottom: 20,
        }}>
          {post.title}
        </h1>

        {/* Bounce-audit fix: byline + "fact-checked" bar collapsed into a single
            compact trust line directly under the H1, instead of three separate
            trust blocks in a row before the reader has been answered anything.
            The full author bio card (avatar, title, About link) now lives at the
            very bottom of the article — see "Author bio" near the end of this file. */}
        <div style={{
          display: 'flex', alignItems: 'center', flexWrap: 'wrap' as const,
          columnGap: 8, rowGap: 4,
          fontSize: 13, color: C.mut2,
          marginBottom: 28,
        }}>
          <span style={{ color: C.txt, fontWeight: 700 }}>{post.author}</span>
          <span aria-hidden="true">·</span>
          <span>
            Verified {new Date(post.dateModified).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
          </span>
          <span aria-hidden="true">·</span>
          <span>Desk research from public sources; no hands-on testing is claimed</span>
          <a
            href="/about/"
            style={{ color: C.a1, textDecoration: 'none', fontWeight: 600 }}
          >
            About the reviewer →
          </a>
        </div>

        {/* FIX 9 (AEO-High): Quick Answer TLDR box
            Google AI Overviews + Perplexity pull the first direct-answer paragraph.
            This styled excerpt box (class="post-excerpt") is also targeted by Speakable schema
            in prerender.mjs so AI engines know exactly which element to cite. */}
        {(answerBlock?.answer || post.excerpt) && (
          <div
            className="post-excerpt"
            data-speakable="quick-answer"
            style={{
              background: C.a1card,
              border: `1px solid ${C.a1brd}`,
              borderRadius: 10,
              padding: '14px 20px',
              marginBottom: 16,
              fontSize: 15,
              lineHeight: 1.65,
              color: C.txt,
            }}
          >
            <span className="qa-label" style={{ fontWeight: 700, color: C.a1, marginRight: 6 }}>
              Quick Answer:
            </span>
            {answerBlock?.answer || post.excerpt}
            {answerBlock?.verified && (
              <div style={{ fontSize: 12, color: C.mut, marginTop: 8 }}>
                Last verified:{' '}
                <time dateTime={answerBlock.verified}>
                  {new Date(answerBlock.verified + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
                </time>
              </div>
            )}
          </div>
        )}

        {/* T5 quick-pick CTA: sits OUTSIDE the .post-excerpt div on purpose, so Speakable/AI-cited
            answer text contains no button label. Mirrored in scripts/prerender.mjs. */}
        {quickCta && (
          <div style={{ margin: '-4px 0 16px' }}>
            <a
              href={quickCta.href}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              data-quick-cta="true"
              onClick={(e) =>
                trackAffiliateClick(e, {
                  toolName: deriveToolName(quickCta.href),
                  ctaPosition: 'quick_answer',
                  contentPosition: '0_15',
                  postSlug: post.slug,
                })
              }
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg,#08766E,#0f766e)',
                color: '#fff',
                padding: '10px 16px',
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 14,
                textDecoration: 'none',
              }}
            >
              {quickCta.label}
            </a>
            <div style={{ fontSize: 11, color: C.mut, marginTop: 6 }}>
              Affiliate link: we may earn a commission at no extra cost to you.
            </div>
          </div>
        )}

        {/* Task 6 (GEO/EEAT): Expert opinion blockquote — rendered only when myTake is populated.
            AI engines (Perplexity, ChatGPT, Google AIO) prioritise labelled expert opinions
            when selecting content to cite. The cite attribute links back to the About page
            for author authority. Placed directly after the Quick Answer box so it appears
            above the fold alongside the primary answer signal. */}
        {post.myTake && (
          <blockquote
            cite="/about/"
            style={{
              margin: '0 0 28px',
              padding: '14px 20px',
              background: C.surf,
              border: `1px solid ${C.brdSm}`,
              borderLeft: `3px solid ${C.a1}`,
              borderRadius: '0 10px 10px 0',
            }}
          >
            <p style={{
              fontSize: 15,
              fontStyle: 'italic',
              color: C.txt,
              lineHeight: 1.7,
              margin: '0 0 8px',
            }}>
              &ldquo;{post.myTake}&rdquo;
            </p>
            <footer style={{
              fontSize: 13,
              color: C.mut2,
              fontWeight: 600,
              fontStyle: 'normal',
            }}>
              — {post.author}, AI Nexus
            </footer>
          </blockquote>
        )}

        {/* Table of Contents */}
        {tocItems.length >= 3 && (
          <nav
            aria-label="Table of contents"
            style={{
              background: C.surf,
              border: `1px solid ${C.brd}`,
              borderRadius: 10,
              padding: '14px 20px',
              marginBottom: 28,
              fontSize: 14,
            }}
          >
            <div style={{ fontWeight: 700, color: C.txt, marginBottom: 8, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              In this article
            </div>
            <ol style={{ margin: 0, padding: '0 0 0 18px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {tocItems.map(({ text, id }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    style={{ color: C.a1, textDecoration: 'none', lineHeight: 1.5 }}
                    onClick={e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Article content — part 1: everything up to (and including) the first
            comparison table, if the post has one. */}
        <TokenizedBlogContent html={contentBeforeTable} navigate={navigate} onClick={handleContentClick} onAuxClick={handleContentAuxClick} isDark={isDark} />
        {/* T5 (EEAT-High): Pros/Cons table ─────────────────────────────────────
            Renders only when post.proscons is populated. Two-column green/red card
            layout — boosts scannability and qualifies the post for rich result
            eligibility. Bounce-audit fix: now placed directly after the comparison
            table (the highest-intent moment on the page) instead of always at the
            bottom of the article, where readers who decided early never see it.
            Populate `proscons` in individual blog post .ts files separately. */}
        {post.proscons && (post.proscons.pros.length > 0 || post.proscons.cons.length > 0) && (
          <section style={{ marginTop: 44 }} aria-label="Pros and cons">
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 20, fontWeight: 800,
              color: C.txt, marginBottom: 16,
              letterSpacing: '-0.02em',
            }}>
              Pros &amp; Cons
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 14,
            }}>
              {post.proscons.pros.length > 0 && (
                <div style={{
                  background: 'rgba(16,185,129,.05)',
                  border: '1px solid rgba(16,185,129,.22)',
                  borderTop: '2px solid var(--success-text)',
                  borderRadius: 12,
                  padding: '18px 20px',
                }}>
                  <div style={{
                    fontSize: 12, fontWeight: 700,
                    color: 'var(--success-text)',
                    letterSpacing: '0.07em', textTransform: 'uppercase' as const,
                    marginBottom: 14,
                  }}>
                    ✓ Pros
                  </div>
                  <ul style={{
                    margin: 0, padding: '0 0 0 16px',
                    display: 'flex', flexDirection: 'column' as const, gap: 9,
                  }}>
                    {post.proscons.pros.map((p, i) => (
                      <li key={i} style={{ fontSize: 14, color: C.txt, lineHeight: 1.55 }}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
              {post.proscons.cons.length > 0 && (
                <div style={{
                  background: 'rgba(239,68,68,.05)',
                  border: '1px solid rgba(239,68,68,.2)',
                  borderTop: '2px solid var(--error-text)',
                  borderRadius: 12,
                  padding: '18px 20px',
                }}>
                  <div style={{
                    fontSize: 12, fontWeight: 700,
                    color: 'var(--error-text)',
                    letterSpacing: '0.07em', textTransform: 'uppercase' as const,
                    marginBottom: 14,
                  }}>
                    ✗ Cons
                  </div>
                  <ul style={{
                    margin: 0, padding: '0 0 0 16px',
                    display: 'flex', flexDirection: 'column' as const, gap: 9,
                  }}>
                    {post.proscons.cons.map((c, i) => (
                      <li key={i} style={{ fontSize: 14, color: C.txt, lineHeight: 1.55 }}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Article content — part 2: everything after the comparison table.
            Empty when the post has no table, so this is a no-op for those posts. */}
        {contentAfterTable && (
          <TokenizedBlogContent html={contentAfterTable} navigate={navigate} onClick={handleContentClick} onAuxClick={handleContentAuxClick} isDark={isDark} />
        )}

        {/* T7 (EEAT-Medium): Sources section ──────────────────────────────────
            Renders only when post.outboundCitations is populated. Dofollow links
            to G2, Trustpilot, and official pricing pages address the audit finding
            of zero outbound citations — a key EEAT trust signal for quality raters
            and AI engines. Placed after Pros & Cons, before the newsletter CTA.
            Populate `outboundCitations` in individual blog post .ts files separately. */}
        {post.outboundCitations && post.outboundCitations.length > 0 && (
          <section style={{ marginTop: 44 }} aria-label="Sources">
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 20, fontWeight: 800,
              color: C.txt, marginBottom: 16,
              letterSpacing: '-0.02em',
            }}>
              Sources
            </h2>
            <ul style={{
              margin: 0, padding: '0 0 0 18px',
              display: 'flex', flexDirection: 'column' as const, gap: 8,
            }}>
              {post.outboundCitations.map((c, i) => (
                <li key={i} style={{ fontSize: 14, color: C.mut, lineHeight: 1.6 }}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: C.a1, textDecoration: 'underline', textUnderlineOffset: 2 }}
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* M6: Inline newsletter CTA — ArticleCard renders its own self-contained
            header, so no outer header/background wrapper here (that previously
            duplicated the headline with a mismatched "every Tuesday" claim
            against ArticleCard's own "every Friday" line, and force-centered
            text that wasn't designed for center alignment). */}
        <Suspense fallback={<div style={{ minHeight: 140, margin: '40px 0' }} />}>
          <BeehiivForm variant="article" />
        </Suspense>

        {/* FAQ Section — bounce-audit fix: this used to be immediately preceded by
            a "Readers Also Ask" accordion rendering the exact same post.faqs array,
            which read as a duplicated/glitching section. Kept just this one,
            since it's the block wired to the FAQPage schema in prerender.mjs. */}
        {post.faqs.length > 0 && (
          <section style={{ marginTop: 56 }}>
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 22, fontWeight: 800,
              color: C.txt, marginBottom: 20,
            }}>
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 14 }}>
              {post.faqs.map(({ q, a }, i) => (
                <FAQAccordionItem
                  key={i}
                  q={q}
                  a={a}
                  open={openFaqIdx === i}
                  onToggle={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}
                />
              ))}
            </div>
          </section>
        )}

        {/* ── Related Posts — blog-to-blog cross-links from BLOG_RELATED_POSTS map ──
            Placed before Related Reviews so a reader who isn't ready to click an
            affiliate/tool link yet still has a same-site next step, which also
            gives the session a shot at the GA4 "2+ pageviews = engaged" path. ── */}
        {(() => {
          const relatedPostSlugs = (BLOG_RELATED_POSTS[post.slug] || []).slice(0, 3);
          const relatedPosts = relatedPostSlugs
            .map(slug => BLOG_POSTS_META.find(p => p.slug === slug))
            .filter(Boolean) as typeof BLOG_POSTS_META;
          if (relatedPosts.length === 0) return null;
          return (
            <section style={{ marginTop: 52 }}>
              <h2 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 18, fontWeight: 800,
                color: C.txt, marginBottom: 16,
                letterSpacing: '-0.02em',
              }}>
                Related Posts
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 12,
              }}>
                {relatedPosts.map(p => (
                  <button
                    key={p.slug}
                    onClick={() => navigate(`/blog/${p.slug}/`)}
                    style={{
                      background: C.surf,
                      border: `1px solid ${C.brd}`,
                      borderRadius: 12,
                      padding: '16px 18px',
                      textAlign: 'left' as const,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column' as const,
                      gap: 6,
                      transition: 'border-color .15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = C.a1)}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = C.brd)}
                  >
                    <span style={{
                      fontSize: 13, fontWeight: 700,
                      color: C.txt, fontFamily: "'Inter', sans-serif",
                      lineHeight: 1.35,
                    }}>
                      {p.title}
                    </span>
                    <span style={{
                      fontSize: 12, color: C.a1,
                      fontFamily: "'Inter', sans-serif",
                      marginTop: 2,
                    }}>
                      Read post →
                    </span>
                  </button>
                ))}
              </div>
            </section>
          );
        })()}

        {/* ── W3-T16: Related Reviews — 3 tool cards from BLOG_RELATED_TOOLS map ── */}
        {(() => {
          const relatedSlugs = BLOG_RELATED_TOOLS[post.slug] || [];
          const relatedTools = relatedSlugs
            .map(slug => TOOLS.find(t => t.slug === slug))
            .filter(Boolean) as typeof TOOLS;
          if (relatedTools.length === 0) return null;
          return (
            <section style={{ marginTop: 52 }}>
              <h2 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 18, fontWeight: 800,
                color: C.txt, marginBottom: 16,
                letterSpacing: '-0.02em',
              }}>
                Related Reviews
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 12,
              }}>
                {relatedTools.map(t => (
                  <button
                    key={t.slug}
                    onClick={() => navigate(`/tools/${t.slug}/`)}
                    style={{
                      background: C.surf,
                      border: `1px solid ${C.brd}`,
                      borderRadius: 12,
                      padding: '16px 18px',
                      textAlign: 'left' as const,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column' as const,
                      gap: 6,
                      transition: 'border-color .15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = C.a1)}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = C.brd)}
                  >
                    <span style={{
                      fontSize: 13, fontWeight: 700,
                      color: C.txt, fontFamily: "'Inter', sans-serif",
                    }}>
                      {t.name}
                    </span>
                    <span style={{
                      fontSize: 11, color: C.mut2,
                      fontFamily: "'Inter', sans-serif",
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase' as const,
                    }}>
                      {t.category}
                    </span>
                    <span style={{
                      fontSize: 12, color: C.a1,
                      fontFamily: "'Inter', sans-serif",
                      marginTop: 2,
                    }}>
                      Read review →
                    </span>
                  </button>
                ))}
              </div>
            </section>
          );
        })()}

        {/* Author bio — the full credential card (avatar, title, BOLD line, About
            link) that used to gate the top of every post now lives here instead,
            per the bounce audit: trust should follow a convinced reader, not
            block one who hasn't been answered yet. */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' as const,
          padding: '18px 20px',
          background: C.surf,
          border: `1px solid ${C.brd}`,
          borderRadius: 12,
          marginTop: 52,
        }}>
          <img loading="lazy"
            src="/author-avatar.webp"
            alt={`${post.author} — AI tools reviewer and founder of AI Nexus`}
            width={48} height={48}
            style={{ borderRadius: '50%', flexShrink: 0 }}
          />
          <div style={{ flex: 1, minWidth: 180 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>{post.author}</div>
            <div style={{ fontSize: 12, color: C.mut2 }}>{SITE_CONFIG.authorTitle}</div>
            <div style={{ fontSize: 12, color: C.mut2, marginTop: 2 }}>
              {SITE_CONFIG.authorTitleSecondary}
            </div>
          </div>
          <a
            href="/about/"
            style={{
              fontSize: 12, color: C.a1, textDecoration: 'none',
              padding: '5px 12px', borderRadius: 8,
              background: C.a1card, border: `1px solid ${C.a1brd}`,
              fontWeight: 600, flexShrink: 0,
              display: 'inline-flex', alignItems: 'center', gap: 4,
            }}
          >
            About the reviewer →
          </a>
        </div>

        {/* Back + explore CTA */}
        <div style={{
          marginTop: 56,
          padding: '24px 28px',
          background: C.surf,
          border: `1px solid ${C.brd}`,
          borderRadius: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap' as const,
          gap: 14,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.txt, marginBottom: 4 }}>
              Explore all AI tool reviews
            </div>
            <div style={{ fontSize: 13, color: C.mut2 }}>
              Every tool independently researched by {SITE_CONFIG.authorName}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={() => navigate('/blog')}
              style={{
                fontSize: 13, fontWeight: 600,
                padding: '9px 18px', borderRadius: 9,
                background: C.a1card, border: `1px solid ${C.a1brd}`,
                color: C.a1, cursor: 'pointer',
              }}
            >
              ← More Posts
            </button>
            <button
              onClick={() => navigate('/')}
              style={{
                fontSize: 13, fontWeight: 600,
                padding: '9px 18px', borderRadius: 9,
                background: `linear-gradient(135deg, var(--a1), #0b7a6e)`,
                border: 'none', color: '#fff', cursor: 'pointer',
              }}
            >
              All Tools →
            </button>
          </div>
        </div>

      </article>

      {/* Scoped blog content styles */}
      <style>{`
        .blog-content-light {
          --text-muted: #595959;
        }
        .blog-content-dark {
          --text-muted: #b8c2d1;
        }
        .blog-content h2 {
          font-family: 'Inter', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: var(--txt);
          margin: 36px 0 14px;
          line-height: 1.25;
        }
        .blog-content h3 {
          font-family: 'Inter', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: var(--txt);
          margin: 26px 0 10px;
        }
        .blog-content p {
          margin-bottom: 18px;
          color: var(--txt);
        }
        .blog-content ul, .blog-content ol {
          color: var(--txt);
        }
        .blog-content li {
          margin-bottom: 4px;
        }
        .blog-content strong {
          color: var(--txt);
          font-weight: 700;
        }
        .blog-content table {
          border-radius: 10px;
          overflow: hidden;
        }
        .blog-content th {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
          color: var(--txt);
        }
        .blog-content td {
          color: var(--txt);
        }
      `}</style>

      {/* Footer */}
      <footer style={{
        background: 'var(--footer-bg)',
        padding: '32px 20px',
        textAlign: 'center' as const,
        color: 'rgba(255,255,255,.3)',
        fontSize: 13,
      }}>
        <p>© {new Date().getFullYear()} AI Nexus by {SITE_CONFIG.authorName} ·{' '}
          <span
            onClick={() => navigate('/disclosure')}
            style={{ cursor: 'pointer', textDecoration: 'underline', color: 'rgba(255,255,255,.4)' }}
          >
            Affiliate Disclosure
          </span>
        </p>
      </footer>
    </div>
  );
}
