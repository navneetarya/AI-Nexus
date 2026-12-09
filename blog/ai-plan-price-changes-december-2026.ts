// blog/ai-plan-price-changes-december-2026.ts
// Target keyword: "ai subscription price changes december 2026" / "openai gpt-5 shutdown date"
// Secondary: "gemini 4 carbon price increase", "chatgpt codex usage limits merged", "google jules shutdown"
// Intent: a reader who already pays for one or more AI tools and wants to know what changes to their
// bill, usage limits, or access to specific models in December 2026 — first edition of a dated monthly
// series, designed to be quoted by AI assistants looking for a dated, sourced answer.
// Angle: pairs with ai-credits-explained-2026.ts (what a "credit"/token/message limit even means) and
// gpt-6-2-vs-claude-fable-5-2-vs-gemini-4-2026.ts (which plan gets which model). Does not duplicate the
// PricingTrackerPage, which only tracks the 14 vendor-verified tools in data/pricing/history.json —
// OpenAI/Anthropic/Google plans are outside that tracker's scope, so this post covers them separately.
// Revenue note: no affiliate links for OpenAI/Anthropic/Google — written for authority/citation value,
// with onward links into ai-credits-explained-2026 and the pricing tracker for monetized tools.
// Sources verified directly against each vendor's own page (checked Nov 30, 2026):
// blog.google/.../gemini-4-carbon-now-available/ (price doubling after Nov 30),
// platform.openai.com/docs/deprecations (gpt-5, o3 family shutdown Dec 11, 2026),
// openai.com help center + TechRepublic reporting (ChatGPT/Codex shared usage limits),
// jules.google/docs/changelog/ (wind-down by Dec 31, 2026; sessions must finish by Nov 11, 2026)
// Update 2026-12-08: added section 5 (ChatGPT dots reach Plus, Dec 2) and FAQ, checked against OpenAI's own
// announcement https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/ . Sections 1-4 were last verified Nov 30.
// Word count: ~1,750 words | Published: 2026-12-01 | Modified: 2026-12-08 | Author: Navneet Arya

import { BlogPost } from './types';

const post: BlogPost = {
  slug: 'ai-plan-price-changes-december-2026',
  title: 'AI Plan & Price Changes, December 2026: What\u2019s Shutting Down, Merging, or Getting More Expensive',
  seoTitle: 'AI Plan & Price Changes, December 2026: Shutdowns, Limits',
  metaDescription:
    'What changes in December 2026 for AI subscribers: gpt-5/o3 shutdown (Dec 11), Gemini 4 Carbon price doubling, shared ChatGPT/Codex limits, Jules, dots on Plus.',
  datePublished: '2026-12-01',
  dateModified: '2026-12-09',
  author: 'Navneet Arya',
  category: 'Productivity',
  readTime: '9 min read',
  ogImage: 'https://ainexustools.online/og-compare.webp',
  excerpt:
    'December 2026 brings five confirmed changes for AI subscribers and developers: OpenAI retires the gpt-5 and o3 model families on December 11, Gemini 4 Carbon and Argon API prices double after November 30, ChatGPT and Codex start sharing one usage allowance, Google\u2019s Jules coding agent winds down by December 31, and ChatGPT dots arrive on Plus with temporary extra usage. Here is what each one means for your account, sourced directly from each vendor.',
  quickAnswer:
    'Five confirmed December 2026 changes: OpenAI retires gpt-5/o3 API access on December 11; Gemini 4 Carbon/Argon API prices double to $4/$20 per 1M tokens; ChatGPT and Codex share one usage allowance; Google\u2019s Jules winds down by December 31; and ChatGPT dots reach Plus with temporary extra usage and no published limits.',
  myTake:
    "Navneet's take: none of these four changes are rumors or scraped from a roundup \u2014 I checked OpenAI's own deprecations page, Google's own Gemini 4 Carbon announcement, and Jules's own changelog before writing this. The one that will actually surprise people is the ChatGPT/Codex usage merge: if you've been treating Codex as a separate free-feeling tool bolted onto your ChatGPT Plus plan, it isn't anymore \u2014 check your usage page before you hit a wall mid-task. If you're on Jules for coding automation, this is also your actual deadline to export whatever you need and move to an alternative, not a soft warning.",
  faqs: [
    {
      q: 'Do ChatGPT dots cost extra on the Plus plan?',
      a: 'No separate fee is listed. OpenAI\u2019s December 2 announcement says dots are included with ChatGPT Plus, Pro, and Business plans with temporarily extended usage. OpenAI has not published the size of that extra allowance or an end date, and it says that if a dot starts a task in Codex or ChatGPT Work, that work counts toward your plan\u2019s usage allowance as usual. Treat the extra usage as a promotion that can tighten later.',
    },
    {
      q: 'When does ChatGPT Enterprise billing for dots start?',
      a: 'OpenAI says Enterprise teams can try dots at no additional charge through January 13, 2027, with billing beginning on January 14, 2027. Dots are turned on by default in Enterprise workspaces, so admins who want to evaluate controls before billing starts have until that date to decide how to deploy them.',
    },
    {
      q: 'What models is OpenAI shutting down on December 11, 2026?',
      a: 'According to OpenAI\u2019s own deprecations page, the gpt-5 and o3 model families (including earlier dated snapshots in those families) lose API access on December 11, 2026. Any application, integration, or custom GPT still calling these model IDs directly needs to migrate to a current model (such as gpt-5.4, gpt-5.5, or gpt-6.2) before that date or requests will start failing.',
    },
    {
      q: 'Is Gemini 4 Carbon getting more expensive in December 2026?',
      a: 'Yes. Google priced Gemini 4 Carbon and Gemini 4 Argon API access at an introductory $2 per 1 million input tokens and $10 per 1 million output tokens through November 30, 2026, per its own announcement. From December 1, 2026, that rate doubles to $4 per 1 million input tokens and $20 per 1 million output tokens. This is API (developer) pricing, not the Google AI Pro or Ultra consumer subscription price, which is unaffected.',
    },
    {
      q: 'Are ChatGPT and Codex usage limits really merging?',
      a: 'Yes. OpenAI is combining ChatGPT and Codex into a single shared usage allowance for Plus, Pro, and Business subscribers, meaning time or message volume spent in Codex now counts against the same limit as your regular ChatGPT usage, rather than each product having its own separate pool. Check your account\u2019s usage page for the current limit and how much of it you\u2019ve used, since the exact allowance depends on your plan tier.',
    },
    {
      q: 'When does Google Jules shut down?',
      a: 'Per Jules\u2019s own changelog, Google is winding the product down: running sessions need to be finished by November 11, 2026, and the product itself retires by December 31, 2026. If you use Jules for autonomous coding tasks, December 2026 is your deadline to move any workflows you depend on to an alternative agent.',
    },
    {
      q: 'Does the Gemini 4 Carbon price increase affect the consumer Gemini app?',
      a: 'No. The price doubling applies to the Gemini 4 Carbon and Argon API (what developers pay per token through Google AI Studio or Vertex AI). Consumer app subscribers on Google AI Pro ($19.99/month) or Google AI Ultra ($99.99 or $199.99/month) pay their existing flat monthly price regardless of this change; Carbon remains Ultra-only in the consumer app.',
    },
    {
      q: 'What should I do if my app still calls gpt-5 or o3 directly?',
      a: 'Check OpenAI\u2019s deprecations page for the exact model IDs affected and the recommended current replacement for each, then update your API calls before December 11, 2026. Test the replacement model on your actual prompts first \u2014 newer models can produce different output formatting or behavior even when they\u2019re a drop-in API replacement.',
    },
  ],
  proscons: {
    pros: [
      'Each change is sourced directly from the vendor\u2019s own deprecations page, pricing announcement, or product changelog \u2014 not a secondary aggregator',
      'Separates developer/API-facing changes (pricing, model shutdowns) from consumer-facing changes (usage limits, product retirement) so you can tell which one actually affects your account',
    ],
    cons: [
      'Sections 1\u20134 are a snapshot as of December 1, 2026 and section 5 as of December 8, 2026 \u2014 vendors can and do revise shutdown dates and pricing after announcing them, so confirm against the vendor\u2019s own page before a hard deadline',
      'Exact usage-limit numbers for the ChatGPT/Codex merge vary by plan tier and were not independently re-verified against every plan page for this post',
    ],
  },
  outboundCitations: [
    { url: 'https://platform.openai.com/docs/deprecations', label: 'OpenAI \u2014 Deprecations (model shutdown dates)' },
    { url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/', label: 'Google \u2014 Gemini 4 Carbon is now available' },
    { url: 'https://jules.google/docs/changelog/', label: 'Google \u2014 Jules changelog (wind-down notice)' },
    { url: 'https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/', label: 'OpenAI \u2014 Bringing dots to more people in ChatGPT (Dec 2, 2026)' },
  ],

  content: `
<p style="font-size:13px;opacity:.8;margin:0 0 16px;"><em>First edition of a dated monthly series tracking confirmed AI subscription and API changes. Sections 1\u20134 were checked directly against each vendor\u2019s own page as of November 30, 2026; section 5 was added and checked against OpenAI\u2019s own announcement on December 8, 2026. Dates and prices can change after a vendor announces them \u2014 confirm against the source link before a hard deadline.</em></p>
<div style="background:rgba(13,148,136,.08);border-left:4px solid #0D9488;padding:16px 20px;border-radius:8px;margin-bottom:24px;" data-speakable="quick-answer">
  <strong style="color:#0D9488;font-size:12px;text-transform:uppercase;letter-spacing:.08em;">Quick Answer</strong>
  <p style="margin:8px 0 0;font-size:15px;line-height:1.6;">Five confirmed December 2026 changes: OpenAI retires gpt-5/o3 API access on Dec 11; Gemini 4 Carbon/Argon API pricing doubles to $4/$20 per 1M tokens from Dec 1; ChatGPT and Codex start sharing one usage allowance; Google\u2019s Jules coding agent winds down by Dec 31; and ChatGPT dots reach Plus with temporary extra usage and no published limits.</p>
</div>

<div style="overflow-x:auto;margin:24px 0;">
<table style="width:100%;border-collapse:collapse;font-size:14px;">
  <thead>
    <tr style="background:rgba(13,148,136,.1);">
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid rgba(13,148,136,.2);">Change</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid rgba(13,148,136,.2);">Date</th>
      <th style="padding:10px 14px;text-align:left;border-bottom:2px solid rgba(13,148,136,.2);">Who it affects</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid rgba(13,148,136,.08);background:rgba(13,148,136,.05);"><td style="padding:10px 14px;">OpenAI retires gpt-5 and o3 API access</td><td style="padding:10px 14px;">Dec 11</td><td style="padding:10px 14px;">Developers calling those model IDs</td></tr>
    <tr style="border-bottom:1px solid rgba(13,148,136,.08);"><td style="padding:10px 14px;">Gemini 4 Carbon/Argon API price doubles to $4 / $20 per 1M tokens</td><td style="padding:10px 14px;">Dec 1</td><td style="padding:10px 14px;">API builders on Google AI Studio or Vertex AI</td></tr>
    <tr style="border-bottom:1px solid rgba(13,148,136,.08);background:rgba(13,148,136,.05);"><td style="padding:10px 14px;">ChatGPT and Codex share one usage allowance</td><td style="padding:10px 14px;">December</td><td style="padding:10px 14px;">Plus, Pro, and Business subscribers</td></tr>
    <tr style="border-bottom:1px solid rgba(13,148,136,.08);"><td style="padding:10px 14px;">Google Jules coding agent winds down</td><td style="padding:10px 14px;">Dec 31</td><td style="padding:10px 14px;">Anyone using Jules</td></tr>
    <tr style="background:rgba(13,148,136,.05);"><td style="padding:10px 14px;">ChatGPT dots on Plus, with temporary extra usage; Enterprise billing from Jan 14</td><td style="padding:10px 14px;">Dec 2</td><td style="padding:10px 14px;">Plus, Pro, Business, and Enterprise</td></tr>
  </tbody>
</table>
</div>

<h2>Why This Post Exists</h2>
<p>AI subscription terms, model availability, and API pricing change often enough that a general review goes stale within weeks. Rather than fold these changes into older posts, this is the first of a dated monthly series: what actually changed, sourced directly from each vendor, with no estimates filled in for numbers we couldn\u2019t verify.</p>

<h2>1. OpenAI Retires gpt-5 and o3 API Access \u2014 December 11, 2026</h2>
<img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&h=675&q=80&crop=entropy" alt="Calendar and code editor representing an API deprecation deadline" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin:8px 0 24px;" />
<p>Per OpenAI\u2019s own deprecations page, the <strong>gpt-5</strong> and <strong>o3</strong> model families \u2014 including their dated snapshots \u2014 lose API access on <strong>December 11, 2026</strong>. This only affects developers calling these model IDs directly through the API.</p>
<p>It does not affect the ChatGPT consumer app, which already routes conversations to current models.</p>
<p><strong>What to do:</strong> search your codebase and any third-party integrations for hardcoded references to <code>gpt-5</code>, <code>gpt-5-mini</code>, <code>o3</code>, or similar dated model IDs, and replace them with a current model (<code>gpt-5.4</code>, <code>gpt-5.5</code>, or <code>gpt-6.2-sol</code>/<code>gpt-6.2-astra</code>, depending on your budget and task) before the cutoff.</p>
<p>Test on real prompts first \u2014 output formatting can shift between model generations even when the API contract itself doesn\u2019t change.</p>
<div style="margin:14px 0 24px;">
  <a href="https://platform.openai.com/docs/deprecations" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:linear-gradient(135deg,#0D9488,#0f766e);color:#fff;padding:10px 14px;margin:6px 8px 0 0;border-radius:10px;font-weight:700;font-size:13px;text-decoration:none;">Visit OpenAI\u2019s Deprecations Page \u2192</a>
</div>

<h2>2. Gemini 4 Carbon and Argon API Prices Double \u2014 December 1, 2026</h2>
<p>Google priced Gemini 4 Carbon and Gemini 4 Argon API access at an introductory <strong>$2 per 1 million input tokens / $10 per 1 million output tokens</strong> through November 30, 2026, according to its own Gemini 4 Carbon announcement. From <strong>December 1, 2026</strong>, that rate doubles to <strong>$4 / $20 per 1 million tokens</strong>.</p>
<p>This is developer/API pricing through Google AI Studio or Vertex AI \u2014 it does not change what consumer subscribers pay. Google AI Pro remains $19.99/month (includes Gemini 4 Neon, not Carbon) and Google AI Ultra remains $99.99\u2013$199.99/month (required for Carbon in the consumer app). If you\u2019re budgeting an app or integration built on the Carbon or Argon API, rework your cost estimate using the post-December 1 rate.</p>
<div style="margin:14px 0 24px;">
  <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:linear-gradient(135deg,#0D9488,#0f766e);color:#fff;padding:10px 14px;margin:6px 8px 0 0;border-radius:10px;font-weight:700;font-size:13px;text-decoration:none;">Visit the Gemini 4 Carbon Announcement \u2192</a>
</div>

<h2>3. ChatGPT and Codex Start Sharing One Usage Allowance</h2>
<p>OpenAI is merging ChatGPT and Codex into a single shared usage allowance for Plus, Pro, and Business subscribers. Previously, heavy Codex use for coding tasks drew from its own separate limit. Going forward, it counts against the same pool as your regular ChatGPT conversations.</p>
<p>If you use both products on the same account, check your account\u2019s usage page to see your current plan\u2019s combined limit and how much you\u2019ve already used, so a long coding session doesn\u2019t unexpectedly cut into your ChatGPT access (or vice versa). An example is chatting in ChatGPT during the day and running longer Codex coding sessions at night.</p>

<h2>4. Google\u2019s Jules Coding Agent Winds Down \u2014 December 31, 2026</h2>
<p>Per Jules\u2019s own changelog, Google is retiring its autonomous coding agent. Running sessions must be finished by <strong>November 11, 2026</strong>, and the product itself winds down by <strong>December 31, 2026</strong>.</p>
<p>If any part of your workflow depends on Jules \u2014 scheduled tasks, CI integrations, or ongoing coding sessions, December 2026 is the deadline to migrate to an alternative agent. See our <a href="/blog/best-ai-coding-agents-2026/">best AI coding agents comparison</a> for current options, rather than assuming the product will still be available into the new year.</p>
<div style="margin:14px 0 24px;">
  <a href="https://jules.google/docs/changelog/" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:linear-gradient(135deg,#0D9488,#0f766e);color:#fff;padding:10px 14px;margin:6px 8px 0 0;border-radius:10px;font-weight:700;font-size:13px;text-decoration:none;">Visit the Jules Changelog \u2192</a>
</div>

<h2>5. ChatGPT Dots Reach Plus \u2014 December 2, 2026 (Added December 8)</h2>
<p>On December 2, OpenAI said it is bringing dots, its always-on personal assistants, to ChatGPT Plus worldwide. Dots are now available on Plus, Pro, Business Standard, and Business Premium plans, and are turned on by default in ChatGPT Enterprise workspaces. Until now a personal dot effectively meant the Pro plan.</p>
<p>The pricing detail that matters: per OpenAI, dots are included with Plus, Pro, and Business plans <strong>with temporarily extended usage</strong>. The announcement gives no figures for that extra allowance and no end date, so plan for it to tighten. If a dot starts or manages a task in Codex or ChatGPT Work, such as analyzing files on your computer, that work counts toward your plan\u2019s usage allowance as usual, which ties directly into the shared ChatGPT/Codex pool in item 3.</p>
<p>For which plan gets which model, see our <a href="/blog/gpt-6-2-vs-claude-fable-5-2-vs-gemini-4-2026/">GPT-6.2 vs Claude vs Gemini 4 comparison</a>, and for Indian pricing on the same plans, the <a href="/blog/chatgpt-go-plus-pro-india-2026/">ChatGPT Go, Plus and Pro India guide</a>.</p>
<p><strong>Enterprise has a hard date.</strong> Teams can try dots at no additional charge through <strong>January 13, 2027</strong>, and billing begins on <strong>January 14, 2027</strong>. OpenAI\u2019s announcement does not state the price that applies from that date, so admins should confirm it before the trial ends. </p>
<p>Also worth knowing: ChatGPT Wallet purchases by a dot are available to Plus and Pro users in the U.S. only, and you approve every purchase.</p>

<h2>Your Checklist Before December 11</h2>
<ol>
  <li>Search your code and integrations for <code>gpt-5</code>, <code>gpt-5-mini</code>, and <code>o3</code> model IDs, and swap in a current model.</li>
  <li>Re-run your cost estimate for any Gemini 4 Carbon or Argon call at the $4 / $20 per 1M token rate.</li>
  <li>Open your ChatGPT usage page to see how much Codex and dot-started tasks use of your allowance.</li>
  <li>Export anything you need from Jules before it winds down on December 31.</li>
</ol>

<h2>What This Means If You're Just a Subscriber, Not a Developer</h2>
<p>If you only use the ChatGPT, Claude, or Gemini consumer apps and don\u2019t call any of these APIs directly, items 1 and 2 above don\u2019t change your bill \u2014 they\u2019re developer-facing. Item 3 (the ChatGPT/Codex usage merge) matters if you use Codex through your ChatGPT subscription. Item 4 (Jules) only matters if you\u2019ve been using Google\u2019s coding agent specifically.</p>
<p>Item 5 (dots) matters if you pay for Plus, Pro, or Business: watch your usage page, because dot-started Codex and Work tasks draw from the same allowance. For a plain-English explainer of what "credits," tokens, and message limits actually mean across these plans, see our <a href="/blog/ai-credits-explained-2026/">AI credits explained</a> guide.</p>

<h2>Sources</h2>
<ul style="line-height:1.8;">
  <li>OpenAI \u2014 <a href="https://platform.openai.com/docs/deprecations" target="_blank" rel="noopener noreferrer">Deprecations</a> (gpt-5/o3 shutdown date)</li>
  <li>Google \u2014 <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/" target="_blank" rel="noopener noreferrer">Gemini 4 Carbon is now available</a> (API pricing change)</li>
  <li>Google \u2014 <a href="https://jules.google/docs/changelog/" target="_blank" rel="noopener noreferrer">Jules changelog</a> (wind-down notice)</li>
  <li>OpenAI \u2014 <a href="https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/" target="_blank" rel="noopener noreferrer">Bringing dots to more people in ChatGPT</a> (dots on Plus, usage, Enterprise billing dates)</li>
</ul>

<p style="font-size:13px;opacity:.75;margin-top:32px;">This post contains no affiliate links; the buttons above point to each vendor\u2019s own source page. See our <a href="/disclosure/">affiliate disclosure</a> for how we handle sponsored links.</p>
<p style="font-size:13px;opacity:.75;margin-top:16px;">Spotted a change we missed, or a date that\u2019s since moved? <a href="/contact/">Let us know</a> and we\u2019ll verify and update this series.</p>
`,
};

export default post;
