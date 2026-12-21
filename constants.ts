import { Category, Tool } from './types';

// Trending/most-researched tools — update this list when publishing new reviews
export const TRENDING_SLUGS: string[] = ['cursor', 'lovable', 'headshotpro', 'perplexity', 'gamma', 'replit', 'canva-ai'];

export const SITE_CONFIG = {
  name: "AI Nexus",
  tagline: "The Best AI Tools — Reviewed & Ranked",
  bio: " — I independently research AI tools and share honest, no-BS comparisons. Affiliate links help keep the site completely free.",
  authorName: "Navneet Arya",
  authorTitle: "Independent AI Tools Researcher",
  // T9 (EEAT-Medium): Second author-strip line shown on every blog post —
  // surfaces the BOLD credibility signal to readers/quality raters, not just JSON-LD.
  authorTitleSecondary: "AI Automation & Performance Testing Leader at BOLD",
  authorBio: "AI Automation & Performance Testing Leader at BOLD. Researching AI tools since 2022 across writing, audio, video, design, and productivity — covering features, real user feedback, and pricing in depth. Focused on what actually works for solo creators, freelancers, and small teams worldwide — not enterprise buyers with unlimited budgets.",
  authorExperience: "Researching AI tools since 2022",
  siteUrl: "https://ainexustools.online",
  email: "hello@ainexustools.online",
  twitterUrl: "https://x.com/aryanavneet",
  newsletterNote: "Get notified when new AI tool reviews drop. No spam.",

  // ── Newsletter lead capture ────────────────────────────────────────────
  // Leads are submitted via components/BeehiivForm.tsx (now NotionForm) which
  // posts name + email to the Cloudflare Worker proxy at WORKER_URL.
  // The Worker writes each lead to the "AI Nexus Leads" Notion database.
  // Worker URL is configured directly in components/BeehiivForm.tsx.
};

// ── Affiliate links — all verified & active ───────────────────────────────
// Rytr:       https://rytr.me/?via=navneet-arya          30% recurring
// Podcastle:  https://podcastle.ai/?ref=ymi1ntf           20% recurring
// Ocoya:      https://www.ocoya.com/?via=navneet          30% recurring
// Replit:     https://replit.com/refer/navneetarya1989    referral bonus
// Taskade:    https://www.taskade.com/?via=rlqcxz         30% recurring
// Murf AI:    https://get.murf.ai/ilypoqhxvxsj           (referral link)
// ElevenLabs: https://try.elevenlabs.io/earuakibkmz9     (referral link)

export const TOOLS: Tool[] = [

  // WRITING
  {
    id: 'w1', slug: 'grammarly',
    // Task 4 (AEO/GEO): external entity links — helps AI engines/Knowledge Graph
    // disambiguate "Grammarly" the company vs. the review on this page.
    sameAs: [
      'https://www.wikidata.org/wiki/Q16840770',
      'https://www.crunchbase.com/organization/grammarly',
      'https://www.producthunt.com/products/grammarly',
    ],
    name: 'Grammarly', tagline: 'AI writing assistant used by 40 million people',
    description: 'Grammarly checks grammar, spelling, tone, and clarity across every app you use — from Gmail to Google Docs. The most widely used AI writing tool in the world.',
    reviewBody: 'Grammarly is the most accessible writing tool available. The free plan covers grammar, spelling, and punctuation with limited AI chat. The paid plan, now named Pro (formerly Premium) at $12/month billed annually, adds tone detection, clarity rewrites, plagiarism checking, and writing suggestions. In India, Grammarly\'s plans page lists Plus at ₹392/member/month billed annually (₹1,000 billed monthly). Browser extension works in Gmail, Google Docs, LinkedIn, Twitter, and any text field. For anyone writing professionally or frequently, Grammarly is essential infrastructure. Accuracy is exceptional with rare false positives. Best for professionals, students, freelancers. Not ideal for fiction writers needing unconditional creative control.',
    category: Category.WRITING, affiliateLink: 'https://grammarly.com', // TODO: join Impact.com for proper Grammarly affiliate tracking link
    iconName: 'CheckSquare', color: '#15a672', accentColor: '#0d7a54',
    userBadge: 'Most popular', pricing: 'Free + $12/month (Pro, billed annually)', bestFor: 'Everyone who writes',
    features: ['Grammar & spell check', 'Tone detection', 'Plagiarism checker', 'Works across browsers and desktop apps'],
    pros: ['Works everywhere — browser, Word, Gmail', 'Best free plan in writing tools', 'Very accurate'],
    cons: ['Paid plan needed for full features', 'Can over-correct creative writing'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Grammar, spelling & punctuation fixes · Browser extension · Limited AI chat (100 AI prompts/month on the India plans page) · No credit card required' },
      { tier: 'Pro (formerly Premium)', price: '$12/month billed annually', highlight: 'Full-sentence clarity rewrites · Tone detector · Plagiarism checker · Vocabulary suggestions · Team features previously sold as Business' },
      { tier: 'Plus (India)', price: '₹392/member/month billed annually (₹1,000 monthly)', highlight: 'Plagiarism and AI-text detection · 2,000 AI prompts · Listed on the India plans page' },
    ],
    setupSteps: [
      'Go to grammarly.com and click "Get Grammarly — It\'s Free". Sign up with Google or email — no credit card required for the free plan.',
      'Install the browser extension (Chrome/Firefox/Safari/Edge). Grammarly immediately activates across Gmail, Google Docs, LinkedIn, Twitter, and any text field in your browser.',
      'Open the Grammarly Editor at app.grammarly.com and explore Writing Goals: set your audience (general/expert), formality (informal/formal), domain (academic/business/creative), and intent (inform/describe/convince). These settings change how Grammarly interprets your writing style.',
      'For Microsoft Word or Google Docs users: install the Grammarly desktop app (Windows/Mac) to get full inline editing support. The desktop app version is more stable for long documents than the browser extension.',
    ],
    dailyUseCases: [
      'Drafting client proposals and emails — Grammarly\'s tone detector flags passive-aggressive or overly formal phrasing before the client reads it. The difference in response rates from "Please find attached the report you requested" vs "Here\'s the report — let me know if you need anything else" is measurable.',
      'Proofreading blog posts before publishing — rather than re-reading the same piece 3 times, running it through Grammarly catches the comma splices, repeated words, and dangling modifiers that manual reading misses after you\'ve been staring at the same text for an hour.',
      'Writing LinkedIn content — the Engagement feedback in Premium tells you whether a post is likely to generate comments or just passive likes, based on structure and word choice. It\'s specific enough to be actionable, not just generic.',
      'Academic writing (for students) — Grammarly\'s citation suggestions and plagiarism checker cover the two most common problems: accidental paraphrasing that\'s too close to the source, and missing citations for statistics that are easy to forget to attribute.',
      'Code documentation and README files — developers often write technically accurate but incomprehensible documentation. Grammarly\'s "clarify language" suggestions for Markdown files in the editor are surprisingly useful for making technical specs readable to non-engineers.',
    ],
    notForYou: 'Grammarly is not the right tool if your primary need is content generation (generating first drafts from a topic brief — Rytr or Writesonic do that), paraphrasing and rewriting existing text heavily (QuillBot\'s 7 paraphrase modes are built for this, Grammarly has one rewrite mode), or deep stylistic analysis for fiction writing (ProWritingAid\'s 25+ style reports go far deeper into pacing, dialogue, and narrative flow). Grammarly also occasionally over-corrects intentional stylistic choices — if your writing voice depends on fragments, em-dashes, or unconventional sentence structures, Premium suggestions will feel like interference rather than help. For those cases, using Grammarly on a sentence-by-sentence basis rather than in always-on mode works better.',
    titleTemplate: 'Grammarly Review 2026: Is Pro Worth $12/Month? | AI Nexus',
    metaDescription: 'Grammarly Pro (formerly Premium) costs $12/month billed annually — is it worth it in 2026? Tone detection, plagiarism checks, and free-plan limits reviewed.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 4.3, count: 7842, url: 'https://www.trustpilot.com/review/www.grammarly.com' },
      g2: { rating: 4.7, count: 6312 },
      reddit: 'Positive — r/writing, r/productivity, r/GrammarlyAI',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free forever',
      paid: '₹392/member/month Plus (billed annually); ₹1,000 billed monthly',
      note: 'Per Grammarly\'s India plans page. Payment methods are not listed on that page.',
    },
    reviewType: 'deep-research',
    updateLog: [
      { date: 'December 2026', note: 'Plan names and prices re-checked against Grammarly\'s plans pages on 21 December 2026: Premium is now Pro ($12/month billed annually) and the separate Business tier is folded into it; India shows Plus at ₹392/member/month billed annually. Unverified "500+ apps" and "no word limit" claims removed.' },
      { date: 'May 2026', note: 'Pricing verified at $12/mo (annual). Business plan confirmed at $15/user/mo. Trustpilot score updated to 4.3 (7,842 reviews).' },
    ],
  },
  {
    id: 'w2', slug: 'writesonic',
    name: 'Writesonic', tagline: 'AI Search Visibility Platform (formerly an AI writing tool)',
    description: 'Writesonic now positions itself as an AI Search Visibility Platform that tracks brand visibility across AI platforms, alongside content creation. Earlier versions of this page described it as a blog, ad-copy and Chatsonic writing tool.',
    category: Category.WRITING, affiliateLink: 'https://writesonic.com?via=ainexus',
    iconName: 'FileText', color: '#a855f7', accentColor: '#7c3aed',
    userBadge: '7-day free trial', pricing: 'From $79/month billed annually (7-day trial)', bestFor: 'Marketers tracking AI-search visibility',
    features: ['AI search visibility tracking', 'AI content creation', 'SEO tools', 'Enterprise plan'],
    pros: ['Focused on AI-search visibility', 'Free 7-day trial', 'Built-in SEO tools'],
    cons: ['No free plan on the current pricing page', 'Higher entry price than before'],
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 4.4, count: 1243, url: 'https://www.trustpilot.com/review/writesonic.com' },
      g2: { rating: 4.7, count: 1836 },
      reddit: 'Positive — r/Blogging, r/SEO, r/freelanceWriters',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'No free plan; 7-day free trial',
      paid: 'Essentials from $79/month billed annually (billed in USD)',
      note: 'No INR price listed; an international card is likely needed.',
    },
    reviewType: 'deep-research',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against writesonic.com/pricing on 21 December 2026: the product is now the Writesonic AI Search Visibility Platform with Essentials $79, Pro $199 and Scale $399 per month (billed annually), Enterprise custom, and a 7-day free trial; no free plan is shown. Earlier $16/month and 10,000-word free-plan claims removed.' },
      { date: 'May 2026', note: 'Free plan updated: 10K words/month (changed from previous 2,500). Chatsonic real-time search feature confirmed in the published product documentation.' },
    ],
  },
  {
    id: 'w3', slug: 'rytr',
    name: 'Rytr', tagline: 'Relationship assistant for email and chat (formerly an AI writing tool)',
    description: 'Rytr is now a relationship/CRM-style assistant that remembers clients and conversations across Gmail, Outlook and Slack, with a browser extension for Gmail, Slack and LinkedIn. Note: Rytr was previously a template-based AI writing tool; the writing-template features described in older reviews are not on the current pricing page.',
    category: Category.WRITING, affiliateLink: 'https://rytr.me/?via=navneet-arya',
    iconName: 'Type', color: '#f97316', accentColor: '#ea580c',
    userBadge: 'Free plan ✓', pricing: 'Free + from $19/month', bestFor: 'Professionals managing client conversations',
    features: ['Relationship memory across Gmail, Outlook, Slack', 'Browser extension', 'Daily briefing', 'Person research'],
    pros: ['Free plan available', 'Connects email and chat context', 'Simple pricing'],
    cons: ['No longer a writing-template tool', 'Free plan is small (25 active relationships)'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '1 connected source · 25 active relationships · 25 Engage actions/month · 3 person research runs · Daily briefing' },
      { tier: 'Personal', price: '$19/month', highlight: 'Higher limits than Free (20% off when billed yearly)' },
      { tier: 'Pro', price: '$49/month', highlight: 'Highest individual limits (20% off when billed yearly)' },
    ],
    setupSteps: [
      'Sign up at rytr.me and connect a source such as Gmail, Outlook or Slack.',
      'Install the browser extension for Gmail, Slack or LinkedIn.',
      'Review the daily briefing and relationship list the assistant builds from your connected conversations.',
    ],
    dailyUseCases: [
      'Reviewing a daily briefing of conversations that need a reply.',
      'Looking up past context on a client before a call.',
      'Running person research before a first outreach message.',
    ],
    notForYou: 'Rytr is no longer the right tool if you want template-based AI writing (blog outlines, ad copy, product descriptions) as older reviews described; it is now positioned as a relationship assistant. If long-form content is your main output, look at tools such as Writesonic or Frase. Check rytr.me before buying, since the product has changed substantially.',
    titleTemplate: 'Rytr Review 2026 — Now a Relationship Assistant: Pricing | AI Nexus',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 4.6, count: 312, url: 'https://www.trustpilot.com/review/rytr.me' },
      g2: { rating: 4.7, count: 841 },
      reddit: 'Positive — r/Blogging, r/freelanceWriters (older writing-tool reviews)',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free plan available',
      paid: 'Personal $19/month (billed in USD)',
      note: 'No INR price is listed on the pricing page; an international card is likely needed.',
    },
    reviewType: 'deep-research',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against rytr.me pricing on 21 December 2026: Rytr is now a relationship/CRM-style assistant with Free, Personal $19 and Pro $49 plans (20% off yearly). The earlier Saver $9 / Unlimited $29 writing-tool plans, character limits and plagiarism-checker claims were removed.' },
      { date: 'May 2026', note: 'Free plan confirmed: 10K characters/month. Saver plan at $9/mo verified. Published documentation lists 20+ tone options.' },
    ],
  },
  {
    id: 'w4', slug: 'quillbot',
    name: 'Quillbot', tagline: 'Paraphrase, summarise & improve your writing instantly',
    description: 'Quillbot is the best AI paraphrasing and summarising tool. Rewrite sentences, summarise long articles, check grammar, and detect plagiarism — all in one platform.',
    category: Category.WRITING, affiliateLink: 'https://quillbot.com?via=ainexus',
    iconName: 'Wand2', color: '#4ade80', accentColor: '#16a34a',
    userBadge: 'Free plan ✓', pricing: 'Free + $9.95/month', bestFor: 'Students & researchers',
    features: ['7 paraphrasing modes', 'Summariser tool', 'Grammar checker', 'Citation generator'],
    pros: ['Excellent free tier', 'Best paraphrasing quality', 'Very easy to use'],
    cons: ['Not for original content creation', 'Premium needed for all modes'],
    lastVerifiedISO: '2026-05-15',
    titleTemplate: 'QuillBot Review 2026 — Is the Free Paraphrasing Tool Legit? | AI Nexus',
    researchSources: {
      trustpilot: { rating: 4.5, count: 1243, url: 'https://www.trustpilot.com/review/quillbot.com' },
      g2: { rating: 4.3, count: 176 },
      reddit: 'Positive — r/StudentLoans, r/college, r/GradSchool',
      lastVerified: '2026-05-13',
    },
    reviewType: 'deep-research',
  },
  {
    id: 'w5', slug: 'frase',
    name: 'Frase.io', tagline: 'Research, write & optimise SEO content in minutes',
    description: 'Frase helps you create SEO-optimised content fast. Research top-ranking pages, generate AI content briefs, and write articles that rank — all in one workflow.',
    category: Category.WRITING, affiliateLink: 'https://www.frase.io/pricing/?via=navneet66',
    iconName: 'Search', color: '#2dd4bf', accentColor: '#0d9488',
    userBadge: 'SEO pick', pricing: 'From $55/month billed yearly (7-day trial)', bestFor: 'SEO writers & bloggers',
    features: ['SERP analysis', 'AI content briefs', 'Topic scoring', 'AI writer', 'AI-search visibility tracking'],
    pros: ['Best SEO content workflow', 'Huge time saver', 'Accurate SERP data'],
    cons: ['Not for non-SEO writing', 'Per-plan limits on AI-researched articles and site-audit pages', 'No free plan'],
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 4.3, count: 186, url: 'https://www.trustpilot.com/review/frase.io' },
      g2: { rating: 4.8, count: 412 },
      reddit: 'Positive — r/SEO, r/Blogging, r/content_marketing',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against Frase\'s pricing page on 21 December 2026: Starter $55, Professional $127 and Scale $359 per month billed yearly ($69/$159/$449 monthly), Enterprise custom, 7-day free trial with no free plan. The earlier "from $15/month" figure was removed.' },
    ],
  },

  // IMAGE
  {
    id: 'i1', slug: 'leonardo-ai',
    name: 'Leonardo.ai', tagline: 'Production-quality AI image generation for creators',
    description: 'Leonardo.ai creates stunning AI images with exceptional creative control. Train custom models, generate consistent characters, and produce game-ready visual assets.',
    category: Category.IMAGE, affiliateLink: 'https://leonardo.ai?via=ainexus',
    iconName: 'Wand2', color: '#c084fc', accentColor: '#9333ea',
    userBadge: 'Free plan ✓', pricing: 'Free + from $12/month', bestFor: 'Creators & game developers',
    features: ['Custom model training', 'Real-time canvas', 'Motion generation', '150 free credits/day'],
    pros: ['Most creative control of any image tool', 'Very generous free plan', 'Active creator community'],
    cons: ['Steep learning curve for beginners', 'Complex interface'],
    lastVerifiedISO: '2026-05-15',
    researchSources: {
      trustpilot: { rating: 3.8, count: 524, url: 'https://www.trustpilot.com/review/leonardo.ai' },
      g2: { rating: 4.5, count: 83 },
      reddit: 'Positive — r/StableDiffusion, r/AIArt, r/GameDev',
      lastVerified: '2026-05-13',
    },
    reviewType: 'research-based',
  },
  {
    id: 'i2', slug: 'photoroom',
    name: 'PhotoRoom', tagline: 'AI product photography used by 150 million people',
    description: 'PhotoRoom removes backgrounds and creates professional product photos in seconds. The go-to tool for e-commerce sellers, marketers, and social media creators.',
    category: Category.IMAGE, affiliateLink: 'https://photoroom.com?via=ainexus',
    iconName: 'Crop', color: '#818cf8', accentColor: '#6366f1',
    userBadge: 'Background removal', pricing: 'From $7.50/month billed yearly (Pro)', bestFor: 'E-commerce sellers & creators',
    features: ['Background removal', 'AI background generation', 'Batch editing', 'Brand kits'],
    pros: ['Best background removal available', 'Super fast', 'Works on mobile too'],
    cons: ['Limited to photo editing', 'Watermark on free exports (free plan not confirmed on the current pricing page)'],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against PhotoRoom\'s pricing page on 21 December 2026: Pro from $7.50/month billed yearly (8,000 AI credits, 1,000 exports), Max $20.99, Ultra $82.50, plus Enterprise. The earlier $9.99/month figure was removed; a free plan could not be confirmed on that page.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.6, count: 2891, url: 'https://www.trustpilot.com/review/www.photoroom.com' },
      g2: { rating: 4.7, count: 94 },
      reddit: 'Positive — r/ecommerce, r/Flipping, r/AmazonSeller',
      lastVerified: '2026-05-13',
    },
    reviewType: 'research-based',
  },
  {
    id: 'i3', slug: 'looka',
    name: 'Looka', tagline: 'Design your brand logo with AI in minutes',
    description: 'Looka uses AI to generate professional logos and complete brand identities. Answer a few questions, get hundreds of logo options, and own your brand kit outright.',
    category: Category.IMAGE, affiliateLink: 'https://looka.com?via=ainexus',
    iconName: 'PenTool', color: '#3b82f6', accentColor: '#2563eb',
    userBadge: 'One-time price', pricing: 'From $35 one-time (Basic Logo Package)', bestFor: 'Startups & small businesses',
    features: ['AI logo generation', 'Brand Kit subscription', 'Business card design (Brand Kit)', 'Social media assets (Brand Kit)'],
    pros: ['Professional quality instantly', 'Huge variety of styles', 'One-time logo packages — no subscription needed for the logo file'],
    cons: ['Less unique than custom design', 'Editing limited after purchase', 'Brand Kit extras are an annual subscription'],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against Looka\'s pricing page on 21 December 2026: Basic Logo Package $35 one-time, Premium Logo Package $72 one-time, Brand Kit Subscription $96/year and Brand Kit Web $129/year. Older third-party sources quote $20 and $65; those figures were removed.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.4, count: 1187, url: 'https://www.trustpilot.com/review/looka.com' },
      g2: { rating: 4.2, count: 156 },
      reddit: 'Mixed — r/Entrepreneur, r/smallbusiness, r/startups',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },

  // YouCam Online Editor — mirrors the matching entry in scripts/prerender.mjs TOOLS.
  // Page created Oct 13 2026 from the vendor's official site only. No plan prices are quoted (unconfirmed).
  {
    id: 'i7', slug: 'youcam',
    name: 'YouCam Online Editor', tagline: 'Browser-based AI photo editor with a 4K enhancer, object remover and photo repair',
    description: 'YouCam Online Editor, from Perfect Corp, is an AI photo editor that runs in the browser with no download. It covers photo enhancing and upscaling, object removal, background removal and change, old-photo repair, face retouching, AI lighting, colorizing, image extending and an AI headshot generator. Video tools and an AI agent that edits by chat sit in the same account.',
    category: Category.IMAGE, affiliateLink: 'https://perfectmobilecorp.pxf.io/bkeBPm?utm_source=youcam&utm_medium=affiliate',
    iconName: 'Image', color: '#38bdf8', accentColor: '#0284c7',
    pricing: 'Free to start (5 credits for new users) + credit-based plans', bestFor: 'Casual and social creators who want quick AI photo fixes and upscaling in a browser',
    ctaText: 'Try YouCam Free',
    features: ['Photo Enhancer that upscales to 4K, up to 50 photos at once', 'Object Remover, plus background removal and change', 'Photo Repair and Colorize for old photos', 'Face Retouch, Face Reshape and AI Lighting', 'Image Extender and an AI Headshot Generator', 'Video tools and an AI agent for editing by chat'],
    pros: [
      'Runs in the browser, so there is nothing to download or install',
      'One account covers enhancing, object removal, background changes, photo repair, retouching and headshots',
      'Batch enhancing of up to 50 photos at once',
      'New users get 5 free credits with no credit card needed',
    ],
    cons: [
      'Advanced tools run on credits, so the real cost depends on how much you edit',
      'No current official plan table could be confirmed, and third-party listings disagree on price',
      'The free start is small: 5 credits for new users',
      'It is a browser editor, not a plug-in for Photoshop or Lightroom',
    ],
    notForYou: 'Professional photographers who retouch inside Photoshop, Lightroom, Capture One or Affinity Photo and want plug-in tools; Retouch4me is built for that workflow. Also skip it if you need a fixed, published monthly price before you sign up.',
    lastVerifiedISO: '2026-10-13',
    researchSources: {
      lastVerified: '2026-10-13',
    },
    pricingBreakdown: [
      { tier: 'Free start', price: '5 credits for new users', highlight: 'No credit card needed · advanced tools consume credits' },
      { tier: 'Credits (à la carte)', price: 'Check pricing page', highlight: 'Buy credits individually for the advanced tools you use' },
      { tier: 'Membership', price: 'Check pricing page', highlight: 'Credit-based membership · third-party listings disagree on the monthly price, so confirm the current plan table' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from YouCam Online Editor\'s official site. No first-hand testing is claimed. Current plan prices were not confirmed, so none are quoted.' },
    ],
    reviewType: 'research-based',
  },
  // Spaceship — page created Oct 16 2026 from the vendor's official pages. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'mk2', slug: 'spaceship',
    name: 'Spaceship', tagline: 'Low-cost domain registrar with free privacy, plus hosting and business email in one account',
    description: "Spaceship is a domain registrar that also sells hosting, business email and an AI site builder. Its domains page lists .com at $8.88 for the first year, $9.98 to renew and $9.48 to transfer, plus a $0.20 ICANN fee, and domain privacy is free on eligible domains. The same account covers shared hosting, managed WordPress, VPS, Spacemail business email and Alf Website Studio.",
    category: Category.MARKETING, affiliateLink: 'https://spaceship.sjv.io/X49n7b?u=https%3A%2F%2Fwww.spaceship.com%2F&utm_source=spaceship&utm_medium=affiliate',
    iconName: 'Globe', color: '#6366f1', accentColor: '#4338ca',
    pricing: '.com from $8.88 first year, $9.98 renewal (+$0.20 ICANN fee)', bestFor: 'Owners who want a low, transparent .com price and free privacy, with hosting and email under one account',
    ctaText: 'Search a Domain at Spaceship',
    features: [".com listed at $8.88 for year one, $9.98 to renew and $9.48 to transfer", "Free domain privacy on eligible registrations and transfers", "Shared hosting, EasyWP managed WordPress, VPS and CDN in the same account", "Spacemail business email with a 30-day free trial", "Alf Website Studio, an AI site builder, from the same company", "A published refund policy that lists the rules for domains, hosting and email"],
    pros: [
      "The .com renewal price is close to the first-year price, so there is no large jump after year one",
      "Domain privacy is free on eligible domains",
      "Domains, hosting, business email and an AI site builder sit in one account",
      "Refund rules are published in a plain-language policy rather than buried in terms",
    ],
    cons: [
      "Domain registrations are generally non-refundable; a refund within 5 days is at Spaceship's discretion, and promotional purchases are not eligible",
      "Some extensions cost far more than .com: a third-party tracker lists .ai at $79.98 a year and .io renewing at $51.75",
      "Support is by email and chat; a third-party review says there is no phone line",
      "A Spacemail subscription covers one domain and cannot be used with subdomains",
    ],
    notForYou: "Buyers who want phone support or prices in rupees; BigRock is the India-focused option. Also skip it if you need an .ai or .io domain on a tight budget, since both cost well above .com, or if you want a guaranteed refund window on a new domain.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: ".com registration", price: "$8.88 first year", highlight: "List price $9.66 · plus $0.20 ICANN fee · promotional purchases are not refund-eligible" },
      { tier: ".com renewal", price: "$9.98 per year", highlight: "Plus $0.20 ICANN fee · renewals are generally non-refundable" },
      { tier: ".com transfer", price: "$9.48", highlight: "List price $9.98 · free privacy on eligible transfers · failed transfers are refunded automatically" },
      { tier: "Spacemail Pro", price: "$18.88 for 2 years", highlight: "1 mailbox, 5 GB · 30-day free trial · Business and Advanced tiers cost more" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from Spaceship's official domains, Spacemail and refund-policy pages. No first-hand testing is claimed. Prices are the figures shown on those pages in October 2026; they change often, so confirm the checkout total." },
    ],
    reviewType: 'research-based',
  },

  // BigRock — page created Oct 16 2026 from the vendor's official pages. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'mk3', slug: 'bigrock',
    name: 'BigRock', tagline: 'India-focused domain registrar and web host with rupee pricing',
    description: "BigRock is an ICANN-accredited domain registrar and web host aimed at Indian buyers, with prices shown in rupees. It sells domains, shared, WordPress, reseller and VPS hosting, dedicated servers, business email, SSL certificates and a website builder. Its headline offer is a .com or .in for ₹1 in the first year, but only on a three-year registration.",
    category: Category.MARKETING, affiliateLink: 'https://bigrock-in.sjv.io/3krA0M?utm_source=bigrock&utm_medium=affiliate',
    iconName: 'Globe', color: '#f97316', accentColor: '#c2410c',
    pricing: '.com or .in ₹1 first year on a 3-year term, then ₹1,405 (.com) or ₹899 (.in) a year', bestFor: 'India-based site owners who want rupee pricing with domains and hosting in one account, and who will commit to a three-year term',
    ctaText: 'Check BigRock Domain Prices',
    features: ["Rupee pricing for domains and hosting", ".com and .in at ₹1 for year one on a three-year registration", "Shared hosting from ₹69 a month with free Let's Encrypt SSL and daily backups", "Two Titan email accounts, domain forwarding and domain theft protection with eligible domains", "WordPress, reseller, VPS and dedicated hosting, plus Google Workspace and SSL certificates", "24/7 live chat support, with phone lines for support and sales"],
    pros: [
      "Prices are shown in rupees, so Indian buyers do not have to convert dollars",
      "The ₹1 first-year .com and .in offer makes the first bill very small",
      "Domains, hosting, email and SSL are all sold in one place",
      "A 30-day money-back guarantee covers shared, reseller, self-managed VPS and business hosting",
    ],
    cons: [
      "The ₹1 price needs a three-year registration; the three-year total is ₹2,811 for .com and ₹1,799 for .in",
      "Renewal is far above the ₹1 first year: ₹1,405 a year on the three-year .com offer and ₹899 on .in",
      "WHOIS privacy is not free: Domain Protect+ is a separate add-on, and without it contact details appear in WHOIS",
      "The money-back guarantee does not list domains, and it excludes 1-month purchases",
      "Figures differ between pages: the regular .in first-year price is ₹549 in one table and ₹579 in the FAQ, and VPS shows ₹289 or ₹329 a month",
    ],
    notForYou: "Buyers outside India who want dollar pricing, and anyone who wants domain privacy included at no cost or a refund window on a domain. Spaceship includes privacy free on eligible domains and is the simpler pick for a one-year .com.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: ".com, 3-year offer", price: "₹1 year one, then ₹1,405 a year", highlight: "Regular first-year price ₹749 · standard renewal ₹1,479 · three-year total ₹2,811" },
      { tier: ".in, 3-year offer", price: "₹1 year one, then ₹899 a year", highlight: "Regular first-year price ₹549 (the FAQ says ₹579) · three-year total ₹1,799" },
      { tier: ".ai", price: "₹4,699 first year", highlight: "Two-year purchase required" },
      { tier: "Shared hosting", price: "From ₹69/month", highlight: "Free Let's Encrypt SSL and daily backups · 30-day money-back guarantee · term and renewal price not confirmed" },
    ],
    indiaPricing: { free: "No free plan; ₹1 first-year .com and .in offer on a 3-year term", paid: ".in ₹899/year; .com ₹1,405/year on the 3-year offer", note: "Prices are shown in rupees. Payment methods were not listed on the pages we checked, so confirm them and the final total, including any taxes, at checkout." },
    updateLog: [
      { date: 'October 2026', note: "Page created from BigRock's official homepage, domain and .com/.in offer pages. No first-hand testing is claimed. Prices are the figures shown in October 2026; the ₹1 offer is described as limited-time and some pages disagree on regular prices, so confirm at checkout." },
    ],
    reviewType: 'research-based',
  },
  // SITE123 - page created Oct 16 2026 from vendor pages and third-party reviews. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'd10', slug: 'site123',
    name: "SITE123", tagline: "Drag-and-drop website builder with a free plan and 24/7 live support",
    description: "SITE123 is a drag-and-drop website builder for beginners, not an AI site generator. Its pricing page lists a Free plan (250 MB storage, 250 MB bandwidth, SITE123 subdomain) and paid Premium plans that add a custom domain, more storage and bandwidth, removal of the SITE123 floating tag and store features. It states a 14-day money-back guarantee on Premium plans.",
    category: Category.DESIGN, affiliateLink: 'https://site123ltd.sjv.io/enPqkZ?utm_source=site123&utm_medium=affiliate',
    iconName: 'Layout', color: '#0ea5e9', accentColor: '#0369a1',
    pricing: "Free plan; paid plans vary by term (Basic read at about $10.80/month in one May 2026 snapshot)", bestFor: "Beginners who want a simple, non-AI site builder with a permanent free plan and live support",
    ctaText: "Start Free at SITE123",
    features: ["Free plan with 250 MB storage and 250 MB bandwidth on a SITE123 subdomain", "Paid plans add a custom domain, more storage and bandwidth, and store features", "Free domain for the first year on paid annual plans, per third-party reviews", "Free SSL certificate on every plan, per a third-party review", "14-day money-back guarantee stated on Premium plans", "Live support that third-party reviews say is open to free-plan users too"],
    pros: [
      "The free plan has no time limit, so you can build and judge the editor before paying",
      "Support is described as 24/7 live chat, including for free users",
      "A custom domain, SSL and store features are available without a separate hosting purchase",
      "The editor is built for non-technical users and does not ask you to write code",
    ],
    cons: [
      "Pricing is hard to read: the public page shows Free and Premium, and reviewers say the other plans only appear after you create an account",
      "Prices differ widely by term and by source, so the figure you pay depends on the length you commit to",
      "The SITE123 floating tag and footer ads stay on lower plans, and removing all of them needs a higher paid plan",
      "Store limits scale by plan: one review lists 100 orders a month on Professional, 500 on Gold and unlimited on Platinum",
      "It is a template builder with limited design freedom, and it does not generate sites with AI",
    ],
    notForYou: "People who want an AI builder that drafts the site from a prompt (look at Alf Website Studio or Wegic), anyone who needs full design control or code export, and larger online stores that would hit the order limits on lower plans.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: "Free", price: "$0", highlight: "250 MB storage and 250 MB bandwidth, SITE123 subdomain, no time limit" },
      { tier: "Premium (entry tier)", price: "About $10.80/month for Basic", highlight: "One May 2026 reading of the pricing page: free domain for a year, 3 GB storage and bandwidth, floating tag removed, store included" },
      { tier: "Higher tiers", price: "Advanced, Professional, Gold, Platinum", highlight: "Prices vary by term and by source; one reviewer lists Basic from $19 a month on a 3-month term to $5 on a 120-month term, so confirm at checkout" },
      { tier: "Order limits", price: "Professional 100, Gold 500, Platinum unlimited", highlight: "Monthly store orders per plan, as listed in one third-party review" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from SITE123's pricing page as read in a May 2026 snapshot, plus several third-party reviews. No first-hand testing is claimed. Reviewers disagree on paid-plan prices and tier names, so no plan price is quoted as fixed; confirm the total at checkout." },
    ],
    reviewType: 'research-based',
  },
  // Network Solutions - page created Oct 16 2026 from vendor pages and third-party reviews. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'mk5', slug: 'network-solutions',
    name: "Network Solutions", tagline: "Long-established domain registrar and web host with a large gap between first-year and renewal prices",
    description: "Network Solutions is a long-established domain registrar and web host that also sells website builders, business email and SSL certificates. A price tracker read on 26 May 2026 lists a .com at $9.59 for the first year and $32.99 to renew, and third-party reviews put the .com renewal between about $29 and $38, so the renewal bill is the number to plan around. Domain privacy is a paid add-on.",
    category: Category.MARKETING, affiliateLink: 'https://network-solutions.7eer.net/yZQg63?utm_source=network-solutions&utm_medium=affiliate',
    iconName: 'Globe', color: '#2563eb', accentColor: '#1d4ed8',
    pricing: ".com $9.59 first year, $32.99 renewal (tracker, 26 May 2026); privacy is extra", bestFor: "Owners who value an established brand and one account for domains, hosting, email and SSL, and who accept a high renewal price",
    ctaText: "Check Network Solutions Prices",
    features: ["Domain registration, transfers and DNS management", "Hosting, website builder, business email and SSL certificates from the same company", "Domain privacy and protection offered as paid add-ons", "Transfer locks and other domain-security options, per a third-party review", "A third-party review lists registrations of up to 100 years", "A Buyer's Club pre-registration program with a 10% discount, per a third-party listing"],
    pros: [
      "One established provider for domains, hosting, email, SSL and a site builder",
      "First-year .com offers can be low: a tracker read $9.59 in May 2026",
      "Domain-security options such as transfer locks and paid privacy are available",
      "Long registration terms are available, according to a third-party review",
    ],
    cons: [
      "The .com renewal is more than three times the tracker's first-year price: $32.99 against $9.59",
      "Reviews put the .com renewal between about $29 and $38 depending on the date, so the figure keeps moving",
      "WHOIS privacy is a paid add-on, while several rivals include it at no charge",
      "Users report having to decline optional extras during checkout",
      "The tracker data on this page is older than the figures for the other registrars we compare",
    ],
    notForYou: "Price-sensitive buyers, anyone who wants free domain privacy, and owners who plan to keep a domain for years, since the renewal price compounds. Spaceship lists a much lower .com renewal with free privacy on eligible domains, and BigRock is the rupee-priced option for India.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: ".com registration", price: "$9.59 first year (tracker)", highlight: "Regular first-year price shown as $11.99 on the same tracker, read on 26 May 2026; other reviews quote $20 to $25" },
      { tier: ".com renewal", price: "$32.99 per year (tracker)", highlight: "Other sources list $28.99 on the vendor's pricing page and $37.99 in reviews, so confirm the renewal price before buying" },
      { tier: ".com transfer", price: "$10.99 (tracker)", highlight: "Tracker figure from 26 May 2026; confirm at checkout" },
      { tier: "Domain privacy", price: "Paid add-on", highlight: "Price not confirmed; several rivals include privacy free" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from a May 2026 price-tracker snapshot, the vendor's site listing and several third-party reviews. No first-hand testing is claimed. Prices differ between sources and move often, so confirm the registration and renewal totals at checkout." },
    ],
    reviewType: 'research-based',
  },
  // Domain.com, SSLs.com and WordPress.com/Pressable — added Oct 2026 from official pages and existing blog research.
  {
    id: 'mk6', slug: 'domain-com',
    name: 'Domain.com', tagline: 'Domain registration, hosting and website tools for small businesses',
    description: 'Domain.com is a domain registrar and web-presence provider offering domain registration, hosting, SSL certificates, email and website-building products. Existing price research lists .com at $5.00 for the first year, $22.99 to renew and $10.99 to transfer; confirm the current total at checkout.',
    category: Category.MARKETING, affiliateLink: 'https://domain.mno8.net/vDqz6v?utm_source=domain-com&utm_medium=affiliate',
    iconName: 'Globe', color: '#0ea5e9', accentColor: '#0369a1',
    pricing: '.com $5.00 first year, $22.99 renewal (dated price-tracker figures)', bestFor: 'Short projects that need a domain and related web-presence products from one provider',
    ctaText: 'Check Domain.com Prices',
    features: ['Domain registration, transfer and DNS management', 'Website hosting, email and website-builder products', 'SSL certificates available as a separate product', 'One account for domain and web-presence services'],
    pros: ['Low first-year .com price in the dated comparison research', 'Domain, hosting, email and SSL products are available from one provider', 'A straightforward option for a short-lived project'],
    cons: ['Renewal is substantially higher than the first-year promotion', 'Exact product bundles and add-on prices need checking at checkout', 'Domain privacy and other extras may change the long-term cost'],
    notForYou: 'Anyone choosing mainly on long-term renewal cost. Spaceship lists a lower .com renewal in the same comparison, while BigRock is the rupee-priced option for India.',
    lastVerifiedISO: '2026-10-18',
    researchSources: { lastVerified: '2026-10-18' },
    pricingBreakdown: [
      { tier: '.com registration', price: '$5.00 first year', highlight: 'Dated price-tracker figure from August 2026; promotional terms may change' },
      { tier: '.com renewal', price: '$22.99 per year', highlight: 'Dated price-tracker figure; confirm the current renewal amount before registering' },
      { tier: '.com transfer', price: '$10.99', highlight: 'Existing comparison figure; check the current transfer total' },
    ],
    updateLog: [{ date: 'October 2026', note: 'Page created from the existing domain-renewal comparison and Domain.com public product information. No first-hand purchase is claimed; verify registration, renewal, privacy and add-on prices at checkout.' }],
    reviewType: 'research-based',
  },
  {
    id: 'mk7', slug: 'ssls',
    name: 'SSLs.com', tagline: 'SSL certificates with domain, organization and extended validation options',
    description: 'SSLs.com sells TLS/SSL certificates for single domains, wildcard coverage and multiple domains. Its official product pages describe domain, organization and extended validation, fast activation for domain validation, site seals and a 3-click activation flow. Many hosts already include basic HTTPS, so a separate certificate is only needed when the host does not provide the coverage you require.',
    category: Category.MARKETING, affiliateLink: 'https://ssls.sjv.io/m4VRyM?utm_source=ssls&utm_medium=affiliate',
    iconName: 'Shield', color: '#14b8a6', accentColor: '#0f766e',
    pricing: 'From $3.75/year for a dated Standard SSL example', bestFor: 'Site owners who need a separately managed certificate or a validation type their host does not include',
    ctaText: 'Compare SSLs.com Certificates',
    features: ['Domain Validation, Organization Validation and Extended Validation certificates', 'Single-domain, multi-domain and wildcard coverage', 'SHA-2 and 2048-bit encryption options', 'Site seal, support and guided activation'],
    pros: ['Broad certificate and validation choice', 'Published example prices are competitive for basic certificates', 'Wildcard and multi-domain options cover more than one hostname'],
    cons: ['A separate certificate is unnecessary when the host already provides HTTPS', 'Validation requirements and renewal terms vary by product', 'Pricing and product names can change, so checkout details matter'],
    notForYou: 'Anyone whose host or website builder already supplies the HTTPS certificate they need. Buy only after checking coverage, validation and renewal terms.',
    lastVerifiedISO: '2026-10-18',
    researchSources: { lastVerified: '2026-10-18', trustpilot: { rating: 4.8, count: 89904, url: 'https://www.shopperapproved.com/reviews/SSLs.com' } },
    pricingBreakdown: [
      { tier: 'Standard SSL', price: '$3.75/year shown', highlight: 'Single domain, domain validation and basic HTTPS; confirm the current renewal price' },
      { tier: 'Standard Wildcard SSL', price: '$38.53/year shown', highlight: 'Wildcard coverage for subdomains; validation and renewal terms apply' },
      { tier: 'EV SSL', price: '$39.75/year shown', highlight: 'Extended validation with company verification; check current issuance requirements' },
    ],
    updateLog: [{ date: 'October 2026', note: 'Page created from SSLs.com official product and validation pages plus the existing site research. Example prices are dated and should be confirmed in the current cart.' }],
    reviewType: 'research-based',
  },
  {
    id: 'mk8', slug: 'wordpress-com',
    name: 'WordPress.com / Pressable', tagline: 'Managed WordPress hosting from Automattic, from simple sites to high-traffic stores',
    description: 'WordPress.com provides managed WordPress hosting with a free plan, paid plans that add custom domains, premium themes and plugins, and an AI-assisted site builder. Pressable is Automattic\'s managed WordPress hosting option for sites that need more predictable resource and support tiers, with Signature plans beginning at $250/year in the current pricing page.',
    category: Category.MARKETING, affiliateLink: 'https://automattic.pxf.io/3k0mxk?utm_source=automattic&utm_medium=affiliate',
    iconName: 'Globe', color: '#2563eb', accentColor: '#1d4ed8',
    userBadge: 'Managed WordPress', pricing: 'WordPress.com free plan + paid plans; Pressable from $250/year', bestFor: 'Creators, businesses and stores that want managed WordPress without maintaining a server',
    ctaText: 'Compare WordPress.com Plans',
    features: ['WordPress.com free, Personal, Premium, Business and Commerce plans', 'Managed hosting, security and SSL across the WordPress.com platform', 'Paid plans include a free custom domain for the first year', 'Plugins and AI site-building features on eligible paid plans', 'Pressable Signature plans with backups, migrations, support and scalable resources'],
    pros: ['Managed updates, security and hosting reduce maintenance work', 'WordPress.com has a genuinely usable free starting point', 'Business and Commerce plans add plugins, backups, developer access and store tooling', 'Pressable offers a stronger fit for higher-traffic managed WordPress workloads'],
    cons: ['The best WordPress.com features are split across several plans', 'Pressable is priced for serious sites rather than a small personal blog', 'WordPress.com and Pressable serve different segments, so compare the workload before choosing', 'Verify regional currency, taxes, renewal pricing and the exact Automattic product attached to the referral link'],
    notForYou: 'Anyone who wants a static site with no WordPress maintenance needs, full server control, or the lowest possible hosting price. A simpler builder or self-hosted setup may fit better.',
    lastVerifiedISO: '2026-10-18',
    researchSources: { lastVerified: '2026-10-18' },
    pricingBreakdown: [
      { tier: 'WordPress.com Free', price: '$0', highlight: 'Hosted WordPress site on a WordPress.com address with platform limits' },
      { tier: 'WordPress.com Personal', price: 'Regional pricing; verify current plan', highlight: 'Custom domain, no visitor ads, premium themes and managed hosting' },
      { tier: 'WordPress.com Business / Commerce', price: 'Regional pricing; verify current plan', highlight: 'Plugins, backups, developer tools, AI site assistant and WooCommerce features on eligible plans' },
      { tier: 'Pressable Signature 1', price: '$250/year', highlight: 'One WordPress install, up to 30K visits and 20GB storage; 30-day money-back guarantee' },
    ],
    updateLog: [{ date: 'October 2026', note: 'Page created from WordPress.com and Pressable official pricing pages. WordPress.com is the main review surface; Pressable is included as the higher-resource Automattic hosting option. Confirm current regional pricing and renewal terms.' }],
    reviewType: 'research-based',
  },
  // Perplexity Comet - page created Oct 16 2026 from vendor pages and third-party reviews. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'p18', slug: 'perplexity-comet',
    name: "Perplexity Comet", tagline: "Free Chromium-based AI browser with a built-in Perplexity assistant",
    description: "Perplexity Comet is an AI web browser built on Chromium, with an assistant that reads the page you are on and can act for you. It launched in July 2025 for Perplexity Max subscribers and has been free for everyone since 2 October 2025. An optional Comet Plus add-on costs $5 a month and adds publisher content; it is included with Perplexity Pro and Max.",
    category: Category.PRODUCTIVITY, affiliateLink: 'https://www.perplexity.ai/comet?via=ainexus',
    iconName: 'Globe', color: '#0d9488', accentColor: '#0f766e',
    pricing: "Browser free; Comet Plus $5/month (included with Perplexity Pro and Max)", bestFor: "People who already use Perplexity for research and want its assistant built into the browser",
    ctaText: "Try Comet Free",
    features: ["Free browser download for everyone since 2 October 2025", "Built on Chromium, so it behaves like a mainstream desktop browser", "A sidecar assistant that answers questions about the page you are viewing", "Comet Plus: a $5 a month publisher-content add-on, included with Pro and Max", "A background assistant reserved for Max subscribers at the October 2025 launch", "Windows, macOS and iOS at launch, with Android listed as coming soon then"],
    pros: [
      "The browser itself is free, with no waitlist since October 2025",
      "The assistant sits beside the page, so you can ask about what you are reading",
      "Paid Perplexity Pro and Max subscribers already get Comet Plus at no extra cost",
      "Chromium underneath means the browsing experience is familiar",
    ],
    cons: [
      "On the free tier, reports at launch described the AI features as limited to the sidecar assistant",
      "The background assistant was reserved for Max, which costs $200 a month",
      "An assistant that can act on pages while you are signed in deserves careful permissions and review",
      "Perplexity's pricing URL stopped working in June 2026 per one review, so the official plan details can be harder to find",
      "Platform support has changed since launch, so check that your device is covered",
    ],
    notForYou: "Anyone who wants a browser with no AI assistant, people who are not comfortable letting an assistant read pages while they are signed in to sensitive accounts, and readers who only want a chatbot, for whom Perplexity's regular app or site is enough.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: "Comet browser", price: "Free", highlight: "Download for everyone since 2 October 2025, with the sidecar assistant" },
      { tier: "Comet Plus", price: "$5/month", highlight: "Publisher-content add-on; included with Perplexity Pro and Max" },
      { tier: "Perplexity Pro", price: "$20/month (per a third-party guide)", highlight: "Includes Comet Plus at no extra cost; confirm current plan details on Perplexity's site" },
      { tier: "Perplexity Max", price: "$200/month", highlight: "Reserved the background assistant at launch; includes Comet Plus" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from Perplexity's October 2025 launch coverage and third-party pricing guides. No first-hand testing is claimed. Plans, platform support and Pro and Max features have changed since launch, so confirm them on Perplexity's site." },
    ],
    reviewType: 'research-based',
  },
  // Tidio — page created Oct 16 2026 from the vendor's official pages. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'mk4', slug: 'tidio',
    name: "Tidio", tagline: "Live chat, ticketing and the Lyro AI agent for small business sites, with a free plan",
    description: "Tidio is a customer-service platform for small and mid-sized businesses. It puts live chat, ticketing, email and social conversations in one inbox, and adds Lyro, an AI agent that answers visitor questions, plus Flows, which automate chat prompts and follow-ups. A Free plan covers 50 billable conversations a month, and paid plans scale by conversation volume.",
    category: Category.MARKETING, affiliateLink: 'https://www.tidio.com/?via=ainexus',
    iconName: 'MessageSquare', color: '#2563eb', accentColor: '#1d4ed8',
    pricing: "Free (50 billable conversations/month) + Starter from $24.17/month billed yearly", bestFor: "Small websites and online businesses that want live chat and an AI helper without a big support budget",
    ctaText: "Try Tidio Free",
    features: ["Live chat, ticketing, email and social conversations in one inbox", "Lyro AI agent, an add-on from $32.50/month on annual billing", "Flows for automated chat prompts and follow-ups (first 100 visitors a month free)", "Free plan with 50 billable conversations a month and 10 seats", "Growth plan adds advanced analytics, user permissions and automations", "No-branding add-on at $16.67/month on Starter and Growth"],
    pros: [
      "A working free plan: live chat and ticketing, 50 billable conversations a month and 10 seats",
      "A 7-day trial of paid features needs no credit card, and the account returns to Free afterwards",
      "Lyro AI and Flows are sold separately, so you pay only for the parts you use",
      "Volume-based tiers from Free to Premium let a small site start cheap",
    ],
    cons: [
      "Lyro AI is a separately priced add-on; Starter includes only 50 one-off Lyro conversations",
      "No per-conversation overage rates are published, so growth means a higher tier or a quote",
      "We found no refund policy on the pricing page, and review sites report disputes over auto-upgrades and annual renewals",
      "Removing Tidio branding costs extra ($16.67/month on Starter and Growth)",
    ],
    notForYou: "Larger support teams that need guaranteed AI resolution rates, SSO or compliance features at a predictable cost: Tidio's Plus starts at $300/month plus usage and Premium is quote-only, so compare Intercom, Zendesk and Freshdesk. Also skip it if you need a published refund policy before you buy.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: "Free", price: "$0", highlight: "50 billable conversations/month · 10 seats · first 100 Flows visitors/month" },
      { tier: "Starter", price: "$24.17/month billed yearly", highlight: "100 billable conversations · 50 one-off Lyro conversations · a third-party tracker lists $29 on monthly billing" },
      { tier: "Growth", price: "From $49.17/month billed yearly", highlight: "From 250 billable conversations · advanced analytics, user permissions, automations · $59 on monthly billing per a third-party tracker" },
      { tier: "Lyro AI agent (add-on)", price: "From $32.50/month billed yearly", highlight: "From 50 Lyro conversations · quotas up to 1,000 · 7-day free trial" },
      { tier: "Plus / Premium", price: "Plus from $300/month + usage; Premium quote only", highlight: "Custom limits and premium support · Premium bills Lyro per resolution with a guaranteed 50% resolution rate" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from Tidio's official pricing page and help center, plus third-party pricing guides for context. No first-hand testing is claimed. Overage rates and refund terms were not published on the pages checked, so none are quoted." },
    ],
    reviewType: 'research-based',
  },
  // Soundraw — page created Oct 16 2026 from the vendor's official pages. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'a7', slug: 'soundraw',
    name: "Soundraw", tagline: "AI music generator for royalty-free background tracks, with unlimited downloads on the Creator plan",
    description: "Soundraw is an AI music generator for royalty-free instrumental tracks. You choose a genre and mood, then use a browser mixer to switch instruments on and off and adjust intensity, tempo and length before downloading. The Creator plan targets background music for videos, podcasts and social posts, while Artist plans add beats to build songs on, with WAV and stems on higher tiers. Soundraw says its AI is trained only on music made in-house.",
    category: Category.AUDIO, affiliateLink: 'https://soundraw.io/?ref=pvxxfrzw',
    iconName: 'Headphones', color: '#f43f5e', accentColor: '#be123c',
    pricing: "Creator from $16.99/month billed yearly; Artist plans from $29.99/month", bestFor: "Video creators and podcasters who need royalty-free background music with a clear commercial license",
    ctaText: "Try Soundraw",
    features: ["Browser mixer to switch instruments on and off and adjust intensity, tempo and length", "More than 30 genres, with mood and theme settings", "Creator plan: unlimited mp3 downloads for background music", "Artist plans: limited downloads, with WAV and stems on higher tiers", "Commercial use on paid plans, including YouTube and Twitch monetization", "Trained only on music made by Soundraw's in-house team, per Soundraw"],
    pros: [
      "Unlimited mp3 downloads on the Creator plan, so you can try many tracks",
      "Tracks downloaded and used while subscribed stay usable after you cancel, with listed exceptions",
      "Soundraw says its AI is trained only on in-house music, which eases copyright worries",
      "You shape each track before download: instruments, intensity, tempo and length",
    ],
    cons: [
      "The pricing page describes no free plan or trial, only a Try for free link to the generator",
      "Prices on Soundraw's own pages disagree, so the checkout total needs checking",
      "Registering tracks with Content ID is not allowed, and Artist plan releases need a modified beat",
      "Creator is for background music only: no distribution, added lyrics or physical sales",
      "Paid plans auto-renew, and refunds are limited to one week after renewal with no downloads since",
    ],
    notForYou: "Anyone who wants finished songs with AI vocals: Soundraw builds instrumentals, so look at Suno or Udio. Also skip it if you run a music, lo-fi or meditation channel or use tracks as hold music, since that content must come down when you cancel, or if you want a free plan to test at length.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: "Creator", price: "$16.99/month billed yearly", highlight: "Unlimited mp3 downloads · background music · $19.99 on monthly billing per the Creator plan page" },
      { tier: "Artist Starter", price: "$29.99/month billed yearly", highlight: "10 downloads a month · mp3 · distribution only after you modify the beat" },
      { tier: "Artist Pro", price: "$35.99/month billed yearly", highlight: "20 downloads a month · mp3, WAV and stems" },
      { tier: "Artist Unlimited", price: "About $50/month billed yearly", highlight: "Unlimited downloads · mp3, WAV and stems" },
      { tier: "Enterprise", price: "Contact Soundraw", highlight: "For companies with 10 or more employees · API access" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from Soundraw's official pricing, license, terms and help pages. No first-hand testing is claimed. The pricing page also shows lower, unlabeled figures (Creator $11.04), so confirm the checkout total." },
    ],
    reviewType: 'research-based',
  },
  // vidIQ — page created Oct 16 2026 from the vendor's official pages. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'v7', slug: 'vidiq',
    name: "vidIQ", tagline: "YouTube channel analytics, keyword research and AI coaching, with a free plan",
    description: "vidIQ is a YouTube growth tool that combines keyword and trend research, video ideas, channel analytics and an AI Coach. The Free plan includes 150 AI credits a month, while Boost and Max raise that to 2,000 and 6,000 and are billed yearly. vidIQ also offers a Coaching plan and an Enterprise tier for teams managing more than three channels, and it lists an MCP connection for use inside Claude or ChatGPT.",
    category: Category.VIDEO, affiliateLink: 'https://vidiq.com?via=ainexus',
    iconName: 'Search', color: '#ef4444', accentColor: '#b91c1c',
    pricing: "Free (150 AI credits/month) + Boost from about $199/year (third-party figure)", bestFor: "YouTubers who want keyword research, video ideas and channel analytics in one tool",
    ctaText: "Try vidIQ Free",
    features: ["Keyword and niche trend research", "Data-backed video ideas", "AI Coach with personalized growth tips", "Free plan with 150 AI credits a month; Boost 2,000, Max 6,000", "vidIQ MCP connection for Claude, ChatGPT or other AI tools", "Enterprise tier with roles, permissions and cross-channel reporting"],
    pros: [
      "A free plan that includes trends, video ideas, AI Coach tips and 150 AI credits a month",
      "Boost and Max are listed as cancel-anytime on the plans page",
      "Research, ideas, analytics and coaching sit in one account",
      "An MCP connection lets you use vidIQ data inside AI assistants",
    ],
    cons: [
      "The plans page text we could read showed no Boost or Max prices, and third-party trackers disagree on monthly pricing",
      "Boost and Max are billed yearly, so the commitment is a full year",
      "AI credits are capped each month, and a competitor guide says they run out quickly once you generate titles and thumbnails",
      "No standard free trial for paid plans, and no refund policy was found",
    ],
    notForYou: "Channels that need deep competitor tracking or team workflows at a predictable price: Enterprise is sales-led, so compare TubeBuddy and other YouTube tools. Also skip it if you need a published refund policy or a fixed monthly price before you sign up, since neither could be confirmed.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: "Free", price: "$0", highlight: "150 AI credits/month · niche trends · content ideas · AI Coach tips · vidIQ MCP" },
      { tier: "Boost", price: "About $199/year (third-party figure)", highlight: "2,000 AI credits/month · billed yearly · not shown on the plans page text we read" },
      { tier: "Max", price: "About $39/month billed yearly (third-party figure)", highlight: "6,000 AI credits/month · billed yearly · trackers disagree on any monthly price" },
      { tier: "Coaching + Boost", price: "About $99/month billed yearly (third-party figure)", highlight: "Boost features plus one-on-one coaching · mentioned in vidIQ's FAQ without a price" },
      { tier: "Enterprise", price: "Contact sales", highlight: "For more than 3 channels or several team members · roles, permissions, cross-channel reporting" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from vidIQ's plans page, which showed no Boost or Max prices in the text we could read, plus two competitor pricing guides. No first-hand testing is claimed. Paid-plan prices are third-party figures and are labeled that way; confirm them on vidiq.com/plans." },
    ],
    reviewType: 'research-based',
  },
  // AppSumo — page created Oct 16 2026 from the vendor's official pages. Mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'p17', slug: 'appsumo',
    name: "AppSumo", tagline: "Software deals marketplace known for one-time lifetime licenses, with a 60-day money-back guarantee",
    description: "AppSumo is a digital marketplace for business software, founded in 2010 by Noah Kagan. It sells tools from software vendors at reduced prices, including lifetime deals that cost a one-time payment instead of a monthly fee. AppSumo advertises discounts of up to 95% and a 60-day money-back guarantee, and it sells an optional Plus membership. This page explains how the marketplace works and how to vet a deal. It does not rate any single tool.",
    category: Category.PRODUCTIVITY, affiliateLink: 'https://appsumo.8odi.net/2R0DB7?utm_source=appsumo&utm_medium=affiliate',
    iconName: 'Layers', color: '#f59e0b', accentColor: '#b45309',
    pricing: "No subscription needed: deals are one-time payments (Plus membership optional)", bestFor: "Founders and creators who want to buy software for a one-time price and are willing to vet each deal",
    ctaText: "Browse AppSumo Deals",
    features: ["Lifetime deals paid once instead of monthly", "Advertised discounts of up to 95% off software", "60-day money-back guarantee, per AppSumo", "Optional Plus membership with extra discounts and credits (third-party details)", "We Got Your Back guarantee for vendor shutdowns, with tiers by product tag and membership (third-party description)", "Deals from early-stage vendors across AI and SaaS"],
    pros: [
      "A one-time payment instead of a subscription",
      "A 60-day money-back guarantee, according to AppSumo's about page",
      "You can try a tool and refund it inside the window if it does not fit",
      "Deal pages carry reviews, a Q&A tab and product tags that help you vet a deal (third-party description)",
    ],
    cons: [
      "Lifetime access lasts only as long as the vendor operates and honors the deal",
      "Refund terms vary by listing, and some listings are excluded, so read Deal Terms first",
      "Shutdown cover depends on product tag and Plus status, and some cases get no credit (third-party review)",
      "A confirmed refund removes access immediately, and the product may not be re-buyable (third-party review)",
    ],
    notForYou: "Anyone who needs a vendor with long-term support guarantees or an enterprise contract: a lifetime deal depends on a small vendor staying in business. Also skip it if you would rather pay monthly and cancel than commit to a tool you have only tried briefly.",
    lastVerifiedISO: '2026-10-16',
    researchSources: {
      lastVerified: '2026-10-16',
    },
    pricingBreakdown: [
      { tier: "Lifetime deals", price: "One-time payment, varies by deal", highlight: "Access for as long as the vendor operates and honors the deal" },
      { tier: "Refund window", price: "Most commonly 60 days", highlight: "Listed on each deal page · some listings are excluded" },
      { tier: "Plus (monthly)", price: "$12/month (third-party figure)", highlight: "10% off deals · early access · faster support · no store credit" },
      { tier: "Plus (annual)", price: "$99/year (third-party figure)", highlight: "Includes $100/year in store credit as $25 coupons every 90 days" },
      { tier: "Plus Pro (annual)", price: "$199/year (third-party figure)", highlight: "Same credit · 24-month shutdown coverage period" },
    ],
    updateLog: [
      { date: 'October 2026', note: "Page created from AppSumo's about page and a third-party review. AppSumo's refund and help pages could not be read, so Plus prices and shutdown-guarantee tiers are labeled as third-party figures. No first-hand testing is claimed, and no specific deals are named because they change." },
    ],
    reviewType: 'research-based',
  },
  // VIDEO
  {
    id: 'v1', slug: 'pictory',
    name: 'Pictory', tagline: 'Turn your articles and scripts into videos automatically',
    description: 'Pictory converts blog posts, scripts, and long-form content into short branded videos. The fastest way to repurpose written content into video for YouTube or Reels.',
    category: Category.VIDEO, affiliateLink: 'https://pictory.ai?fpr=navneet24',
    iconName: 'Film', color: '#818cf8', accentColor: '#6366f1',
    userBadge: 'Free trial ✓', pricing: 'From $25/month billed annually ($29 monthly)', bestFor: 'Bloggers & content repurposers',
    features: ['Article to video AI', 'Auto captions', 'Brand kit', 'AI voiceover'],
    pros: ['Saves hours of video editing', 'Great for repurposing blogs', 'Easy for non-editors'],
    cons: ['Limited design customisation', 'Starter includes 200 video minutes a month; more needs a higher plan'],
    lastVerifiedISO: '2026-05-13',
    researchSources: {
      trustpilot: { rating: 4.3, count: 312, url: 'https://www.trustpilot.com/review/pictory.ai' },
      g2: { rating: 4.4, count: 198 },
      reddit: 'Positive — r/youtubers, r/passive_income, r/Blogging',
      lastVerified: '2026-05-13',
    },
    reviewType: 'research-based',
  },
  {
    id: 'v2', slug: 'opus-clip',
    name: 'Opus Clip', tagline: 'Turn long videos into viral short clips automatically',
    description: 'Opus Clip uses AI to find the most engaging moments in your long videos and turns them into short clips for TikTok, Reels, and YouTube Shorts — automatically.',
    category: Category.VIDEO, affiliateLink: 'https://opus.pro?via=ainexus',
    iconName: 'Scissors', color: '#fbbf24', accentColor: '#d97706',
    userBadge: 'Free plan ✓', pricing: 'Free + from $15/month (check billing period)', bestFor: 'YouTubers & podcasters',
    features: ['AI clip selection', 'Auto captions & emojis', 'Virality score (paid plans)', 'Multi-platform export'],
    pros: ['Saves hours of editing', 'AI picks the most engaging moments', 'Free plan to try the workflow'],
    cons: ['Quality varies by source video', 'Clips sometimes miss context', 'Free exports carry watermarked caption templates and storage expires after 3 days'],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against opus.pro on 21 December 2026: Free $0, Starter $15/month, Pro $29/month, Business custom (the page does not state the billing period). The earlier $19/month and 250-minute claims were removed.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.1, count: 183, url: 'https://www.trustpilot.com/review/opus.pro' },
      g2: { rating: 4.3, count: 124 },
      reddit: 'Positive — r/youtubers, r/TikTok, r/podcasting',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },
  {
    id: 'v3', slug: 'invideo',
    name: 'InVideo AI', tagline: 'Create faceless YouTube videos from a text prompt',
    description: 'InVideo AI generates complete videos from a text prompt — script, voiceover, stock footage, and captions included. Perfect for creating faceless YouTube channels at scale.',
    category: Category.VIDEO, affiliateLink: 'https://invideo.sjv.io/k42zM3?utm_source=invideo&utm_medium=affiliate',
    iconName: 'Video', color: '#10b981', accentColor: '#059669',
    userBadge: 'Faceless channels', pricing: 'From $9/seat/month (Basic, billed monthly)', bestFor: 'Faceless YouTube creators',
    features: ['Text to video AI', 'AI script writer', 'AI voiceover', 'Stock media library'],
    pros: ['Entire video from one prompt', 'Great for faceless channels', 'Low entry price'],
    cons: ['Stock footage can look generic', 'Needs editing for premium feel', 'Credit-based plans (free plan not confirmed on the current pricing page)'],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against invideo.io/pricing on 21 December 2026: Basic $9/seat/month (190 credits), Pro $30 (1,000 credits) and Ultra $72 (3,000 credits). A free plan was not visible on that page. The earlier $20/month figure and free-plan claims were removed.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.5, count: 672, url: 'https://www.trustpilot.com/review/invideo.io' },
      g2: { rating: 4.5, count: 531 },
      reddit: 'Positive — r/passive_income, r/youtubers, r/videography',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },
  // Renderforest — mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'v5', slug: 'renderforest',
    name: 'Renderforest', tagline: 'One subscription for AI video, logo, mockups and a website — not four separate tools',
    description: 'Renderforest is an all-in-one AI platform bundling video creation, an AI logo maker, mockup generation and a no-code website builder into one account. Pick a template category, describe or upload your content, and it assembles a branded first draft in minutes.',
    category: Category.VIDEO, affiliateLink: 'https://renderforest.pxf.io/WOQ5PA?utm_source=renderforest&utm_medium=affiliate',
    iconName: 'Film', color: '#6366f1', accentColor: '#4f46e5',
    userBadge: 'Free plan ✓', pricing: 'Free test credits + Lite/Pro/Business from ₹499/month (billed annually, India pricing)', bestFor: 'Small businesses and freelancers who want video, logo and a basic website covered by one subscription instead of three',
    features: ['Template-based AI video maker (intros, explainers, slideshows, music visualisations)', 'AI logo maker from a business brief', 'Mockup generator for apparel, product and print assets', 'No-code website builder in the same account', 'Pay-per-export option alongside subscriptions'],
    pros: [
      'Video, logo, mockups and a basic website under one login and one subscription',
      'Free plan is a real evaluation tier: 300MB storage, unlimited 360p exports and a downloadable logo PNG',
      'Strong independent review base — 4.8/5 on Capterra across 407 reviews',
      'Pay-per-export option for anyone who only needs one HD video or logo',
    ],
    cons: [
      'Every free export carries a watermark, and the free logo PNG is low resolution and non-commercial only',
      'Third-party listings disagree on paid pricing (GetApp vs G2), so confirm the price at checkout',
      'Each individual feature is weaker than a dedicated single-purpose tool (Pictory for video, Looka or Canva AI for logos)',
      'Tier structure is confusing to compare, a point several Capterra reviewers raise',
    ],
    notForYou: 'Anyone who wants the single best tool in one category — a dedicated video tool like Pictory or InVideo, or a dedicated logo tool like Looka or Canva AI, will out-perform Renderforest at that one job. It fits best when you want video, logo and a basic website covered by one account.',
    lastVerifiedISO: '2026-09-30',
    researchSources: {
      lastVerified: '2026-09-30',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '300MB storage · unlimited 360p exports · up to 1-minute videos · watermarked · low-res logo PNG (non-commercial)' },
      { tier: 'Lite', price: '~$9–13.09/month (varies by source)', highlight: 'Removes watermark · HD exports' },
      { tier: 'Amateur', price: '~$19.64/month (GetApp listing)', highlight: 'Higher export quality and storage than Lite' },
      { tier: 'Pro', price: '~$19–39.29/month (varies by source)', highlight: 'Top export quality and storage · commercial use' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Paid pricing differs between GetApp and G2 listings and was not confirmed on the live pricing page — treat figures as approximate.' },
    ],
    reviewType: 'research-based',
  },
  // PixVerse — mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'v6', slug: 'pixverse',
    name: 'PixVerse', tagline: 'Short, stylized AI video clips from a prompt or image, with a daily free allowance',
    description: 'PixVerse is an AI video generator that turns a text prompt or a still image into short clips. It runs its own PixVerse models, with V6 as the current flagship, and adds third-party video models on Pro and above. Templates, lip sync, an AI agent, a node-based Canvas and mobile apps sit in the same account.',
    category: Category.VIDEO, affiliateLink: 'https://motivaiprivatelimited.sjv.io/0GKm6Y?utm_source=pixverse&utm_medium=affiliate',
    iconName: 'Film', color: '#8b5cf6', accentColor: '#7c3aed',
    userBadge: 'Free plan ✓', pricing: 'Free (daily credits, watermarked, up to 540p) + Standard from $10/month', bestFor: 'Creators who need short, stylized clips for Reels, Shorts, TikTok and ads',
    features: ['Text-to-video and image-to-video with PixVerse V6', 'Ready-made effect templates and mini-apps', 'Lip sync and consistent characters', 'AI agent and node-based Canvas workflows', 'Third-party video models (Seedance, Kling, Sora 2 and more) on Pro and above'],
    pros: [
      'Free plan refreshes credits daily, so you can keep testing without paying',
      'Standard at $10/month removes the watermark and unlocks 720p',
      'Pro and above add third-party video models in the same credit system',
      'Web, iOS and Android apps plus an API and CLI',
    ],
    cons: [
      'Free output is watermarked and capped at 540p',
      'Daily and membership credits expire if unused',
      'No refunds for dissatisfaction with generated results',
      'Built for short clips, not long narrative scenes',
    ],
    notForYou: 'Anyone who needs long, cinematic scenes with complex physics, or who wants a template-led editor for full explainer videos. A dedicated cinematic model or a template video tool like Renderforest will fit better.',
    lastVerifiedISO: '2026-10-10',
    researchSources: {
      lastVerified: '2026-10-10',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '60 starting credits + 30 daily credits · up to 540p · watermarked · PixVerse models only' },
      { tier: 'Standard', price: '$10/month ($8/month billed yearly)', highlight: '1,200 credits every 30 days + 60 daily · up to 720p · no watermark · 3 concurrent generations' },
      { tier: 'Pro', price: '$30/month ($24/month billed yearly)', highlight: '6,000 credits every 30 days · up to 4K · third-party video models · 5 concurrent generations' },
      { tier: 'Premium / Ultra', price: 'Check pricing page', highlight: '15,000 or 25,000 credits every 30 days · up to 4K · larger credit-pack bonuses' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from PixVerse\'s official pricing page and product site. No first-hand testing is claimed.' },
    ],
    reviewType: 'research-based',
  },

  // AUDIO
  {
    id: 'a1', slug: 'murf-ai',
    name: 'Murf AI', tagline: 'Studio-quality AI voiceovers in minutes',
    description: 'Murf AI creates studio-quality voiceovers for videos, presentations, and e-learning using 200+ realistic AI voices across 35+ languages. No microphone needed.',
    category: Category.AUDIO, affiliateLink: 'https://ainexustools.online/go/murf',
    iconName: 'Mic', color: '#a78bfa', accentColor: '#7c3aed',
    userBadge: 'Free plan ✓', pricing: 'Free + from $19/mo (annual) or $29/mo (monthly)', bestFor: 'Video creators & eLearning',
    ctaText: "See Murf AI's Current Plans",
    features: ['120+ AI voices', 'Voice changer', 'Background music library', 'Video sync'],
    pros: ['Very natural-sounding voices', 'Easy video sync', 'Great for eLearning content'],
    cons: ['Minute limits on lower plans', 'No voice cloning on basic plans'],
    lastVerifiedISO: '2026-05-15',
    researchSources: {
      trustpilot: { rating: 4.4, count: 428, url: 'https://www.trustpilot.com/review/murf.ai' },
      g2: { rating: 4.6, count: 321 },
      reddit: 'Positive — r/podcasting, r/videography, r/eLearning',
      lastVerified: '2026-05-13',
    },
    reviewType: 'research-based',
  },
  {
    id: 'a2', slug: 'podcastle',
    name: 'Podcastle (now Async)', tagline: 'Record, edit and publish podcasts with AI — Podcastle is now Async',
    description: 'Podcastle (rebranded as Async in January 2026; the product is now at async.com) gives you studio-quality recording, AI-powered noise removal, and one-click publishing. Record remotely with guests and let AI clean up the audio automatically.',
    category: Category.AUDIO, affiliateLink: 'https://podcastle.ai/?ref=ymi1ntf',
    iconName: 'Headphones', color: '#10b981', accentColor: '#059669',
    userBadge: 'Free plan ✓', pricing: 'Free + from $11.99/month billed annually ($19.99 monthly)', bestFor: 'Podcasters & interviewers',
    features: ['Remote recording', 'AI noise removal', 'Voice enhancement', 'Revoice (voice cloning)', 'Direct Spotify publishing'],
    pros: ['All-in-one podcast tool', 'Excellent AI noise removal', 'Free plan is genuinely useful', 'Revoice fixes errors without re-recording'],
    cons: ['Export limits on free plan', 'Fewer multi-track editing features than Descript'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '10 AI credits (one-time) · 1 hour of remote recording (lifetime) · Basic editing tools · Limited exports and storage' },
      { tier: 'Essentials', price: '$11.99/month billed annually ($19.99 monthly)', highlight: '450 AI credits/month · 2 hours of recording · 2 hours of text-to-speech · 20 GB cloud storage' },
      { tier: 'Pro', price: '$23.99/month billed annually ($39.99 monthly)', highlight: '1,200 AI credits/month · 20 hours of recording · 10 hours of text-to-speech · 120 GB cloud storage · Up to 4K recording' },
    ],
    dailyUseCases: [
      'Record a remote guest interview — invite them via a browser link, Podcastle captures separate high-quality local tracks from each participant',
      'Run Magic Dust on the raw recording to remove keyboard clicks, AC hum, and room echo — one click, takes under 2 minutes',
      'Auto-transcribe the episode and use the transcript for show notes, social media quote cards, and a blog summary',
      'Fix a mispronounced name or a stumbled sentence mid-episode using Revoice, without re-recording the entire segment',
      'Publish directly to Spotify, Apple Podcasts, and other platforms from the Podcastle dashboard — no separate hosting service needed',
    ],
    notForYou: 'Professional audio engineers or producers who need multi-track mixing with precise waveform editing, mastering chains, EQ automation, and studio-grade post-production. Podcastle is built for podcasters who want broadcast-quality output without a learning curve — not for audio engineers who need Audacity or Adobe Audition-level control.',
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked on 21 December 2026: Podcastle announced its rebrand to Async (async.com) on 28 January 2026. Plan prices still match the pricing page (Essentials $11.99/month billed annually, Pro $23.99); a Teams plan with 3,000 credits/month also exists (price not verified).' },
    ],
    researchSources: {
      trustpilot: { rating: 4.5, count: 143, url: 'https://www.trustpilot.com/review/podcastle.ai' },
      g2: { rating: 4.5, count: 112 },
      reddit: 'Positive — r/podcasting, r/audioengineering',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },

  // DESIGN
  {
    id: 'd1', slug: 'gamma',
    name: 'Gamma', tagline: 'Build beautiful presentations and docs with AI',
    description: 'Gamma creates stunning presentations, documents, and webpages from a text prompt. No design skills needed — describe what you want and Gamma builds and styles it.',
    category: Category.DESIGN, affiliateLink: 'https://gamma.app?via=ainexus',
    iconName: 'Layout', color: '#c084fc', accentColor: '#9333ea',
    userBadge: 'Free plan ✓', pricing: 'Free (400 one-time credits) + from $9/month', bestFor: 'Founders, students & educators',
    features: ['AI deck builder', 'One-click restyling', 'Embeds & interactivity', 'Web publishing'],
    pros: ['Stunning output in under 2 minutes', 'Very easy to use', 'Free plan to try it'],
    cons: ['Less control than PowerPoint', 'Gamma branding on free plan', 'Free credits are one-time and do not refill'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '400 one-time credits that do not refill' },
      { tier: 'Plus', price: '$9/month ($108 billed annually)', highlight: '1,500 credits/month' },
      { tier: 'Pro', price: '$18/month ($216 billed annually)', highlight: 'Higher usage than Plus' },
      { tier: 'Ultra', price: '$90/month ($1,080 billed annually)', highlight: 'Highest usage tier' },
    ],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against Gamma\'s pricing page snippets on 21 December 2026: Free (400 one-time credits), Plus $9, Pro $18 and Ultra $90 per month (annual billing saves up to 28%). The earlier "from $8/month" figure was removed.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.5, count: 892, url: 'https://www.trustpilot.com/review/gamma.app' },
      g2: { rating: 4.7, count: 452 },
      reddit: 'Positive — r/Entrepreneur, r/productivity, r/Professors',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },
  {
    id: 'd2', slug: 'beautiful-ai',
    name: 'Beautiful.ai', tagline: 'AI presentation software that designs itself',
    description: 'Beautiful.ai automatically designs your slides as you type. Add content and the AI handles layout, alignment, and visual consistency — every slide looks polished.',
    category: Category.DESIGN, affiliateLink: 'https://beautiful.ai?via=ainexus',
    iconName: 'Layers', color: '#f472b6', accentColor: '#db2777',
    userBadge: 'Free trial ✓', pricing: 'From $12/month', bestFor: 'Business professionals & teams',
    features: ['Smart slide templates', 'AI design suggestions', 'Team collaboration', 'Brand controls'],
    pros: ['Slides always look professional', 'Fast to create decks', 'Great team features'],
    cons: ['Less flexible than Canva', 'No meaningful free plan'],
    lastVerifiedISO: '2026-05-13',
    researchSources: {
      trustpilot: { rating: 3.9, count: 324, url: 'https://www.trustpilot.com/review/beautiful.ai' },
      g2: { rating: 4.5, count: 263 },
      reddit: 'Mixed — r/Entrepreneur, r/marketing, r/productivity',
      lastVerified: '2026-05-13',
    },
    reviewType: 'research-based',
  },

  // MARKETING
  {
    id: 'm1', slug: 'ocoya',
    name: 'Ocoya', tagline: 'Write and schedule social media content 10x faster',
    description: 'Ocoya combines AI caption writing with social media scheduling. Write posts, create visuals, and schedule to Instagram, LinkedIn, Twitter, and more — all in one tool.',
    category: Category.MARKETING, affiliateLink: 'https://www.ocoya.com/?via=navneet',
    iconName: 'Share2', color: '#8b5cf6', accentColor: '#7c3aed',
    userBadge: 'Best value', pricing: 'From $29/month', bestFor: 'Social media managers & creators',
    features: ['AI caption writer', 'Visual creator', 'Multi-platform scheduling', 'Analytics', 'Hashtag research'],
    pros: ['All-in-one social media tool', 'Replaces 3 separate tools', 'Very easy to learn', 'Best value vs Hootsuite'],
    cons: ['Design flexibility limited vs Canva', 'Scheduling can occasionally lag'],
    pricingBreakdown: [
      { tier: 'Starter', price: '$29/month', highlight: '1 user · 5 social profiles · 300 credits · AI caption generation · Visual creator · Hashtag research' },
      { tier: 'Team', price: '$79/month', highlight: '5 users · 20 social profiles · 1,500 credits · Advanced analytics · Team access' },
      { tier: 'Agency', price: '$199/month', highlight: '20 users · 100 social profiles · 5,000 credits · White-label workflows · Priority support' },
    ],
    dailyUseCases: [
      'Drop in a product brief and generate platform-specific captions for Instagram, LinkedIn, and TikTok — three distinct outputs in under 2 minutes',
      'Schedule the entire week\'s content queue in a single 30-minute Monday session, then forget about it',
      'Use the built-in visual creator for quick announcement graphics — without opening Canva for standard posts',
      'Check which hashtags performed best from last week and update the saved hashtag sets for the next round of posts',
      'Review AI-drafted captions for a product launch campaign and push them live with one scheduling action across all platforms',
    ],
    setupSteps: [
      'Sign up at ocoya.com — the 7-day free trial requires a payment card and gives you access to the caption generator, visual creator, and scheduler.',
      'Connect your social accounts under Settings → Channels. Ocoya supports Instagram, Facebook, Twitter/X, LinkedIn, Pinterest, TikTok, and Google Business Profile in under 2 minutes per platform.',
      'Go to Create → AI Writer, enter your product or topic brief (2–3 sentences), select the platform tone (LinkedIn Professional or Instagram Casual), and generate 3–5 caption variants. Pick the best one.',
      'Schedule or publish directly: click Post → Schedule, choose your date and time, select all the channels you want, and confirm. Ocoya queues it across every connected platform simultaneously.',
    ],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against Ocoya\'s pricing page on 21 December 2026: Starter $29, Team $79 and Agency $199 per month (billed monthly plus VAT), 7-day trial that requires a payment card, no free plan. The "Bronze" INR plan and UPI claims were removed because no INR price or payment methods are listed.' },
    ],
    notForYou: 'Large agencies managing 20+ client accounts that need white-label PDF reporting, granular multi-user approval workflows, and enterprise-grade analytics dashboards. Ocoya\'s analytics are functional but not deep — if your agency delivers detailed monthly performance reports to clients, Sprout Social or Hootsuite\'s infrastructure is more appropriate for that scale.',
    researchSources: {
      trustpilot: { rating: 4.4, count: 93, url: 'https://www.trustpilot.com/review/ocoya.com' },
      g2: { rating: 4.5, count: 78 },
      reddit: 'Positive — r/socialmedia, r/smallbusiness',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'No free plan (7-day trial)',
      paid: 'Starts at $29/month (Starter), billed in USD; no INR price listed',
      note: 'Payment methods are not listed on the pricing page; the trial requires a payment card.',
    },
    reviewType: 'research-based',
  },

  // CODING
  {
    id: 'c1', slug: 'replit',
    name: 'Replit', tagline: 'Build and deploy full apps with AI in your browser',
    description: 'Replit is a browser-based IDE with powerful AI features. Build, run, and deploy complete applications with AI assistance — no setup, no installs, just start coding.',
    category: Category.CODING, affiliateLink: 'https://replit.com/refer/navneetarya1989',
    iconName: 'Terminal', color: '#f43f5e', accentColor: '#e11d48',
    userBadge: 'Free plan ✓', pricing: 'Free + from $20/month (Core)', bestFor: 'Students & indie developers',
    features: ['Replit Agent (AI coding)', 'Instant deployment', 'Multiplayer coding', '50+ languages', 'Built-in database'],
    pros: ['Zero setup — works in browser instantly', 'Great for learning to code', 'Free instant hosting', 'AI understands entire project context'],
    cons: ['Slower than local IDEs', 'Free tier has usage limits'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Free Mode limits per the pricing page (up to 30 hours of chat and 60 projects) · not independently confirmed beyond that' },
      { tier: 'Core', price: '$20/month ($18 billed annually)', highlight: 'Effort-based pricing with credits · Replit Agent' },
      { tier: 'Pro', price: '$100/month ($90 billed annually)', highlight: 'Up to 15 collaborators · higher usage' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Contact sales' },
    ],
    dailyUseCases: [
      'Open a browser tab and start prototyping a new Python API — running in under 60 seconds with zero local setup or dependency conflicts',
      'Share a live URL of a working prototype with a client or collaborator instantly, no deployment steps required',
      'Ask Replit Agent to explain an error that spans 3 files — it reads the whole project context, not just the current file',
      'Use the AI agent to refactor a function to async/await across multiple files in a single natural-language command',
      'Deploy a side project to a public URL and share it without touching any server or DevOps infrastructure',
    ],
    notForYou: 'Senior developers doing production-grade work with complex infrastructure requirements — Docker containers, custom CI/CD pipelines, demanding build processes, or high-traffic production apps. Replit\'s compute limits and environment constraints don\'t match a properly configured local development setup. For professional engineering at scale, use a local environment with GitHub Copilot layered on top.',
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against Replit\'s pricing page on 21 December 2026: Core $20/month ($18 annual), Pro $100/month ($90 annual, up to 15 collaborators), Enterprise custom; the AI assistant is now Replit Agent (Ghostwriter is no longer on the page). Earlier $7 Core and $20 Teams figures were removed.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.1, count: 2834, url: 'https://www.trustpilot.com/review/replit.com' },
      g2: { rating: 4.6, count: 742 },
      reddit: 'Mixed — r/learnprogramming, r/webdev, r/Python',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free plan (limits per the vendor pricing page)',
      paid: 'Core from $20/month (billed in USD)',
      note: 'No INR price listed; an international card is likely needed.',
    },
    reviewType: 'research-based',
  },

  // AUDIO (additional)
  {
    id: 'a3', slug: 'elevenlabs',
    name: 'ElevenLabs', tagline: 'The most realistic AI voice generator on the planet',
    description: 'ElevenLabs creates the most natural-sounding AI voices available. Clone your own voice, generate studio-quality narration, and build voice-powered products with the industry-leading speech API.',
    category: Category.AUDIO, affiliateLink: 'https://ainexustools.online/go/elevenlabs',
    iconName: 'Volume2', color: '#f97316', accentColor: '#ea580c',
    userBadge: 'Best quality', pricing: 'Free + from $6/month', bestFor: 'Creators, developers & podcasters',
    ctaText: "See ElevenLabs' $6 Starter Plan",
    features: ['Ultra-realistic voice synthesis', 'Instant voice cloning (Starter and above)', 'Speech-to-speech', '70+ languages', 'Developer API'],
    pros: ['Best voice quality available — indistinguishable from human', 'Clone your voice in minutes', 'Generous free tier (10,000 credits/month)', 'Commercial licence included from the $6/month Starter plan'],
    cons: ['Free plan cannot be used commercially', 'Voice cloning can be misused — strict verification required'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '10,000 credits/month · No commercial use · 3 Studio projects' },
      { tier: 'Starter', price: '$6/month', highlight: '30,000 credits/month · Commercial licence · Instant voice cloning · Dubbing Studio' },
      { tier: 'Creator', price: '$22/month ($11 first month)', highlight: '121,000 credits/month · Professional voice cloning' },
      { tier: 'Pro', price: '$99/month', highlight: '600,000 credits/month' },
      { tier: 'Scale', price: '$299/month', highlight: '1.8M credits/month' },
      { tier: 'Business', price: '$990/month', highlight: '6M credits/month' },
    ],
    setupSteps: [
      'Sign up at elevenlabs.io — the free plan includes 10,000 credits per month (1 credit is about 1 character of standard text-to-speech).',
      'Choose a pre-made voice from the Voice Library, or upload a short clean audio sample to clone your own voice (Instant Voice Cloning is included from the Starter plan).',
      'Paste your script into the text box, select your voice, and adjust stability and similarity sliders to fine-tune delivery.',
      'Click Generate — download your MP3 or use the API to integrate AI voice directly into your app, video, or workflow.',
    ],
    dailyUseCases: [
      'Generate a professional voiceover for a YouTube video in your own cloned voice — without recording a single word',
      'Convert a blog post into an audio version using a natural-sounding voice and upload it as a podcast bonus episode',
      'Build a voice assistant for your product using the ElevenLabs API — responses sound human, not robotic',
      'Create multilingual versions of training content by generating the same script in 70+ languages from one recording',
      'Fix a stumbled sentence in a recording by regenerating just that line in your cloned voice — seamless patching',
    ],
    notForYou: 'Users who need full podcast production workflows with recording, editing, and publishing in one place — ElevenLabs is purely a voice generation and API tool. For end-to-end podcast production, pair it with Podcastle or Descript.',
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Plan prices re-checked against ElevenLabs\' pricing page on 21 December 2026 and still match (Free, Starter $6, Creator $22, Pro $99, Scale $299, Business $990 per month). Pro, Scale and Business tiers added to the breakdown.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.5, count: 1892, url: 'https://www.trustpilot.com/review/elevenlabs.io' },
      g2: { rating: 4.7, count: 382 },
      reddit: 'Positive — r/VoiceActing, r/podcasting, r/AIArt',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },

  // WRITING (additional)
  {
    id: 'w6', slug: 'jasper',
    name: 'Jasper', tagline: 'Enterprise AI content platform for marketing teams',
    description: 'Jasper is the leading AI writing platform for marketing teams. Create on-brand blog posts, ad copy, emails, and social content at scale — with brand voice controls that keep every output consistent.',
    category: Category.WRITING, affiliateLink: 'https://jasper.ai?via=ainexus',
    iconName: 'Briefcase', color: '#7c3aed', accentColor: '#5b21b6',
    userBadge: 'Best for teams', pricing: 'From $59/month billed annually ($69 monthly)', bestFor: 'Marketing teams & agencies',
    features: ['Brand voice training', 'AI content campaigns', 'Chat and Canvas editor', 'No-code AI agent builder (Business)', 'Team collaboration'],
    pros: ['Best brand voice consistency of any AI writer', 'Purpose-built for marketing workflows', 'Excellent team features and permissions', 'Integrates with Surfer SEO'],
    cons: ['Premium marketing platform — starts at $59/month billed annually', 'Overkill for solo creators or bloggers', 'No permanent free plan'],
    pricingBreakdown: [
      { tier: 'Pro', price: '$59/month billed annually ($69 monthly)', highlight: '1 seat · 2 Brand Voices · 5 Knowledge assets · Campaign workflows · Marketing editor' },
      { tier: 'Business', price: 'Custom', highlight: 'Additional seats · No-code agent builder · API access · SSO · Custom style guide' },
    ],
    setupSteps: [
      'Start the free trial at jasper.ai — full access for 7 days, no commitment. Add your brand name, tone, and target audience in the onboarding.',
      'Set up a Brand Voice by pasting 3–5 examples of your best existing content. Jasper learns your style and applies it to all future outputs.',
      'Open a new document and choose a template — try "Blog Post Intro Paragraph" or "Facebook Ad" to see the quality immediately.',
      'Use the Campaign feature for larger projects: input a single brief and Jasper generates a full suite of assets — blog, email, social, ads — all in the same brand voice.',
    ],
    notForYou: 'Individual bloggers or solo creators on a budget. Jasper\'s strength is brand consistency across a team — if you\'re writing alone, tools like Writesonic or Rytr deliver 80% of the output quality at a fraction of the cost.',
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against Jasper\'s pricing page on 21 December 2026 and still matches ($59/month billed yearly, $69 monthly, 7-day free trial, no permanent free plan).' },
    ],
    researchSources: {
      trustpilot: { rating: 4.2, count: 2134, url: 'https://www.trustpilot.com/review/jasper.ai' },
      g2: { rating: 4.7, count: 1254 },
      reddit: 'Mixed — r/Entrepreneur, r/marketing, r/SEO',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },

  // AUDIO (additional)
  {
    id: 'a4', slug: 'descript',
    name: 'Descript', tagline: 'Edit audio and video by editing text — like a Google Doc',
    description: 'Descript is the most innovative audio and video editor available. Edit your recordings by editing a transcript — delete words on the page and the audio disappears. Includes AI voice clone, filler word removal, and studio-quality processing.',
    category: Category.AUDIO, affiliateLink: 'https://descript.com?via=ainexus',
    iconName: 'FileAudio', color: '#0ea5e9', accentColor: '#0284c7',
    userBadge: 'Most innovative', pricing: 'Free + from $16/month billed annually', bestFor: 'Podcasters & video creators',
    features: ['Text-based audio & video editing', 'Overdub (AI voice clone)', 'Filler word removal', 'Screen recording', 'Multitrack editing'],
    pros: ['Completely unique editing workflow — edit audio like a document', 'Filler word removal saves hours', 'Best for creators who hate traditional timeline editing', 'Screen recording built in'],
    cons: ['Steeper learning curve than Podcastle', 'Overdub requires voice training upfront', 'Heavier app — not as fast as simpler tools'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '60 media minutes/month · 100 AI credits (one-time) · Basic editing' },
      { tier: 'Hobbyist', price: '$16/month billed annually', highlight: '10 media hours/month · 400 AI credits/month · 1080p watermark-free export · Underlord AI co-editor' },
      { tier: 'Creator', price: '$24/month billed annually', highlight: '30 media hours/month · 800 AI credits/month · 4K export · Unlimited stock media library' },
      { tier: 'Business', price: '$50/person/month', highlight: '40 media hours · 1,500 AI credits (per the vendor pricing page)' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Contact sales' },
    ],
    setupSteps: [
      'Download Descript from descript.com or use the web app. Upload your audio or video file — transcription starts automatically.',
      'Read through the transcript. Select any word or phrase you want to delete — pressing backspace removes it from both the transcript and the audio/video.',
      'Use "Remove Filler Words" (Edit menu) to strip all "um", "uh", and "you know" instances in one click. This alone saves 20–30 minutes per episode.',
      'For Overdub: go to Settings → Overdub and record 10 minutes of training audio. After processing (~30 min), you can type corrections and Descript speaks them in your voice.',
    ],
    dailyUseCases: [
      'Upload a podcast interview and delete the entire section where a guest went off-topic — just select the text, hit delete, done',
      'Strip all filler words from a 45-minute recording with one click — Descript finds every "um" and "uh" automatically',
      'Fix a stumbled line mid-recording using Overdub: type the correct sentence and Descript inserts your AI voice seamlessly',
      'Record a screen tutorial with the built-in recorder, transcribe it automatically, then use the transcript for your YouTube description',
      'Export a podcast clip as a social video: add captions, background, and music directly in Descript without switching tools',
    ],
    notForYou: 'Users who primarily want to record and do light cleanup. Descript\'s power is in editing complex content. If you just want to record a clean solo podcast and publish it, Podcastle is simpler and cheaper.',
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Plan prices re-checked against Descript\'s pricing page on 21 December 2026 and still match; Business ($50/person/month) and Enterprise tiers added to the breakdown.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.4, count: 782, url: 'https://www.trustpilot.com/review/descript.com' },
      g2: { rating: 4.6, count: 564 },
      reddit: 'Positive — r/podcasting, r/videography, r/youtubers',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
  },

  // PRODUCTIVITY (additional)
  {
    id: 'p3', slug: 'perplexity',
    // Task 4 (AEO/GEO): external entity links for Perplexity AI (the company).
    sameAs: [
      'https://www.wikidata.org/wiki/Q124333951',
      'https://www.crunchbase.com/organization/perplexity-ai',
      'https://www.producthunt.com/products/perplexity-ai',
    ],
    name: 'Perplexity Pro', tagline: 'AI-powered search that cites every answer',
    description: 'Perplexity is the AI search engine replacing Google for millions of users. Ask any question and get a direct, cited answer with sources — no ads, no SEO spam, no clicking through ten pages.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://perplexity.ai?via=ainexus',
    iconName: 'Globe', color: '#06b6d4', accentColor: '#0891b2',
    userBadge: 'Best AI search', pricing: 'Free + $20/month Pro', bestFor: 'Researchers, students & power users',
    features: ['Real-time web search with citations', 'Claude, GPT-4 & Gemini access in one', 'File & image upload analysis', 'Spaces for team research', 'API access'],
    pros: ['Every answer is sourced — no hallucinated facts', 'Searches the live web in real time', 'Access to multiple AI models on one plan', 'Best research workflow available'],
    cons: ['Not ideal for creative writing or long-form content', 'Pro plan ($20/month) needed for full model access', 'Can miss nuanced opinions that aren\'t well-documented online'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Unlimited basic searches · Limited Pro searches · Real-time web results · Image generation (3/day)' },
      { tier: 'Pro', price: '$20/month', highlight: 'Much higher Pro search limits · Choice of frontier models from OpenAI, Anthropic and Google · File uploads · Spaces · API credits ($5/month included)' },
    ],
    setupSteps: [
      'Go to perplexity.ai — the free plan works instantly with no sign-up required. For Pro features, create an account and subscribe.',
      'Type your question naturally — Perplexity searches the web in real time and synthesises a direct answer with numbered citations.',
      'Click any citation number to verify the source directly — all answers are traceable. This makes it safe for research and fact-checking.',
      'Try "Focus" modes: Academic mode searches only peer-reviewed papers. YouTube mode searches video transcripts. Wolfram Alpha mode handles maths.',
    ],
    dailyUseCases: [
      'Research a new AI tool in 30 seconds — ask "What are the pros and cons of [tool]?" and get a sourced summary instantly',
      'Fact-check claims before publishing: paste a statistic and ask Perplexity to verify it with current sources',
      'Upload a PDF report and ask questions about it — Perplexity reads and cites specific sections in its answers',
      'Use Spaces to build a shared research hub for a project — all team members query the same curated source set',
      'Replace 20 browser tabs: ask complex multi-part research questions and get one organised, cited answer',
    ],
    notForYou: 'Users who primarily need long-form writing or creative content generation. Perplexity is a research and information tool — for drafting articles, emails, and copy, Writesonic or Jasper are better suited.',
    titleTemplate: 'Perplexity AI Review 2026: Is It Better Than Google? | AI Nexus',
    lastVerifiedISO: '2026-05-15',
    researchSources: {
      trustpilot: { rating: 4.5, count: 924, url: 'https://www.trustpilot.com/review/perplexity.ai' },
      g2: { rating: 4.6, count: 184 },
      reddit: 'Positive — r/ChatGPT, r/productivity, r/MachineLearning',
      lastVerified: '2026-05-13',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'May 2026', note: 'Pro plan confirmed at $20/month. Free tier: limited Pro searches. Model access within Pro tier verified.' },
      { date: 'December 2026', note: 'Removed per-day Pro search counts and retired model names (GPT-4o, Claude 3.5) because limits and model lineups change often. See perplexity.ai/pro for current limits.' },
    ],
  },

  // DESIGN (additional)
  {
    id: 'd3', slug: 'canva-ai',
    // Task 4 (AEO/GEO): external entity links for Canva (the underlying product).
    sameAs: [
      'https://www.wikidata.org/wiki/Q136783069',
      'https://www.crunchbase.com/organization/canva',
      'https://www.producthunt.com/products/canva',
    ],
    titleTemplate: 'Canva AI Review 2026: What\'s Actually Free vs Paid? | AI Nexus',
    name: 'Canva AI', tagline: 'AI design tools built into the world\'s most popular design platform',
    description: 'Canva AI brings powerful AI features to the world\'s largest design platform. Generate images, write copy, remove backgrounds, animate designs, and transform ideas into polished graphics — all without leaving Canva.',
    category: Category.DESIGN, affiliateLink: 'https://canva.com?via=ainexus',
    iconName: 'Palette', color: '#7c3aed', accentColor: '#00c4cc',
    userBadge: 'Most versatile', pricing: 'Free + $15/month Pro', bestFor: 'Everyone — from beginners to pros',
    features: ['Magic Write AI copywriter', 'Text-to-image generation', 'Magic Eraser & background removal', 'Magic Resize for any format', 'AI presentation builder'],
    pros: ['All-in-one platform — design, write, and publish in one place', 'World\'s largest template library (100M+)', 'Excellent free plan with AI features', 'No design experience needed'],
    cons: ['AI image quality below dedicated tools like Leonardo.ai', 'Can feel overwhelming with too many options', 'Heavy internet dependency — offline access limited'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '250,000+ templates · 5GB storage · Magic Eraser (limited) · Basic AI features · Collaborate with up to 10 people' },
      { tier: 'Pro', price: '$15/month', highlight: 'All AI features · 1TB storage · Background remover · Magic Resize · Brand Kit · Schedule social posts · 100 million premium elements' },
      { tier: 'Teams', price: '$10/month per person', highlight: 'Everything in Pro · Brand controls · Advanced collaboration · Template locking · Centralised billing' },
    ],
    setupSteps: [
      'Sign up free at canva.com — you get 250,000+ templates and limited AI features immediately. Pro trial available for 30 days.',
      'Search for your design type: "Instagram post", "YouTube thumbnail", "pitch deck" — Canva shows templates sized correctly for that format.',
      'Try Magic Write: click the text tool, type "/" and select Magic Write — describe what you need and Canva generates the copy inside your design.',
      'Use Magic Resize (Pro): design once at 1080×1080, then click Resize → select all platforms and Canva automatically adapts your layout for every size.',
    ],
    dailyUseCases: [
      'Create a week\'s worth of social media posts using a brand template — swap out photos and captions in 15 minutes',
      'Use Magic Eraser to remove an unwanted person or object from a product photo — no Photoshop skills needed',
      'Generate a custom AI image for a blog post hero — describe the concept and Canva creates it inside the exact template dimensions',
      'Build a pitch deck from scratch: ask the AI presentation builder to generate slides from a bullet-point brief',
      'Schedule all social media content directly from Canva to Instagram, Facebook, and LinkedIn — no third-party scheduler needed for basic use',
    ],
    notForYou: 'Professional graphic designers or photographers who need layer-level control, RAW file editing, complex masking, or custom vector tools. Canva\'s AI features are excellent for non-designers and efficient for content creators — but Adobe Illustrator, Photoshop, or Figma provide the control that professional design work demands.',
    lastVerifiedISO: '2026-05-10',
    researchSources: {
      trustpilot: { rating: 4.4, count: 14237, url: 'https://www.trustpilot.com/review/www.canva.com' },
      g2: { rating: 4.7, count: 4218 },
      reddit: 'Positive — r/graphic_design, r/socialmedia, r/Entrepreneur',
      lastVerified: '2026-05-13',
    },
    indiaPricing: {
      free: 'Free (basic AI features)',
      paid: '₹1,250/month Pro',
      note: 'UPI + Indian debit/credit cards. Hindi UI and regional template support.',
    },
    reviewType: 'research-based',
  },

  // PRODUCTIVITY
  {
    id: 'p1', slug: 'notion-ai',
    // Task 4 (AEO/GEO): external entity links for Notion (the underlying product).
    sameAs: [
      'https://www.wikidata.org/wiki/Q60747998',
      'https://www.crunchbase.com/organization/notion',
      'https://www.producthunt.com/products/notion',
    ],
    name: 'Notion AI', tagline: 'AI built directly inside your notes and workspace',
    description: 'Notion AI gives you the power of AI directly inside your notes, docs, and team wikis. Summarise meetings, write drafts, translate, and automate tasks without switching apps.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://notion.so?via=ainexus',
    iconName: 'FileText', color: '#6366f1', accentColor: '#4f46e5',
    userBadge: 'Most popular', pricing: 'AI on Business ($20/seat/month); Free and Plus get limited AI responses', bestFor: 'Teams & knowledge workers',
    features: ['AI writing in docs', 'Auto-summarise pages', 'Action items from meetings', 'AI database fills'],
    pros: ['Built into your existing workflow', 'Great for teams', 'Covers writing, tasks, and wikis'],
    cons: ['Full AI requires the Business plan', 'Per-seat pricing adds up for teams'],
    lastVerifiedISO: '2026-12-21',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against notion.com/pricing on 21 December 2026: Free $0, Plus $10/seat/month, Business $20/seat/month, Enterprise custom. Notion AI is available on Business and Enterprise; Free and Plus include a limited number of complimentary AI responses. The earlier "$10/month add-on" claim was removed.' },
    ],
    researchSources: {
      trustpilot: { rating: 4.4, count: 5214, url: 'https://www.trustpilot.com/review/www.notion.so' },
      g2: { rating: 4.7, count: 5432 },
      reddit: 'Mixed — r/Notion, r/productivity, r/selfhosted',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free Notion (limited AI responses)',
      paid: 'India price not listed — check Notion\'s pricing page',
      note: 'International card often required. GST may apply to Indian billing.',
    },
    reviewType: 'research-based',
  },
  {
    id: 'p2', slug: 'taskade',
    name: 'Taskade', tagline: 'AI-powered tasks, projects and team collaboration — now leading with Taskade Genesis',
    description: 'Taskade combines AI task management, project planning, and team chat in one workspace. Build custom AI agents to automate your workflows; the vendor now also leads with "Taskade Genesis", an AI app builder.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://www.taskade.com/?via=rlqcxz',
    iconName: 'CheckSquare', color: '#ec4899', accentColor: '#db2777',
    userBadge: 'Free plan ✓', pricing: 'Free + from $6/month (billed annually)', bestFor: 'Freelancers & small teams',
    features: ['AI task generation', 'Custom AI agents', 'Video collaboration', 'Mind maps & kanban', 'Workflow automation'],
    pros: ['Very feature-rich for the price', 'Custom AI agents automate workflows', 'Free plan to try it', 'Covers tasks + chat + docs + AI'],
    cons: ['Interface takes a week to learn', 'Mobile app needs improvement', 'Free plan has no monthly AI credits'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'No monthly AI credits · Up to 10 automation runs/month · 2 users · 3 deployed AI apps · 1 workspace' },
      { tier: 'Starter', price: '$6/month billed annually', highlight: 'Entry paid tier' },
      { tier: 'Pro', price: '$10/month billed annually', highlight: '50,000 AI credits/month · Unlimited agents · 1,000 automation runs/month · 10 users' },
      { tier: 'Business', price: '$25/month billed annually', highlight: '150,000 AI credits · Unlimited users · 10,000 automation runs' },
      { tier: 'Max', price: '$100/month billed annually', highlight: 'Highest usage tier · Enterprise and lifetime options also exist' },
    ],
    dailyUseCases: [
      'Paste a new client brief into the project AI agent — it generates a complete task breakdown with subtasks and realistic due dates in under 10 seconds',
      'Run the weekly report agent: it scans all projects and produces a plain-English summary of what\'s done, what\'s overdue, and what\'s next',
      'Use Mind Map view for morning brainstorming sessions on a new project structure before converting to tasks',
      'Jump on a built-in video call with a teammate directly inside the task being discussed — no Zoom link required',
      'Let the automation trigger the next project phase when a milestone task is marked complete, including notifying relevant team members',
    ],
    setupSteps: [
      'Sign up at taskade.com — the free plan has no credit card requirement. It includes 2 users, 1 workspace, 3 deployed AI apps and up to 10 automation runs a month; all view types (kanban, list, mind map, calendar) are available.',
      'Create your first workspace: name it after a client, project, or area of your life. Inside, create a Project and pick a view — start with List for task management or Mind Map for brainstorming.',
      'Try the AI project generator: open a new project, click the AI button, type your goal in plain English (e.g. "Launch a YouTube channel about AI tools"), and Taskade generates a full task breakdown with subtasks in under 10 seconds.',
      'Build a custom AI agent: go to Agents → New Agent, describe what it should do (e.g. "Generate a weekly status summary for this project every Monday"), and assign it to your workspace. It runs automatically without prompting.',
    ],
    lastVerifiedISO: '2026-12-21',
    notForYou: 'Large enterprises that need complex role-based permission systems, SOC2 compliance, audit logs, enterprise SSO, and legal-grade data governance. Taskade is built for small, agile teams of 2–20 people. For enterprise project management at scale with compliance requirements, look at Asana Business or Monday Enterprise.',
    researchSources: {
      trustpilot: { rating: 4.4, count: 188, url: 'https://www.trustpilot.com/review/taskade.com' },
      g2: { rating: 4.7, count: 584 },
      reddit: 'Positive — r/productivity, r/freelance',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free (2 users, 1 workspace)',
      paid: 'Starter from $6/month billed annually (billed in USD)',
      note: 'No INR price is listed on the pricing page; an international card is likely needed.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against taskade.com/pricing on 21 December 2026: Starter $6, Pro $10, Business $25 and Max $100 per month (all billed annually), plus Enterprise and lifetime options; the free plan has no monthly AI credits. Earlier $8/$16 tiers, "unlimited projects" and the INR "Plus" price were removed.' },
      { date: 'May 2026', note: 'Free plan confirmed: unlimited projects, 1K AI credits/month. AI Agents feature now available on free tier.' },
    ],
  },

  // ── Week 1 additions: Cursor AI + Lovable ─────────────────────────────────

  // CODING
  {
    slug: 'cursor', id: 'c2',
    name: 'Grok Build (formerly Cursor)', tagline: 'The AI coding agent included in Grok subscriptions',
    description: 'Cursor was renamed Grok Build on 30 November 2026. Grok Build is now included in Grok subscriptions; current official prices and usage limits are listed on Grok’s pricing page. Its agent can search a codebase, edit multiple files, run terminal commands, and fix errors.',
    category: Category.CODING, affiliateLink: 'https://grok.com/',
    iconName: 'Code2', color: '#2563eb', accentColor: '#1d4ed8',
    userBadge: 'Most wanted', pricing: 'Free + Grok subscriptions from $8/month', bestFor: 'Developers who want AI built in — not bolted on',
    notForYou: 'Developers who need a standalone editor subscription or a specific usage quota should verify the current Grok plan details before committing; Grok Build is included with Grok subscriptions and published allowances vary by tier.',
    lastVerifiedISO: '2026-12-18',
    researchSources: {
      trustpilot: { rating: 4.4, count: 312, url: 'https://www.trustpilot.com/review/cursor.com' },
      g2: { rating: 4.6, count: 189 },
      reddit: 'Strongly positive — r/cursor, r/webdev, r/programming',
      lastVerified: '2026-06-01',
    },
    indiaPricing: {
      free: 'Free (limited Grok Build agent requests)',
      paid: 'From $8/month (Grok Plus; includes Grok Build)',
      note: 'Grok Build is included with Grok subscriptions; the free tier has limited agent requests. Check the official page for current rates, regional availability, and usage limits.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'June 2026', note: 'Tool entry created. Pricing researched: Hobby free, Pro $20/mo, Business $40/user/mo.' },
      { date: 'September 2026', note: 'Pricing updated to Cursor\'s credit-based plans: Hobby free, Pro $20/mo, Pro+ $60/mo, Ultra $200/mo, Teams $40/user/mo. Removed outdated 500-fast-requests figure.' },
      { date: 'December 2026', note: 'Cursor was renamed Grok Build on 30 November 2026. Grok’s official pricing lists Free, Plus ($8/mo), Premium ($30/mo), Super ($100/mo), and Ultra ($200/mo), with Grok Build included. It does not publish separate Pro+, or team pricing; custom plans are sales-led.' },
    ],
    features: ['Codebase search', 'Multi-file edits', 'Terminal commands', 'Error fixing', 'Grok subscription usage allowances'],
    pros: ['Included with Grok subscription tiers', 'Official help describes codebase search, multi-file edits, terminal commands, and error fixing', 'A free tier is listed with limited agent requests'],
    cons: ['No separate Grok Build subscription is listed', 'Agent usage allowances vary by Grok tier', 'Check current regional availability and plan terms before subscribing'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Limited Grok Build agent requests' },
      { tier: 'Plus', price: '$8/month', highlight: 'Grok Build included with a shared AI usage pool' },
      { tier: 'Premium', price: '$30/month', highlight: 'Grok Build included with 4x the Plus usage' },
      { tier: 'Super', price: '$100/month', highlight: 'Grok Build included with 15x the Plus usage' },
      { tier: 'Ultra', price: '$200/month', highlight: 'Grok Build included with 50x the Plus usage' },
    ],
    setupSteps: [
      'Open Grok Build’s official product and help pages to confirm the current installation steps and supported platforms.',
      'Review the official documentation for codebase search, multi-file edits, terminal commands, and error fixing.',
      'Check Grok’s pricing page for the current subscription tiers and Grok Build usage allowances.',
    ],
    dailyUseCases: [
      'Ask the documented agent to search the codebase for an unfamiliar function or flow.',
      'Use a multi-file edit request for a change that spans related files, then review the proposed output.',
      'Use terminal commands when a task needs the agent to run a command.',
      'Ask the agent to investigate an error and propose a fix.',
      'Check the plan allowance before using the agent heavily.',
    ],
  },

  // CODING
  {
    slug: 'lovable', id: 'c3',
    name: 'Lovable', tagline: 'Build full-stack apps from prompts — no code required',
    description: 'Lovable is an AI vibe-coding platform that turns natural language prompts into full-stack web applications. Describe what you want to build, and Lovable generates React + Supabase apps that are instantly deployed and production-ready — without writing a single line of code.',
    category: Category.CODING, affiliateLink: 'https://lovablelabs.pxf.io/xJ6y5d?utm_source=lovable&utm_medium=affiliate', // 30% recurring affiliate available
    iconName: 'Sparkles', color: '#ec4899', accentColor: '#db2777',
    userBadge: 'Vibe coding 🔥', pricing: 'Free + from $25/month ($21 billed yearly)', bestFor: 'Non-developers, solopreneurs & rapid prototypers',
    notForYou: 'Teams building complex enterprise-grade SaaS with custom infrastructure, legacy backend integrations, advanced state management, or strict code quality standards. Lovable is for rapid prototyping and MVPs — generated code needs developer review for high-traffic or sensitive-data apps.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 4.5, count: 143, url: 'https://www.trustpilot.com/review/lovable.dev' },
      g2: { rating: 4.6, count: 97 },
      reddit: 'Positive — r/SideProject, r/nocode, r/webdev',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free (5 build credits/day, 30/month cap)',
      paid: '$25/month Pro (billed in USD)',
      note: 'Billed in USD, so check that your card supports international payments. The free plan needs no payment and gives 5 build credits a day, capped at 30 a month.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Free (5 msg/day), Starter $25/mo, Pro $50/mo. Affiliate link 30% recurring via lovable.dev referral programme.' },
      { date: 'December 2026', note: 'Pricing and plan details refreshed from Lovable\'s pricing page and docs (checked 4 December 2026): credit-based Free, Pro from $25/mo ($21 billed yearly) and Business from $50/mo, replacing the June message-based plans. Trustpilot and G2 ratings carried over from June and not re-checked.' },
      { date: 'December 2026', note: 'Plans re-checked against Lovable\'s pricing page on 21 December 2026 and still match (Free 5 credits/day and 30/month, Pro $25/month, Business $50/month, Enterprise). Verified students and teachers can get 50% off Pro for up to 12 months per Lovable\'s docs.' },
    ],
    features: ['Prompt-to-full-stack app', 'React + Supabase auto-generation', 'Instant deployment on subdomain', 'Git sync (GitHub, GitLab, Bitbucket) on every plan', 'Built-in database & auth'],
    pros: ['Fastest path from idea to working deployed app — under 10 minutes for simple tools', '30% recurring affiliate commission — best in the vibe-coding category', 'Free plan gives 5 build credits a day (30 a month cap) and Git sync — enough to start a real app', 'Handles both frontend and backend (Supabase integration is automatic)'],
    cons: ['Free plan is small: 5 build credits a day, capped at 30 a month', 'Credits are spent by task complexity, so monthly cost is harder to forecast', 'Complex business logic still requires a developer to review and adjust', 'Tightly coupled to Supabase — switching backends requires manual work'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '5 build credits a day (30 a month cap) · Daily chat allowance · Git sync · Unlimited workspace members · No credit card required' },
      { tier: 'Pro', price: '$25/month ($21 billed yearly)', highlight: '100 credits a month, scaling to 10,000 · Custom domains · Code editing and download · Remove the Lovable badge · Credit rollovers and top-ups · Email support' },
      { tier: 'Business', price: '$50/month ($42 billed yearly)', highlight: '100 credits a month, scaling to 10,000 · SSO · Role-based access · Security center · Priority support · Design templates' },
    ],
    setupSteps: [
      'Sign up at lovable.dev — free plan gives 5 daily build credits, no credit card. Subdomain deployment included instantly.',
      'Type a prompt: "Build a task manager with login, task list with due dates, and completion." Lovable generates the full React + Supabase app in under 2 minutes.',
      'Iterate by chat: "Add dark mode", "Make cards draggable". Each prompt refines the app without breaking prior functionality.',
      'Click Deploy to publish live. Connect GitHub for the full codebase. Custom domains on paid plans.',
    ],
    dailyUseCases: [
      'Spinning up an internal admin tool: dashboard showing top affiliate links — connected to Supabase, deployed in under an hour.',
      'Prototyping a SaaS idea with real data persistence to show investors — no developer needed.',
      'Building newsletter landing pages with A/B variants: generate both, deploy both, split test.',
      'Creating client-facing project status portals from a single prompt per client.',
      'Replacing Webflow or Bubble — Lovable\'s output is a real GitHub repo, not a locked format.',
    ],
  },

  {
    // Target keyword: "emergent ai review 2026" / "emergent.sh review" — low competition, rising term
    // Duplicate check: grep -c "slug: 'emergent'" constants.ts + prerender.mjs → 0 and 0 before this edit
    slug: 'emergent', id: 'c9',
    name: 'Emergent', tagline: 'Prompt-to-app AI builder — YC-backed, $100M ARR in under 8 months',
    description: 'Emergent (emergent.sh) is an AI "vibe coding" platform that builds full-stack web and mobile apps from natural-language prompts, then deploys and hosts them. Backed by Y Combinator and reportedly growing from $100K to $100M in annualized revenue in under 8 months, it competes directly with Bolt, Lovable, and Replit — with a credit-based pricing model that reviewers consistently flag as the tool\'s biggest downside.',
    category: Category.CODING, affiliateLink: 'https://emergent.sh', // Official affiliate program exists (partners.emergent.sh, Rewardful, 20% recurring for 6 months) — not yet applied/approved for AI Nexus; using official URL until an approved referral link is available
    iconName: 'Sparkles', color: '#6366f1', accentColor: '#4f46e5',
    userBadge: 'Vibe coding 🔥', pricing: 'Free + $20/month', bestFor: 'Non-technical founders who want a full working app, not just a UI mockup',
    notForYou: 'Budget-conscious builders and anyone doing frequent small iterations — the credit-based model means costs can climb fast mid-project, and this is the single most repeated complaint across Trustpilot and Reddit. If you mainly need frontend components, v0 is cheaper and more predictable.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 2.7, count: 400, url: 'https://www.trustpilot.com/review/emergent.sh' },
      reddit: 'Mixed to negative — r/vibecoding, r/nocode (credit-burn complaints dominate; some strongly positive complex-build reports)',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'No confirmed INR billing',
      paid: 'USD-only pricing (Stripe checkout)',
      note: 'No India-specific pricing, UPI support, or GST note found in this pass — stating that plainly rather than assuming parity with tools that do offer INR billing. Notably founded by India-based twin brothers Mukund and Madhav Jha.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'July 2026', note: 'Tool entry created. Pricing verified across 6 independent sources: Free (10 credits/mo), Standard $20/mo (100 credits), Pro $200/mo (750 credits, 1M context). Team/Enterprise tier structure conflicted between sources — flagged rather than guessed. Trustpilot rating (~2.7/5, 400+ reviews) is an aggregator-reported approximation; direct fetch was blocked by bot detection.' },
      { date: 'December 2026', note: 'Plan prices re-checked against Emergent\'s pricing page on 21 December 2026 and still match (Standard $20, Pro $200). The page now lists two custom tiers: Business (RBAC, SSO, shared team workspaces) and Enterprise (audit logs, VPC, user-level credit limits).' },
    ],
    features: ['Prompt-to-full-stack web + mobile app', 'Auto deploy + hosting', 'GitHub save/sync', '1M-token context window (Pro)', 'Custom agent creation (Pro)', 'Day-one access to Claude Fable 5'],
    pros: ['Builds full end-to-end apps (frontend + backend + deploy), not just UI scaffolding', 'Fast-growing, well-funded (Series B, Khosla Ventures + SoftBank) — less startup-risk than smaller competitors', '1M-token context window on Pro handles genuinely large, complex builds', 'Reported "black magic" results on complex builds by some Reddit users spending at the Pro tier'],
    cons: ['Credit-based pricing is the most consistent complaint across every review source — costs can escalate quickly mid-project', 'Free plan (10 credits/month) is too limited to build anything real', 'Trustpilot sentiment is mixed to negative (~2.7/5), concentrated on billing and refund disputes', 'Team/Enterprise tier structure is now listed on the pricing page as separate custom Business and Enterprise tiers'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '10 credits/month · enough to test the workflow, not to ship a real project' },
      { tier: 'Standard', price: '$20/month ($17/mo annual)', highlight: '100 credits/month · private project hosting · GitHub save & collaboration' },
      { tier: 'Pro', price: '$200/month ($167/mo annual)', highlight: '750 credits/month · 1M-token context window · custom agents · priority support' },
      { tier: 'Business', price: 'Custom', highlight: 'RBAC · SSO · shared team workspaces (per Emergent\'s pricing page, December 2026)' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Audit logs · VPC · user-level credit limits' },
    ],
    setupSteps: [
      'Sign up at emergent.sh — free plan gives 10 credits/month, no credit card required to start.',
      'Describe the app you want in plain English — Emergent plans and scaffolds a full-stack build, not just a frontend.',
      'Iterate by chat to refine features; each meaningful change consumes credits, so batch requests where possible to control cost.',
      'Deploy directly from the platform, or connect GitHub to take the generated codebase for manual development.',
    ],
    dailyUseCases: [
      'Building a complete MVP with backend logic for a non-technical founder to demo to investors',
      'Prototyping an internal business tool that needs real data persistence, not just a mockup',
      'Testing whether a product idea is viable before committing engineering budget to it',
      'Rapid iteration on a single well-scoped app where credit cost is budgeted in advance',
    ],
  },

  // ── Week 4: Windsurf — CODING category (now Devin Desktop) ───────────────
  // CODING
  {
    slug: 'windsurf', id: 'c4',
    name: 'Devin Desktop (formerly Windsurf)', tagline: 'The AI code editor with published free and paid plans',
    description: 'Windsurf was renamed Devin Desktop in June 2026 after Cognition acquired it. Devin’s current page lists Free, Pro, Max, and Teams plans. The free plan includes unlimited inline edits and Tab completions; paid plan pricing and usage terms are published by Devin.',
    category: Category.CODING, affiliateLink: 'https://devin.ai/desktop',
    iconName: 'Wind', color: '#10b981', accentColor: '#059669',
    userBadge: 'Free plan available', pricing: 'Free + $20/month Pro', bestFor: 'Developers comparing free, individual, and team coding plans',
    notForYou: 'Developers who need a specific feature or quota should verify it on Devin’s current plan page before committing; published features and usage terms can change.',
    lastVerifiedISO: '2026-12-18',
    researchSources: {
      g2: { rating: 4.5, count: 78 },
      reddit: 'Positive — r/windsurf, r/cursor, r/webdev, r/programming',
      lastVerified: '2026-06-11',
    },
    indiaPricing: {
      free: 'Free (generous completions, no hard monthly cap)',
      paid: '~₹1,670/month Pro ($20)',
      note: 'Devin’s published Teams price is a flat $80/month for up to 100 members, not a per-user rate. Check the vendor page for current availability and plan terms.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Free plan (generous completions), Pro $15/month, Teams $35/month per user. No public affiliate programme at time of entry.' },
      { date: 'December 2026', note: 'Windsurf was renamed Devin Desktop (June 2026, Cognition). Devin’s official page lists Free, Pro ($20/mo), Max ($200/mo), and Teams at a flat $80/mo for up to 100 members.' },
    ],
    features: [
      'Unlimited inline edits and Tab completions on the free plan',
      'Pro and Max individual plans',
      'Teams plan with shared on-demand credits',
      'AI chat with full project context',
      'Checkpoint-based task execution',
    ],
    pros: [
      'Most generous free plan of any major AI code editor — Codeium\'s free-first DNA means free usage is genuinely functional, not token-starved',
      'The Free plan includes unlimited Tab completions and inline edits',
      'Cascade agentic mode uses confirmation checkpoints before executing changes — safer than fully autonomous agents for cautious users',
      'Free plan includes unlimited inline edits and Tab completions, according to Devin’s plan page',
      'Teams pricing is listed as a flat $80/month for up to 100 members, with shared credits',
    ],
    cons: [
      'Plan usage limits and regional terms should be confirmed directly with Devin',
      'This page does not include hands-on testing or a comparative performance benchmark',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Unlimited inline edits and Tab completions' },
      { tier: 'Pro', price: '$20/month', highlight: 'See Devin’s official page for current features and usage limits' },
      { tier: 'Max', price: '$200/month', highlight: 'See Devin’s official page for current features and usage limits' },
      { tier: 'Teams', price: '$80/month flat', highlight: 'Up to 100 members · Shared on-demand credits' },
    ],
    setupSteps: [
      'Use Devin’s official desktop page to confirm current downloads and supported platforms.',
      'Review Devin’s published plan page for the features and quotas included in Free, Pro, Max, and Teams.',
      'Start with the free plan if it meets your needs, and review plan limits before upgrading.',
    ],
    dailyUseCases: [
      'Use the free plan’s listed inline edits and Tab completions for lightweight coding assistance.',
      'Compare Pro and Max quotas against your expected usage before upgrading.',
      'For teams, compare the flat monthly Teams fee with your member count and shared-credit needs.',
      'Confirm current product features and billing terms directly with Devin.',
    ],
  },

  // ── Fix: Bolt.new — CODING category ─────────────────────────────────────
  // Was already generating a live, indexed static page via prerender.mjs's
  // separate TOOLS array, but had no entry here — meaning App.tsx's
  // `TOOLS.find(t => t.slug === slug)` returned null and crashed every real
  // visitor to NotFoundPage the instant React hydrated, despite Google
  // actively indexing and ranking the page. Also absent from the homepage grid.
  // CODING
  {
    slug: 'bolt', id: 'c7',
    name: 'Bolt.new', tagline: 'Build full-stack web apps from prompts in your browser',
    description: 'Bolt.new is a browser-based AI development environment from StackBlitz. Describe what you want to build and Bolt generates, runs, and deploys a full-stack application using any JavaScript framework — React, Vue, Astro, and more — with no local setup required.',
    category: Category.CODING, affiliateLink: 'https://bolt.new', // No public affiliate programme yet — monitor bolt.new for referral options
    iconName: 'Zap', color: '#f59e0b', accentColor: '#d97706',
    userBadge: 'Fastest browser prototyping', pricing: 'Free (token-based) + from $25/month Pro', bestFor: 'JavaScript developers and technical founders who want to prototype fast',
    features: ['Full-stack app generation from prompts', 'Runs entirely in-browser (WebContainers)', 'One-click deploy to Netlify', 'Supports React, Vue, Astro, Svelte', 'Live preview with instant hot reload'],
    pros: [
      'Zero local setup — write, run, and deploy from the browser tab',
      'Fastest path from prompt to a working, deployed full-stack app',
      'Supports a wide range of JS frameworks, not locked to one stack',
      'Free tier is enough to prototype and test the workflow',
    ],
    cons: [
      'Token-based free plan runs out quickly on larger projects',
      'Generated code needs developer review before production use',
      'Less suited to large, established codebases than Cursor or Windsurf',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '300K tokens daily limit · 1M tokens/month · Up to 3 collaborators · Bolt branding · 10MB upload limit' },
      { tier: 'Pro', price: '$25/month billed monthly', highlight: 'No daily token limit · From 10M tokens/month · Custom domain · No branding · Token rollover (yearly billing saves up to 28%)' },
      { tier: 'Teams', price: '$30/seat/month billed monthly', highlight: 'Team plan · Enterprise is custom' },
    ],
    notForYou: 'Not the right tool for maintaining large, established production codebases with complex CI/CD — Bolt is built for rapid prototyping and greenfield builds. For day-to-day work inside an existing repo, an AI-native editor like Cursor or Windsurf is a better fit.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      reddit: 'Positive — r/webdev, r/SaaS, praised for fast prototyping speed',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free (token-based, no card required)',
      paid: '$25/month Pro (billed in USD)',
      note: 'Billed in USD — international card required.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'December 2026', note: 'Pricing re-checked against bolt.new/pricing on 21 December 2026: Free (300K tokens daily, 1M monthly), Pro $25/month, Teams $30/seat/month, Enterprise custom. Earlier $20 Pro and $40 Team figures and the INR conversion were removed.' },
      { date: 'July 2026', note: 'Tool entry added to constants.ts. Page was previously live and indexed via prerender.mjs only, causing a hydration crash to Not Found for real visitors.' },
    ],
  },

  // ── Fix: Claude Code — CODING category ──────────────────────────────────
  // Same sync gap as Bolt.new above — live indexed page, but missing here.
  // CODING
  {
    slug: 'claude-code', id: 'c8',
    name: 'Claude Code', tagline: 'Agentic CLI coding tool by Anthropic — autonomous multi-file editing',
    description: 'Claude Code is Anthropic\'s terminal-based agentic coding tool. It operates autonomously in your local codebase — reading files, running tests, executing shell commands, and making multi-file edits — without requiring a GUI. It is included in Claude Pro, Max and Ultra subscriptions and can also be billed by API token consumption.',
    category: Category.CODING, affiliateLink: 'https://www.anthropic.com/claude-code', // No public affiliate programme — direct link only
    iconName: 'Terminal', color: '#d97757', accentColor: '#c2410c',
    userBadge: 'Most autonomous agent', pricing: 'Included in Claude Pro ($20/mo), Max ($100) and Ultra ($200); or API token billing', bestFor: 'Professional developers who want an autonomous AI agent for complex codebases',
    features: ['Autonomous multi-file editing', 'Runs tests and shell commands directly', 'Terminal-native — no GUI required', 'Reads and reasons over full local codebase', 'Subscription or API-token billing'],
    pros: [
      'Most autonomous of the major coding agents — plans and executes multi-step tasks with minimal prompting',
      'Included in Claude subscriptions, so light users get a flat monthly cost',
      'Deep codebase reasoning across many files in a single session',
      'Terminal-native workflow fits well into existing developer tooling',
    ],
    cons: [
      'API-token billing has no predictable monthly bill — Anthropic\'s docs cite an enterprise average of around $13 per developer per active day',
      'CLI-only — no built-in GUI for developers who prefer a visual editor',
      'Requires a Claude subscription or an Anthropic API key, and basic comfort with the terminal',
    ],
    pricingBreakdown: [
      { tier: 'Claude Pro', price: '$20/month ($17/month billed annually)', highlight: 'Includes Claude Code' },
      { tier: 'Claude Max', price: '$100/month', highlight: 'Includes Claude Code · higher usage' },
      { tier: 'Claude Ultra', price: '$200/month', highlight: 'Includes Claude Code · highest usage' },
      { tier: 'API tokens', price: 'Pay per token', highlight: 'Anthropic docs cite an enterprise average of around $13 per developer per active day ($150–250 per developer per month)' },
    ],
    notForYou: 'Not the right fit if you prefer working inside a GUI code editor rather than the terminal, or need a fixed cost with no usage-based surprises on API billing. Developers who want AI built into a visual editor experience are better served by Cursor or Windsurf.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      reddit: 'Strongly positive — r/ClaudeAI, r/programming, praised for autonomous multi-file task handling',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Not included in the Free Claude plan',
      paid: 'Pro $20/month or API usage-based billing (USD)',
      note: 'Billed in USD — international card or API billing account required.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against claude.com/pricing and Anthropic\'s cost docs on 21 December 2026: Claude Code is included in Pro, Max and Ultra and can also be billed by API tokens (enterprise average around $13 per developer per active day). The earlier "pay-as-you-go only" claim and the unverified "$0.50–$3.00 per session" figure were removed.' },
      { date: 'July 2026', note: 'Tool entry added to constants.ts. Page was previously live and indexed via prerender.mjs only, causing a hydration crash to Not Found for real visitors.' },
    ],
  },

  // ── GitHub Copilot — CODING category ──────────────────────────────────────
  // No public affiliate programme — monitor github.com/features/copilot for referral options
  // CODING
  {
    slug: 'github-copilot', id: 'c5',
    name: 'GitHub Copilot', tagline: 'AI pair programmer built into VS Code, JetBrains, and GitHub',
    description: 'GitHub Copilot is Microsoft\'s AI coding assistant, available as a plugin for VS Code, JetBrains, Neovim, and directly inside GitHub.com. It provides real-time inline code suggestions, multi-line completions, and a chat interface for explaining, debugging, and refactoring code — used by well over a million developers across the industry.',
    category: Category.CODING, affiliateLink: 'https://github.com/features/copilot', // No public affiliate programme — monitor for referral options
    iconName: 'Github', color: '#24292f', accentColor: '#0d1117',
    userBadge: 'Most widely used', pricing: 'Free (2,000 completions/month) + from $10/month Pro', bestFor: 'Professional developers already working in VS Code or JetBrains daily',
    notForYou: 'Developers who want an agentic tool that autonomously plans and executes multi-file changes with minimal supervision — Copilot\'s core experience is inline completion and chat, not autonomous multi-step execution like Cursor\'s Composer or Windsurf\'s Cascade. Also skip if you need deep codebase-wide refactoring in a single request; Copilot Workspace is improving here but is newer and less mature than dedicated agentic editors.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.5, count: 1842 },
      reddit: 'Mixed to positive — r/github, r/programming, r/webdev; praised for reliability, criticized by some for being outpaced on agentic features',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free plan (2,000 completions/month, no card) open to everyone; separate plan for verified students',
      paid: 'Pro $10/month (billed in USD)',
      note: 'International credit card or GitHub-supported payment method required.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'December 2026', note: 'Plans re-checked against github.com/features/copilot/plans on 21 December 2026: Free (2,000 completions/month, open to all), a Student plan, Pro $10/user/month (formerly Individual), Pro+ $39/user/month and Max $100/user/month, with usage billed as GitHub AI Credits. The earlier claim that the free tier is limited to students and OSS maintainers was removed; Business $19 was not re-verified.' },
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Individual $10/month, Business $19/user/month. Free tier limited to verified students/OSS maintainers.' },
    ],
    features: ['Inline code completions in VS Code, JetBrains, Neovim', 'Copilot Chat for explaining and debugging code', 'Copilot Workspace for task-based multi-file changes', 'Native integration inside GitHub.com (PRs, issues)', 'Support for 30+ programming languages'],
    pros: ['Deepest IDE integration of any AI coding tool — works natively in VS Code, JetBrains, and GitHub itself', 'Cheapest paid entry point among major AI coding assistants at $10/month', 'Backed by Microsoft/GitHub — most stable uptime and longest track record', 'Copilot Workspace adds agentic, task-based multi-file editing at no extra cost on paid plans'],
    cons: ['Free plan is limited to 2,000 completions a month', 'Less autonomous than newer agentic editors like Cursor Composer or Windsurf Cascade for large multi-file refactors', 'Chat context window and codebase awareness lag behind purpose-built AI-native editors'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '2,000 completions/month · No credit card · Open to all' },
      { tier: 'Pro (formerly Individual)', price: '$10/user/month', highlight: 'Unlimited completions · $15 monthly credits · Works in VS Code, JetBrains, Neovim & GitHub.com' },
      { tier: 'Pro+', price: '$39/user/month', highlight: '$70 monthly credits' },
      { tier: 'Max', price: '$100/user/month', highlight: '$200 monthly credits · usage billed as GitHub AI Credits' },
      { tier: 'Business', price: '$19/month per user', highlight: 'Organization-wide policy management · IP indemnity · Admin dashboard (not re-verified in December 2026)' },
    ],
    setupSteps: [
      'Install the GitHub Copilot extension from the VS Code or JetBrains marketplace, or enable it directly from github.com/settings/copilot. Sign in with your GitHub account.',
      'Start typing in any supported file — Copilot suggests inline completions as gray "ghost text". Press Tab to accept, or keep typing to ignore.',
      'Open Copilot Chat (Cmd/Ctrl + I in VS Code) to ask questions about your code, request explanations, or debug errors with full context of the open file.',
      'For multi-step tasks, use Copilot Workspace from a GitHub issue — describe the change, review the generated plan and file diffs, then create a pull request directly from the proposed changes.',
    ],
    dailyUseCases: [
      'Inline autocomplete while writing routine code — boilerplate, typed interfaces, and repetitive patterns complete almost instantly.',
      'Explaining unfamiliar code in a legacy repository — highlight a function and ask Copilot Chat what it does and why.',
      'Generating unit tests — select a function, ask Copilot to write test cases covering edge conditions.',
      'Reviewing a pull request — Copilot can summarize a diff and flag potential issues directly inside GitHub.com.',
      'Debugging a stack trace — paste the error into Copilot Chat for a likely root cause and fix suggestion.',
    ],
  },

  // ── v0 by Vercel — CODING category ────────────────────────────────────────
  // No public affiliate programme — monitor vercel.com/affiliates
  // CODING
  {
    slug: 'v0', id: 'c6',
    name: 'v0 by Vercel', tagline: 'Generate React and Tailwind UI components from text descriptions',
    description: 'v0 is a UI generation tool by Vercel that converts natural language descriptions into styled React and Tailwind CSS components. It is not a full-app builder — it is the fastest path from a UI description to production-ready, deployable component code, built for developers already working in the Vercel/Next.js ecosystem.',
    category: Category.CODING, affiliateLink: 'https://v0.dev', // No public affiliate programme — monitor vercel.com/affiliates
    iconName: 'Layout', color: '#000000', accentColor: '#404040',
    userBadge: 'Fastest UI generation', pricing: 'Free (7 messages/day) + from $30/user/month Plus', bestFor: 'Frontend developers and designers who need production-ready React components fast',
    notForYou: 'Non-developers looking to ship a complete working app with a database and backend — v0 generates frontend components only, not full-stack applications like Lovable or Bolt. Also skip if your project is not React/Tailwind based; generated output assumes that stack.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.4, count: 63 },
      reddit: 'Positive — r/nextjs, r/webdev, r/reactjs; praised for component quality, some noting limits run out fast on the free plan',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Free (7 messages/day, no card required)',
      paid: 'Plus $30/user/month (billed in USD)',
      note: 'International credit card required for paid plans. Free plan is usable for prototyping individual components but limits run out quickly with heavier daily use.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against v0.app/pricing on 21 December 2026: Free (7 messages/day), Plus $30/user/month (includes $30 monthly credits and $2 free daily credits; the page also shows a $90 figure that is ambiguous), Business $100/user/month, Enterprise custom. The earlier "Premium $10 / 5,000 credits" and 200-credit free plan were removed.' },
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Free (200 credits/month), Premium $10/month (5,000 credits), Team plans available. No public affiliate programme at time of entry.' },
    ],
    features: ['Text-to-React-component generation', 'Built-in Tailwind CSS styling', 'shadcn/ui component library integration', 'One-click deploy to Vercel', 'Copy-paste-ready code export'],
    pros: ['Fastest way to go from a UI description to clean, production-ready React + Tailwind code', 'Generated components follow modern best practices and integrate directly with shadcn/ui', 'Free plan requires no credit card and is genuinely usable for prototyping', 'Deep integration with Vercel and Next.js — one-click deploy for anyone already in that ecosystem'],
    cons: ['Primarily a frontend tool — backend, database and auth generation is limited compared with Lovable or Bolt', 'Free plan is limited to 7 messages a day', 'Best suited to React/Tailwind projects — less useful outside that stack'],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '7 messages/day · Deploy to Vercel · Design Mode · GitHub sync · No credit card required' },
      { tier: 'Plus', price: '$30/user/month', highlight: '$30 monthly credits per user · $2 free daily credits · Access to all models (the page also shows $90, which is ambiguous)' },
      { tier: 'Business', price: '$100/user/month', highlight: 'Team plan · Enterprise is custom' },
    ],
    setupSteps: [
      'Go to v0.dev and sign in with a Vercel or GitHub account — no credit card needed to start on the free plan.',
      'Type a description of the UI you want, e.g. "a pricing page with three tiers and a toggle for monthly/yearly billing." v0 generates a live-preview React + Tailwind component in seconds.',
      'Refine with follow-up prompts — "make the middle tier highlighted" or "add a dark mode toggle" — v0 updates the component while keeping prior changes intact.',
      'Copy the generated code directly into your project, or use the one-click deploy option to preview it live on a Vercel URL.',
    ],
    dailyUseCases: [
      'Generating a new landing page section from a text description in under a minute.',
      'Prototyping dashboard UI layouts before wiring up real data.',
      'Building on-brand form components with validation states already styled.',
      'Producing shadcn/ui-compatible components that drop straight into an existing Next.js codebase.',
      'Quickly exploring 2–3 visual variations of a component to compare before committing to one.',
    ],
  },

  // HEADSHOT
  {
    id: 'h1', slug: 'headshotpro',
    name: 'HeadshotPro', tagline: 'AI professional headshots in minutes — no photographer needed',
    description: 'HeadshotPro generates studio-quality professional headshots from selfies using AI. Upload a few casual photos and receive 30–70 polished headshots in 15 minutes to 2 hours — used by over 50,000 professionals for LinkedIn, CVs, and company directories.',
    category: Category.HEADSHOT, affiliateLink: 'https://www.headshotpro.com/?via=navneet',
    iconName: 'Camera', color: '#0ea5e9', accentColor: '#0284c7',
    userBadge: 'No photographer needed', pricing: 'From $29 one-time', bestFor: 'Professionals, job seekers & LinkedIn users',
    features: ['30–70 AI headshots per shoot', 'Multiple backgrounds & outfits', 'Delivery in ~15 min to ~2 hrs by package', 'Money-back Realism Guarantee'],
    pros: [
      'Dramatically cheaper than a professional photographer ($29 vs $150–$500)',
      'Multiple styles in one session — formal, casual, outdoor, studio',
      'Fast turnaround: about 30 minutes on Professional, 15 on Executive',
      'No travel, no scheduling — works from existing selfies',
    ],
    cons: [
      'No free plan — paid from the first photo',
      'Output quality depends heavily on input photo quality',
      'AI can occasionally distort fine details (glasses, earrings)',
    ],
    pricingBreakdown: [
      { tier: 'Basic', price: '$29 one-time', highlight: '30 headshots · 6 photo credits · ~2 hr delivery' },
      { tier: 'Professional', price: '$39 one-time', highlight: '50 headshots · 26 photo credits · 1 free redo · ~30 min delivery' },
      { tier: 'Executive', price: '$59 one-time', highlight: '70 headshots in 4K · 46 photo credits · 1 free redo · ~15 min delivery' },
    ],
    setupSteps: [
      'Go to headshotpro.com and choose a package (Basic $29 / Professional $39 / Executive $59). One-time payment, no subscription required.',
      'Upload 10–20 clear, well-lit selfies showing your face at different angles. Avoid sunglasses, hats, or heavy filters — the AI needs clear facial data to generate accurate results.',
      'Select your preferred backdrops and outfits from the style library, or let HeadshotPro choose for you.',
      'Wait for delivery — about 2 hours on Basic, 30 minutes on Professional, 15 minutes on Executive. HeadshotPro emails you when the batch is ready. Download all variations and pick your favourites for LinkedIn, your CV, or your company directory.',
    ],
    dailyUseCases: [
      'LinkedIn profile update — the #1 use case: a professional headshot increases LinkedIn profile views by up to 14x according to LinkedIn\'s own data.',
      'Job applications — most applicants submit CVs with no photo; a polished AI headshot on your LinkedIn significantly increases recruiter callbacks.',
      'Company "About Us" page — a uniform look across a remote team without coordinating a photographer shoot.',
      'Conference speaker bios and press kits — event organisers require a professional headshot; HeadshotPro delivers one in under 2 hours.',
      'Freelancer profiles on Upwork, Toptal, Fiverr — profile photo quality directly correlates with hiring rate on these platforms.',
    ],
    notForYou: 'HeadshotPro is not the right tool if you need full-body shots or action photos (it generates head-and-shoulder portraits only), require video headshots or animated profile images, or want a printed large-format photo for a physical display — AI-generated headshots can show compression artefacts at print sizes above A4. For bespoke personal branding shoots with multiple locations and outfit changes, a human photographer still delivers a more tailored result.',
    titleTemplate: 'HeadshotPro Review 2026: Is It Worth $29 for AI Headshots? | AI Nexus',
    lastVerifiedISO: '2026-05-28',
    researchSources: {
      trustpilot: { rating: 4.8, count: 2143, url: 'https://www.trustpilot.com/review/headshotpro.com' },
      g2: { rating: 4.7, count: 312 },
      reddit: 'Positive — r/LinkedInTips, r/jobs, r/artificial',
      lastVerified: '2026-05-28',
    },
    indiaPricing: {
      free: 'No free plan (no trial)',
      paid: '₹2,415 Basic (~$29 at current rates)',
      note: 'Billed in USD — international credit/debit card required. UPI not currently supported. Forex charges apply.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'May 2026', note: 'Tool entry created. Pricing verified: Basic $29, Standard $39, Premium $59. Trustpilot score 4.8 (2,143 reviews). Affiliate link active via headshotpro.com/?via=navneet.' },
    ],
  },

  // ── Week 3: GetResponse — MARKETING category ─────────────────────────────
  // Affiliate: 40–60% recurring | https://www.getresponse.com/?via=navneet
  {
    id: 'mk1', slug: 'getresponse',
    name: 'GetResponse', tagline: 'All-in-one email marketing with AI automation and landing pages',
    description: 'GetResponse combines an AI email generator, visual automation builder, AI landing page creator, and webinar hosting in a single platform. Trusted by 350,000+ businesses globally — Starter plan from €13.12/month (billed yearly) for 1,000 contacts, with a 14-day free trial.',
    category: Category.MARKETING, affiliateLink: 'https://www.getresponse.com/?via=navneet',
    iconName: 'Mail', color: '#00baff', accentColor: '#0091cc',
    userBadge: 'Best for automation', pricing: '14-day free trial + from €13.12/month (billed yearly)', bestFor: 'Businesses needing email + automation + landing pages',
    features: ['AI email generator', 'Visual automation builder', 'AI landing page creator', 'Webinar hosting', 'AI subject line optimizer'],
    pros: [
      'Full-stack marketing platform — email, automation, landing pages, webinars in one tool',
      'AI email generator significantly reduces campaign creation time',
      '40–60% recurring affiliate commission — highest in the email marketing niche',
      'Lower per-subscriber pricing than ActiveCampaign at equivalent feature tiers',
    ],
    cons: [
      'After the 14-day trial the free version has limits (GetResponse badge, capped landing-page visitors)',
      'Interface can feel dense for first-time email marketers',
      'Webinar features locked to higher-tier plans',
    ],
    pricingBreakdown: [
      { tier: 'Free trial', price: '14 days, no credit card', highlight: 'Full-feature trial · After it ends, a free version continues with limits (GetResponse badge, 1,000 unique landing-page visitors/month)' },
      { tier: 'Starter', price: '€16/month (€13.12/month billed yearly)', highlight: '1,000 contacts · Email marketing · AI email generator · Landing pages' },
      { tier: 'Marketer', price: '€54/month (€44.28/month billed yearly)', highlight: '1,000 contacts · Marketing automation and advanced features' },
      { tier: 'Creator', price: '€62/month (€50.84/month billed yearly)', highlight: '1,000 contacts · Includes webinars · Enterprise plan is custom' },
    ],
    setupSteps: [
      'Go to getresponse.com and sign up — the free plan requires no credit card and gives you immediate access to the email editor and basic landing page builder.',
      'Import your contact list (CSV upload) or use the sign-up form builder to create an embedded opt-in form for your website or blog.',
      'Create your first email using the AI email generator: enter a brief description of your campaign goal and let GetResponse draft the subject line, preheader, and body copy. Edit and personalise before sending.',
      'Set up a welcome automation: new subscriber → immediate welcome email → 3-day follow-up → 7-day check-in. This sequence runs automatically without any manual work.',
    ],
    reviewType: 'research-based',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.2, count: 1143 },
      reddit: 'Mixed-positive — r/emailmarketing, r/Entrepreneur',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: '14-day free trial, then a limited free version',
      paid: 'Starter from €13.12/month billed yearly (prices shown in EUR)',
      note: 'International card required. INR bank transfer not confirmed.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against getresponse.com/pricing on 21 December 2026: plans are now Starter, Marketer, Creator and Enterprise, priced in EUR, with a 14-day trial. Earlier $13.30/$41.30/$83.30 figures and the 500-contact free plan claim were removed.' },
      { date: 'June 2026', note: 'Tool entry created for Week 3 email marketing blog. Pricing verified via getresponse.com. Affiliate link active: getresponse.com/?via=navneet.' },
    ],
  },

  // ── Week 3: Munch AI — VIDEO category ────────────────────────────────────
  // Featured in: best-ai-tools-for-youtube-creators-2026 (#1 pick)
  {
    id: 'v4', slug: 'munch',
    name: 'Munch AI (now Munch Studio)', tagline: 'AI video repurposing with engagement intelligence for YouTube and social',
    description: 'Munch AI, now branded Munch Studio (getmunch.com redirects to munchstudio.com), turns long-form videos into platform-ready clips and done-for-you social content. Built for YouTube creators and content teams publishing across multiple channels.',
    category: Category.VIDEO, affiliateLink: 'https://www.getmunch.com?via=ainexus',
    iconName: 'Scissors', color: '#6366f1', accentColor: '#4f46e5',
    userBadge: 'Best for repurposing', pricing: '7-day free trial + from $38/month (billed annually)', bestFor: 'YouTube creators repurposing long-form to Shorts',
    features: ['Video repurposing from long-form content', 'Video script generation', 'Generated videos', 'Team members on higher plan', 'LinkedIn, TikTok, Instagram export'],
    pros: [
      'Done-for-you social content positioning goes beyond simple clipping',
      'Works from long-form video you already have',
      'Premium plan includes unlimited team members',
    ],
    cons: [
      'Annual billing shown — monthly-billed price was not visible on the pricing page',
      'AI clip selection quality varies with video content type',
    ],
    pricingBreakdown: [
      { tier: 'Free trial', price: '$0', highlight: '7-day trial on every plan' },
      { tier: 'Essential', price: '$38/month billed annually ($456/year)', highlight: '5 video scripts/week · 100 GB · 500 min repurposing/month · 10 generated videos/month' },
      { tier: 'Premium', price: '$60/month billed annually ($720/year)', highlight: 'Unlimited scripts · 1 TB · 1,000 min repurposing/month · 30 generated videos/month · Unlimited team members' },
    ],
    reviewType: 'research-based',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      reddit: 'Positive — r/NewTubers, r/youtube, r/ContentCreators',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: '7-day free trial',
      paid: 'From $38/month billed annually (USD)',
      note: 'USD pricing only — international card required.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked on 21 December 2026: getmunch.com now redirects to munchstudio.com and the product is Munch Studio with Essential $38 and Premium $60 per month billed annually. Earlier $49/$96 and 60/150-hour figures, plus the AI engagement score and brand-voice claims, were removed as not shown on the current page. The affiliate link was not re-verified.' },
      { date: 'June 2026', note: 'Tool entry created for Week 3 YouTube creators blog. Research-based entry.' },
    ],
  },

  // ── Week 3: BasedLabs — IMAGE category ───────────────────────────────────
  // Affiliate: 40% lifetime commission
  {
    id: 'img4', slug: 'basedlabs',
    name: 'BasedLabs', tagline: 'AI image and video generation with 40% lifetime affiliate commission',
    description: 'BasedLabs is an AI generation platform for images and short video that gives access to multiple third-party models, including FLUX Pro Ultra, Imagen 4, Ideogram V2, Recraft V3, Veo 3.1, Kling 2.6 Pro and Wan 2.6. It sells one-time credit packs paid in crypto (USDC, USDT or ETH) rather than monthly subscriptions, and offers a 40% lifetime affiliate commission.',
    category: Category.IMAGE, affiliateLink: 'https://www.basedlabs.ai/?via=ainexus',
    iconName: 'Image', color: '#ec4899', accentColor: '#db2777',
    userBadge: 'High affiliate commission', pricing: 'Credit packs from $10 (crypto-paid, no subscription)', bestFor: 'Creators needing diverse AI image and video models',
    features: ['FLUX Pro Ultra, Imagen 4, Ideogram V2 & Recraft V3', 'AI video generation (Veo 3.1, Kling, Wan)', 'One-time credit packs', 'Commercial use included', 'Enterprise API on request'],
    pros: [
      '40% lifetime affiliate commission — strongest in the image AI category',
      'Multiple image and video models in one platform',
      'Commercial use is included with every credit pack',
    ],
    cons: [
      'Payment is in crypto (USDC, USDT or ETH) — a barrier for many users',
      'No free tier or monthly plan was shown on the pricing page',
      'Less established brand vs Leonardo.ai and Midjourney',
    ],
    pricingBreakdown: [
      { tier: '300 credits', price: '$10', highlight: 'One-time pack · Commercial use included' },
      { tier: '900 credits', price: '$29', highlight: 'One-time pack' },
      { tier: '1,600 credits', price: '$50', highlight: 'One-time pack' },
      { tier: '3,300 credits', price: '$99', highlight: 'One-time pack' },
      { tier: '10,000 / 16,500 credits', price: '$299 / $499', highlight: 'Larger one-time packs · Enterprise needs via "Need More?"' },
    ],
    reviewType: 'research-based',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      reddit: 'Emerging positive — r/StableDiffusion, r/AIArt',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'No free tier shown',
      paid: 'Credit packs from $10, paid in USDC, USDT or ETH',
      note: 'Crypto payment only — requires a crypto wallet.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against basedlabs.ai/pricing on 21 December 2026: the site now sells one-time credit packs ($10 to $499) paid in crypto. The earlier free tier, $9/month Basic plan, and SDXL/LoRA/API claims were removed as not shown on the page.' },
      { date: 'June 2026', note: 'Tool entry created. High-commission affiliate opportunity — 40% lifetime.' },
    ],
  },

  // ── Week 3: Narrato — WRITING category ────────────────────────────────────
  // Affiliate: 30% recurring
  {
    id: 'w9', slug: 'narrato',
    name: 'Narrato', tagline: 'AI content workspace — appears discontinued; narrato.io now redirects to Typeface',
    description: 'Narrato was an AI content workspace for planning, writing, SEO briefs and publishing workflows. As of December 2026, narrato.io and its pricing page redirect to Typeface (typeface.ai) and no Narrato pricing page exists. Third-party sources report that Typeface acquired Narrato in 2024 and that the product shut down in 2026, but we could not confirm the closure on a vendor page — check Typeface directly. The plan details below are historical.',
    category: Category.WRITING, affiliateLink: 'https://narrato.io/?via=ainexus',
    iconName: 'FileText', color: '#10b981', accentColor: '#059669',
    userBadge: 'Appears discontinued', pricing: 'No longer available — narrato.io redirects to Typeface', bestFor: 'Historical reference only — check Typeface for current options',
    features: ['AI content generator (historical)', 'SEO brief builder (historical)', 'Team collaboration (historical)', 'Content calendar (historical)', 'Publishing workflow (historical)'],
    pros: [
      'Historically offered an end-to-end content workflow — brief to publish in one platform',
      'Historically included an SEO brief generator',
    ],
    cons: [
      'narrato.io now redirects to Typeface — the product appears discontinued',
      'No current pricing page exists to verify plans',
    ],
    pricingBreakdown: [
      { tier: 'Historical Pro', price: 'was from $36/month', highlight: 'Historical figure — no longer verifiable' },
      { tier: 'Historical Business', price: 'was from $59/month', highlight: 'Historical figure — no longer verifiable' },
    ],
    reviewType: 'research-based',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.5, count: 248 },
      reddit: 'Historical — r/contentmarketing, r/SEO',
      lastVerified: '2026-12-21',
    },
    indiaPricing: {
      free: 'Not available',
      paid: 'Not available — product appears discontinued',
      note: 'narrato.io redirects to Typeface. Check Typeface for current offerings.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked on 21 December 2026: narrato.io and narrato.io/pricing redirect to typeface.ai. Third-party sources say the product was acquired and shut down, which we could not confirm on a vendor page. Current-tense plan claims were reworded as historical.' },
      { date: 'June 2026', note: 'Tool entry created. 30% recurring affiliate. Targeting content team use case.' },
    ],
  },

  // ── Week 3: Fireflies.ai — PRODUCTIVITY category ─────────────────────────
  // Affiliate: 20% recurring | https://fireflies.ai/?fpr=navneet89
  {
    id: 'p5', slug: 'fireflies',
    name: 'Fireflies.ai', tagline: 'AI meeting recorder, transcriber and action item tracker',
    description: 'Fireflies.ai automatically records, transcribes, and summarises meetings across Zoom, Google Meet, Microsoft Teams, and 50+ other platforms. AI identifies action items, decisions, and next steps — turning every meeting into a searchable, shareable transcript with automatic follow-up tasks.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://fireflies.ai/?fpr=navneet89',
    iconName: 'Mic', color: '#7c3aed', accentColor: '#6d28d9',
    userBadge: 'Best meeting AI', pricing: 'Free + from $10/month', bestFor: 'Remote teams, recruiters, sales reps, and project managers',
    features: ['Automatic meeting recording', 'AI transcription (30+ languages)', 'Smart summaries & action items', 'Zoom, Meet, Teams integration', 'Searchable meeting archive', 'CRM integrations (HubSpot, Salesforce)'],
    pros: [
      'Works with every major video conferencing platform without any setup',
      'AI action item extraction reduces post-meeting admin significantly',
      'Searchable archive across all meetings — find any discussion by keyword',
      'Free plan is genuinely useful (800 mins storage, limited transcription)',
    ],
    cons: [
      'Free plan limits transcription credits — heavy meeting users need paid plan',
      'Transcription accuracy varies on accented speech or technical jargon',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '800 mins meeting storage · Limited transcription credits · Basic search · 3 AI summaries/month' },
      { tier: 'Pro', price: '$10/month per seat, billed annually', highlight: 'Unlimited transcription · Full AI summaries · Smart search · CRM integrations · Action item tracking' },
      { tier: 'Business', price: '$19/month per seat, billed annually', highlight: 'Everything in Pro · Video recording · Custom vocabulary · Analytics dashboard · Priority support' },
    ],
    setupSteps: [
      'Sign up at fireflies.ai — no credit card needed for the free plan. Connect your Google or Microsoft calendar to allow Fireflies to automatically join scheduled meetings.',
      'Install the Fireflies bot: it joins your Zoom, Google Meet, or Teams meeting automatically when invited via calendar invite. No manual start/stop needed — it records from the moment it joins.',
      'After each meeting, Fireflies emails you a summary with transcript, key topics, action items, and a shareable link. Access the full searchable transcript in your Fireflies dashboard.',
      'Set up CRM integration (HubSpot or Salesforce) if you use these for sales — Fireflies can automatically log meeting summaries and action items directly to your CRM contact record.',
    ],
    dailyUseCases: [
      'Sales discovery calls — Fireflies transcribes the call so you can focus on the conversation rather than note-taking. After the call, the AI summary highlights what the prospect said about their pain points, budget, and timeline.',
      'Remote team standups — meeting summaries with action items are shared automatically to Slack or email. Team members who missed the meeting have a complete record within minutes.',
      'Recruitment interviews — interviewers can focus on the candidate rather than writing notes. Fireflies captures every response for structured review and comparison across candidates.',
      'Client meetings and project check-ins — automatic action item tracking means nothing falls through the cracks. The meeting archive provides a searchable paper trail for any client project.',
      'Engineering planning sessions — technical discussions are often fast and dense. The searchable transcript lets engineers find specific decisions or architecture discussions weeks later without asking who remembers.',
    ],
    notForYou: 'Fireflies is not the right tool if you need on-device processing for highly sensitive or legally confidential meetings — audio is processed on Fireflies\' servers, which creates data residency concerns for healthcare, legal, or regulated financial settings. For those use cases, a self-hosted transcription solution (Whisper API running locally) is the appropriate alternative. Also not ideal if your meetings are primarily informal chats rather than structured discussions — the AI action item extraction adds the most value when meetings have clear deliverables and named owners.',
    titleTemplate: 'Fireflies.ai Review 2026: Best AI Meeting Recorder? | AI Nexus',
    lastVerifiedISO: '2026-06-07',
    researchSources: {
      trustpilot: { rating: 4.4, count: 892, url: 'https://www.trustpilot.com/review/fireflies.ai' },
      g2: { rating: 4.6, count: 612 },
      reddit: 'Positive — r/productivity, r/remotework, r/sales',
      lastVerified: '2026-06-07',
    },
    indiaPricing: {
      free: 'Free forever (800 min storage, limited transcription)',
      paid: '~₹833/month Pro (at current USD/INR rates)',
      note: 'USD billing. International card required. UPI not currently supported. GST not included — may apply for Indian businesses.',
    },
    reviewType: 'research-based',
    updateLog: [
      { date: 'June 2026', note: 'Tool entry created. Affiliate link: fireflies.ai/?fpr=navneet89 (20% recurring). Free plan verified at 800 min storage, Pro at $10/month.' },
    ],
  },

  // ── Task 3: High-volume missing tool pages — ChatGPT, Claude AI, Grok AI (PRODUCTIVITY) +
  // Midjourney, Stable Diffusion (IMAGE). Added to close zero-coverage gap on 45K–100K+/mo
  // search terms. No affiliate programmes currently available for any of these 5 — monitor
  // OpenAI, Anthropic, xAI, Midjourney and Stability AI partner pages for future programmes.

  // PRODUCTIVITY (AI assistants)
  {
    id: 'ai1', slug: 'chatgpt',
    // Task 4 (AEO/GEO): external entity links — ChatGPT (product) + OpenAI (publisher).
    sameAs: [
      'https://www.wikidata.org/wiki/Q115564437',
      'https://www.crunchbase.com/organization/openai',
      'https://www.producthunt.com/products/chatgpt',
    ],
    name: 'ChatGPT', tagline: "OpenAI's flagship AI assistant — the GPT-6 model family, Sora video and Agent Mode in one app",
    description: "ChatGPT is OpenAI's general-purpose AI assistant, now running on the GPT-6 model family (GPT-6.3 listed on the Plus plan) with Agent Mode, Codex coding agent, Sora video generation, and Advanced Voice. It spans an ad-supported free plan, Go, Plus, three Pro usage tiers ($100, $200 and $500) and Business and Enterprise plans — making it the most feature-dense single AI subscription on the market.",
    category: Category.PRODUCTIVITY, affiliateLink: 'https://chatgpt.com', // No public affiliate programme — monitor openai.com/partners
    iconName: 'Bot', color: '#10a37f', accentColor: '#0d8a6c',
    userBadge: 'Most popular AI', pricing: 'Free + $8–$500/month (Go, Plus, Pro tiers)', bestFor: 'General research, writing, coding and everyday AI assistant use',
    notForYou: 'Developers who want the deepest agentic coding workflow — Claude Code (via Claude Pro/Max) and Cursor consistently benchmark ahead of ChatGPT\'s Codex agent for large, multi-file refactors. Also skip the Free tier if you are uncomfortable with in-chat ads, which OpenAI began testing on Free and Go in the US from February 2026.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 1.3, count: 3847, url: 'https://www.trustpilot.com/review/openai.com' },
      reddit: 'Mixed on Trustpilot (billing/support disputes and the GPT-4o deprecation dominate reviews there) — considerably more positive on r/ChatGPT and r/OpenAI, where capability and everyday usefulness are the focus',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free (unlimited text chats with GPT-6, other features limited; ads in some regions)',
      paid: 'Go ₹399/month · Plus ₹1,999/month · Pro from ₹10,699/month',
      note: 'ChatGPT Go is ₹399/month in India and ChatGPT Plus is ₹1,999/month on the OpenAI India pricing page; Pro starts from ₹10,699. Confirm the current checkout total, taxes and payment method before subscribing.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against chatgpt.com/pricing on 21 December 2026: the model family is now GPT-6 (GPT-6.3 on Plus), Free offers unlimited text chats with GPT-6, and Pro has three usage tiers ($100, $200, $500). Earlier GPT-5.5 / GPT-5.3 and "10 messages/5hr" wording was replaced. Specific message caps in the plan table were not re-verified.' },
      { date: 'June 2026', note: 'Tool entry created. Pricing verified across 6 tiers: Free $0, Go $8, Plus $20, Pro $100 (new April 2026), Pro $200, Business from $20/seat/month annual. GPT-5.5 confirmed as default flagship model since April 23, 2026.' },
    ],
    features: [
      'GPT-6 model family (GPT-6.3 on Plus; Pro plans add higher usage)',
      'Agent Mode + Codex coding agent (mobile preview free on all plans)',
      'Sora video generation (Plus and above)',
      'Deep Research — up to 250 runs/month on the higher Pro tier (not re-verified)',
      'Advanced Voice Mode with video',
      '60+ third-party app connectors',
    ],
    pros: [
      'Broadest feature set of any AI assistant — chat, voice, video, coding agent and image generation in one subscription',
      'Plus at $20/month has held its price since 2023 while the feature set has expanded dramatically',
      'Go tier ($8/month, ₹399 in India) makes paid ChatGPT accessible in price-sensitive markets including India',
      'Codex Mobile is now free on every plan, including Free and Go',
    ],
    cons: [
      'Many overlapping tiers make it genuinely confusing to pick the right plan',
      'Free and Go tiers now show ads in the US — a first for ChatGPT',
      'The $100, $200 and $500 Pro usage tiers are a steep jump from Plus',
      'No official affiliate programme — zero referral monetisation',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Unlimited text chats with GPT-6 · limited uploads, image creation, voice and deep research · ads in US' },
      { tier: 'Go', price: '$8/month', highlight: '10x more messages · file uploads · image creation · still ad-supported' },
      { tier: 'Plus', price: '$20/month', highlight: 'GPT-6.3 advanced reasoning · 160 msgs/3hr · Sora · Deep Research · Agent Mode · Codex (message caps not re-verified)' },
      { tier: 'Pro', price: '$100 / $200 / $500 per month', highlight: 'Three usage tiers · higher limits than Plus · 1M-token context · priority Sora & Deep Research' },
    ],
  },

  // PRODUCTIVITY (AI assistants)
  {
    id: 'ai2', slug: 'claude-ai',
    // Task 4 (AEO/GEO): external entity links — Claude (product) + Anthropic (publisher).
    sameAs: [
      'https://www.wikidata.org/wiki/Q118876059',
      'https://www.crunchbase.com/organization/anthropic',
      'https://www.producthunt.com/products/claude',
    ],
    name: 'Claude AI', tagline: "Anthropic's AI assistant — the top pick for long-form writing, analysis and coding",
    description: 'Claude is Anthropic\'s AI assistant, built around Projects, Artifacts, and a strong reputation for careful long-form writing, document analysis, and coding via Claude Code. In 2026 Claude runs on the Sonnet 4.6 / Opus 4.7 model family across a free tier and several paid tiers (Pro, Max and Ultra), with Max and Ultra aimed at developers who run intensive Claude Code sessions throughout the day.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://claude.ai', // No public affiliate programme — monitor anthropic.com
    iconName: 'MessageSquare', color: '#d97757', accentColor: '#c2410c',
    userBadge: 'Best for writing & code', pricing: 'Free + $17–$200/month (Pro, Max, Ultra)', bestFor: 'Writers, researchers and developers who want Claude Code',
    notForYou: 'Casual users who just need quick factual answers or image/video generation — Claude has no native image generator and ChatGPT or Grok cover those use cases better. Also reconsider if you need a generous rolling usage window for all-day chat use: Claude Pro\'s 5-hour rolling limits are tighter than ChatGPT Plus for high-volume conversational use.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      trustpilot: { rating: 1.4, count: 487, url: 'https://www.trustpilot.com/review/claude.ai' },
      reddit: 'Mixed on Trustpilot (billing/subscription-tier changes and automated-agent-only support dominate reviews there) — considerably more positive on r/ClaudeAI and r/artificial, where writing quality and Claude Code performance are the focus',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free (Sonnet 4.6 & Haiku 4.5, daily usage limits, no card required)',
      paid: 'Pro ~₹1,750/month (~₹1,490/month billed annually)',
      note: 'USD billing via international card — no UPI or local INR billing confirmed as of June 2026. Free tier is fully usable for occasional writing and research tasks with no payment method needed.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against claude.com/pricing on 21 December 2026: Free, Pro $20/month ($17 annual, includes Claude Code), Max $100 (5x Pro usage) and Ultra $200 (10x Pro usage). The $200 tier was previously labelled "Max 20x". The Team prices were not shown on that page and were not re-verified.' },
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Free $0, Pro $20/month ($17/month billed annually), Max 5x $100/month, Max 20x $200/month, Team Standard $25/seat/month, Team Premium $125/seat/month.' },
    ],
    features: [
      'Claude Sonnet 4.6 and Opus 4.7 models on paid plans',
      'Projects — persistent context for ongoing work',
      'Artifacts — live-rendered code, documents and visualisations',
      'Claude Code CLI for agentic, multi-file coding tasks',
      'Large file and document uploads with citation-backed analysis',
      'Team plans with centralised billing and admin controls',
    ],
    pros: [
      'Consistently rated ahead of competitors for long-form writing quality and nuanced editing',
      'Claude Code is a top pick for agentic, multi-file coding workflows',
      'Pro at $20/month ($17 annual) matches ChatGPT Plus and Gemini Advanced on price',
      'Artifacts make it easy to preview and iterate on generated code, docs and diagrams without leaving the chat',
    ],
    cons: [
      'No native image or video generation — needs a separate tool for visual content',
      'Pro\'s 5-hour rolling usage windows can feel restrictive for all-day power users, pushing them toward the $100+ Max tiers',
      'No official affiliate programme — zero referral monetisation',
      'Smaller third-party app/connector ecosystem than ChatGPT',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: 'Sonnet 4.6 & Haiku 4.5 access · daily usage limits · Projects & Artifacts · no card required' },
      { tier: 'Pro', price: '$20/month ($17/mo annual)', highlight: '~5x Free usage · all models incl. Opus 4.7 · Claude Code · Projects with larger context' },
      { tier: 'Max', price: '$100/month', highlight: '5x Pro usage · $100/month API credits · built for daily Claude Code workflows' },
      { tier: 'Ultra', price: '$200/month', highlight: '10x Pro usage every week · $200/month API credits · highest individual tier' },
      { tier: 'Team', price: '$25–$125/seat/month', highlight: 'Standard ($25) and Premium ($125) tiers · centralised billing · shared workspace · admin controls (not shown on the individual pricing page)' },
    ],
  },

  // PRODUCTIVITY (AI assistants)
  {
    id: 'ai3', slug: 'grok-ai',
    name: 'Grok AI', tagline: "xAI's chatbot with real-time X data access, DeepSearch and Grok Imagine",
    description: 'Grok is xAI\'s AI assistant, distinguished by live access to X (Twitter) data, a DeepSearch research mode, and Grok Imagine for AI image and video generation. In 2026 it runs on Grok 4.3 (1M-token context) and is available free with limited prompts, bundled into X Premium tiers, or as a standalone SuperGrok subscription starting at $10/month.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://grok.com', // No public affiliate programme — monitor x.ai
    iconName: 'Zap', color: '#475569', accentColor: '#334155',
    userBadge: 'Real-time X data', pricing: 'Free + $8–$300/month (X Premium, SuperGrok, Heavy)', bestFor: 'X/Twitter users who want real-time trend-aware AI plus image and video generation',
    notForYou: 'Developers who need the strongest coding performance — Claude and ChatGPT\'s Codex agent both outperform Grok on coding benchmarks. Also reconsider if you are budget-conscious: at $30/month, standalone SuperGrok costs 50% more than ChatGPT Plus, Claude Pro, or Gemini Advanced for broadly comparable core chat capability.',
    lastVerifiedISO: '2026-06-13',
    researchSources: {
      g2: { rating: 4.2, count: 29 },
      reddit: 'Mixed — r/artificial and r/ChatGPT praise real-time X data and bundled image/video generation; Trustpilot reviews frequently cite billing and support complaints',
      lastVerified: '2026-06-13',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free (~10 prompts/2hrs, 5 images/month, limited Grok 3/4 access)',
      paid: 'SuperGrok ~₹2,500/month (international card)',
      note: 'Billed in USD via X/xAI — no confirmed INR billing or UPI support as of June 2026. SuperGrok Lite at $10/month is the lowest-cost standalone paid entry point if available in your region.',
    },
    updateLog: [
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Free $0, X Premium $8/month, SuperGrok Lite $10/month, SuperGrok $30/month, X Premium+ $40/month, SuperGrok Heavy $300/month. Grok 4.3 (1M context) confirmed as current flagship since April 30, 2026.' },
      { date: 'July 2026', note: 'Added full research-based review content (What is Grok AI, My Honest Take, verdict, FAQs, G2 rating) — page previously rendered with summary-only content on the client, out of sync with the prerendered/indexed version.' },
    ],
    features: [
      'Grok 4.3 model with 1M-token context window',
      'DeepSearch — multi-step web research mode',
      'Big Brain Mode for extended reasoning',
      'Grok Imagine — AI image and video generation (unlimited images on SuperGrok)',
      'Real-time access to X (Twitter) posts and trends',
      'Voice mode for conversational interaction',
    ],
    pros: [
      'Only major AI assistant with live, native access to real-time X data and trending topics',
      'SuperGrok includes unlimited Grok Imagine image generation plus daily video renders — bundled image/video gen most competitors charge extra for',
      'SuperGrok Lite at $10/month is a genuinely affordable entry point for light users wanting Grok Imagine access',
      '1M-token context window on the flagship model matches the top tier of ChatGPT and Claude',
    ],
    cons: [
      'Free tier is restrictive — roughly 10 prompts every 2 hours and 5 images/month',
      'Standalone SuperGrok at $30/month is the most expensive entry point among the major chatbot subscriptions',
      'Plan structure is genuinely confusing — five overlapping tiers split across xAI subscriptions and X platform bundles',
      'No official affiliate programme — zero referral monetisation',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '~10 prompts/2hrs · 5 images/month · limited Grok model access' },
      { tier: 'X Premium', price: '$8/month', highlight: 'Light Grok access bundled with X platform features and ad revenue sharing' },
      { tier: 'SuperGrok Lite', price: '$10/month', highlight: '2x longer chats than Free · basic Grok Imagine (480p, 6-second clips) · 1 AI agent' },
      { tier: 'SuperGrok', price: '$30/month', highlight: 'Full Grok 4.3 (1M context) · ~100 prompts/2hrs · DeepSearch · Big Brain Mode · unlimited Imagine images + daily video' },
    ],
  },

  // PRODUCTIVITY (AI agent builders — added August 2026)
  {
    id: 'p6', slug: 'relevance-ai',
    name: 'Relevance AI', tagline: 'Multi-agent "Tools + Agents" builder for auditable sales and ops workflows',
    description: 'Relevance AI is a no-code platform for building multi-agent AI workflows, splitting work into "Tools" (single actions like searching a CRM or drafting outreach) and "Agents" that chain Tools together toward a goal. Several agents can share context and hand off work in sequence, which makes agent decisions auditable rather than a black box — a real advantage for sales, revenue-operations, and compliance-sensitive workflows. Pricing runs on two metered dimensions: Actions (what an agent does) and Vendor Credits (model cost, passed through with no markup), with Pro at $19/month (annual billing) and a Team plan at $234/month (annual). The free plan has been retired.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://relevanceai.com/?via=navneet', // Live affiliate link since Day 1
    iconName: 'Users', color: '#6366f1', accentColor: '#4f46e5',
    userBadge: 'Auditable multi-agent teams', pricing: '$19–$349/month (Pro, Team) — free plan retired', bestFor: 'Sales and revenue-ops teams that need several specialized agents handing off work with a visible audit trail',
    notForYou: 'Anyone who wants a single assistant live in an hour with zero configuration — Lindy is faster to a working agent. Also reconsider if your job looks like a data pipeline (scrape, transform, publish) rather than agent-to-agent handoffs — Gumloop\'s node canvas fits that shape better. Agency owners running many isolated client environments should note the shared-workspace model makes credential isolation harder than a dedicated multi-tenant tool.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.3, count: 20 },
      reddit: 'Mixed-to-positive — praised for integration breadth and the Tools + Agents audit trail; recurring complaints on Reddit and G2 center on unpredictable credit/Action consumption at production volume and a real learning curve for multi-agent conditional logic',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'No free plan — Relevance AI retired it (check the pricing page for any trial)',
      paid: 'Pro ~₹1,580/month + GST (at $19/month, annual billing)',
      note: 'Billed in USD via international card — no confirmed INR billing or UPI support as of December 2026. A forex-enabled card or a fintech prepaid card (Niyo, Scapia) avoids repeated cross-border conversion fees.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against Relevance AI\'s docs on 21 December 2026: the Free plan has been retired. Pro is $19/month annual ($29 monthly, 2,500 actions) and Team $234/month annual ($349 monthly, 7,000 actions). The integration count now reads "2,000+" per the docs; the marketing site claims more.' },
      { date: 'August 2026', note: 'Tool entry created. Pricing verified against Relevance AI\'s own pricing page: Free (200 Actions/mo + 1,000 Vendor Credits once), Pro $19/month annual (2,500 Actions + $20 Vendor Credits), Team $234/month annual or $349/month monthly (7,000 Actions + $70 Vendor Credits), Enterprise custom. G2 rating confirmed at 4.3/5 from 20 reviews.' },
    ],
    features: [
      '"Tools + Agents" framework — Tools perform single actions, Agents chain Tools toward a goal',
      'Multi-agent handoff — one agent\'s output becomes the next agent\'s input, with an auditable trail',
      '2,000+ integrations per the docs, spanning email, calendar, CRM, and spreadsheets',
      'Bring-your-own-API-key support on paid plans to bypass Vendor Credit markup',
      'Vendor Credits pass through model cost with no markup layered on top',
    ],
    pros: [
      'Two-layer Tools + Agents structure makes multi-step agent decisions auditable, which matters for sales, compliance, and quality control',
      'Lowest committed monthly cost of the major multi-agent builders at $19/month on annual billing',
      'Bring-your-own-API-key on paid plans can materially cut model cost for teams already managing OpenAI/Anthropic spend directly',
    ],
    cons: [
      'No free plan any more — it was retired, so you need a paid plan to build',
      'Multi-agent workflows with conditional logic take real configuration time — 3–6 hours to a working setup, slower than Lindy',
      'Shared-workspace model makes credential isolation harder for agencies managing several separate client environments',
      'Credit/Action usage can escalate sharply once workflows run at production volume, per recurring G2 and Reddit complaints',
      'Smaller G2 review base (20 reviews) than Lindy\'s — a good early signal, but a thinner sample to judge long-term reliability from',
    ],
    pricingBreakdown: [
      { tier: 'Pro', price: '$19/month annual ($29 monthly)', highlight: '2,500 Actions + $20 Vendor Credits/month · bring your own API key' },
      { tier: 'Team', price: '$234/month annual or $349/month monthly', highlight: '7,000 Actions + $70 Vendor Credits/month' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Custom Action/credit volume, SSO, and dedicated support' },
    ],
  },
  {
    id: 'p7', slug: 'lindy',
    name: 'Lindy', tagline: 'Natural-language "AI employee" for inbox, scheduling, and meeting prep',
    description: 'Lindy is an AI executive-assistant platform: describe a job in plain English — manage my inbox, prep me for meetings, qualify inbound leads — and Lindy builds a working agent from that instruction, no visual builder or code required. It relaunched in February 2026 as a personal AI assistant focused on Gmail/Outlook triage, meeting scheduling, and call prep, with approvals built in so nothing sends without review. Lindy now offers a free plan ($50 in credits that last 7 days); the paid Team plan starts at $49.99/month, with higher credit packs available.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://www.lindy.ai/', // PartnerStack referral application pending approval — replace with tracked link once live
    iconName: 'Mail', color: '#f97316', accentColor: '#ea580c',
    userBadge: 'Fastest to a working agent', pricing: 'Free ($50 credits for 7 days) + Team from $49.99/month', bestFor: 'Solo operators and small ops teams who want a working inbox or scheduling assistant live within a couple of hours',
    notForYou: 'Anyone who wants an ongoing free agent builder — Lindy\'s free plan is $50 of credits that last 7 days, whereas Relevance AI and Gumloop have different trial terms. Also reconsider if your workflow needs several specialized agents handing off work to each other (Relevance AI\'s Tools + Agents model fits that better) or if predictable usage matters to you — Lindy bills in credits and every active user is billed per seat.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.9, count: 170 },
      reddit: 'Sharply split by platform rather than by user — G2\'s 4.9/5 (170+ reviews, 125 of which cite ease of use as the top strength) sits next to a roughly 1.7–2.0/5 Trustpilot score, with the negative reviews concentrated almost entirely on billing surprises, cancellation friction, and overage charges rather than core agent quality',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free plan — $50 in credits that last 7 days',
      paid: 'Team ~₹4,150/month + GST (at $49.99/month)',
      note: 'Billed in USD via international card only — no confirmed INR billing or UPI support as of December 2026.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against lindy.ai/pricing on 21 December 2026: Free ($50 in credits lasting 7 days), Team $49.99/month (5,000 credits; larger credit packs up to $99.99 for 15,000 and $199.99 for 35,000), Enterprise custom, top-ups $10 per 1,000 credits, billed per active user seat. The earlier "no free plan" claim and the Plus/Pro/Max names with 3x/7x multipliers were removed.' },
      { date: 'August 2026', note: 'Tool entry created. Pricing verified against Lindy\'s own pricing page: no free plan (7-day trial only), Plus $49.99/month, Pro $99.99/month (~3x usage, adds computer-use/browser automation), Max $199.99/month (~7x usage), Enterprise custom (adds SSO, SCIM, HIPAA, audit logs). G2 rating confirmed at 4.9/5 from 170+ reviews; Trustpilot rating confirmed as markedly lower, concentrated on billing complaints.' },
    ],
    features: [
      'Natural-language goal setup — describe the job, Lindy builds the agent, no visual canvas required',
      'Gmail/Outlook inbox triage with drafted replies in your voice and built-in approval before sending',
      'Meeting prep, scheduling, and call recording/summarization (Google Meet, Zoom)',
      'iMessage-style interface for texting your assistant directly',
      '3,000+ integrations per the pricing page, with deep native links to Gmail, Outlook, Calendar, Slack, and Salesforce',
    ],
    pros: [
      'Fastest of the major agent builders to a working assistant — most users live within 1–3 hours from a plain-language goal',
      'Ease of use is the single most-cited strength across 170+ G2 reviews (mentioned in 125 of them)',
      'Deep, purpose-built integrations with the exact stack a solo operator or small ops team already runs (Gmail, Outlook, Slack, Salesforce)',
      'Approvals built into the workflow, so agents don\'t send or act without a review step',
    ],
    cons: [
      'The free plan is only $50 of credits lasting 7 days, so serious use needs the paid Team plan',
      'Trustpilot rating (~1.7–2.0/5) is dramatically lower than its G2 score, with billing and cancellation complaints appearing repeatedly and specifically',
      'Credit-based billing with per-seat charges makes cost hard to estimate in advance',
      'Lower ceiling for complex, multi-step business logic than Relevance AI\'s Tools + Agents model — built for one assistant, not a chain of specialized agents',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '$50 in credits that last 7 days' },
      { tier: 'Team', price: '$49.99/month', highlight: '5,000 credits · billed per active user seat' },
      { tier: 'Larger credit packs', price: '$99.99 (15,000) · $199.99 (35,000)', highlight: 'Higher tiers go up to 1,750,000 credits · top-ups $10 per 1,000 credits' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Contact sales' },
    ],
  },
  {
    id: 'p8', slug: 'gumloop',
    name: 'Gumloop', tagline: 'Node-based visual canvas for AI-heavy data pipelines',
    description: 'Gumloop is a drag-and-drop, node-based automation canvas — closer to an AI-native successor to Zapier or Make than to a chat-based assistant. AI calls (GPT, Claude, Gemini) are first-class node types alongside scraping, API calls, and data transforms, making it the strongest fit for structured, multi-stage work: scrape a source, summarize with AI, pull structured fields, write to a database. Pricing runs on credits: the vendor pricing page lists Pro at $37/month (20,000 credits, 14-day free trial) and an Enterprise tier; a permanent free plan was not confirmed.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://www.gumloop.com/', // Creator/Advocate affiliate program (20% recurring) is approval-gated — application pending, replace once approved
    iconName: 'Workflow', color: '#10b981', accentColor: '#059669',
    userBadge: 'Best for data pipelines', pricing: '14-day trial + $37/month (Pro); free plan not confirmed', bestFor: 'Teams whose AI workflow looks like ETL — scraping, enrichment, and structured data output — rather than a conversation',
    notForYou: 'Anyone who wants a conversational or inbox-centric assistant — Lindy fits that shape far better than a node canvas. Also reconsider if you need the broadest native integration count out of the box: Gumloop\'s roughly 125 native apps is the smallest of the major agent/automation builders, though its hosted MCP server support on Pro narrows that gap for teams comfortable with MCP-based tooling. AI-heavy or enrichment-heavy nodes (~60 credits per contact) can also burn through credits faster than the headline number suggests.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.8, count: 6 },
      reddit: 'Positive but thin — G2 (4.8/5, 6 reviews) and Product Hunt (4.8/5, 144 reviews) both skew strongly positive, with reviewers praising the visual builder and fast support; the recurring criticism across G2, Capterra, and Reddit is a real learning curve once workflows move past simple scrape-and-summarize flows, plus rapid credit consumption on AI-heavy nodes',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free plan not confirmed on the current vendor pricing page; 14-day Pro trial listed',
      paid: 'Pro ~₹3,070/month + GST (at $37/month)',
      note: 'Billed in USD via international card — no confirmed INR billing or UPI support as of December 2026. Bring-your-own-API-key on Pro was reported to cut AI node cost, which can change the real monthly cost for heavy users.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked on 21 December 2026 (vendor-domain pricing snippet): Pro $37/month (20,000 credits, 14-day free trial), Enterprise custom, an 8% orchestration fee noted, and no Free column shown. The earlier "Free (5,000 credits/month)" claims were removed or hedged because the free plan could not be confirmed.' },
      { date: 'August 2026', note: 'Tool entry created. Pricing verified against Gumloop\'s own live pricing page: Free (5,000 credits/mo, 1 seat), Pro $37/month (20,000+ credits, unlimited seats, hosted MCP server), Enterprise custom (RBAC, SCIM/SAML, audit logs, VPC). Old "Solo/Team" plan names and the $97/month Starter tier confirmed retired. G2 rating confirmed at 4.8/5 from 6 verified reviews — a genuinely good early signal but a small sample.' },
    ],
    features: [
      'Visual, node-based canvas — AI calls are a first-class step type alongside scraping, API calls, and transforms',
      'Hosted MCP (Model Context Protocol) server on the Pro plan for standardized tool access without a dedicated connector per app',
      'Bring-your-own-API-key support that cuts AI node cost by roughly 95% on paid plans',
      'Team analytics and guardrails for monitoring workflow runs across a shared workspace',
      'Dark mode canvas and a growing community template library',
    ],
    pros: [
      'Genuinely strong cost lever: bring-your-own-API-key on Pro can cut AI node cost (vendor-reported)',
      'Unlimited seats included on the Pro plan',
      'Strongest of the major agent/automation builders for structured, multi-stage data work — scraping, enrichment, structured output',
      'Consistently praised for a cleaner, more pleasant builder experience than older tools like n8n or Zapier',
    ],
    cons: [
      'Smallest native integration count of the major builders (~125 apps) — MCP support narrows but doesn\'t close this gap for non-technical teams',
      'Real learning curve once workflows move past simple flows — expect a few weeks to get comfortable with complex node conditioning',
      'AI-heavy or enrichment-heavy nodes (~60 credits/contact) can burn through credits faster than the headline suggests',
      'No confirmed permanent free plan on the current pricing page — a 14-day Pro trial is listed',
      'Thin public review base (6 G2 reviews) — a good early sign but too small a sample to treat as settled the way Lindy\'s 170+ reviews can be',
    ],
    pricingBreakdown: [
      { tier: 'Pro', price: '$37/month', highlight: '20,000 credits · 14-day free trial · 8% orchestration fee noted on the pricing table' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'RBAC, SCIM/SAML, audit logs, custom retention, VPC option' },
    ],
  },

  // HR / recruiting — added October 2026 (feeds the best-ai-recruitment-tools-2026 blog post)
  {
    id: 'hr1', slug: 'juicebox',
    name: 'Juicebox', tagline: 'AI talent-sourcing search: describe the candidate in plain English',
    description: 'Juicebox (also sold as PeopleGPT) is an AI recruiting platform built for sourcing candidates. Recruiters describe the person they need in plain English and Juicebox returns a ranked list of matching profiles, with a short explanation of why each one fits. Pricing is per seat: a Free plan, Starter at $99 to $119 a month, Growth at $179 to $199 a month, and custom Business pricing, plus an optional $199 a month Agents add-on that runs searches in the background. It finds candidates; it is not an applicant tracking system.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://juicebox.ai/?via=c6add3', // tracked referral link — moved here from SUPPLEMENTARY_LINKS in lib/affiliate-links.ts now that Juicebox has a tool page
    iconName: 'Users', color: '#7c3aed', accentColor: '#6d28d9',
    userBadge: 'Best for AI sourcing', pricing: 'Free + $99–$199/seat/month', bestFor: 'Recruiters and founders who need to source passive candidates for hard-to-fill roles without writing Boolean strings',
    notForYou: 'Teams that only need to manage inbound applications — Juicebox sources people, it does not track applicants, so an ATS such as Greenhouse, Lever or Ashby is the right first purchase. Also reconsider if you hire in high volume on a tight budget: contact credits and exports are capped per seat (Starter includes 500 of each per month), and an Agents add-on at $199 each can nearly triple a Starter seat. ATS and CRM integration is listed only on the custom Business plan.',
    lastVerifiedISO: '2026-10-19',
    metaDescription: 'Juicebox 2026: free plan, $99–$119 Starter and $179–$199 Growth seats reviewed. See who AI recruiting search fits and where you still need an ATS.',
    researchSources: {
      reddit: 'Not sampled — this review relies on Juicebox\'s own pricing page and feature descriptions plus a third-party pricing comparison; no review-site rating is cited',
      lastVerified: '2026-10-19',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free plan available (limited searches, 5 one-off contact credits, no exports)',
      paid: 'Starter about ₹8,200–₹9,900/month per seat (at $99–$119/month, ₹83/USD) + GST where applicable',
      note: 'Prices are listed in USD. Confirm INR billing, UPI support and GST treatment at checkout — not verified as of October 2026. Candidate coverage is strongest in major metro areas.',
    },
    updateLog: [
      { date: 'October 2026', note: 'Tool entry created. Pricing taken from Juicebox\'s own pricing page: Free $0, Starter $99–$119, Growth $179–$199 per seat per month, Business custom (annual only), Agents add-on $199 per agent per month. The page shows two prices per paid plan without labelling billing terms. The previous ~$79 Starter figure used in the recruitment roundup is retired.' },
    ],
    features: [
      'Natural-language candidate search — describe the person you need instead of writing Boolean strings',
      'Ranked results with a reasoning layer that explains why each profile matched',
      'Juicebox Agents that run searches in the background, with auto-email or auto-shortlist options ($199 per agent per month)',
      'Email outreach with AI templates and connected mailboxes (1 on Starter, 3 per seat on Growth, 6 per user on Business)',
      'Contact and export credits that cap monthly reach (500 each on Starter, 1,500 each on Growth)',
      'ATS and CRM integration, usage analytics and priority support on the custom Business plan',
    ],
    pros: [
      'Plain-language search surfaces passive candidates that keyword and Boolean queries tend to miss',
      'A real Free plan lets you judge result quality before paying',
      'Self-serve per-seat pricing from $99 a month, well below sales-led enterprise sourcing contracts',
      'Draws on sources beyond LinkedIn, which helps for technical roles where GitHub activity is a signal',
    ],
    cons: [
      'Sourcing only — no applicant tracking, so most teams still need an ATS alongside it',
      'Contact and export credits are capped per seat, so high-volume outreach gets expensive quickly',
      'The $199 per agent Agents add-on can nearly triple the cost of a Starter seat',
      'ATS and CRM integration is listed only on the custom Business plan',
      'The pricing page shows two price points per paid plan without saying which is monthly or annual billing',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: 'Limited searches · AI email templates · 1 agent set up · 1 seat · 5 one-off contact credits · no exports' },
      { tier: 'Starter', price: '$99–$119/seat/month', highlight: 'Unlimited searches · 500 contact credits and 500 exports/month · 1 seat · 1 mailbox' },
      { tier: 'Growth', price: '$179–$199/seat/month', highlight: 'Starter plus talent insights · 1,500 contact credits and 1,500 exports per seat · up to 5 seats · 3 mailboxes per seat' },
      { tier: 'Business', price: 'Custom (annual only)', highlight: 'Growth plus ATS/CRM integration · unlimited contact credits · usage analytics · priority support · 2,250 exports per seat' },
    ],
  },

  // PRODUCTIVITY (automation platforms — added August 2026)
  {
    id: 'p9', slug: 'n8n',
    name: 'n8n', tagline: 'AI-native, self-hostable workflow automation with the deepest MCP support of any platform',
    description: 'n8n is a workflow automation platform built around a fundamentally different economics model: the Community Edition is free and self-hosted, with no per-execution charge at all, while n8n Cloud offers managed hosting from €20/month billed annually. It bills by the execution (one whole workflow run, regardless of step count) rather than per task or per step, which keeps costs flat as workflows grow more complex. n8n also ships the deepest Model Context Protocol implementation of any automation platform — an MCP Client node, an MCP Server Trigger node, and a first-party instance-level server that can build and publish entire workflows from a plain-English prompt — plus a native AI Agent node with tool use and memory built directly into the visual editor.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://n8n.io/', // n8n runs a self-serve affiliate program (30% commission, 12 months) at n8n.io/affiliates — application/approval pending, replace once live
    iconName: 'GitBranch', color: '#EA4B71', accentColor: '#D63A5F',
    userBadge: 'Deepest AI-native automation', pricing: 'Free (self-hosted) + from €20/month billed annually (Cloud)', bestFor: 'Technical teams building AI agent workflows who want execution-based pricing that stays flat at scale',
    notForYou: 'Anyone with zero developer resources who needs something live today — Zapier is the faster starting point by a wide margin. Also reconsider if you need thousands of pre-built one-click integrations out of the box; n8n ships a few hundred official nodes versus Zapier\'s 10,000+, compensating with a generic HTTP Request node and custom code rather than native connectors. Self-hosting the Community Edition also means you own uptime, updates, and Docker/server administration — real ongoing work, not a one-time setup cost.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.7, count: 301 },
      reddit: 'Strongly positive on flexibility and value — reviewers consistently cite the self-hosted Community Edition\'s near-zero cost and the ability to mix deterministic nodes with custom JavaScript/Python as the standout strengths; the recurring criticism across G2 and Capterra is a steep learning curve for anyone unfamiliar with APIs or advanced branching logic, and debugging complex multi-node workflows taking real time',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free forever if self-hosted (Community Edition) — no execution limit, no time cap, run it on any VPS',
      paid: 'Cloud Starter ~₹1,750/month + GST (at €20/month billed annually); Cloud Pro ~₹4,400/month + GST (at €50/month billed annually)',
      note: 'Self-hosting is the standout option for India-based users specifically: a $5/month VPS (widely available from Indian providers in INR) removes per-execution billing entirely. n8n Cloud is billed in EUR via international card, with no confirmed UPI support as of August 2026.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked on 21 December 2026: Cloud prices are quoted as billed annually (Starter €20/month with 2.5K executions, Pro €50/month, new Business tier €667/month billed annually, self-hosted only, with SSO, Git and queue mode), Enterprise via sales. Zapier\'s app count comparison was updated to 10,000+.' },
      { date: 'August 2026', note: 'Tool entry created. Pricing and architecture verified against n8n\'s own documentation and the site\'s existing n8n vs Make vs Zapier comparison post: free self-hosted Community Edition (no execution cap), Cloud Starter €20/month, Cloud Pro €50/month, custom Enterprise pricing. G2 rating confirmed at 4.7/5 from 301 verified reviews on n8n GmbH\'s official G2 seller page (a G2 head-to-head comparison page separately showed 4.8/5 from 219 reviews — both figures are cited here for transparency since G2\'s review counts update continuously).' },
    ],
    features: [
      'Free, self-hosted Community Edition with no execution limit and no per-run charge',
      'Deepest MCP implementation of any automation platform — Client node, Server Trigger node, and a first-party instance-level server that builds workflows from a prompt',
      'Native AI Agent node with tool use, conversational memory, and LangChain integration built into the visual editor',
      'Generic HTTP Request node plus custom JavaScript/Python code steps that can call any API with a public endpoint',
      'Execution-based billing on Cloud — one workflow run counts as one unit regardless of step count',
    ],
    pros: [
      'Free self-hosted Community Edition removes per-execution cost entirely — often the cheapest option of any major automation platform at real volume',
      'Deepest MCP support available anywhere, including the ability for an AI assistant to author new workflow logic from a plain-English prompt, not just trigger existing automations',
      'Native AI Agent node gives genuine tool-use and memory inside a workflow step, rather than a single LLM API call',
      'Execution-based pricing on Cloud doesn\'t penalize complex, multi-step workflows the way Zapier\'s task-based model does',
    ],
    cons: [
      'Steepest learning curve of the three major automation platforms — real comfort with APIs, webhooks, and branching logic is expected',
      'Only a few hundred official pre-built integrations versus Zapier\'s 10,000+, so niche SaaS connections often require manual HTTP Request configuration',
      'Self-hosting shifts real ongoing work onto your team — server provisioning, Docker/Kubernetes setup, SSL, and monthly maintenance, not just a one-time install',
      'Debugging failures across many interconnected nodes can take real time, especially with inconsistent third-party API responses',
    ],
    pricingBreakdown: [
      { tier: 'Community Edition (self-hosted)', price: 'Free', highlight: 'No execution limit, no time cap — you provide the server (a $5/month VPS is typically enough)' },
      { tier: 'Cloud Starter', price: '€20/month billed annually', highlight: '2.5K executions · managed hosting, no server administration required' },
      { tier: 'Cloud Pro', price: '€50/month billed annually', highlight: 'Up to 50 concurrent executions and additional collaboration features' },
      { tier: 'Business', price: '€667/month billed annually', highlight: 'Self-hosted only · SSO, Git, queue mode' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'SSO, advanced access control, dedicated support' },
    ],
  },
  {
    id: 'p10', slug: 'make',
    name: 'Make', tagline: 'Visual, node-based automation with the best power-to-price ratio for moderate-complexity workflows',
    description: 'Make (formerly Integromat) is a visual, no-code automation platform that bills in credits rather than Zapier\'s per-task model. The free plan includes 1,000 credits/month, and the paid Make Plan is priced by credit volume (Make\'s pricing page shows $9/month at 5,000 credits). Make ships an official first-party MCP server that lets AI systems run existing scenarios and manage account contents, plus pre-built AI-integrated modules for OpenAI, Anthropic, and Google AI that drop into any scenario for classification, summarization, or generation at a specific step.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://www.make.com/en/register?pc=navneet', // Live affiliate link
    iconName: 'Layers', color: '#6D00CC', accentColor: '#5800A3',
    userBadge: 'Best power-to-price for branching workflows', pricing: 'Free (1,000 credits/mo) + Make Plan from $9/month (5,000 credits)', bestFor: 'Teams that have outgrown Zapier\'s lower tiers and need real branching logic without the overhead of self-hosting',
    notForYou: 'Anyone who wants the single largest app library available — Zapier\'s 10,000+ pre-built connectors still outnumber Make\'s 3,500+. Also reconsider if your workflows need genuine AI agent behavior (autonomous, multi-step reasoning with tool use); Make offers AI-integrated modules you drop into a scenario, not a dedicated reasoning/agent node the way n8n does — the execution path around those modules is still entirely human-designed.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.6, count: 270 },
      reddit: 'Consistently positive on setup speed and affordability — reviewers repeatedly describe getting a working scenario live within minutes and highlight the catalog of off-the-shelf integrations as covering the large majority of mainstream business tools; the most common critique is a smaller native integration library than Zapier, with HTTP/webhook modules needed to fill gaps for less common services',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free forever (1,000 credits/month, enough for light testing or a handful of simple scenarios)',
      paid: 'Make Plan ~₹750/month + GST (at $9/month for 5,000 credits) — the lowest entry-level paid price of the three major automation platforms reviewed on this site',
      note: 'Billed in USD via international card — no confirmed INR billing or UPI support as of December 2026. Make\'s credit-based pricing tends to deliver more usable volume per rupee than Zapier\'s task-based tiers at comparable spend.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against make.com/pricing on 21 December 2026: Free 1,000 credits/month, Make Plan $9/month at 5,000 credits, 3,500+ apps, Enterprise custom. Zapier app count comparison updated to 10,000+.' },
      { date: 'August 2026', note: 'Tool entry created. Pricing and architecture verified against Make\'s own pricing page and the site\'s existing n8n vs Make vs Zapier comparison post: Free (1,000 ops/month), Core ~$9/month (10,000 ops), higher Pro/Teams tiers available, Enterprise custom. G2 rating confirmed at 4.6/5 from 270 reviews via G2\'s head-to-head comparison pages as of August 2026.' },
    ],
    features: [
      'Visual, node-based scenario builder with real branching logic, not just linear trigger-action chains',
      'Operation-based billing (per module run) that typically delivers a higher usable allowance than Zapier\'s task-based pricing at a comparable price point',
      'Official first-party MCP server (documented at developers.make.com) letting AI systems run existing scenarios and manage account contents via OAuth or an MCP token',
      'Pre-built AI-integrated modules for OpenAI, Anthropic, and Google AI services, droppable into any scenario step',
      'Substantial native integration library covering the large majority of mainstream business tools, with HTTP/webhook modules for the rest',
    ],
    pros: [
      'Best power-to-price ratio of the three major platforms for workflows with real branching logic or moderate-to-high volume',
      'Operation-based pricing is widely regarded as more generous than Zapier\'s task-based model — often 60–80% cheaper at comparable volume',
      'Genuinely fast onboarding — multiple independent reviews cite getting a working scenario live within minutes',
      'Official, supported first-party MCP server, not a community workaround, for AI systems to run existing scenarios',
    ],
    cons: [
      'No dedicated AI agent/reasoning node — AI capability is limited to pre-built modules dropped into a still-entirely-human-designed execution path',
      'Smaller native integration library than Zapier\'s 10,000+ (Make lists 3,500+ apps), requiring HTTP/webhook modules for less mainstream services',
      'No self-hosting option, unlike n8n — you\'re dependent on Make\'s cloud infrastructure and uptime',
      'Support quality is solid but live chat is more limited on lower tiers compared to Zapier\'s more mature support infrastructure',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '1,000 credits/month' },
      { tier: 'Make Plan', price: 'From $9/month', highlight: '5,000 credits/month at that price; priced by credit volume' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Custom volume, dedicated support, advanced governance' },
    ],
  },
  {
    id: 'p11', slug: 'zapier',
    name: 'Zapier', tagline: 'The largest app library and the fastest onboarding for non-technical teams',
    description: 'Zapier is the longest-established of the major automation platforms, built around raw integration breadth — roughly 10,000+ pre-built app connections, the largest of any platform in this category — and the gentlest learning curve, with a linear trigger-action builder that gets non-technical users live in minutes. It bills by the task (every action step in a Zap, each time it runs), which is straightforward at low volume but escalates quickly for multi-step or high-volume workflows. Genuine AI agent behavior — autonomous, multi-step reasoning rather than a single LLM-assisted step — lives in a separate product, Zapier Agents, launched in late 2024, sitting alongside rather than inside the classic Zap builder. Zapier MCP exposes its full app catalog to any MCP-compatible AI host.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://zapier.com/', // No standard blogger affiliate program confirmed as of August 2026 — Zapier's referral paths run through its Solution Partner / Experts program instead, which is oriented at consultants and agencies, not content sites
    iconName: 'Zap', color: '#FF4A00', accentColor: '#E23F00',
    userBadge: 'Fastest onboarding, largest app library', pricing: 'Free (100 tasks/mo) + from $19.99/month (Professional, billed annually)', bestFor: 'Non-technical teams who need to be live today, with simple, low-to-moderate volume workflows',
    notForYou: 'Anyone running high-volume or multi-step workflows on a budget — task-based billing means a 5-action Zap burns 5 tasks per run, so a 750-task Professional allowance can be exhausted in as few as 150 runs of a moderately complex workflow. Also reconsider if you need genuine AI agent reasoning inside your core automation; that capability sits in the separate Zapier Agents product, not the classic Zap builder most users interact with day to day.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      g2: { rating: 4.5, count: 1806 },
      reddit: 'Very high overall satisfaction with a consistent split — reviewers overwhelmingly praise ease of use, the drag-and-drop Trigger → Action logic, and the unmatched app library, with roughly three-quarters of G2 reviewers giving 5 stars; the recurring and specific criticism is cost, with users reporting the task-based model escalating into $500–$2,000/month in overages once volume passes roughly 100,000 tasks/month',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free forever (~100 tasks/month, single-step Zaps only)',
      paid: 'Professional ~₹1,650/month + GST (at $19.99/month, annual billing, 750 tasks, unlocks multi-step Zaps). Zapier can bill in INR at the exchange rate on the payment date.',
      note: 'Billed in USD via international card — no confirmed INR billing or UPI support as of August 2026. Of the three major platforms reviewed on this site, Zapier\'s task-based pricing is the most expensive at real multi-step volume — model your actual workflow\'s task consumption before committing to a tier.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked against zapier.com on 21 December 2026: app catalog is now 10,000+ (zapier.com/apps lists 10,761+), replacing the earlier 8,000+ figure. Professional $19.99/month annual ($29.99 monthly, 750 tasks) and Team from $69/month annual (2,000 tasks, 25 seats, SAML SSO) were confirmed unchanged.' },
      { date: 'August 2026', note: 'Tool entry created. Pricing and architecture verified against Zapier\'s own pricing page and the site\'s existing n8n vs Make vs Zapier comparison post: Free (~100 tasks/month, single-step only), Starter $19.99/month (~750 tasks, multi-step unlocked), Professional and Team tiers scale from there, Enterprise custom. G2 rating confirmed at 4.5/5 from 1,806 reviews via G2\'s head-to-head comparison pages as of August 2026 — the largest verified review base of any tool on this site.' },
    ],
    features: [
      'Largest integration catalog of any automation platform in this comparison — roughly 10,000+ pre-built app connections',
      'Linear, trigger-action Zap builder — the gentlest learning curve and fastest time-to-first-automation of the three major platforms',
      'Zapier MCP exposes the full app catalog to any MCP-compatible AI host, letting an AI assistant trigger any action a human could configure in a Zap',
      'Zapier Agents — a separate product for autonomous, multi-step AI agent behavior distinct from classic rule-based Zaps',
      'The most mature support infrastructure of the three platforms, including live chat on paid plans',
    ],
    pros: [
      'Fastest onboarding of any major automation platform — non-technical users routinely ship a working automation in under 15 minutes',
      'Largest app library by a wide margin, minimizing the chance of hitting an unsupported integration',
      'Most mature support and documentation ecosystem, backed by the largest third-party tutorial community',
      'Zapier MCP gives any MCP-compatible AI assistant access to the full 10,000+ app catalog without custom integration work',
    ],
    cons: [
      'Task-based pricing punishes multi-step and high-volume workflows specifically — the same automation can cost roughly 8–10x more on Zapier than on Make at meaningful volume',
      'No dedicated AI agent/reasoning node inside the core product — genuine agent behavior requires the separate Zapier Agents product',
      'No self-hosting option and the least favorable unit economics at scale of the three major platforms',
      'Reviewers consistently flag debugging complexity once a Zap library grows large enough that it becomes unclear why a given automation triggered',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0/month', highlight: '~100 tasks/month, single-step Zaps only' },
      { tier: 'Professional', price: '$19.99/month (annual), $29.99 monthly', highlight: '750 tasks/month entry tier, multi-step Zaps unlocked' },
      { tier: 'Team', price: 'From $69/month (annual)', highlight: '2,000+ tasks/month, 25 users, shared Zaps, SAML SSO' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Custom volume, SSO, advanced admin controls' },
    ],
  },

  // IMAGE
  {
    id: 'i4', slug: 'midjourney',
    // Task 4 (AEO/GEO): external entity links for Midjourney, Inc.
    sameAs: [
      'https://www.wikidata.org/wiki/Q113070628',
      'https://www.crunchbase.com/organization/midjourney',
      'https://www.producthunt.com/products/midjourney',
    ],
    name: 'Midjourney', tagline: 'The benchmark AI image generator for artistic quality — V7/V8',
    description: "Midjourney remains the standard for AI-generated artistic and cinematic imagery. Its public release summary lists V8 (March 2026), V8.1 (April 2026) and V8.2 (July 2026), adding faster generation, HD 2K output and improved small-detail retention on top of Omni Reference for consistent characters. It runs on a GPU-time subscription model with no free tier and no official API — generation happens via the Midjourney web app or Discord.",
    category: Category.IMAGE, affiliateLink: 'https://midjourney.com', // No public affiliate programme — monitor midjourney.com
    iconName: 'Image', color: '#8b5cf6', accentColor: '#7c3aed',
    userBadge: 'Best image quality', pricing: 'From $10/month — no free tier', bestFor: 'Artists, designers and creators who prioritise visual quality over cost or API access',
    notForYou: 'Anyone who wants to try AI image generation for free before paying, or who needs programmatic API access for an app — Midjourney has no free tier and no official API. Leonardo.ai (150 free credits/day) or Stable Diffusion (free, open-source, self-hosted) are better starting points for budget-conscious or developer use cases.',
    lastVerifiedISO: '2026-12-21',
    researchSources: {
      reddit: 'Positive — r/midjourney, r/aiArt, r/design; visual quality consistently praised, with criticism focused on cost and closed ecosystem limits',
      lastVerified: '2026-12-21',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'No free tier — paid subscription required from first image',
      paid: 'Basic ~₹830/month · Standard ~₹2,490/month (at ~₹83/USD)',
      note: 'USD billing via international card — no INR billing confirmed. 20% discount on all 4 tiers (Basic, Standard, Pro, Mega) when billed annually.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Re-checked on 21 December 2026: Basic $10, Standard $30, Pro $60 and Mega $120 per month (20% off annual) and the GPU-hour allowances were confirmed. The model note was updated to include V8.2 (July 2026) and the claim that V7 remains the default was removed.' },
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: Basic $10, Standard $30, Pro $60, Mega $120/month (20% off annual). V8.1 confirmed as latest model update (April 30, 2026); V7 remains the documented default for most accounts.' },
    ],
    features: [
      'V8.x models (V8.2 as of July 2026) — faster generation, HD 2K support, improved detail retention',
      'Omni Reference for consistent characters across generations',
      'Relax Mode — unlimited slower generations on Standard plan and above',
      'Stealth Mode — private generations on Pro and Mega plans',
      'Image-to-video animation',
      'Discord and web app generation',
    ],
    pros: [
      'Consistently produces the most aesthetically polished, cinematic output of any major image generator',
      'Relax Mode on Standard ($30/month) and above gives effectively unlimited generations once fast GPU hours are used',
      'All plans include full commercial usage rights',
      'V7/V8\'s Omni Reference makes consistent characters across a project significantly easier than earlier versions',
    ],
    cons: [
      'No free tier or trial — $10/month minimum just to generate a first image',
      'No official API — cannot be integrated into apps or automated workflows',
      'Images on Basic and Standard plans are public by default; private generation requires the $60/month Pro plan',
      'Billing is GPU-time based, not a simple image quota — heavy users can exhaust fast hours faster than expected',
    ],
    pricingBreakdown: [
      { tier: 'Basic', price: '$10/month', highlight: '~3.3 fast GPU hours/month · no Relax Mode · public gallery · commercial use included' },
      { tier: 'Standard', price: '$30/month', highlight: '~15 fast GPU hours · unlimited Relax Mode · public gallery · commercial use' },
      { tier: 'Pro', price: '$60/month', highlight: '~30 fast GPU hours · unlimited Relax Mode · Stealth Mode (private generations) · commercial use' },
      { tier: 'Mega', price: '$120/month', highlight: '~60 fast GPU hours · unlimited Relax Mode · Stealth Mode · commercial use for larger teams' },
    ],
  },

  // IMAGE — added July 2026, trending breakout AI image model (Gemini 3 Pro Image)
  // Duplicate check: grep -c "slug: 'nano-banana-pro'" constants.ts + prerender.mjs → 0 and 0 before this edit
  {
    id: 'i6', slug: 'nano-banana-pro',
    name: 'Nano Banana Pro', tagline: "Google Gemini's AI image model — best-in-class text rendering, native 4K",
    description: 'Nano Banana Pro (Gemini 3 Pro Image) is Google\'s flagship AI image generation and editing model, reachable through the Gemini app, Google AI Studio, and the Gemini API. It leads the market on in-image text accuracy (94–96%) and native 4K output, and can pull in real-time facts via Search grounding for infographics and data visuals. The faster, cheaper Nano Banana 2 (Gemini 3.1 Flash Image) sits alongside it for everyday high-volume editing.',
    category: Category.IMAGE, affiliateLink: 'https://gemini.google.com', // No public consumer affiliate programme — monitor gemini.google.com
    iconName: 'Sparkles', color: '#fbbf24', accentColor: '#f59e0b',
    userBadge: 'Free plan ✓', pricing: 'Free (limited) + from $4.99/month', bestFor: 'Marketers, designers, and creators who need accurate in-image text and fast, conversational edits',
    notForYou: 'Anyone who wants one dedicated subscription with a distinctive default art style — Midjourney still wins on stylistic "wow factor" out of the box. Also skip if you need a flat-rate API; Nano Banana Pro\'s official API is metered per image ($0.134–$0.24), which can outcost flat-rate competitors at high volume.',
    lastVerifiedISO: '2026-07-28',
    researchSources: {
      reddit: 'Mixed-to-positive — r/Bard, r/GoogleGeminiAI, r/aiArt; text rendering and edit speed consistently praised, with recurring complaints about the free/Plus-tier watermark and confusing Plus/Pro/Ultra tier bundling',
      lastVerified: '2026-07-28',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free tier via the Gemini app — a few images/day with a visible watermark, no card required',
      paid: 'Google AI Plus ~₹399/month · Google AI Pro ~₹1,950/month (billing via Google One)',
      note: 'Billed through Google One/Play Store — UPI and Indian debit/credit cards accepted at checkout. No India-specific discount confirmed as of this review.',
    },
    updateLog: [
      { date: 'December 2026', note: 'Prices corrected on 21 December 2026 from Google\'s plan pages (vendor-domain snippet): Plus $4.99, Pro $19.99, Ultra from $99.99; India Plus ₹399 and Pro ₹1,950. API rates unchanged. Review date not bumped because the full entry was not re-reviewed.' },
      { date: 'July 2026', note: 'Tool entry created. Pricing verified across Google AI plans (Free / Plus $7.99 / Pro $19.99 / Ultra $249.99) and Gemini API rates ($0.134 per 1K–2K image, $0.24 per 4K image). No independent G2/Trustpilot listing found for this model — sourced Reddit sentiment only, stated explicitly rather than fabricated.' },
    ],
    features: [
      'Gemini 3 Pro Image (Nano Banana Pro) — native 4K output, 94–96% in-image text accuracy',
      'Nano Banana 2 (Gemini 3.1 Flash Image) — faster, cheaper everyday editing',
      'Character and object consistency across up to 5 subjects, 14 reference images',
      'Real-time Search grounding for factually accurate infographics and data visuals',
      'Conversational, multi-turn editing — no masks, no prompt-engineering syntax required',
    ],
    pros: [
      'Best-in-class text rendering inside images (94–96% vs roughly 71–78% for Midjourney/DALL-E 3)',
      'Native 4K output with strong multi-subject character consistency across edits',
      'Genuinely free tier to try before paying — no credit card required',
      'Fastest iteration cycle of any major image model via the Nano Banana 2 lane',
    ],
    cons: [
      'Free and Google AI Plus tiers add a visible Gemini watermark to outputs',
      'No standalone subscription — access is bundled inside broader Google AI plans, which is confusing to shop for',
      'Free-tier daily image cap (2–3/day) is too low for regular content production',
    ],
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '~2–3 images/day, visible watermark, no card required' },
      { tier: 'Google AI Plus', price: '$4.99/month', highlight: 'Higher daily quota, watermark still applied on some outputs' },
      { tier: 'Google AI Pro', price: '$19.99/month', highlight: '~100 images/day at native 4K, no watermark' },
      { tier: 'Google AI Ultra', price: 'From $99.99/month', highlight: '~1,000 images/day at 4K + Gemini Ultra model access + 30TB storage (a $199.99 tier also appears)' },
      { tier: 'API (Gemini 3 Pro Image)', price: '$0.134/image (1K–2K) · $0.24/image (4K)', highlight: 'Pay-as-you-go; Batch API is 50% off' },
    ],
  },

  // IMAGE
  {
    id: 'i5', slug: 'stable-diffusion',
    name: 'Stable Diffusion', tagline: 'Free, open-source AI image generation you can run on your own hardware',
    description: 'Stable Diffusion is the leading open-weight AI image model family from Stability AI, distributed free for local use under a permissive community licence (free for organisations under $1M annual revenue). It can be run locally via ComfyUI or AUTOMATIC1111, or accessed through Stability AI\'s hosted DreamStudio web app and API on a pay-per-credit basis — with no subscription required.',
    category: Category.IMAGE, affiliateLink: 'https://stability.ai', // No public affiliate programme — monitor stability.ai
    iconName: 'Layers', color: '#0ea5e9', accentColor: '#0284c7',
    userBadge: 'Free & open-source', pricing: 'Free (self-hosted) + DreamStudio from $10/1,000 credits', bestFor: 'Developers, researchers and creators who want full control without a subscription',
    notForYou: 'Anyone without a capable GPU (8GB+ VRAM) who wants a zero-setup experience — running Stable Diffusion locally requires hardware and some technical comfort with ComfyUI or AUTOMATIC1111. If you want polished output with no setup at all, Midjourney or Leonardo.ai are simpler starting points.',
    lastVerifiedISO: '2026-06-13',
    researchSources: {
      reddit: 'Positive — r/StableDiffusion, r/comfyui, r/AIArt; strongest sentiment around control, open workflows and local generation, with setup complexity the main drawback',
      lastVerified: '2026-07-20',
    },
    reviewType: 'research-based',
    indiaPricing: {
      free: 'Free forever for local/self-hosted use (under $1M revenue, community licence)',
      paid: 'DreamStudio ~₹830 for 1,000 credits (~5,000 basic images)',
      note: 'DreamStudio is pay-as-you-go credits, not a subscription — billed in USD via international card. No INR billing confirmed. Local use on your own GPU has no ongoing cost beyond electricity/hardware.',
    },
    updateLog: [
      { date: 'June 2026', note: 'Tool entry created. Pricing verified: fully free for local/self-hosted use under the Community Licence; DreamStudio credits at $10 per 1,000 (~5,000 basic 512x512 images, fewer for higher-resolution/step-count generations).' },
    ],
    features: [
      'Open-weight models (SD 3.5 and earlier) downloadable from Hugging Face',
      'ControlNet for precise composition, pose and structure control',
      'Custom LoRA fine-tuning on your own datasets',
      'ComfyUI and AUTOMATIC1111 community interfaces',
      'DreamStudio hosted web app and API (no local GPU required)',
      '2026 multimodal expansion: Stable Video, Stable Audio, SPAR3D (image-to-3D)',
    ],
    pros: [
      'Genuinely free for unlimited local generation — no subscription, no per-image cost beyond hardware',
      'Full customisation: fine-tune custom models and LoRAs for consistent brand or character styles',
      'On-premise generation keeps sensitive prompts and outputs entirely private',
      'SD 3.5 Large quality rivals Midjourney V7 for photorealistic output according to independent comparisons',
    ],
    cons: [
      'Requires a capable GPU (8GB+ VRAM recommended) for local use — cloud/DreamStudio costs apply otherwise',
      'ComfyUI and AUTOMATIC1111 have a real learning curve compared to Midjourney or Leonardo\'s simple prompt boxes',
      'DreamStudio\'s credit system is not a flat subscription, making cost prediction harder for high-volume use',
      'SD3\'s licence is more restrictive than SDXL\'s — check current terms before commercial use of newer models',
    ],
    pricingBreakdown: [
      { tier: 'Self-hosted', price: '$0', highlight: 'Free, open-weight models · unlimited local generations · requires your own GPU (8GB+ VRAM)' },
      { tier: 'DreamStudio credits', price: '$10 / 1,000 credits', highlight: 'No subscription · ~5,000 basic 512x512 images or fewer high-res/step-count generations · 25–200 free credits on signup' },
      { tier: 'Stability API', price: '~$0.002–$0.04/image', highlight: 'Pay-per-generation API · SDXL cheapest, Stable Image Ultra most expensive per credit · integrate into your own apps' },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // Phase 1 Step B (Sep 2026) — five new affiliate tool pages.
  // All five run on impact.com. Links live here and here only; blog posts and
  // compare pages read them through AFFILIATE_LINKS['<slug>'].
  // Every entry is reviewType: 'research-based' — written from official
  // documentation and public review platforms, not documented testing.
  // ══════════════════════════════════════════════════════════════════════════

  // AUDIO
  {
    id: 'a5', slug: 'transkriptor',
    name: 'Transkriptor', tagline: 'AI transcription for audio, video and live meetings',
    description: 'Transkriptor converts audio files, video files and live Zoom, Teams and Google Meet calls into searchable, editable text across 100+ languages. It adds speaker separation, timestamps, subtitle export and an AI chat layer over the finished transcript.',
    category: Category.AUDIO, affiliateLink: 'https://textintelfze.pxf.io/9VdAzj?utm_source=transkriptor&utm_medium=affiliate',
    iconName: 'FileAudio', color: '#0ea5e9', accentColor: '#0284c7',
    userBadge: '100+ languages', pricing: 'Free trial + from $8.33/month billed annually', bestFor: 'Researchers, students, journalists and meeting-heavy teams',
    features: ['100+ language transcription', 'Zoom / Teams / Meet meeting recording', 'Speaker separation and timestamps', 'Subtitle and multi-format export', 'AI chat and summaries over transcripts'],
    pros: [
      'Broad language coverage — well beyond the English-first tools in this category',
      'Handles both uploaded files and live meeting capture in one subscription',
      'Cheapest entry tier in the category at $9.99/month',
      'Export flexibility: DOCX, TXT, SRT and PDF from the same transcript',
    ],
    cons: [
      'Monthly hour caps rather than pay-as-you-go — unused hours do not roll over',
      'Accuracy drops noticeably on overlapping speakers, heavy accents and noisy audio',
      'Reviewers consistently report the editor needs manual correction passes',
      'Pricing is high relative to local purchasing power in some countries',
    ],
    notForYou: 'Teams with genuinely variable monthly volume — a 50-hour month and a 3-hour month cost the same under a fixed subscription, so a pay-per-hour service works out cheaper. Also reconsider if your recordings are consistently multi-speaker with overlapping dialogue, where correction time can cancel out the time saved.',
    lastVerifiedISO: '2026-09-18',
    researchSources: {
      trustpilot: { rating: 4.5, count: 1510, url: 'https://www.trustpilot.com/review/transkriptor.com' },
      reddit: 'Mixed — praised for speed and language coverage, criticised for editor friction',
      lastVerified: '2026-09-18',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: 'Limited trial minutes · web editor · basic export — enough to test accuracy on your own audio' },
      { tier: 'Lite', price: '$9.99/month', highlight: '5 transcription hours per month · core editor and export' },
      { tier: 'Pro', price: '$19.99/month ($8.33/mo billed annually)', highlight: '40 hours/month · 100+ languages · translation · AI chat and note-taking' },
      { tier: 'Team', price: '$30/user/month ($20 billed annually)', highlight: '50 hours per seat · shared workspace and transcript access' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Pricing tiers and language claims verified against Transkriptor\'s published pricing page and independent review aggregators.' },
      { date: 'September 2026', note: 'Trustpilot score re-checked and corrected from 4.6/1,807 to 4.5/1,510 to match the live listing.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'a6', slug: 'notta',
    name: 'Notta', tagline: 'AI transcription and meeting notes in 58 languages',
    description: 'Notta is an AI transcription and meeting-notes service that turns recorded audio, video, live online meetings and in-person conversations into searchable text with summaries. It supports 58 transcription languages, works with Zoom, Google Meet and Microsoft Teams, and adds speaker identification and AI summaries. Translation is included on paid plans, while real-time translation and bilingual transcription are sold as add-ons.',
    category: Category.AUDIO, affiliateLink: 'https://notta.pxf.io/VOWMzj?utm_source=notta&utm_medium=affiliate',
    iconName: 'FileAudio', color: '#8b5cf6', accentColor: '#7c3aed',
    pricing: 'Free (120 min/month) + from $8.17/month billed annually', bestFor: 'Multilingual professionals, students and meeting-heavy users who want a large monthly allowance at a low annual price',
    ctaText: 'Try Notta Free',
    features: ['58 transcription languages', 'Zoom, Google Meet and Microsoft Teams meeting capture', 'Speaker identification and AI summaries', 'Upload audio and video files for transcription', 'Translation on paid plans, real-time translation as an add-on'],
    pros: [
      'Low entry price: Pro is $8.17/month billed annually for 1,800 transcription minutes a month',
      'Business removes the monthly minute cap for teams that transcribe heavily',
      'Covers 58 languages, with translation included on paid plans',
      'Handles uploaded files and live meeting capture in one account',
    ],
    cons: [
      'The Free plan caps each recording at three minutes and restricts export, so it works only as a demo',
      'Real-time translation and bilingual transcription cost extra on top of a paid plan',
      'Several Trustpilot reviewers report being charged for an annual plan after a trial ended, and describe slow or missing refund responses',
      'Review write-ups note that accuracy drops on poor audio, background noise, strong accents and overlapping speakers',
    ],
    notForYou: 'Anyone planning to rely on the Free plan: the three-minute recording cap makes it unusable for real meetings. Also skip it if you need more than 58 languages (Transkriptor lists 100+), or if you would be unable to absorb an unexpected annual charge: read the billing terms before you start any trial and set a reminder before it ends.',
    lastVerifiedISO: '2026-10-14',
    researchSources: {
      g2: { rating: 4.4, count: 236 },
      lastVerified: '2026-10-14',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '120 transcription minutes per month · 3-minute cap per recording · 10 AI summaries per month · limited export' },
      { tier: 'Pro', price: '$8.17/month billed annually ($97.99/year)', highlight: '1,800 transcription minutes per month · translation included · monthly billing is $13.49' },
      { tier: 'Business', price: '$16.67/seat/month billed annually ($199.99/year)', highlight: 'Unlimited transcription minutes · team features and CRM integrations · monthly billing is $27.99 per seat' },
      { tier: 'Enterprise', price: 'Custom', highlight: 'Negotiated directly with Notta sales · larger deployments' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from Notta\'s published pricing and product information, 2026 pricing guides and review platforms. No first-hand testing is claimed. Prices vary by region and billing currency, so confirm on notta.ai/pricing.' },
    ],
    reviewType: 'research-based',
  },

  // Readdy — added Oct 2026, mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'd8', slug: 'readdy',
    name: 'Readdy', tagline: 'No-code AI website builder with a visual editor, built-in backend and a lead-capture agent',
    description: 'Readdy is a no-code AI website builder from Interactive Link PTE. LTD. (readdy.ai). It generates a site from plain-language instructions, templates, screenshots or a reference URL, then lets you refine it in a visual editor. Paid plans add Readdy Backend (databases, functions and forms), custom domain support, publishing with hosting and SSL, and an AI Receptionist that captures leads.',
    category: Category.DESIGN, affiliateLink: 'https://interactivelinkpteltd.sjv.io/KB3KdN?utm_source=readdy&utm_medium=affiliate',
    iconName: 'Layout', color: '#0d9488', accentColor: '#0f766e',
    userBadge: 'Free plan ✓', pricing: 'Free (250 credits/month) + from $15/month billed yearly', bestFor: 'Small businesses and freelancers who want a no-code marketing site with hosting, forms and lead capture built in',
    ctaText: 'Try Readdy Free',
    features: ['Generates a site from text, templates, screenshots or a reference URL', 'Visual editor for refining pages after generation', 'Readdy Backend: databases, functions and forms on paid plans', 'Custom domain support and publishing with hosting and SSL', 'AI Receptionist agent that captures leads', 'Agency plans with client management and white-label options'],
    pros: [
      'Hosting, custom domain support, forms and a backend sit in the same plan as the builder',
      'A visual editor means you are not limited to editing by chat prompt',
      'Accepts a screenshot or reference URL as the starting point, not only a text brief',
      'Free plan gives 250 credits a month with no payment needed to test the output',
    ],
    cons: [
      'Pricing is credit-based: Readdy lists 25 credits per generation or edit, so the free allowance covers roughly 10 actions a month',
      'Each extra live site costs $10 a month on the Starter and Pro plans',
      'Yearly prices ($15 Starter, $24 Pro) are per-month averages for annual billing, so the monthly rates are $25 and $40',
      'We found no independent review base to check the vendor\'s claims against',
    ],
    notForYou: 'Anyone who wants a conventional WordPress workflow, or a product with user accounts and deep application logic: Lovable is the closer fit for that. Also skip it if you cannot budget for credit use, because iterating on a design consumes credits on every edit.',
    lastVerifiedISO: '2026-10-14',
    researchSources: {
      lastVerified: '2026-10-14',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '250 credits per month · core website generation · no payment details needed to start' },
      { tier: 'Starter', price: '$25/month ($15/month on yearly billing)', highlight: '2,500 credits · Readdy Backend · custom domain support · publishing · AI Receptionist · 1 live site (extra sites $10/month)' },
      { tier: 'Pro', price: '$40/month ($24/month on yearly billing)', highlight: '6,000 credits · higher limits for forms, storage and collaboration · AI SEO Analysis · branded email · 2 live sites' },
      { tier: 'Agency and Ultimate', price: 'From $80/month ($48/month on yearly billing) up to $1,299/month', highlight: 'More credits, projects and live sites · client management · white-label features on the Agency Pro tiers' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from Readdy\'s pricing page and plans documentation, checked in October 2026. No first-hand testing is claimed. Plan details change, so verify credits and live-site limits on readdy.ai/pricing before you pay.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'c10', slug: 'webtwizz',
    name: 'WebTwizz', tagline: 'AI app builder for sites that take bookings and payments, with a visual editor and optional phone apps',
    description: 'WebTwizz is an AI app builder. You describe a site or app, and it generates the pages with a built-in database, sign-ins and payments through your own Stripe account. You then refine it by clicking on the page, in a code editor or with the AI. Paid plans add a custom domain, code export and GitHub sync, and the same project can become a native iPhone and Android app.',
    category: Category.CODING, affiliateLink: 'https://webtwizz.com/?atp=luFsMx&utm_source=webtwizz&utm_medium=affiliate', // direct program (partners.webtwizz.com): 30% of each payment for 12 months, 90-day cookie. Reader code AINEXUS20 (applied automatically through the link; credited to us when typed at checkout, per WebTwizz, Dec 2026). Not Impact or PartnerStack: lib/subid-tracking.ts sends the page as sub1.
    iconName: 'Layout', color: '#0ea5e9', accentColor: '#0284c7',
    userBadge: 'Free plan ✓', pricing: 'Free (100 credits to start) + from $21/month billed yearly', bestFor: 'Small businesses and founders who want a site with booking, sign-ins and payments, and may want a phone app later',
    ctaText: 'Try WebTwizz Free',
    features: ['AI generation of sites and web apps from a plain-language prompt', 'Visual editor for text, styles and layout, alongside the AI and a code editor', 'Built-in database, sign-ins, file uploads and scheduled jobs (WebTwizz Cloud)', 'Payments through your own Stripe account', 'Native iPhone and Android app in the same project, with store builds on paid plans', 'Custom domain, code export and GitHub sync on Standard and Pro'],
    pros: [
      'Booking, sign-ins, a database and Stripe payments come from the first prompt instead of being separate add-ons',
      'A visual editor lets you change spacing, colours and copy by clicking, and WebTwizz says hand edits in it use no credits',
      'The same project can become an iPhone and Android app, with install links and store builds on paid plans',
      'Standard and Pro include code export and GitHub sync, which gives you an exit path',
      'The free plan needs no card, and every plan allows unlimited team members',
    ],
    cons: [
      'Credits are metered: on paid plans, traffic past the included 100 GB (Standard) or 500 GB (Pro) and database use past the allowance are paid from credits, so monthly spend can vary',
      'The free plan is small (100 credits to start, then 10 a day up to 50 a month), shows a WebTwizz badge and has no custom domain',
      'Only Stripe is documented for payments; WebTwizz\'s own Lovable comparison says Lovable added Razorpay and PayPal connectors, which matters for India-based sellers',
      'WebTwizz says it cannot import an existing project',
      'We found no independent review base, so most feature claims come from the vendor',
    ],
    notForYou: 'Anyone who needs to import an existing project, take payments through a processor other than Stripe, or keep a fixed monthly cost: credits and metered usage make spend variable. Also skip it if you only need a simple brochure site, where a simpler builder is enough.',
    lastVerifiedISO: '2026-12-04',
    researchSources: {
      lastVerified: '2026-12-04',
    },
    pricingBreakdown: [
      { tier: 'Starter', price: 'Free', highlight: '100 credits to start, then 10 a day up to 50 a month · 1 site on a webtwizz.app address · WebTwizz badge · no custom domain · 2 databases' },
      { tier: 'Standard', price: '$25/month ($21/month billed yearly, $250/year)', highlight: '1,500 credits a month (a 3,000-credit option is available) · custom domain · unlimited sites · no badge · code editor, code export and GitHub sync · 100 GB of traffic · 10 databases' },
      { tier: 'Pro', price: '$50/month ($42/month billed yearly, $500/year)', highlight: '4,500 credits a month (up to 9,000) · 30 databases · 500 GB of traffic · priority support' },
    ],
    updateLog: [
      { date: 'December 2026', note: 'Page created from WebTwizz\'s pricing page, affiliate terms and comparison pages, checked on 4 December 2026. No first-hand testing is claimed. Some third-party listings still show 30 free daily credits, which is out of date.' },
    ],
    reviewType: 'research-based',
  },
  // GitMind — added Oct 2026, mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'p15', slug: 'gitmind',
    name: 'GitMind', tagline: 'AI mind-map maker that turns text, files and links into editable maps',
    description: 'GitMind is a browser-based mind-mapping tool with AI generation. It builds a mind map from text, a file or a link, supports real-time collaboration, and offers templates for mind maps, flowcharts, org charts and infographics. Maps export to PNG, PDF or text, and individual nodes can carry tasks, notes and priorities.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://gitmindcom.sjv.io/2R0Vqa?utm_source=gitmind&utm_medium=affiliate',
    iconName: 'Network', color: '#f97316', accentColor: '#ea580c',
    userBadge: 'Free plan ✓', pricing: 'Free (10 mind maps) + from $4.08/month billed annually', bestFor: 'Students, planners and small teams who want to outline ideas, notes or a deck structure as a mind map',
    ctaText: 'Try GitMind Free',
    features: ['AI-generated mind maps from text, files or links', 'Real-time collaboration and commenting', 'Templates for mind maps, flowcharts, org charts and infographics', 'Cloud access in the browser with auto-save and link sharing', 'Export to PNG, PDF or text', 'Tasks, notes and priorities inside nodes'],
    pros: [
      'Turns a document, pasted text or a link into a first-draft mind map',
      'The annual price is low: $4.08/month billed annually',
      'The free Basic plan has no watermark and covers up to 10 mind maps or whiteboards',
      'Real-time collaboration makes it usable for group brainstorming and planning',
    ],
    cons: [
      'AI features use credits, and the pricing page does not list the AI allowance, so test it on the free plan first',
      'Reviewers note limited advanced formatting for complex maps and occasional lag during collaboration',
      'Monthly billing is $9, more than twice the annual per-month rate',
      'GitMind says no lifetime plan is offered, and several pricing details need confirming at checkout',
    ],
    notForYou: 'Teams that need a full whiteboard and diagramming workspace with heavy layout control: a dedicated whiteboard tool suits that better. Also skip it if you need to know the exact AI allowance before you pay, because GitMind\'s pricing page does not state it.',
    lastVerifiedISO: '2026-10-14',
    researchSources: {
      lastVerified: '2026-10-14',
    },
    pricingBreakdown: [
      { tier: 'Basic (free)', price: '$0', highlight: 'Up to 10 mind maps or whiteboards · no watermark · regular-format export · 1 planet with up to 5 members' },
      { tier: 'Monthly', price: '$9/month', highlight: 'Unlimited mind maps and whiteboards · 500 images per mind map · up to 5 planets with 30 members each · HD export · priority support' },
      { tier: 'Annual', price: '$4.08/month billed annually', highlight: 'Same features as Monthly at the lower annual rate' },
      { tier: 'Metered licence', price: 'Contact sales', highlight: 'GitMind credits for separate features · no prices listed' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from GitMind\'s pricing page and a Digital Project Manager review last updated 30 September 2026. No first-hand testing is claimed. AI credit limits are not stated on the pricing page, so verify them before you pay.' },
    ],
    reviewType: 'research-based',
  },
  // Retouch4me — added Oct 2026, mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'i8', slug: 'retouch4me',
    name: 'Retouch4me', tagline: 'Professional AI retouching plug-ins that keep skin texture, sold per tool',
    description: 'Retouch4me sells AI retouching plug-ins for professional photographers, built around Photoshop. Each plug-in does one job: Heal removes blemishes, Skin Tone evens redness, Dodge & Burn smooths skin while keeping texture, and others cover stray hairs, eyes, teeth, fabric and studio backdrops. Most plug-ins are sold individually, and a few tools are free.',
    category: Category.IMAGE, affiliateLink: 'https://relu0u.pxf.io/OYJDOK?utm_source=retouch4me&utm_medium=affiliate',
    iconName: 'Image', color: '#a855f7', accentColor: '#7e22ce',
    userBadge: 'Demos available', pricing: 'Per plug-in, mostly $145 (store prices; some free tools and demos)', bestFor: 'Portrait, wedding and beauty photographers who retouch in Photoshop and want natural-looking skin work',
    ctaText: 'See Retouch4me',
    features: ['Single-purpose plug-ins: Heal, Skin Tone, Dodge & Burn, Stray Hairs, Eyes, White Teeth, Fabric, Clean Backdrop', 'Free tools: Apex, Panel for Photoshop and Arams', 'Demo versions available for many paid plug-ins', 'Keeps skin texture and works on layers for easy adjustment', 'On-device processing, with a credit-based cloud option', 'Arams standalone app for culling and batch retouching'],
    pros: [
      'Reviewers describe subtle, natural-looking results rather than an over-smoothed look',
      'Plug-ins are sold per tool, so you buy only the jobs you need',
      'Many paid plug-ins have a demo, and several tools are free',
      'Fstoppers reports perpetual licences with free updates, and local processing that keeps files off the cloud',
    ],
    cons: [
      'Cost adds up: most plug-ins are about $145 each, and Fstoppers estimated around $500 for the four tools it considered essential',
      'Some plug-ins are weaker than others: LensVid found Clean Backdrop and Fabric too weak on bigger problems',
      'Fstoppers found Face Make can reshape faces strongly, so use it with care',
      'It is retouching software for existing photos, not a headshot generator or a quick online editor',
    ],
    notForYou: 'Casual users who want quick one-off fixes in a browser: YouCam Online Editor suits that better. Also skip it if you want a subscription rather than per-plug-in purchases, or an AI headshot generator, which Retouch4me is not.',
    lastVerifiedISO: '2026-10-14',
    researchSources: {
      lastVerified: '2026-10-14',
    },
    pricingBreakdown: [
      { tier: 'Free tools', price: '$0', highlight: 'Apex, Panel for Photoshop, Arams, Frequency Separation, Color Match Free and HSL Masking Panel are listed as free' },
      { tier: 'Individual plug-ins', price: 'Mostly $145 each', highlight: 'Heal, Skin Tone, Stray Hairs, Face Make, Eyes Bundle, Fabric, Portrait Volumes, Mattifier and White Teeth are listed at $145' },
      { tier: 'Premium plug-ins', price: '$179 each', highlight: 'Dodge & Burn and Clean Backdrop are listed at $179' },
      { tier: 'Add-ons', price: '$29 to $145', highlight: 'Mask Anything is $29 and Lab (colour grading) is $145' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from Retouch4me\'s official store page (checked 14 October 2026) and independent reviews by Fstoppers (April 2025) and LensVid (2023, modified October 2026). No first-hand testing is claimed. Store prices change, so verify them before buying.' },
    ],
    reviewType: 'research-based',
  },
  // WordToSite — added Oct 2026, mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'd9', slug: 'wordtosite',
    name: 'WordToSite', tagline: 'AI-built, client-ready WordPress sites for agencies and freelancers',
    description: 'WordToSite describes itself as client-ready WordPress sites, built by AI. You supply your content, and the platform fills in AI-written text and AI-generated images on one of 200 ready-made designs, then publishes a live preview. It is aimed at web studios, agencies and freelancers who need to show a prospective client a finished-looking site quickly.',
    category: Category.DESIGN, affiliateLink: 'https://wordtosite.sjv.io/2R9k07?utm_source=wordtosite&utm_medium=affiliate',
    iconName: 'Globe', color: '#2563eb', accentColor: '#1d4ed8',
    userBadge: 'Free plan ✓', pricing: 'Free (one site, expires after 7 days) + from $12/month', bestFor: 'Agencies and freelancers who need client-ready WordPress site demos and handoffs quickly',
    ctaText: 'Try WordToSite Free',
    features: ['200 ready-made designs', 'AI-written text and AI-generated images', 'Live preview URL without setting up hosting first', 'Own domain, DNS and SSL on paid plans', 'Content Bank access on paid plans', 'Plans for one site, five live sites or twenty'],
    pros: [
      'A free plan lets you build and preview one live site before paying',
      'Built for the agency workflow: a finished-looking draft you can show a client',
      'AI text and images on a ready-made design cut the blank-page step',
      'Single Site plan starts at $12 a month with your own domain, DNS and SSL',
    ],
    cons: [
      'The free site expires after 7 days and carries a WordToSite badge in the footer',
      'Extra live sites are billed per day: $0.50 on Single Site, $0.40 on Pro and $0.30 on Business',
      'It is a narrow fit for someone who only wants to maintain one personal site',
      'We could not find independent reviews, so this page relies on the vendor\'s own pricing and product pages',
    ],
    notForYou: 'Anyone who just wants to run one personal or business site with the broadest feature set: a general builder such as Wix is a closer fit. Also skip it if you need independent review evidence before paying, because we could not find any.',
    lastVerifiedISO: '2026-10-14',
    researchSources: {
      lastVerified: '2026-10-14',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: 'One live site that expires after 7 days · all 200 designs · live preview URL · WordToSite badge in the footer' },
      { tier: 'Single Site', price: '$12/month', highlight: 'One live site that does not expire · your own domain, DNS and SSL · AI texts and images · designs without platform branding · extra live sites $0.50/day each' },
      { tier: 'Pro', price: '$49/month', highlight: 'Five live sites · unlimited new sites per month · AI texts and images on every site · extra live sites $0.40/day each' },
      { tier: 'Business', price: '$99/month', highlight: 'Twenty live sites · everything in Pro · priority support · extra live sites $0.30/day each' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from WordToSite\'s official pricing and product pages, checked in October 2026. No first-hand testing is claimed. We could not confirm a one-time licence on the pricing page, so none is quoted here.' },
    ],
    reviewType: 'research-based',
  },
  // signNow — added Oct 2026, mirrors the matching entry in scripts/prerender.mjs TOOLS.
  {
    id: 'p16', slug: 'signnow',
    name: 'signNow', tagline: 'E-signature service for sending, signing and tracking contracts after AI review',
    description: 'signNow is an e-signature service for placing signature fields on a document, sending it to the other party and keeping a record of who signed and when. It is not an AI tool and does not review contracts. We list it for the step that follows AI contract review: signing the finished document. It offers a 7-day free trial and no permanent free plan.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://signnow.sjv.io/OYJYXA?utm_source=signnow&utm_medium=affiliate',
    iconName: 'FileSignature', color: '#0ea5e9', accentColor: '#0369a1',
    userBadge: '7-day free trial', pricing: '7-day free trial, no permanent free plan; paid plans vary (verify)', bestFor: 'Freelancers and small businesses that send contracts for signature regularly',
    ctaText: 'Try signNow',
    features: ['Signature fields placed on a document', 'Sending workflow to the other party', 'Record of who signed and when', 'Suited to contracts finished after AI review', 'Free trial before any paid plan'],
    pros: [
      'Covers the signing step that AI contract-analysis tools leave out',
      'Gives you a record of who signed and when',
      'A 7-day free trial lets you test the flow with a real contract',
      'Fits freelancers and small businesses that send contracts regularly',
    ],
    cons: [
      'It is an e-signature service, not an AI tool, and it does not analyse or review contract clauses',
      'There is no permanent free plan, so occasional signers may find it poor value',
      'Independent sources disagree on prices, so you must check the official pricing page',
      'Third-party listings say the free trial excludes some features such as reusable templates and cloud storage, so confirm what the trial includes',
    ],
    notForYou: 'Anyone who signs a contract only once or twice a year and wants a permanent free plan: a free signing option may be enough. Also skip it if you want AI clause review, which signNow does not offer; use a contract-analysis tool first.',
    lastVerifiedISO: '2026-10-14',
    researchSources: {
      lastVerified: '2026-10-14',
    },
    pricingBreakdown: [
      { tier: 'Free trial', price: '7 days', highlight: 'Time-limited trial of the product · no permanent free plan' },
      { tier: 'Paid plans', price: 'Varies by plan', highlight: 'Independent listings show roughly $8 to $50 a month depending on plan and disagree with each other · verify on the official pricing page' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Page created from signNow\'s official information and third-party pricing listings, checked in October 2026. No first-hand testing is claimed. Prices are deliberately not quoted because independent sources disagree.' },
    ],
    reviewType: 'research-based',
  },
  // DESIGN
  {
    id: 'd4', slug: 'wegic',
    name: 'Wegic', tagline: 'Build a website by chatting with an AI design team',
    description: 'Wegic builds websites through conversation rather than a drag-and-drop editor. You describe the business, it asks follow-up questions, then generates a responsive multi-page site you keep refining by chat. Sites are mobile-optimised automatically and the underlying code can be exported.',
    category: Category.DESIGN, affiliateLink: 'https://wegic-ai.pxf.io/jR6ybZ?utm_source=wegic&utm_medium=affiliate',
    iconName: 'Globe', color: '#8b5cf6', accentColor: '#7c3aed',
    userBadge: 'Chat to build', pricing: '$2.99 trial pack + from $23.90/month (Starter, billed annually)', bestFor: 'Non-designers who need a business site or landing page live fast',
    features: ['Conversational site generation', 'Automatic mobile optimisation', 'Multilingual site support', 'Code export — no hard platform lock-in', 'Custom domain on higher tiers'],
    pros: [
      'Genuinely fast — a first full draft typically arrives in around a minute',
      'No editor learning curve: the whole workflow is a conversation',
      'Code export is a real exit path, which most AI site builders do not offer',
      'Low-risk entry point via free starter credits and a one-time paid trial',
    ],
    cons: [
      'Credit-based pricing — credits are consumed even by edits that fail',
      'Credits do not roll over between months',
      'Conversational-only editing frustrates anyone who wants pixel-level control',
      'Pricing has been restructured several times, so published figures date quickly',
      'Weak e-commerce compared with dedicated store builders',
    ],
    notForYou: 'Designers and developers who want precise control over layout, or anyone building a serious online store. Wegic is strongest for simple business sites, portfolios and landing pages. If you need complex commerce, custom app logic or exact design fidelity, a conventional builder or a vibe-coding tool like Lovable will fit better.',
    lastVerifiedISO: '2026-09-18',
    researchSources: {
      reddit: 'Positive on speed and interface; recurring complaints about credit burn on failed edits',
      lastVerified: '2026-09-18',
    },
    pricingBreakdown: [
      { tier: 'Free credits', price: '$0', highlight: '100 credits on signup for chatting with the AI · website generation itself is a paid feature' },
      { tier: 'Trial pack', price: '$2.99 one-time', highlight: 'One website generation, no edit credits — the cheapest way to judge real output quality' },
      { tier: 'Starter', price: '$23.90/month billed annually ($286.80/year); $39.90 monthly', highlight: '600 credits/month · .wegic.net domain · code export · watermark removed' },
      { tier: 'Premium', price: '$41.90/month billed annually ($502.80/year)', highlight: '2,000 credits/month · custom domain · SEO optimization' },
    ],
    updateLog: [
      { date: 'October 2026', note: 'Plan names and prices updated from Wegic\'s own pricing page (23 Oct 2026).' },
      { date: 'September 2026', note: 'Page created. Wegic has restructured pricing more than once and published figures vary between sources — tiers below are indicative; confirm current rates on Wegic\'s own pricing page before buying.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'd5', slug: 'presentation-intelligence',
    name: 'Presentation Intelligence (Pi)', tagline: 'An AI presentation generator that designs while it writes',
    description: 'Pi (Presentation Intelligence) turns a prompt, PDF, Word doc, PowerPoint file, webpage or image into a fully designed slide deck. Its Design Engine generates content and visual layout together rather than dropping AI text into a fixed template, and decks render responsively across desktop, tablet and mobile without a separate mobile version.',
    category: Category.DESIGN, affiliateLink: 'https://deepvincilimited.sjv.io/WOQd7Z?utm_source=presentation-intelligence&utm_medium=affiliate',
    iconName: 'Layers', color: '#f97316', accentColor: '#ea580c',
    userBadge: 'Free plan ✓', pricing: 'Free (400 points) + Pro from $14/month billed annually', bestFor: 'Anyone turning an existing document, PDF or webpage into a deck fast',
    features: ['Generates content and design together, not text-into-template', 'Accepts PDF, DOCX, PPTX, webpages and images as source material', 'Responsive rendering across desktop, tablet and mobile', 'Built-in analytics on shared decks (opens, per-page reading time)', 'Custom templates and font uploads on the free plan'],
    pros: [
      'Free plan with a 400-point welcome bonus to test output before paying',
      'Wide input range — a PDF, Word file, PowerPoint, webpage or image can all become a starting deck',
      'Pro is $168/year (about $14/month), with 12,000 credits a month and up to 50 cards per prompt',
      'Built-in per-deck viewer analytics, which usually sits behind a higher tier on rival tools',
    ],
    cons: [
      'Very thin independent review base — no G2 reviews found, and the Trustpilot listing under "PI" belongs to the unrelated pi.ai chatbot, not this product',
      'Free plan export requires a paid membership, per Pi\'s pricing page',
      'No public team or enterprise tier — no SSO or seat management',
      'Large source files (400+ page PDFs) and some image uploads have been reported to fail on import',
      'Newer entrant than Gamma or Beautiful.ai, so less third-party testing and community troubleshooting exists',
    ],
    notForYou: 'Teams that need SSO, admin controls or a published security/compliance package for a company-wide rollout — Pi has no public enterprise tier, so Gamma or Beautiful.ai are the safer picks there. Also skip it if you want a large, independently verified review base to lean on before buying; Pi\'s public review footprint is still very small.',
    lastVerifiedISO: '2026-09-21',
    researchSources: {
      lastVerified: '2026-09-21',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: '400 points welcome bonus · up to 10 cards per prompt · 100 MB storage · export requires a membership' },
      { tier: 'Pro', price: '$168/year (~$14/mo); $240/year paid monthly', highlight: '12,000 credits/month · up to 50 cards per prompt · 100 GB storage · multi-format export' },
      { tier: 'Max / Studio', price: '$336/year and $888/year', highlight: 'Higher tiers with advanced AI features' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Free-plan credit count and watermark status verified against pi.inc/pricing and cross-checked against two independent reviews after earlier sources conflicted (one claimed 400 credits with downloads locked). Ratings intentionally omitted from schema — no G2 reviews and no matching Trustpilot listing exist for this product as of this review.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'd6', slug: 'alf-website-studio',
    name: 'Alf Website Studio', tagline: 'Spaceship\'s AI assistant builds your site through chat',
    description: 'Alf Website Studio is Spaceship\'s conversational website builder. You describe the site to Alf the same way you would brief a web developer, it generates the copy, branding and images, and you refine it by asking for changes or editing directly in the visual editor. Hosting, domain connection and an SSL certificate are handled automatically.',
    category: Category.DESIGN, affiliateLink: 'https://spaceship.sjv.io/X49n7b?u=https%3A%2F%2Fwww.spaceship.com%2Falf-website-builder%2F&utm_source=alf-website-studio&utm_medium=affiliate', // Impact deep link — see lib/affiliate-links.ts caveat on Spaceship deep-linking; verify in Impact dashboard, else fall back to https://spaceship.sjv.io/X49n7b
    iconName: 'Wand2', color: '#0ea5e9', accentColor: '#0284c7',
    userBadge: '30-day free trial', pricing: 'Free 30-day trial + $5/month', bestFor: 'Spaceship domain owners who want a simple business site or portfolio live fast',
    features: ['Conversational site generation from a plain-language brief', 'Visual editor for manual tweaks alongside chat edits', 'Fully managed hosting included', 'Automatic domain connection and free SSL certificate', 'Automatic platform updates and security'],
    pros: [
      'No separate hosting purchase — hosting, domain connection and SSL are bundled into the $5/month price',
      'Dual editing: switch between chat-based generation and a visual editor rather than being locked into one workflow',
      '30-day free trial is long enough to actually build and judge a real site, not just a demo',
      'Deep integration with Spaceship domains removes the usual DNS/nameserver setup friction for existing Spaceship customers',
    ],
    cons: [
      'External (non-Spaceship) domains must be pointed to Spaceship nameservers to get SSL and full functionality, which is real setup work for anyone domained elsewhere',
      'Restricted to Spaceship\'s own hosting — there is no code export or migration path to another host, unlike Wegic',
      'A newer, narrower product than established AI site builders, with a much smaller independent review base',
      'Selling products is limited to Stripe payment links (added May 2026), a lighter model than a full store platform',
    ],
    notForYou: 'Anyone who wants to keep ownership of the underlying code or migrate hosts later — Alf has no export path, unlike Wegic. Also skip it if you need a full online store with a large catalogue: selling is limited to Stripe payment links, added in May 2026. It fits best as a fast, bundled site for someone already using Spaceship for domains who does not want a separate hosting decision.',
    lastVerifiedISO: '2026-09-22',
    researchSources: {
      lastVerified: '2026-09-22',
    },
    pricingBreakdown: [
      { tier: 'Free trial', price: '$0 for 30 days', highlight: 'Full access to Alf generation and the visual editor · requires Spaceship nameservers for external domains' },
      { tier: 'Standard', price: '$5/month after trial', highlight: 'Fully managed hosting · auto domain connection · free SSL · automatic updates and security' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Pricing and feature set verified against Spaceship\'s own Alf Website Studio product page and knowledge base.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'd7', slug: 'aippt',
    name: 'AiPPT.com', tagline: 'Turn a prompt, document or outline into a full slide deck fast',
    description: 'AiPPT.com is an AI presentation generator that builds a complete, designed slide deck from a text prompt, an uploaded Word/PDF file, a pasted outline, or a webpage URL. It ships several generation modes — a fast one-shot "Classic" builder, an agent-driven "Flow" mode that adapts structure as it works, and a "Visual" mode focused on image-heavy slides — plus a large template library and one-click export to PPT, PDF or image.',
    category: Category.DESIGN, affiliateLink: 'https://megadreamslimited.sjv.io/6kMjRq?utm_source=aippt&utm_medium=affiliate',
    iconName: 'Layout', color: '#2563eb', accentColor: '#1d4ed8',
    userBadge: 'Free plan ✓', pricing: 'Free (140 credits) + paid Plus/Pro plans', bestFor: 'Fast, template-heavy decks from a prompt, document or outline, including a Lifetime option',
    features: ['Generates decks from a prompt, Word/PDF upload, outline or webpage URL', 'Three generation modes: Classic (one-shot), Flow (agent-driven), and Visual (image-heavy)', 'Large categorized template library filterable by theme, industry and style', 'One-click export to PPT, PDF or image formats', 'Lifetime (one-time payment) plan alongside monthly/annual subscriptions'],
    pros: [
      'Genuinely wide input range — a prompt, an existing Word or PDF file, a pasted outline, or a webpage can all become a starting deck',
      'A one-time Lifetime plan exists alongside monthly billing, which most competitors in this category do not offer',
      'Template library is large and filterable by industry, theme and visual style, useful for anyone who wants a specific look rather than a generic default',
      'Free plan requires no credit card and gives a real, if limited, first test of output quality',
    ],
    cons: [
      'Independent, verifiable reviews are scarce — no G2 review base exists for the product as of this write-up, and pricing figures vary noticeably between third-party listing sites, so treat any published dollar amount as approximate until confirmed at checkout',
      'Free plan is a one-time 140-credit allocation capped at 10 slides per deck, not a recurring monthly amount',
      'Free-tier output uses AiPPT\'s base generation model rather than its more capable models, which are reserved for paid tiers',
      'A newer, less-reviewed entrant than Gamma or Beautiful.ai, so there is less independent track record to check claims against',
    ],
    notForYou: 'Anyone who needs a large, independently verified review base to check a vendor\'s claims against before paying — AiPPT\'s public review footprint is thin. Also skip it if you specifically need document-grounded generation with built-in analytics (Presentation Intelligence covers that) or a large team rollout with SSO; AiPPT\'s plans are built around individual credit allowances, not enterprise administration.',
    lastVerifiedISO: '2026-09-25',
    researchSources: {
      lastVerified: '2026-09-25',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0 (140 credits, one-time)', highlight: 'Up to 10 slides per deck · base generation model · PPT/PDF/image export' },
      { tier: 'Plus', price: 'from ~$3–9/month (varies by billing term and region)', highlight: '600 credits/month · up to 20 slides per deck · advanced generation model' },
      { tier: 'Pro', price: 'from ~$4–11.49/month (varies by billing term and region)', highlight: '1,200 credits/month · up to 50 slides per deck · state-of-the-art model access' },
      { tier: 'Lifetime', price: '~$108–140 one-time (reported; verify at checkout)', highlight: 'One-time payment alternative to a recurring Plus/Pro subscription' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Credit allowances and slide caps per tier (Free: 140 credits/10 slides; Plus: 600 credits/month/20 slides; Pro: 1,200 credits/month/50 slides) verified directly against aippt.com/price. Dollar pricing for Plus, Pro and Lifetime varies across third-party listing sites and was not independently confirmed on the live pricing page at review time — treat the figures here as an approximate range and confirm the current price at checkout before buying.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'w7', slug: 'jetpack-ai-assistant',
    name: 'Jetpack AI Assistant', tagline: 'AI content generation built into the WordPress editor',
    description: 'Jetpack AI Assistant puts prompt-based writing directly inside the WordPress block editor. It generates posts, product descriptions, titles and summaries, adjusts tone, corrects spelling and grammar, and translates content into multiple languages — all without leaving the page you are editing.',
    category: Category.WRITING, affiliateLink: 'https://automattic.pxf.io/3k0mxk?utm_source=jetpack-ai-assistant&utm_medium=affiliate',
    iconName: 'PenTool', color: '#069e08', accentColor: '#04780a',
    userBadge: 'Built into WordPress', pricing: 'Free (20 requests) + $4.95/month', bestFor: 'WordPress and WordPress.com site owners writing posts and pages in the native editor',
    features: ['Prompt-based content generation inside the WordPress editor', 'Tone adjustment across the same draft', 'Spelling and grammar correction', 'Title and summary generation', 'Translation into 12+ languages'],
    pros: [
      'No separate app or tab — generation happens inline in the editor you are already using',
      'Genuinely useful free tier for occasional writers: 20 requests with every feature unlocked, not a stripped-down trial',
      'Translation into a dozen-plus languages is included rather than a separate paid add-on',
      'Included at no extra cost inside Jetpack\'s Security, Growth and Complete bundles for existing Jetpack customers',
    ],
    cons: [
      'Only useful if your site already runs on WordPress or WordPress.com — it is not a standalone writing app',
      'Free tier is a fixed 20-request allowance, not a recurring monthly quota, so it runs out for anyone posting regularly',
      'Narrower feature set than dedicated AI writing tools like Grammarly or Writesonic, which is expected of an in-editor add-on rather than a specialist product',
      'Requires the Jetpack plugin (and its data connection to WordPress.com) to be installed and active',
    ],
    notForYou: 'Anyone not already running WordPress — this only works inside the WordPress block editor, so a standalone writing tool like Grammarly or Rytr fits better for any other platform. Also skip it if you need deep, specialist writing features (long-form outlining, dedicated plagiarism checking, brand tone profiles); Jetpack AI Assistant is a convenient in-editor add-on, not a full-featured writing suite.',
    lastVerifiedISO: '2026-09-22',
    researchSources: {
      lastVerified: '2026-09-22',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0 (20 requests total)', highlight: 'Every feature unlocked — content generation, tone adjustment, grammar fixes, translation — for a fixed 20-request allowance' },
      { tier: 'AI Assistant', price: '$4.95/month billed yearly (~$9.95/month month-to-month)', highlight: 'Unlimited requests, no upper cap on usage' },
      { tier: 'Bundled', price: 'Included in Security, Growth and Complete Jetpack bundles', highlight: 'No extra charge for AI Assistant if you already subscribe to one of these Jetpack plans' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Pricing verified against Jetpack\'s own AI Assistant pricing page; free-tier request count and bundle inclusion cross-checked against Automattic\'s public announcement.' },
    ],
    reviewType: 'research-based',
  },

  // PRODUCTIVITY
  {
    id: 'p12', slug: 'creao-ai',
    name: 'CREAO', tagline: 'Describe a workflow in plain language, get a reusable AI agent',
    description: 'CREAO is a no-code AI agent builder that runs in the browser. You describe a task in plain language, it writes and executes the code in a sandbox, and once the result is right you save it as a reusable agent anyone can re-run with one click — or put it on a schedule.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://creaoailimited.sjv.io/KBdJXy?utm_source=creao-ai&utm_medium=affiliate',
    iconName: 'Bot', color: '#f59e0b', accentColor: '#d97706',
    userBadge: 'Free plan ✓', pricing: 'Free + from $20/month', bestFor: 'Solo founders and small ops teams automating repeatable tasks',
    features: ['Natural-language agent builder', 'Code execution in a sandboxed environment', 'Scheduled and recurring agent runs', 'Third-party tool and API connections', 'Reusable agents shareable across a team'],
    pros: [
      'Turns one-off prompts into saved, re-runnable assets rather than throwaway chats',
      'Runs real code and produces real files, not just text answers',
      'Free tier is usable for evaluation rather than a short trial',
      'Scheduling makes recurring reports and briefings genuinely hands-off',
    ],
    cons: [
      'Very thin public review base — far less independent evidence than established tools',
      'Reviewers report multi-turn conversation handling gets confused on complex prompts',
      'Credit allowances on the entry paid tier run down quickly on heavier tasks',
      'Parts of the builder are still visibly rough',
      'No compliance certifications such as HIPAA published on the public site',
    ],
    notForYou: 'Enterprises with strict compliance requirements, and anyone who wants a finished product rather than an early-stage one. CREAO is a reasonable bet for individuals and small teams who enjoy building their own automations; it is not yet a safe default for business-critical workflows.',
    lastVerifiedISO: '2026-09-18',
    researchSources: {
      reddit: 'Limited — early-stage coverage only; positive on the no-code builder, critical of multi-turn context handling',
      lastVerified: '2026-09-18',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: 'No credit card · daily bonus credits · enough to build and test a first agent' },
      { tier: 'Pro', price: '$20/month (~$16 billed annually)', highlight: 'Monthly credit allowance · scheduled runs · the cheapest business-usable tier' },
      { tier: 'Higher tiers', price: 'up to ~$150/month', highlight: 'Larger credit pools and higher concurrency for heavier automation' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. CREAO has a small public review base — roughly a dozen independent reviews across a single platform — so this review deliberately makes fewer performance claims than pages for established tools.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'p13', slug: 'flowith',
    name: 'Flowith', tagline: 'An AI agent workspace on an infinite canvas, not a chat box',
    description: 'Flowith replaces the linear chat window with an infinite canvas where every prompt and reply is a node you can branch, compare and reuse. Its agent, Neo, breaks a broad instruction into visible subtasks and works through them, while Knowledge Garden stores reusable context across projects.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://flowith.sjv.io/qW6AxN?utm_source=flowith&utm_medium=affiliate',
    iconName: 'Workflow', color: '#06b6d4', accentColor: '#0891b2',
    userBadge: 'Infinite canvas', pricing: 'Free credits + from $19.90/month', bestFor: 'Researchers, creators and power users running long multi-step work',
    features: ['Branching infinite-canvas workspace', 'Agent Neo for long multi-step tasks', 'Multiple frontier models in one workspace', 'Knowledge Garden for reusable context', 'Desktop and mobile apps alongside web'],
    pros: [
      'Branching beats linear chat when you want to compare several directions side by side',
      'Agent runs are inspectable — you can see the plan and each intermediate step',
      'Several frontier models available without separate subscriptions',
      'Knowledge Garden keeps project context across sessions instead of re-pasting it',
    ],
    cons: [
      'Credit-based pricing burns fast, and the free starter credits are one-time rather than monthly',
      'Real learning curve — the canvas is not self-explanatory on day one',
      'Thin independent review volume compared with mainstream AI tools',
      'Video generation in particular consumes credits quickly',
      'A broad generalist rather than a specialist at any single job',
    ],
    notForYou: 'Anyone who wants a simple chat assistant, or a team that needs predictable per-outcome costs. If your work is one narrow repeated job — customer support replies, say, or bulk copywriting — a specialist tool will be cheaper and better. Flowith earns its price on sprawling, context-heavy projects.',
    lastVerifiedISO: '2026-09-18',
    researchSources: {
      reddit: 'Enthusiastic about the canvas concept; the most consistent criticism is credit burn',
      lastVerified: '2026-09-18',
    },
    pricingBreakdown: [
      { tier: 'Starter', price: '$0', highlight: 'One-time starter credits · limited task allowance · credits do not renew monthly' },
      { tier: 'Pro', price: '$19.90/month (~$17.91 billed annually)', highlight: 'The practical tier for a solo creator or researcher' },
      { tier: 'Ultimate', price: '$49.90/month (~$42.42 billed annually)', highlight: 'Designated top models off the credit meter · top-up packs · heavier video work' },
      { tier: 'Infinite', price: '$499.90/month', highlight: 'Studio and team tier — maximum concurrency and speed' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. Pricing verified against Flowith\'s published tiers; credit allowances and included models change frequently, so check before subscribing.' },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'p19', slug: 'agent-teams',
    name: "AgentTeams", tagline: "Hire AI agents that work like employees inside Slack, Gmail and your help desk",
    description: "AgentTeams lets you hire AI agents that work like team members. Each agent gets a role, a set of directives and its own login in the apps you already use, such as Slack, Gmail, GitHub and Help Scout. A built-in Coordinator guides setup, per-action approval gates keep a person in the loop, and every action is logged.",
    category: Category.PRODUCTIVITY, affiliateLink: "https://agentteams.com?via=ainexus",
    iconName: 'Users', color: '#6366f1', accentColor: '#4f46e5',
    userBadge: 'AI employees', pricing: "Free (1,000 credits/month) + from $29/month", bestFor: "Small support, engineering and ops teams that want agents handling repetitive work with human approval",
    features: ["Agents with their own logins in Slack, Gmail, GitHub, Help Scout and more", "Coordinator that guides role setup, directives and escalation rules", "Per-action approval gates with an approval queue", "Unified activity feed and audit trail across chat, email and tickets", "Event triggers for new emails, calendar invites and document comments", "Custom connectors, webhooks and API on every plan, including Free"],
    pros: [
      "Free plan with 1,000 credits a month and no card, so a real workflow can be piloted before paying",
      "Credit-based pricing means no per-agent fee: create as many agents as you like and pay for the work done",
      "Per-action approval gates suit risky steps such as refunds or customer-facing replies",
      "Agents get their own app accounts, so their activity is separate from yours and easy to audit",
      "Works through Slack, Teams, Telegram or a dashboard, so non-technical staff can assign work",
    ],
    cons: [
      "Young platform founded in 2026, with very few independent reviews",
      "Credit use per task is hard to predict, and agents pause when credits run out unless automatic upgrades are on",
      "Free plan runs one task at a time with 2 user accounts",
      "A general agent platform, not a dedicated resolution engine like Intercom Fin or Zendesk AI",
      "Earlier per-agent pricing appeared on its site, so confirm current terms before committing",
    ],
    notForYou: "Teams that need a proven autonomous support resolver with published resolution rates, or developers who want fine-grained orchestration code (LangGraph or CrewAI fit better). Also skip it if you need a long independent track record: AgentTeams launched in 2026 and review volume is thin.",
    lastVerifiedISO: '2026-12-12',
    researchSources: {
      lastVerified: '2026-12-12',
    },
    pricingBreakdown: [
      { tier: "Free", price: "$0", highlight: "1,000 credits a month · 2 user accounts · one task at a time · no card required" },
      { tier: "Starter", price: "From $29/month", highlight: "3,000 credits a month · unused credits roll over up to one month's allowance" },
      { tier: "Business", price: "$199/month", highlight: "25,000 credits a month · dedicated onboarding" },
      { tier: "Enterprise", price: "Custom", highlight: "Custom limits · can run on your own Claude or ChatGPT subscription" },
    ],
    setupSteps: ["Sign up free (no card) and let the Coordinator guide you through picking the work to hand off.", "Connect the tools your team uses. Each agent gets its own account through an OAuth connection.", "Set directives: behaviour rules, escalation steps and guardrails the agent follows every time.", "Turn on approval gates for risky actions, then watch the activity feed and approval queue."],
    reviewBody: "AgentTeams is an AI workforce platform that lets a company hire AI agents as virtual employees. Each agent is given a role, directives and its own accounts in connected apps such as Slack, Gmail, GitHub, Help Scout and Notion, and a Coordinator guides setup without code or prompt engineering. The control model is the main selling point: approval gates can be set per action, an approval queue holds risky steps, and every interaction lands in a unified activity feed with an audit trail. Pricing is credit-based rather than per agent, with a Free plan of 1,000 credits a month, Starter from $29 a month and Business at $199 a month, according to independent listings checked in December 2026. It is a young product from a self-funded 2026 startup, so independent reviews are thin, and this page is based on its public materials rather than first-hand use.",
    updateLog: [
      { date: 'December 2026', note: "Page created from the AgentTeams site, its launch announcement and independent listings. Not tested hands-on. Pricing is now credit-based after earlier per-agent pricing; confirm current terms before subscribing." },
    ],
    reviewType: 'research-based',
  },
  {
    id: 'p14', slug: 'popai-sheets',
    name: 'PopAi Sheets', tagline: 'Turn messy PDFs and CSVs into structured spreadsheets',
    description: 'PopAi Sheets is a standalone AI spreadsheet editor for Excel and Google Sheets. You describe what you need in plain English or upload PDFs, receipts and messy CSVs, and it extracts the data into a structured table — then drafts a report from the findings if you want one.',
    category: Category.PRODUCTIVITY, affiliateLink: 'https://sheetspopaipro.sjv.io/jR6zy6?utm_source=popai-sheets&utm_medium=affiliate',
    iconName: 'FileText', color: '#22c55e', accentColor: '#16a34a',
    userBadge: 'PDF → table', pricing: 'Free tier + paid plans', bestFor: 'Anyone pulling numbers out of documents into spreadsheets',
    features: ['Natural-language spreadsheet editing', 'Data extraction from PDFs and messy CSVs', 'Real-time web search into structured tables', 'Excel, CSV and PDF export', 'Automatic report drafting from extracted data'],
    pros: [
      'Extraction-first design — stronger on getting data out of documents than on formula help alone',
      'Works with both Excel and Google Sheets rather than committing to one',
      'Report generation from the extracted table saves a separate write-up step',
      'Free tier available to test on your own documents before paying',
    ],
    cons: [
      'The marketed "100% hallucination-free" extraction claim is a vendor claim, not an independently verified result — always spot-check extracted figures',
      'Far less independent review coverage than Copilot, Gemini or the established spreadsheet add-ins',
      'Separate product from the main PopAi workspace, with its own premium features and billing',
      'Native assistants in Excel and Sheets have closed much of the gap on general formula help',
    ],
    notForYou: 'Teams already committed to Microsoft 365 Copilot or Gemini in Workspace for governed, in-suite AI, and anyone who needs live syncing from a CRM or data warehouse into their sheet — that is a different category of tool. PopAi Sheets is for document-to-table extraction, not live business-data plumbing.',
    lastVerifiedISO: '2026-09-18',
    researchSources: {
      reddit: 'Limited independent coverage — most available material is vendor-published',
      lastVerified: '2026-09-18',
    },
    pricingBreakdown: [
      { tier: 'Free', price: '$0', highlight: 'Limited usage — enough to test extraction quality on your own files' },
      { tier: 'Paid', price: 'see current pricing', highlight: 'AI Sheets is billed as a standalone product with its own premium tier, separate from the main PopAi workspace subscription' },
    ],
    updateLog: [
      { date: 'September 2026', note: 'Page created. PopAi Sheets is a standalone product at sheets.popai.pro and is billed separately from the main PopAi workspace; pricing was not fully published at the time of writing, so tiers are left deliberately general.' },
    ],
    reviewType: 'research-based',
  },
];

// ── FAQ data per tool — powers FAQPage schema + visible accordions ─────────
export const TOOL_FAQS: Record<string, Array<{ q: string; a: string }>> = {
  rytr: [
    { q: "Is Rytr really free?", a: "Yes. Rytr's free plan gives you 10,000 characters per month — enough to write 3–4 short blog posts or 20+ social media captions. No credit card required to sign up." },
    { q: "How does Rytr compare to ChatGPT?", a: "ChatGPT is more flexible for conversation and complex tasks. Rytr is faster for specific writing jobs like ad copy, bios, and outlines — it has 40+ pre-built use cases. For $9/month unlimited, Rytr is far better value if you write structured content regularly." },
    { q: "Does Rytr work in languages other than English?", a: "Yes — Rytr supports 30+ languages including Hindi, Spanish, French, German, and Arabic. The quality in non-English languages is solid for short-form content." },
    { q: "What is Rytr's affiliate commission?", a: "Rytr pays 30% recurring commission. That means if someone you refer stays subscribed, you earn 30% of their monthly payment every single month — indefinitely." },
    { q: "Can Rytr write full blog posts?", a: "Rytr can write blog outlines, intros, and sections, but the free and Saver plans limit output length. For full 1,500+ word articles, the Unlimited plan at $29/month works, or a dedicated tool like Writesonic." },
    { q: "Is Rytr worth upgrading from free to paid?", a: "The free plan gives 10,000 characters/month — enough for 3–4 short posts or a batch of social captions. You'll want to upgrade to the Saver plan ($9/month) the moment you hit that limit. The Saver plan adds unlimited characters, all 40+ use cases (including Magic Command), the Chrome extension, and a plagiarism checker. My recommendation: use the free plan for 2 weeks. If you're hitting the limit or want the Chrome extension for writing inside Gmail and Google Docs, the $9/month upgrade pays for itself within the first week of heavy use. Skip the $29/month Unlimited plan unless you manage a content team — the Saver plan covers 95% of individual creator needs." },
    { q: "How does Rytr compare to Writesonic?", a: "Rytr and Writesonic solve different problems. Rytr ($9/month) is built for short-form copy: social captions, cold emails, ad copy, and outlines. Writesonic ($15/month+) is built for long-form: full SEO blog posts, AI articles, and structured content with web research. If you primarily write social content, emails, and short copy — Rytr wins on price and simplicity. If you need full 1,500-word articles that rank on Google, Writesonic is the better investment. The free plans reflect this: Rytr's is more generous for short content (10,000 chars vs Writesonic's 25 generations). For a full side-by-side breakdown, see the Rytr vs Writesonic comparison." },
  ],
  podcastle: [
    { q: "Is Podcastle free to use?", a: "Yes. Podcastle's free plan lets you record and edit podcasts with basic features. The main limitation is export quality and total recording minutes. For starting a first show or low-volume podcasting, the free plan is genuinely functional." },
    { q: "How does Podcastle compare to Descript?", a: "Podcastle is better for recording — especially remote interviews with guests. Descript is better for heavy text-based editing of existing audio. If you record first then edit, Podcastle is the better starting point and it's cheaper than Descript too." },
    { q: "Can Podcastle remove background noise automatically?", a: "Yes. Podcastle's AI noise removal is one of its best features — it removes keyboard clicks, air conditioning hum, echo, and room noise in one click. Verified user reviews on G2 and Trustpilot consistently highlight this as one of the most effective one-click noise removal tools at this price point." },
    { q: "What is the Revoice feature?", a: "Revoice lets you clone your voice and fix mistakes in your recording without re-recording. If you mispronounced a word or said 'um', you type the correction and Revoice generates it in your voice. It's the most useful feature for solo podcasters." },
    { q: "Does Podcastle publish directly to Spotify?", a: "Yes — Podcastle has direct publishing to Spotify, Apple Podcasts, and other major platforms built into paid plans. You don't need a separate podcast hosting service." },
  ],
  ocoya: [
    { q: "What platforms does Ocoya schedule to?", a: "Ocoya supports Instagram, Facebook, Twitter/X, LinkedIn, Pinterest, TikTok, and Google Business Profile. You can create one post and schedule it across all platforms simultaneously." },
    { q: "How does Ocoya compare to Buffer or Hootsuite?", a: "Ocoya is significantly cheaper than Hootsuite and adds AI content generation that Buffer lacks. Buffer is better for detailed analytics. Hootsuite is better for large agency teams with multiple clients. For solo creators and small businesses, Ocoya offers the best value." },
    { q: "Can Ocoya write captions automatically?", a: "Yes — Ocoya's AI caption generator writes platform-specific captions based on your topic, product, or brief. It understands the difference between LinkedIn's professional tone and Instagram's casual voice." },
    { q: "Is there a free plan for Ocoya?", a: "Ocoya offers a free trial but no permanent free plan. Paid plans start at $15/month. At that price it replaces a standalone caption writer ($10–15/month) plus a scheduler ($10–15/month) — so it actually saves money." },
    { q: "Does Ocoya include graphic design tools?", a: "Yes — Ocoya has a built-in visual creator for making social media graphics. It's not as powerful as Canva for complex designs, but for standard social posts many users find they don't need Canva at all after switching to Ocoya." },
  ],
  replit: [
    { q: "Do I need to install anything to use Replit?", a: "No. Replit works entirely in your browser. No downloads, no local setup, no configuring Node.js or Python environments. You open a browser tab and start coding immediately. This is Replit's biggest advantage for beginners." },
    { q: "What coding languages does Replit support?", a: "Replit supports 50+ languages including Python, JavaScript, TypeScript, Java, C++, Go, Rust, Ruby, PHP, and more. You can switch between languages instantly without installing anything on your machine." },
    { q: "How does Replit's AI compare to GitHub Copilot?", a: "Replit's AI (Ghostwriter) understands the context of your entire project — not just the current file. For beginners and solo projects it's very useful. GitHub Copilot integrates better into professional IDEs like VS Code for experienced developers." },
    { q: "Can I host my app on Replit for free?", a: "Yes — Replit's free plan gives you a public URL for every project instantly. The free hosting has limits on RAM and always-on uptime. The Core plan ($7/month) removes most limits and is excellent value for indie projects." },
    { q: "Is Replit good for learning to code from scratch?", a: "Replit is one of the best environments to learn coding in 2026. The zero-setup experience eliminates the frustration that stops most beginners. The AI assistant explains errors in plain language. Starting with Python on Replit is currently one of the fastest paths to writing real, working code." },
  ],
  taskade: [
    { q: "What makes Taskade different from Notion or Asana?", a: "Taskade combines task management + team chat + video calls + AI agents in one tool. Notion is better for documents and wikis. Asana is better for large enterprise project management. Taskade is the best all-in-one for small teams and freelancers who don't want 4 separate subscriptions." },
    { q: "What are Taskade AI agents?", a: "Taskade lets you build custom AI agents that automate your specific workflows. For example: an agent that takes a client brief and automatically creates a full project plan with tasks and deadlines. These agents run autonomously and can save 30–60 minutes per new project." },
    { q: "Is Taskade's free plan actually useful?", a: "Yes — unlike many tools where the free plan is just a limited demo, Taskade's free tier gives you real access to AI features, projects, and collaboration. A small team of 2–3 people can operate effectively on the free plan." },
    { q: "Does Taskade have a mobile app?", a: "Yes, Taskade has iOS and Android apps. The desktop experience is significantly better than mobile — the mobile app is functional but complex features like building AI agents work better on a computer or tablet." },
    { q: "What is the Taskade affiliate commission rate?", a: "Taskade pays 30% recurring commission for the lifetime of the customer. This means every person you refer continues generating 30% commission on their subscription each month, indefinitely." },
  ],
  grammarly: [
    { q: "Is Grammarly free?", a: "Yes — Grammarly's free plan covers basic grammar, spelling, and punctuation checks. It works across Gmail, Google Docs, and most web apps via the browser extension. Premium unlocks tone detection, clarity rewrites, and plagiarism checking." },
    { q: "How accurate is Grammarly?", a: "For standard business and academic writing, Grammarly's accuracy is excellent — better than Microsoft Word's built-in checker. It occasionally over-corrects creative writing by applying formal grammar rules to intentional stylistic choices." },
    { q: "Does Grammarly work internationally?", a: "Yes — Grammarly works globally via browser extension and desktop app across Gmail, Google Docs, Word, and 500+ other apps. It's effective in any country and supports American, British, Canadian, and Australian English style preferences." },
    { q: "Does Grammarly work in Microsoft Word and Google Docs?", a: "Yes — Grammarly has native integrations for both Microsoft Word (via a desktop add-in) and Google Docs (via Chrome extension). Corrections appear as underlines in real time, exactly like the built-in spell-checker but significantly more powerful." },
    { q: "Is Grammarly safe for confidential documents?", a: "Grammarly encrypts all text in transit and at rest, and its enterprise plan offers data-residency controls and zero-data-retention options. For highly sensitive legal or financial drafts, check your organisation's policy — but for everyday business writing it is widely trusted by Fortune 500 teams." },
  ],
  writesonic: [
    { q: "Is Writesonic free to use?", a: "Yes — Writesonic's free plan gives you 10,000 words per month. That covers several blog posts or dozens of social captions. Upgrading to a paid plan unlocks more capable models and removes the word cap." },
    { q: "How does Writesonic compare to Jasper?", a: "Writesonic is significantly cheaper than Jasper and includes a built-in AI chatbot (Chatsonic) and SEO checker that Jasper lacks. Jasper has stronger brand-voice training for large teams. For solo bloggers and small businesses, Writesonic delivers better value at every price point." },
    { q: "Can Writesonic write full SEO blog articles?", a: "Yes — the AI Article Writer generates long-form posts from a keyword, complete with an outline, headings, meta description, and an SEO score. The 5-step workflow walks you from keyword to publish-ready draft in around 10 minutes." },
    { q: "What is Chatsonic?", a: "Chatsonic is Writesonic's AI chatbot — similar to ChatGPT but with real-time web access and image generation built in. It can answer questions about current events, generate images on request, and remember your conversation context across a session." },
    { q: "Does Writesonic support languages other than English?", a: "Yes — Writesonic generates content in 25+ languages including Spanish, French, German, Portuguese, and Hindi. Quality is strongest in English, but short-form output like ad copy and social posts translates well in the major European and South Asian languages." },
  ],
  quillbot: [
    { q: "Is Quillbot free?", a: "Yes — Quillbot's free plan gives you unlimited paraphrasing in two modes (Standard and Fluency), a summariser with 1,200-word input limit, and a basic grammar checker. Premium unlocks 7 paraphrasing modes, unlimited summarising, a plagiarism checker, and faster processing." },
    { q: "Is using Quillbot considered cheating?", a: "Quillbot is a legitimate writing aid — it rephrases your ideas, it does not write them for you. However, many universities class AI-assisted paraphrasing as academic misconduct under their existing plagiarism policies. Always check your institution's rules before submitting AI-paraphrased work for assessment." },
    { q: "How does Quillbot compare to Grammarly?", a: "Quillbot and Grammarly solve different problems. Quillbot rewrites sentences to improve clarity or avoid repetition — ideal for students and researchers. Grammarly catches grammar, spelling, and tone issues as you type. Many writers use both: Grammarly to catch errors, Quillbot to rephrase awkward passages." },
    { q: "Does Quillbot's plagiarism checker work well?", a: "Quillbot's plagiarism checker (Premium only) compares your text against billions of web pages and academic sources via Turnitin's database. It's reliable for catching unintentional similarity but should be treated as a safety check rather than a guarantee — some paywalled journal databases are not included." },
    { q: "What paraphrasing modes does Quillbot offer?", a: "Quillbot Premium offers 7 modes: Standard, Fluency, Formal, Simple, Creative, Expand, and Shorten. Formal is useful for business emails and reports. Simple works well for rewriting complex academic text into plain language. Creative produces the most varied rewrites but needs the most human review." },
  ],
  frase: [
    { q: "What exactly does Frase do?", a: "Frase analyses the top 20 Google results for any keyword, extracts the topics and headings they cover, and generates an AI content brief that tells you exactly what to write. It then provides an AI writer to draft the article and a topic score to show how well your content covers the subject." },
    { q: "How does Frase compare to Surfer SEO?", a: "Both tools optimise content for search, but their workflows differ. Surfer SEO gives deeper on-page scoring and keyword density analysis — it's the stronger choice for established SEO teams. Frase is better for research-to-draft speed: it combines the brief builder and AI writer in one tool, making it faster for solo bloggers." },
    { q: "Is there a free plan for Frase?", a: "Frase offers a 5-day trial for $1, then plans start at $15/month for one user. There is no permanent free tier. The Solo plan at $15/month covers 4 articles per month, which is enough for most individual bloggers publishing once a week." },
    { q: "Does Frase write the full article or just the outline?", a: "Frase does both. It first generates an SEO-optimised brief (headings and topics to cover), then the AI writer fills in the content. For a 1,500-word article the full draft takes around 5 minutes. Most writers use Frase's draft as a structured starting point and then edit it into their own voice." },
    { q: "What type of writer gets the most value from Frase?", a: "Frase delivers the highest ROI for writers who produce SEO blog content on a schedule — especially freelancers managing multiple clients or bloggers in competitive niches. If you write fewer than 2 SEO articles per month, a cheaper AI writer plus a free SERP analysis tool may serve you just as well." },
  ],
  'leonardo-ai': [
    { q: "Is Leonardo.ai free to use?", a: "Yes — Leonardo.ai's free plan gives you 150 generation tokens per day, which translates to roughly 150 standard images. Tokens reset every 24 hours, making it one of the most generous free image-generation plans available. No credit card is required to sign up." },
    { q: "How does Leonardo.ai compare to Midjourney?", a: "Midjourney produces the most visually stunning photorealistic and artistic images, but runs entirely inside Discord. Leonardo.ai offers comparable quality with a proper web interface, real-time canvas, custom model training, and more fine-grained controls. For game developers and consistent character generation, Leonardo.ai is the stronger choice." },
    { q: "Can I train my own AI model on Leonardo.ai?", a: "Yes — this is one of Leonardo.ai's standout features. You can upload 10–20 reference images and train a custom model in under an hour. The trained model then generates images in your specific style or featuring your character — invaluable for brand consistency, game asset production, and consistent illustration series." },
    { q: "Who owns the images generated on Leonardo.ai?", a: "Images generated on Leonardo.ai's paid plans are yours to use commercially — including for selling products and client work. Free-plan images have the same commercial rights but are generated in a public community feed visible to other users. Use a paid plan for confidential commercial projects." },
    { q: "What is Leonardo.ai's Real-Time Canvas?", a: "Real-Time Canvas is Leonardo.ai's live AI drawing tool — you sketch rough shapes and the AI renders a photorealistic or stylised image in real time as you draw. It's the fastest way to explore compositions and iterate on ideas without waiting for generation queues." },
  ],
  photoroom: [
    { q: "Is PhotoRoom free?", a: "Yes — PhotoRoom's free plan removes backgrounds from images and includes basic editing. The watermark appears on exported images on the free tier. The Pro plan at $9.99/month removes the watermark, unlocks AI background generation, batch editing, and brand kit features." },
    { q: "How accurate is PhotoRoom's background removal?", a: "PhotoRoom's background removal is among the best available — it handles complex edges like hair, fur, and transparent objects better than most competitors. Based on verified user reports across G2 and Trustpilot, fewer than 10% of images require manual touch-up, mostly on translucent items like glass. Independent reviews consistently rank it above competitors for edge detection accuracy." },
    { q: "Can PhotoRoom handle batch background removal?", a: "Yes — batch background removal is available on paid plans. You can upload hundreds of product images and PhotoRoom processes them all automatically. This is the key feature for e-commerce sellers with large catalogues: a task that would take days manually takes minutes." },
    { q: "Does PhotoRoom work on mobile?", a: "Yes — PhotoRoom has highly rated iOS and Android apps that offer the full feature set including background removal, AI backgrounds, and basic retouching. The mobile app is particularly popular with Instagram sellers who photograph products on their phones and want a studio finish without a computer." },
    { q: "How does PhotoRoom compare to Remove.bg?", a: "Both tools remove backgrounds automatically, but PhotoRoom goes further: it adds AI-generated backgrounds, product shadow effects, and a batch editor. Remove.bg is faster for one-off quick removals. PhotoRoom is the better long-term tool for anyone doing regular product photography." },
  ],
  looka: [
    { q: "Do I own the logo I create with Looka?", a: "Yes — once you purchase a logo package from Looka, you receive full commercial ownership of all the files. Looka's packages include vector files (SVG, EPS) alongside PNG and JPEG formats, giving you print-ready assets you legally own outright." },
    { q: "How much does a Looka logo cost?", a: "Looka's basic logo package starts at around $20 for a one-time purchase of PNG files. The Brand Kit subscription at $96/year adds hundreds of branded assets including business cards, email signatures, and social media templates. Pricing varies by region and current promotions." },
    { q: "How does Looka compare to hiring a designer?", a: "A freelance logo designer typically charges $300–$2,000 for a custom logo with revisions. Looka costs $20–$96 and delivers results in minutes. The trade-off is uniqueness — Looka's logos are AI-generated from templates and may share similarities with logos made by other users. For early-stage startups and micro-businesses, Looka is excellent value." },
    { q: "Can I edit my Looka logo after purchase?", a: "You can make limited edits through Looka's online editor before and after purchase — adjusting colours, fonts, and layout. Major structural redesigns are not possible post-purchase. Review all variations carefully before buying, as Looka does not offer refunds once the files are downloaded." },
    { q: "Is Looka suitable for a professional business?", a: "Looka produces logos that look professional and work well for most small businesses, restaurants, online shops, and service providers. For businesses in highly competitive markets where brand differentiation is critical — agencies, luxury brands, or fast-scaling startups — the investment in a custom designer is worth considering alongside Looka." },
  ],
  pictory: [
    { q: "Can Pictory turn a blog post into a video automatically?", a: "Yes — paste your article URL or text into Pictory and it extracts the key points, matches them to stock footage from a library of 3 million+ clips, adds captions, and generates a complete video in minutes. No video editing skills are required. Most users go from blog post to published video in under 20 minutes." },
    { q: "Does Pictory include AI voiceovers?", a: "Yes — Pictory has 40+ AI voices across multiple languages and accents. You can also upload your own recorded voiceover and Pictory will sync it to the video automatically. The AI voices on higher plans sound noticeably more natural than those on the starter tier." },
    { q: "Is there a free trial for Pictory?", a: "Yes — Pictory offers a 14-day free trial that includes 3 video projects. Its pricing page does not state whether a card is needed to start or whether trial videos carry a watermark, so check at sign-up. Paid plans start at $25/month billed annually ($29 monthly), with 200 video minutes a month on Starter." },
    { q: "What video length and format does Pictory export?", a: "Pictory exports in 1080p MP4 format. You choose the aspect ratio — landscape (16:9) for YouTube, square (1:1) for Instagram feed, or portrait (9:16) for Reels and TikTok. One source article can be exported in all three formats in a single workflow." },
    { q: "How does Pictory compare to InVideo AI?", a: "Both tools turn text into video, but they target slightly different workflows. Pictory excels at repurposing existing written content — blog posts, transcripts, articles. InVideo AI is stronger for creating original videos from a fresh prompt with AI script writing included. If you have a content library to repurpose, Pictory is the better fit." },
  ],
  'opus-clip': [
    { q: "What types of video work best with Opus Clip?", a: "Opus Clip performs best on talking-head content — podcasts, interviews, webinars, YouTube videos, and online courses where one or two people are speaking. Videos with clear speech produce better clip selection than those with heavy B-roll, background music, or multiple rapid cuts." },
    { q: "How does Opus Clip select which moments to clip?", a: "Opus Clip's AI scores each section of your video for a 'Virality Score' based on factors including hook strength, emotional peaks, quotability, and pacing. It identifies the moments most likely to make viewers stop scrolling — typically strong opinion statements, surprising facts, or story payoffs." },
    { q: "Is there a free plan for Opus Clip?", a: "Yes — Opus Clip's free plan gives you 60 minutes of video processing per month, which covers roughly 2–3 long videos. Clips export with an Opus Clip watermark. The paid plans ($19/month and above) increase monthly minutes significantly and remove the watermark." },
    { q: "Can Opus Clip add captions automatically?", a: "Yes — Opus Clip adds auto-generated captions with emoji support and animated highlights. Caption accuracy is high for clear speech and standard accents. You can edit captions manually before exporting. Animated word-by-word captions are one of its most popular features for TikTok-style clips." },
    { q: "How does Opus Clip compare to Descript for short clips?", a: "Opus Clip is fully automated — you upload a video and it does the work. Descript gives you more manual control via a text-based editor where you cut by editing a transcript. Opus Clip is faster if you trust the AI to find highlights; Descript is better if you know exactly which moments you want and need precise editing control." },
  ],
  invideo: [
    { q: "How does InVideo AI generate a video from text?", a: "You type a prompt — for example, 'Make a 5-minute YouTube video about the history of coffee' — and InVideo AI writes a script, selects stock footage and music, adds voiceover and captions, and produces a complete video. The whole process takes 3–5 minutes. You can then edit any element — swap clips, change the voiceover, or rewrite sections by typing instructions." },
    { q: "Is InVideo AI free?", a: "Yes — InVideo AI's free plan lets you create unlimited videos but exports include a watermark and are limited to a lower resolution. The paid plans (from $20/month) remove watermarks, unlock 1080p export, give access to premium stock media, and increase monthly generation minutes." },
    { q: "Is InVideo AI good for faceless YouTube channels?", a: "InVideo AI is one of the top tools for faceless YouTube channels in 2026. It handles everything a faceless channel needs — script, footage, voiceover, captions — without you appearing on camera. Many creators use it to run channels in multiple niches simultaneously." },
    { q: "How does InVideo AI compare to Pictory?", a: "InVideo AI creates videos from scratch using a text prompt — ideal for original content. Pictory is better at repurposing existing written content like blog posts into video. If you're building a faceless YouTube channel from new topics, InVideo AI is the stronger choice. If you want to turn your blog archive into video, Pictory has the edge." },
    { q: "What stock footage library does InVideo AI use?", a: "InVideo AI provides access to a library of 16 million+ stock clips, images, and music tracks from Storyblocks and Shutterstock. Paid plan subscribers get premium Shutterstock footage included at no extra cost — a significant saving since Shutterstock individual clips typically cost $30–$50 each." },
  ],
  'murf-ai': [
    { q: "How realistic do Murf AI voices sound?", a: "Murf AI's voices rank among the most natural-sounding in the industry — the Studio voices on paid plans are regularly mistaken for real human narration in blind tests. The free-tier voices sound good for internal use but the difference in quality on the paid Studio voices is immediately noticeable for commercial content." },
    { q: "Is Murf AI free?", a: "Yes — Murf AI's free plan gives you a limited 10-minute voice generation allowance, and voices can only be downloaded on paid plans. The free plan does not include a commercial licence. Paid plans add commercial rights over Studio voiceovers; check murf.ai for current Studio plan prices and hours." },
    { q: "Can Murf AI clone my voice?", a: "Murf AI's Voice Cloning feature (available on Enterprise and add-on plans) creates a custom AI voice from a sample of your recording. The clone can then read any text in your voice. This is useful for YouTubers and course creators who want AI-generated voiceovers that sound like them without re-recording." },
    { q: "How does Murf AI compare to ElevenLabs?", a: "ElevenLabs produces the highest-quality voice clones available and is the leader for ultra-realistic speech. Murf AI has a more polished all-in-one studio interface with video sync, background music, and a built-in presentation builder — better for users who want everything in one workflow. ElevenLabs is the pick for pure voice quality; Murf is the pick for production efficiency." },
    { q: "Does Murf AI support languages other than English?", a: "Yes — Murf AI supports 35+ languages including Spanish, French, German, Italian, Portuguese, Hindi, Japanese, and Korean. Each language has multiple voice options with regional accent variations. Quality is strongest in English, but the Spanish and French voices in particular are very natural-sounding." },
  ],
  gamma: [
    { q: "Is Gamma free to use?", a: "Yes — Gamma's free plan gives you 400 AI credits on sign-up, which creates roughly 4–5 full presentations. After that, additional credits are needed. The free plan also adds a 'Made with Gamma' badge to published decks. Paid plans start at $8/month and include badge removal and monthly AI credits (1,000 a month on Plus)." },
    { q: "How does Gamma compare to PowerPoint or Google Slides?", a: "PowerPoint and Google Slides give you complete manual control over every pixel. Gamma trades that control for speed — a presentation that takes 2 hours in PowerPoint takes under 3 minutes in Gamma. Gamma also auto-handles responsive layout, so your decks look good on any screen size. For most pitches and internal decks, Gamma's output is indistinguishable from a hand-designed slide." },
    { q: "Can I import existing slides into Gamma?", a: "Yes — Gamma can import PowerPoint (.pptx) files and PDF slide decks. The conversion preserves your content and Gamma restructures the layout into its own format. After import, you can use AI to restyling, add pages, or rewrite sections. It is also possible to export Gamma decks back to PowerPoint for clients who need .pptx files." },
    { q: "Does Gamma work for documents and websites, not just presentations?", a: "Yes — Gamma creates three types of content: presentations (slides), documents (long-form scrollable pages), and websites (single-page publishable sites with a live URL). All three use the same AI workflow. This makes Gamma useful for one-pagers, case studies, and light landing pages — not just decks." },
    { q: "Is Gamma good for team collaboration?", a: "Gamma supports real-time collaboration on paid plans, similar to Google Slides. Team members can edit simultaneously and leave comments. The free plan is single-user only. For teams pitching investors or presenting to clients, the shared workspace and comment features make async review much faster than emailing PowerPoint files." },
  ],
  'beautiful-ai': [
    { q: "How does Beautiful.ai design slides automatically?", a: "Beautiful.ai uses 'Smart Slides' — template types that know how to lay themselves out. When you add a bullet point, a bullet template auto-formats it. Add a fifth team member card and the grid reflows to fit. You never manually drag elements or nudge alignment — the AI handles it. The result is a consistently polished deck regardless of how much content you add or remove." },
    { q: "Is there a free plan for Beautiful.ai?", a: "Beautiful.ai offers a 14-day free trial with full access to features, but no permanent free tier. After the trial, plans start at $12/month (billed annually). For users who create presentations regularly, this is comparable in price to Canva Pro and significantly cheaper than Pitch or high-tier Canva for Teams." },
    { q: "How does Beautiful.ai compare to Canva?", a: "Canva is far more flexible — you can design almost anything from scratch. Beautiful.ai is more constrained but produces more consistently professional presentations because the AI prevents layout mistakes. If you find yourself spending hours tweaking Canva slides to look right, Beautiful.ai's auto-design pays back the constraint in time saved." },
    { q: "Can multiple people collaborate on Beautiful.ai?", a: "Yes — Beautiful.ai has built-in team collaboration on the Team plan ($40/month per user). Multiple people can edit decks, share brand kits with locked fonts and colours, and leave feedback. The individual plan supports sharing view-only links but not simultaneous editing." },
    { q: "Is Beautiful.ai suitable for investor pitch decks?", a: "Beautiful.ai is a strong choice for pitch decks because consistency and professionalism matter more than flashy custom design in most investor contexts. The Smart Slide library includes purpose-built pitch deck layouts for problem/solution, market size, traction, and team pages. Founders who have switched from PowerPoint to Beautiful.ai typically report cutting deck-prep time by more than half." },
  ],
  'notion-ai': [
    { q: "What can Notion AI actually do inside Notion?", a: "Notion AI can write first drafts of documents, summarise long pages, extract action items from meeting notes, translate content into other languages, improve tone and clarity of existing text, auto-fill database properties, and answer questions about content in your workspace. It works directly inside any Notion doc or database — you highlight text or press Space to trigger it." },
    { q: "How much does Notion AI cost?", a: "Notion AI is a $10/month add-on charged per workspace member, on top of your existing Notion plan. For a solo user on the free Notion plan, Notion AI costs $10/month total. For teams, it's $10 per seat per month. There is no separate free trial for Notion AI — it uses Notion's standard trial period." },
    { q: "Is Notion AI better than using ChatGPT separately?", a: "Notion AI's key advantage is context — it can read and summarise your actual Notion docs, meeting notes, and project pages without you copying and pasting anything. ChatGPT has no access to your Notion workspace. For knowledge workers who live in Notion, the in-context AI is a significant productivity gain. For general writing tasks with no connection to your notes, ChatGPT is more capable and cheaper." },
    { q: "Can Notion AI summarise a long meeting page automatically?", a: "Yes — this is one of Notion AI's most-used features. Paste or link your meeting transcript into a Notion doc, click 'Summarise', and Notion AI produces a structured summary with key decisions and action items highlighted. Many teams have replaced their manual meeting-notes workflow entirely with Notion AI summaries." },
    { q: "Does Notion AI work on the mobile app?", a: "Yes — Notion AI is available on iOS and Android via the Notion mobile apps. You can trigger AI actions from any doc on mobile, though the experience is slightly slower than on desktop due to keyboard behaviour. Summarising and improving text works well on mobile; longer drafting tasks are more comfortable on a larger screen." },
  ],
};

// ── Week 8: FAQs for 5 new tools ──────────────────────────────────────────
Object.assign(TOOL_FAQS, {
  elevenlabs: [
    { q: "Is ElevenLabs free to use?", a: "Yes — ElevenLabs' free plan gives you 10,000 credits per month (about 10,000 characters of standard text-to-speech) for non-commercial use, with attribution. The Starter plan at $6/month ($5 billed annually) triples the allowance to 30,000 credits and adds commercial use rights." },
    { q: "How realistic are ElevenLabs voices?", a: "ElevenLabs consistently ranks as the most realistic AI voice generator available. In blind listening tests, the premium voices are regularly mistaken for real human recordings. The quality gap between ElevenLabs and other tools is significant — particularly for emotional range and natural pacing." },
    { q: "How do I clone my own voice with ElevenLabs?", a: "Go to Voices → Add Voice → Instant Voice Clone. Upload a clean recording of yourself speaking naturally (no background noise); Instant Voice Cloning is included from the Starter plan. ElevenLabs creates a voice model you can use to generate any text. Professional Voice Clone (Creator plan) uses longer samples for even higher accuracy." },
    { q: "Can I use ElevenLabs voices commercially?", a: "Commercial use requires the Starter plan ($6/month) or above. The free tier is for personal and non-commercial use only. All paid plans include a commercial licence for content monetised on YouTube, sold as products, or used in client work." },
    { q: "How does ElevenLabs compare to Murf AI?", a: "ElevenLabs produces better-sounding voices, especially for voice cloning and emotional speech. Murf AI has a more polished production studio with video sync and background music built in. If pure voice quality is your priority, ElevenLabs wins. If you need a full voiceover production workflow in one app, Murf is more practical." },
  ],
  jasper: [
    { q: "Is Jasper worth the price compared to ChatGPT?", a: "Jasper justifies its price for marketing teams through brand voice consistency — it remembers your tone, terminology, and audience across every piece of content. ChatGPT doesn't retain brand context between sessions. For individuals, ChatGPT Plus at $20/month is better value. For teams producing high volume branded content, Jasper's consistency pays for itself." },
    { q: "Does Jasper have a free plan?", a: "Jasper offers a 7-day free trial with full access to all features. There is no permanent free tier. Pro starts at $59/month billed annually ($69 monthly) for one user. Given the focus on team workflows, Jasper is generally purchased at the Pro ($59/month) or Business level." },
    { q: "What is Jasper's Brand Voice feature?", a: "Brand Voice is Jasper's standout feature — you paste examples of your best existing content and Jasper learns your style, tone, and vocabulary. Every output it generates afterwards applies that brand voice automatically. For teams where multiple writers produce content, it keeps everything sounding like one consistent voice." },
    { q: "How does Jasper compare to Writesonic?", a: "Writesonic is significantly cheaper ($16/month vs $59/month) and is better value for individual bloggers and small businesses. Jasper wins for marketing teams that need brand voice controls, collaboration, and campaign-level content planning. If you're a solo content creator, Writesonic gives you 80% of the output quality at less than half the price." },
    { q: "Does Jasper integrate with SEO tools?", a: "Yes — Jasper has a native integration with Surfer SEO. You can write and optimise content in real time, with Surfer's keyword recommendations appearing alongside Jasper's AI output. This makes it particularly effective for SEO-focused marketing teams who need to hit content score targets consistently." },
  ],
  descript: [
    { q: "How is Descript different from traditional audio editors?", a: "Traditional editors like Audacity show you a waveform — you cut audio by selecting sections of a wave. Descript shows you a text transcript of your recording. You edit by reading and deleting words on the page — Descript removes the corresponding audio automatically. It's the first tool to make audio editing accessible to non-technical creators." },
    { q: "Is Descript free?", a: "Yes — Descript's free plan includes 60 media minutes per month and 100 one-time AI credits, and its FAQ says no credit card is needed to try it. Watermark-free 1080p export starts with the Hobbyist plan at $16/month billed annually, which adds 10 media hours and 400 AI credits a month." },
    { q: "What is Descript's Overdub feature?", a: "Overdub is Descript's AI voice cloning feature. Record 10 minutes of your voice reading training sentences, and Descript creates a model of your voice. You can then type any text and Descript speaks it in your voice — perfect for fixing mistakes without re-recording. It's available on the Creator plan ($24/month)." },
    { q: "How accurate is Descript's filler word removal?", a: "Descript's filler word removal is excellent — it detects 'um', 'uh', 'like', 'you know', and custom words you specify. Based on verified user reviews on G2 and Trustpilot, around 95% of filler words are correctly identified with very few false positives. You can review flagged instances before deleting. For an hour-long podcast, users consistently report saving 15–25 minutes of manual editing." },
    { q: "How does Descript compare to Podcastle?", a: "Podcastle is better for recording — especially remote interviews — and has a simpler learning curve. Descript is better for editing complex content where you need precise control over what stays and what goes. Many serious podcasters use both: Podcastle to record and do initial cleanup, Descript for detailed editing and production polish." },
  ],
  perplexity: [
    { q: "How is Perplexity different from Google Search?", a: "Google returns a list of links — you have to click through, read multiple pages, and synthesise the answer yourself. Perplexity reads those pages for you and returns a direct answer with numbered citations. It's particularly better for research questions that would normally require 10+ minutes of reading across multiple tabs. Perplexity does that in 10 seconds." },
    { q: "Is Perplexity Pro worth $20/month?", a: "Perplexity Pro is worth it if you regularly hit the free plan's Pro Search limit. Pro raises that limit substantially and adds a choice of frontier models from OpenAI, Anthropic and Google in one subscription (check perplexity.ai/pro for current limits), plus file uploads and Spaces for team research. For power users, it effectively replaces separate subscriptions to multiple AI tools." },
    { q: "Does Perplexity make up answers?", a: "Perplexity is significantly less prone to hallucination than ChatGPT because every claim is grounded in a live web search. You can click any citation to verify the source instantly. It can still misinterpret or over-simplify sources, so for critical research always verify key claims — but the citation system makes fact-checking much easier than with uncited AI tools." },
    { q: "Can Perplexity analyse uploaded documents?", a: "Yes — on the Pro plan you can upload PDFs, Word documents, and images. Perplexity reads the content and answers questions about it, citing specific sections. This is useful for analysing reports, research papers, or contracts without reading the whole document. The free plan doesn't include file uploads." },
    { q: "How does Perplexity compare to ChatGPT for research?", a: "For factual research with verifiable sources, Perplexity is superior — it searches live web results and cites everything. ChatGPT (without browsing) works from training data and can confidently state outdated or incorrect information. For creative tasks, code generation, and nuanced conversation, ChatGPT is more capable. Many serious researchers use Perplexity for fact-finding and ChatGPT for synthesis and writing." },
  ],
  'canva-ai': [
    { q: "Is Canva AI free?", a: "Yes — Canva's free plan includes basic AI features: limited Magic Eraser, Magic Write (50 uses/lifetime on free), and text-to-image generation. The full AI suite — unlimited Magic Write, Magic Resize, Background Remover, and AI presentations — requires Canva Pro at $15/month. The 30-day Pro trial lets you test everything before committing." },
    { q: "How does Canva AI compare to Adobe Express?", a: "Canva has a larger template library and more polished AI writing tools. Adobe Express integrates better with Adobe Creative Cloud and has stronger photo editing. For most non-designers and content creators, Canva AI offers more value: better templates, easier interface, and more complete AI features in one platform. Adobe Express suits users already in the Adobe ecosystem." },
    { q: "Can Canva AI generate images from text?", a: "Yes — Canva's text-to-image generator is accessible in any design. Click the Apps panel, search 'Text to Image', describe your image, and choose a style. The quality is good for social media graphics and presentation visuals but doesn't match dedicated tools like Leonardo.ai for highly detailed or photorealistic images. For most content creation purposes, Canva's generator is fast and sufficient." },
    { q: "What is Magic Resize in Canva?", a: "Magic Resize is one of Canva Pro's most practical features. Design a graphic once — say, an Instagram square post — then click Resize, select other formats (Story, LinkedIn, Twitter header, YouTube thumbnail), and Canva automatically adapts your design to every size. It repositions elements intelligently rather than just stretching. For creators posting across multiple platforms, it saves 30–45 minutes per content batch." },
    { q: "Is Canva suitable for professional design work?", a: "Canva Pro is excellent for marketing materials, social content, presentations, and business documents. For highly technical design work — custom vector illustrations, print production files, complex brand identity systems — professional tools like Adobe Illustrator are more appropriate. Many professional marketers and content teams use Canva for speed and Illustrator for brand-level creative work that needs pixel-perfect control." },
  ],
});

// ── W2-T2: FAQs for tools previously missing from constants.ts TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  podcastle: [
    { q: "Is Podcastle free?", a: "Yes. Podcastle (now Async) has a permanent free plan with 10 one-time AI credits, 1 hour of remote recording (lifetime), 2 GB of storage and exports up to 720p, and no credit card is needed. It is enough to test the workflow, not to run a regular show. The paid Essentials plan at $11.99/month billed annually ($19.99 monthly) adds 450 AI credits a month, 2 hours of remote recording and Full HD exports." },
    { q: "How does Podcastle compare to Descript?", a: "Podcastle is better for recording — especially remote interviews with guests. Descript is better for heavy text-based editing of existing audio. If you record first then edit, Podcastle is the better starting point and it's cheaper than Descript. For solo podcasters who need one-click noise removal and simple publishing, Podcastle wins." },
    { q: "Can Podcastle remove background noise automatically?", a: "Yes — Podcastle's AI Magic Dust noise removal removes keyboard clicks, air conditioning hum, echo, and room noise in one click. Verified user feedback across G2 and Trustpilot consistently highlights this as one of the most effective one-click noise removal tools available at this price point. It's available on the free plan." },
    { q: "What is Podcastle Revoice?", a: "Revoice lets you clone your voice to fix recording mistakes without re-recording. If you mispronounced a word or said 'um', you type the correction and Revoice generates it in your voice. It's particularly useful for solo podcasters who want polished audio without multiple takes." },
    { q: "Does Podcastle publish directly to Spotify?", a: "Yes — Podcastle has direct publishing to Spotify, Apple Podcasts, and other major platforms built into paid plans. You don't need a separate podcast hosting service, which makes it one of the most complete end-to-end podcast tools for creators who want to record, edit, and publish in one platform." },
  ],
  replit: [
    { q: "Is Replit free to use?", a: "Yes — Replit's free plan includes a browser-based coding environment for 50+ languages, 3 public Repls with public URLs, and Ghostwriter AI autocomplete (limited). No local setup or installation is required. The Core plan at $7/month adds private Repls, always-on deployments, more compute power, and full Ghostwriter AI access." },
    { q: "Do I need to install anything to use Replit?", a: "No — Replit works entirely in your browser. No downloads, no local setup, no configuring Node.js or Python environments. You open a browser tab and start coding immediately. This is Replit's biggest advantage for beginners and anyone working on a shared or restricted machine." },
    { q: "What coding languages does Replit support?", a: "Replit supports 50+ languages including Python, JavaScript, TypeScript, Java, C++, Go, Rust, Ruby, PHP, HTML/CSS, and more. You can switch between languages instantly without installing runtimes or configuring dependencies. It also supports full-stack frameworks including Next.js, Flask, and Django." },
    { q: "How does Replit AI compare to GitHub Copilot?", a: "Replit's Ghostwriter AI understands the context of your entire project — not just the current file — making it more contextually aware for small to mid-size projects. GitHub Copilot integrates better into professional IDEs like VS Code for experienced developers working on large codebases. For beginners and solo projects, Ghostwriter's in-browser integration is more accessible." },
    { q: "Is Replit good for learning to code from scratch?", a: "Replit is one of the best environments to learn coding in 2026. The zero-setup experience eliminates the frustration that stops most beginners before they write a single line. The AI assistant explains errors in plain language. Starting with Python on Replit is currently one of the fastest paths to writing real, working code for complete beginners." },
  ],
  ocoya: [
    { q: "Is Ocoya free?", a: "Ocoya does not have a permanent free plan — it offers a 7-day free trial with no credit card required. Paid plans start at $15/month. The trial gives full access to the AI caption generator, visual template editor, and social media scheduler across all supported platforms, which is enough to evaluate whether it fits your workflow." },
    { q: "What social media platforms does Ocoya support?", a: "Ocoya supports Instagram, Facebook, Twitter/X, LinkedIn, Pinterest, TikTok, and Google Business Profile. You can create one post and schedule it across all platforms simultaneously with platform-appropriate formatting — Ocoya adjusts caption style and hashtag density based on the destination platform." },
    { q: "How does Ocoya compare to Buffer?", a: "Ocoya is cheaper than Buffer for most plans and adds AI caption generation that Buffer lacks. Buffer has stronger analytics and a cleaner scheduling calendar. For solo creators and small businesses who need both an AI caption writer and a scheduler in one tool, Ocoya offers better value. For teams with established content workflows who mainly need scheduling and analytics, Buffer is more mature." },
    { q: "Can Ocoya write social media captions automatically?", a: "Yes — Ocoya's AI caption generator writes platform-specific captions based on your topic, product, or brief. It understands the tone difference between LinkedIn's professional style and Instagram's casual voice, and generates hashtag suggestions optimised for reach on each platform." },
    { q: "Does Ocoya include graphic design tools?", a: "Yes — Ocoya has a built-in visual creator for making social media graphics with templates for all major platform formats. It's not as deep as Canva for complex design work, but for standard social posts many users find it eliminates the need to switch between a separate design and scheduling tool." },
  ],
});

// ── Week 1: FAQs for Cursor + Lovable ─────────────────────────────────────
Object.assign(TOOL_FAQS, {
  cursor: [
    { q: 'Is Cursor AI free to use?', a: 'Yes. Cursor\'s Hobby plan is free and needs no credit card, with limited Agent requests and Tab completions. That\'s enough to evaluate the tool properly and build small projects. The Hobby plan includes limited Agent requests and Tab completions. Pro ($20/month) adds extended Agent limits and a monthly credit pool, and Cursor now bills by credits rather than a fixed request count, so check cursor.com/pricing for current limits.' },
    { q: 'How does Cursor compare to GitHub Copilot?', a: 'Cursor and GitHub Copilot are both excellent but solve the problem differently. Copilot is a plugin that enhances your existing VS Code or JetBrains setup. Cursor is a standalone editor (VS Code fork) with AI built into every feature. Cursor\'s Cmd+K inline editing and Composer multi-file agent are more powerful than anything in Copilot today. Copilot wins if you\'re in JetBrains or need GitHub-native integration. For VS Code users, Cursor is the better experience at $20/month vs $10/month.' },
    { q: 'Does Cursor work with my existing VS Code extensions?', a: 'Yes — almost all VS Code extensions work in Cursor unchanged because Cursor is a fork of VS Code built on the same extension API. Your themes, language support, formatters (Prettier, ESLint), debuggers, and most marketplace extensions transfer automatically when you first open Cursor.' },
    { q: 'Is Cursor good for non-developers or beginners?', a: 'Cursor is built for developers — it assumes you understand code and want AI to accelerate your workflow. It\'s not a no-code tool. If you want to build apps without writing code, Lovable or Replit are better starting points. For developers who already write code and want to go 2–3x faster, Cursor is one of the best investments in 2026.' },
    { q: 'What AI models does Cursor use?', a: 'Cursor gives access to frontier models from providers such as Anthropic and OpenAI, plus its own models, and you can switch models per task. Because billing is credit-based, model choice, agent usage, and context size decide how far your monthly credit pool goes. The available model list changes often, so check cursor.com/pricing and the in-app model picker for the current lineup.' },
    { q: 'Is my code safe in Cursor?', a: 'Cursor has a Privacy Mode — when enabled, your code is not stored or used for model training. In Privacy Mode, prompts are sent to the AI model for inference only and are not logged. For organisations on the Teams plan, Cursor offers zero-data-retention agreements. If you work with sensitive proprietary code, enable Privacy Mode in Settings before using AI features.' },
  ],
  lovable: [
    { q: 'What is vibe coding and how does Lovable fit in?', a: 'Vibe coding is the practice of building software by describing what you want in plain English and letting an AI generate and iterate on the code for you — without writing the code yourself. Lovable is currently the leading vibe-coding platform for full-stack web apps. You describe your app, Lovable generates React + Supabase code, deploys it instantly, and you keep refining by chatting. The term was coined by Andrej Karpathy in early 2025 and the category grew by over 400% in search volume through 2026.' },
    { q: 'Is Lovable really free?', a: 'Yes, there is a free plan with no card needed. It gives 5 build credits a day, capped at 30 a month, plus a daily chat allowance and Git sync. Custom domains, code editing and download need Pro, which is $25 a month ($21 billed yearly) for 100 credits and scales in tiers up to 10,000 credits.' },
    { q: 'How does Lovable compare to Bolt and v0?', a: 'Lovable, Bolt, and v0 are all AI app builders but with different strengths. Lovable is the best for full-stack apps — it handles both frontend (React) and backend (Supabase database + auth) automatically. Bolt (by StackBlitz) is strong for frontend JavaScript projects and has excellent framework support. v0 (by Vercel) excels at UI component generation for developers already in the Vercel ecosystem. For a non-developer who wants a working, deployed app with a real database, Lovable is the clearest path. For a developer who needs polished React components, v0 is excellent.' },
    { q: 'Can Lovable build a real app or just demos?', a: 'Lovable builds real, deployed applications — not demos or mockups. The generated apps are hosted on a live subdomain, backed by a real Supabase PostgreSQL database, with working authentication. Documented use cases include newsletter lead capture forms where submissions hit the database in real-time. That said, Lovable is best for apps with straightforward logic. Complex business rules, custom API integrations, and high-traffic production workloads still benefit from a developer reviewing and extending the generated code.' },
    { q: 'Does Lovable have an affiliate programme?', a: 'Yes — Lovable pays 30% recurring commission via its referral programme. You earn 30% of every monthly payment from referred customers, for as long as they stay subscribed. For a tool in a fast-growing category with genuine word-of-mouth growth, this is one of the strongest recurring commission rates in the AI tools space. Sign up at lovable.dev and find the referral section in your account dashboard.' },
  ],
  // Added August 2026 — AI agent builder cluster
  'relevance-ai': [
    { q: 'Does Relevance AI have a free plan?', a: 'Not any more. Relevance AI\'s docs say the Free plan has been retired for new signups and existing accounts. Paid plans start at $19/month (Pro, annual billing; $29 monthly) for 2,500 actions, with Team at $234/month annual.' },
    { q: 'What is the "Tools + Agents" framework?', a: 'Relevance AI splits work into two layers: "Tools" perform a single action (search a CRM, classify intent, draft outreach), and "Agents" chain several Tools together toward a goal, often handing work off between multiple specialized agents. One agent might research a prospect, hand enriched data to a second agent that drafts outreach, then a third agent schedules the follow-up. This two-layer structure is what makes agent decisions auditable rather than a black box.' },
    { q: 'How does Relevance AI compare to Lindy and Gumloop?', a: 'Relevance AI is workforce-first — built for teams of agents handing off work with an auditable trail, which suits sales and revenue-ops use cases. Lindy is assistant-first — a single natural-language "AI employee" that\'s the fastest of the three to set up. Gumloop is canvas-first — a visual node builder best for data pipelines (scrape, transform, publish). See our full <a href="/blog/relevance-ai-vs-lindy-vs-gumloop-2026/">Relevance AI vs Lindy vs Gumloop comparison</a> for a worked cost example.' },
    { q: 'Is Relevance AI worth the learning curve?', a: 'For simple single-agent tasks, most users get productive quickly. Complex multi-agent workflows with conditional logic and handoffs take real configuration — expect 3–6 hours to a working setup, not minutes. G2 and Reddit reviewers consistently note this trade-off: the audit trail and multi-agent coordination are worth the setup time for sales/compliance workflows, but overkill if you just need one assistant managing an inbox.' },
    { q: 'What is the biggest complaint about Relevance AI?', a: 'Cost unpredictability at scale. Both G2 and Reddit reviews flag that Action and Vendor Credit usage can escalate sharply once workflows run at production volume, and agency owners specifically report that the shared-workspace model makes isolating credentials across multiple client environments harder than a dedicated multi-tenant tool would.' },
  ],
  lindy: [
    { q: 'Does Lindy have a free plan in 2026?', a: 'Yes, a limited one. As of Lindy\'s pricing page in December 2026, the Free plan includes $50 in credits that last 7 days. The paid Team plan is $49.99/month (5,000 credits), larger credit packs go up from $99.99 (15,000 credits), top-ups cost $10 per 1,000 credits, and Enterprise is custom. Every active user is billed per seat.' },
    { q: 'Why is Lindy\'s G2 rating so different from its Trustpilot rating?', a: 'Lindy holds a 4.9/5 on G2 from 170+ reviews but sits around 1.7–2.0/5 on Trustpilot. Both are telling the truth about different moments in the customer journey: G2 reviewers (125 of 170+ specifically cite ease of use) are largely evaluating the product experience of building and running an agent. Trustpilot\'s lower score concentrates almost entirely on billing surprises, cancellation friction, and overage charges — not the core agent quality. Read the fine print on usage quotas and cancellation before subscribing.' },
    { q: 'How fast can I get a working Lindy agent?', a: 'Lindy is the fastest of the major AI agent builders to a working setup — most users have an inbox or scheduling agent live within 1–3 hours from a plain-language goal description, since there\'s no visual builder or code required. Compare that to 3–6 hours for Relevance AI\'s multi-agent setups.' },
    { q: 'What changed with Lindy in 2026?', a: 'Lindy relaunched in February 2026, shifting from a general no-code "AI employee" builder toward a personal AI executive assistant focused on Gmail/Outlook inbox triage, meeting prep, scheduling, and call recording/summarization. Its pricing has since been restructured around credits, with a short-lived free plan ($50 in credits for 7 days) and a Team plan from $49.99/month.' },
    { q: 'Is Lindy or Relevance AI better for a small business?', a: 'It depends on the job. If the task is "manage my inbox" or "prep me for meetings," Lindy is faster to a working result and better suited to a single assistant handling recurring tasks. If the task needs several specialized agents handing off work — researching a prospect, then drafting outreach, then scheduling — Relevance AI\'s Tools + Agents model is the better architectural fit, though Relevance AI has also retired its free plan, so neither offers an ongoing free tier.' },
  ],
  gumloop: [
    { q: 'Is Gumloop actually free to use?', a: 'We could not confirm a permanent free plan. Gumloop\'s current pricing lists Pro at $37/month (20,000 credits) with a 14-day free trial, plus a custom Enterprise tier, and an 8% orchestration fee is noted on the table. Earlier versions of its pricing showed a 5,000-credit free plan, so check gumloop.com/pricing. A standard AI call costs about 2 credits; an advanced call using a frontier model costs roughly 20 credits, so AI-heavy workflows burn through credits faster than simple data-moving ones.' },
    { q: 'How does Gumloop compare to Zapier, Make, and n8n?', a: 'Gumloop looks and feels closer to Zapier or Make than to a chatbot, but treats AI calls as first-class node types rather than an add-on — making it stronger for data-heavy pipelines that combine scraping, AI summarization, and structured output in one flow. It has fewer native integrations (~125) than Zapier or Make, but its hosted MCP server on the Pro plan is a newer, standardized way to reach external tools without a dedicated connector for each one.' },
    { q: 'What is the biggest hidden cost on Gumloop?', a: 'Enrichment and AI-heavy nodes. A standard AI call is cheap (~2 credits), but advanced-model calls and enrichment nodes (roughly 60 credits per contact) can exhaust your credits much faster than the headline number suggests. Bringing your own API key on a paid plan was reported to cut AI node cost and is worth doing the moment you\'re running workflows regularly.' },
    { q: 'Is Gumloop good for non-technical users?', a: 'Yes for straightforward flows — reviewers consistently describe the drag-and-drop canvas as more pleasant and intuitive than older tools like n8n. The learning curve shows up once workflows get more complex: understanding all the node types and conditional logic can take a few weeks to feel comfortable with, per G2 and Reddit feedback.' },
    { q: 'How mature is Gumloop compared to Relevance AI and Lindy?', a: 'Gumloop is the newest and least-reviewed of the three, with just 6 verified G2 reviews (4.8/5) as of mid-2026 — a genuinely good early signal, but too small a sample to treat with the same confidence as Lindy\'s 170+ reviews. It\'s also the smallest by native integration count. What it offers in exchange is the strongest fit of the three for structured, multi-stage AI data pipelines.' },
  ],
  // Added October 2026 — HR / recruiting
  juicebox: [
    { q: 'Is Juicebox free?', a: 'Yes, there is a Free plan at $0 with limited searches, AI email templates, one Juicebox Agent set up, 1 seat and 5 one-off contact credits. Exports are not included on Free. Paid plans start at $99 to $119 per seat per month (Starter).' },
    { q: 'How much does Juicebox cost?', a: 'As of October 2026, Juicebox lists Starter at $99 to $119 per seat per month, Growth at $179 to $199 per seat per month, and custom annual-only Business pricing. Juicebox Agents are an extra $199 per agent per month. The page shows two prices per paid plan without labelling billing terms, so confirm at checkout.' },
    { q: 'Is Juicebox the same as PeopleGPT?', a: 'Yes. Juicebox is sold under the PeopleGPT brand name for its natural-language candidate search. It is the same product, not a separate tool.' },
    { q: 'Does Juicebox replace an applicant tracking system?', a: 'No. Juicebox sources and contacts candidates. It does not manage applications, interview stages or offers, so most teams pair it with an ATS such as Greenhouse, Lever, Ashby or Manatal. ATS and CRM integration is listed on the custom Business plan.' },
    { q: 'What limits does Juicebox put on outreach?', a: 'Credits. Starter includes 500 contact credits and 500 export credits per month, and Growth includes 1,500 of each per seat. Business offers unlimited contact credits with an export limit of 2,250 per seat per month. Heavy outreach teams should model credit use before choosing a plan.' },
  ],
  // Added August 2026 — n8n / Make / Zapier automation cluster
  n8n: [
    { q: 'Is n8n really free?', a: 'Yes, if you self-host. The Community Edition is free with no execution limit and no time cap — you run it on your own server, and a $5/month VPS is enough for moderate use. The tradeoff is that server administration (updates, uptime, Docker/Kubernetes setup) becomes your responsibility. n8n Cloud, the managed alternative that removes that burden, starts at roughly €20/month.' },
    { q: 'How does n8n\'s pricing compare to Make and Zapier?', a: 'n8n bills by the execution — one whole workflow run counts as one unit regardless of how many steps it contains — which is the opposite of Zapier\'s per-task-step penalty. A 10-step workflow running 10,000 times costs the same on n8n as a 2-step workflow running 10,000 times. Combined with free self-hosting, this makes n8n frequently the cheapest option of the three at real production volume, though n8n Cloud\'s €20–50/month tiers land in a similar range to Make when you\'d rather not self-host.' },
    { q: 'What makes n8n\'s AI support different from Zapier or Make?', a: 'n8n ships the deepest Model Context Protocol implementation of the three: an MCP Client node, an MCP Server Trigger node, and — since April 2026 — a first-party instance-level MCP server that lets an AI assistant build, validate, and publish an entire n8n workflow directly from a plain-English prompt. It also has a native AI Agent node with tool use, memory, and LangChain integration built into the visual editor, rather than a single LLM-call step. See our full <a href="/blog/n8n-vs-make-vs-zapier-2026/">n8n vs Make vs Zapier comparison</a> for the full architecture breakdown.' },
    { q: 'Can n8n replace Zapier?', a: 'For most workflows, yes. n8n can replicate the large majority of what a typical Zapier user builds, and goes further with self-hosting, custom code nodes, and native AI agent capability that Zapier\'s classic Zaps don\'t offer. The tradeoff is setup complexity — n8n workflows generally need to be rebuilt rather than imported, and teams with zero technical resources will feel the learning curve immediately. Budget one to two weeks to migrate an established 30-Zap account.' },
    { q: 'Who should not use n8n?', a: 'Teams with no developer on staff who need something working today. n8n has the steepest learning curve of the three major automation platforms, ships only a few hundred official pre-built integrations (versus Zapier\'s 10,000+), and self-hosting requires real comfort with Docker or server administration. For that profile, Zapier remains the faster starting point.' },
  ],
  make: [
    { q: 'Is Make.com cheaper than Zapier?', a: 'Usually, for multi-step workflows. Zapier charges a task for every successful action step, so multi-step or high-volume Zaps add up: Professional starts at $19.99/month billed annually for 750 tasks, and 10,000 tasks costs $129/month billed annually. Make bills in credits; its free plan includes 1,000 credits a month, and its pricing page shows the Make Plan at $9/month for 5,000 credits. Check both pricing pages against your own monthly volume.' },
    { q: 'Does Make support AI natively?', a: 'Make offers pre-built AI-integrated modules for OpenAI, Anthropic, and Google AI that you drop into any scenario step to classify, summarize, or generate content — but it doesn\'t have a dedicated AI reasoning/agent node the way n8n does. The execution path around those modules stays entirely human-designed. Make does ship an official first-party MCP server, letting AI systems run existing scenarios and manage account contents via OAuth or an MCP token.' },
    { q: 'Is Make good for non-technical users?', a: 'Yes — multiple independent reviews cite getting a working scenario live within minutes of signing up, and the visual, drag-and-drop builder doesn\'t require code for the large majority of use cases. The learning curve is moderate: more powerful than Zapier\'s linear builder, but still meaningfully easier than n8n\'s node-and-code approach.' },
    { q: 'How does Make compare to n8n and Zapier?', a: 'Make sits in the middle of the three: more powerful and better-priced than Zapier for workflows with real branching logic, but without n8n\'s self-hosting option or native AI agent node. It\'s the consistent recommendation for teams that have outgrown Zapier\'s lower tiers but aren\'t ready to manage a self-hosted platform. Full breakdown in our <a href="/blog/n8n-vs-make-vs-zapier-2026/">n8n vs Make vs Zapier comparison</a>.' },
    { q: 'Does Make have an affiliate or referral program?', a: 'Yes. This site is a participant in Make\'s affiliate program — links to Make on AI Nexus may earn a commission at no extra cost to you. See our <a href="/disclosure/">affiliate disclosure</a> for details.' },
  ],
  zapier: [
    { q: 'How does Zapier\'s task-based pricing actually work?', a: 'Every action step in a Zap consumes one task, each time the Zap runs. A 1-trigger, 4-action Zap consumes 4 tasks per run — so a 750-task Professional allowance ($19.99/month billed annually) can be exhausted in as few as 150 runs of a moderately complex workflow. This is the core reason Zapier gets expensive fast at real volume: the pricing model penalizes both complexity and volume simultaneously, unlike Make\'s credit-based or n8n\'s per-execution billing.' },
    { q: 'Does Zapier support AI agents?', a: 'Genuine autonomous AI agent behavior lives in a separate product, Zapier Agents, launched in late 2024 — distinct from the classic Zap builder most users interact with day to day. Classic Zaps remain deterministic, rule-based automation that can optionally call an LLM at a given step. Zapier MCP separately exposes Zapier\'s full ~10,000+ app catalog to any MCP-compatible AI host, letting an assistant trigger any action a human could configure in a Zap.' },
    { q: 'Why is Zapier still worth using if it\'s the most expensive option?', a: 'Because for non-technical teams with simple, low-volume workflows, the task-based pricing penalty never gets large enough to matter, and Zapier\'s roughly 10,000+ pre-built app connections plus the gentlest learning curve of the three platforms mean the fastest path from zero to a working automation — often under 15 minutes. The cost problem is specifically a multi-step, high-volume problem, not a universal one.' },
    { q: 'How does Zapier compare to Make and n8n?', a: 'Zapier wins on raw app breadth and onboarding speed; it loses on unit economics the moment workflows get complex or run at real volume. Make delivers better value for moderate branching workflows, and n8n is cheaper still at scale (especially self-hosted) with deeper native AI-agent capability. See the full <a href="/blog/n8n-vs-make-vs-zapier-2026/">n8n vs Make vs Zapier comparison</a> for a worked cost example across all three.' },
    { q: 'Does Zapier have an affiliate program for bloggers?', a: 'Not a standard, easy-to-join blogger affiliate program as of August 2026 — Zapier\'s referral paths run primarily through its Solution Partner and Experts programs, which are oriented at consultants and implementation agencies rather than content or review sites. Some third-party affiliate networks list Zapier commissions, but terms are inconsistent and unconfirmed directly with Zapier; always verify current terms at zapier.com/partners before relying on them.' },
  ],
});

// ── Comparison tables per tool ─────────────────────────────────────────────
export const TOOL_COMPARISONS: Record<string, Array<{
  name: string; price: string; freeplan: boolean; bestFor: string; ourPick: boolean;
}>> = {
  podcastle: [
    { name: 'Podcastle', price: 'Free–$23.99/mo', freeplan: true, bestFor: 'Recording + AI cleanup', ourPick: true },
    { name: 'Descript', price: '$16–$24/mo', freeplan: true, bestFor: 'Text-based editing', ourPick: false },
    { name: 'Riverside.fm', price: '$15–$24/mo', freeplan: true, bestFor: 'High-quality remote recording', ourPick: false },
    { name: 'Buzzsprout', price: 'Free–$12/mo', freeplan: true, bestFor: 'Hosting & distribution only', ourPick: false },
    { name: 'Audacity', price: 'Free', freeplan: true, bestFor: 'Manual editing (technical)', ourPick: false },
  ],
  rytr: [
    { name: 'Rytr', price: 'Free–$29/mo', freeplan: true, bestFor: 'Budget AI writing', ourPick: true },
    { name: 'Writesonic', price: 'Free–$99/mo', freeplan: true, bestFor: 'SEO blog posts', ourPick: false },
    { name: 'Jasper', price: 'From $59/mo', freeplan: false, bestFor: 'Enterprise content teams', ourPick: false },
    { name: 'Copy.ai', price: 'Free–$36/mo', freeplan: true, bestFor: 'Marketing copy', ourPick: false },
    { name: 'ChatGPT Plus', price: '$20/mo', freeplan: true, bestFor: 'Flexible AI tasks', ourPick: false },
  ],
  ocoya: [
    { name: 'Ocoya', price: '$15–$99/mo', freeplan: false, bestFor: 'AI captions + scheduling', ourPick: true },
    { name: 'Buffer', price: 'Free–$120/mo', freeplan: true, bestFor: 'Simple scheduling', ourPick: false },
    { name: 'Hootsuite', price: '$99–$739/mo', freeplan: false, bestFor: 'Large teams & agencies', ourPick: false },
    { name: 'Later', price: 'Free–$80/mo', freeplan: true, bestFor: 'Instagram-first teams', ourPick: false },
    { name: 'Publer', price: 'Free–$49/mo', freeplan: true, bestFor: 'Budget scheduling', ourPick: false },
  ],
  replit: [
    { name: 'Replit', price: 'Free–$20/mo', freeplan: true, bestFor: 'Browser-based coding + AI', ourPick: true },
    { name: 'GitHub Codespaces', price: 'Free–$50/mo', freeplan: true, bestFor: 'Pro devs in VS Code', ourPick: false },
    { name: 'CodeSandbox', price: 'Free–$24/mo', freeplan: true, bestFor: 'Frontend web apps', ourPick: false },
    { name: 'Glitch', price: 'Free–$8/mo', freeplan: true, bestFor: 'Simple Node.js projects', ourPick: false },
    { name: 'VS Code + Copilot', price: 'Free + $10/mo', freeplan: true, bestFor: 'Local dev with AI', ourPick: false },
  ],
  taskade: [
    { name: 'Taskade', price: 'Free–$16/mo', freeplan: true, bestFor: 'AI agents + all-in-one', ourPick: true },
    { name: 'Notion', price: 'Free–$16/mo', freeplan: true, bestFor: 'Docs & wikis', ourPick: false },
    { name: 'Asana', price: 'Free–$24.99/mo', freeplan: true, bestFor: 'Enterprise project mgmt', ourPick: false },
    { name: 'ClickUp', price: 'Free–$12/mo', freeplan: true, bestFor: 'Feature-heavy teams', ourPick: false },
    { name: 'Monday.com', price: '$9–$16/mo', freeplan: false, bestFor: 'Visual project tracking', ourPick: false },
  ],
  cursor: [
    { name: 'Grok Build', price: 'Free + Grok subscriptions from $8/mo', freeplan: true, bestFor: 'Codebase search and multi-file edits, per official help', ourPick: true },
    { name: 'GitHub Copilot', price: '$10–$19/mo', freeplan: true, bestFor: 'IDE plugin for VS Code + JetBrains', ourPick: false },
    { name: 'Devin Desktop', price: 'Free; Pro $20/mo; Teams $80/mo flat', freeplan: true, bestFor: 'Free inline edits; team plan for up to 100 members', ourPick: false },
    { name: 'Replit', price: 'Free–$20/mo', freeplan: true, bestFor: 'Browser-based coding + deploy', ourPick: false },
    { name: 'Codeium', price: 'Free–$15/mo', freeplan: true, bestFor: 'Free unlimited completions', ourPick: false },
  ],
  lovable: [
    { name: 'Lovable', price: 'Free–$50/mo', freeplan: true, bestFor: 'Full-stack app from prompts (React + Supabase)', ourPick: true },
    { name: 'Bolt', price: 'Free–$20/mo', freeplan: true, bestFor: 'Frontend JS apps, strong framework support', ourPick: false },
    { name: 'v0 by Vercel', price: 'Free–$20/mo', freeplan: true, bestFor: 'React UI components for Vercel devs', ourPick: false },
    { name: 'Replit', price: 'Free–$20/mo', freeplan: true, bestFor: 'Browser IDE + deploy for learners', ourPick: false },
    { name: 'Bubble', price: 'Free–$29/mo', freeplan: true, bestFor: 'No-code apps with visual editor', ourPick: false },
  ],
  'relevance-ai': [
    { name: 'Relevance AI', price: 'Free–$349/mo', freeplan: true, bestFor: 'Auditable multi-agent teams (sales/ops)', ourPick: true },
    { name: 'Lindy', price: '$49.99–$199.99/mo', freeplan: false, bestFor: 'Single AI assistant, fastest setup', ourPick: false },
    { name: 'Gumloop', price: 'Free–$37/mo', freeplan: true, bestFor: 'Node-based data pipelines', ourPick: false },
    { name: 'n8n', price: 'Free (self-host)–$50/mo', freeplan: true, bestFor: 'Complex branching, self-hosted', ourPick: false },
    { name: 'Zapier', price: 'Free–$69/mo', freeplan: true, bestFor: 'Simple linear automations', ourPick: false },
  ],
  lindy: [
    { name: 'Lindy', price: 'No free plan–$199.99/mo', freeplan: false, bestFor: 'Fastest AI assistant setup (inbox/scheduling)', ourPick: true },
    { name: 'Relevance AI', price: 'Free–$349/mo', freeplan: true, bestFor: 'Multi-agent orchestration', ourPick: false },
    { name: 'Gumloop', price: 'Free–$37/mo', freeplan: true, bestFor: 'Data pipeline automation', ourPick: false },
    { name: 'Zapier', price: 'Free–$69/mo', freeplan: true, bestFor: 'Simple trigger-action workflows', ourPick: false },
    { name: 'Make', price: 'Free–$29/mo', freeplan: true, bestFor: 'Visual automation, cheaper than Lindy', ourPick: false },
  ],
  gumloop: [
    { name: 'Gumloop', price: 'Free–$37/mo', freeplan: true, bestFor: 'AI-native node canvas for data pipelines', ourPick: true },
    { name: 'Relevance AI', price: 'Free–$349/mo', freeplan: true, bestFor: 'Multi-agent orchestration', ourPick: false },
    { name: 'Lindy', price: 'No free plan–$199.99/mo', freeplan: false, bestFor: 'Conversational AI assistant', ourPick: false },
    { name: 'n8n', price: 'Free (self-host)–$50/mo', freeplan: true, bestFor: 'Self-hosted, complex branching logic', ourPick: false },
    { name: 'Make', price: 'Free–$29/mo', freeplan: true, bestFor: 'Cheaper visual automation, less AI-native', ourPick: false },
  ],
  juicebox: [
    { name: 'Juicebox', price: 'Free–$199/seat/mo', freeplan: true, bestFor: 'Plain-language candidate sourcing', ourPick: true },
    { name: 'SeekOut', price: 'Custom (sales-led)', freeplan: false, bestFor: 'Deep talent intelligence and diversity sourcing', ourPick: false },
    { name: 'LinkedIn Recruiter', price: 'Quote-based', freeplan: false, bestFor: 'Largest network, InMail and in-platform outreach', ourPick: false },
    { name: 'Manatal', price: 'From $19/user/mo', freeplan: false, bestFor: 'Affordable ATS with AI candidate scoring (not a sourcing engine)', ourPick: false },
  ],
  n8n: [
    { name: 'n8n', price: 'Free (self-host)–€50/mo', freeplan: true, bestFor: 'AI-native, execution-based pricing, deepest MCP support', ourPick: true },
    { name: 'Make', price: 'Free–$9+/mo', freeplan: true, bestFor: 'Best power-to-price for branching workflows', ourPick: false },
    { name: 'Zapier', price: 'Free–$19.99+/mo', freeplan: true, bestFor: 'Largest app library, fastest onboarding', ourPick: false },
    { name: 'Relevance AI', price: 'Free–$349/mo', freeplan: true, bestFor: 'Multi-agent orchestration', ourPick: false },
    { name: 'Gumloop', price: 'Free–$37/mo', freeplan: true, bestFor: 'Node-based AI data pipelines', ourPick: false },
  ],
  make: [
    { name: 'Make', price: 'Free–$9+/mo', freeplan: true, bestFor: 'Best power-to-price for branching workflows', ourPick: true },
    { name: 'n8n', price: 'Free (self-host)–€50/mo', freeplan: true, bestFor: 'AI-native, cheapest at high volume', ourPick: false },
    { name: 'Zapier', price: 'Free–$19.99+/mo', freeplan: true, bestFor: 'Largest app library, fastest onboarding', ourPick: false },
    { name: 'Gumloop', price: 'Free–$37/mo', freeplan: true, bestFor: 'Node-based AI data pipelines', ourPick: false },
  ],
  zapier: [
    { name: 'Zapier', price: 'Free–$19.99+/mo', freeplan: true, bestFor: 'Largest app library, fastest onboarding', ourPick: true },
    { name: 'Make', price: 'Free–$9+/mo', freeplan: true, bestFor: 'Cheaper, better for branching workflows', ourPick: false },
    { name: 'n8n', price: 'Free (self-host)–€50/mo', freeplan: true, bestFor: 'Cheapest at scale, AI-native, self-hostable', ourPick: false },
    { name: 'Relevance AI', price: 'Free–$349/mo', freeplan: true, bestFor: 'Multi-agent orchestration', ourPick: false },
  ],
};

Object.assign(TOOL_COMPARISONS, {
  elevenlabs: [
    { name: 'ElevenLabs', price: 'Free–$99/mo', freeplan: true, bestFor: 'Realistic voice & cloning', ourPick: true },
    { name: 'Murf AI', price: 'Free; Creator from $19/mo (annual)', ourPick: false },
    { name: 'Descript Overdub', price: '$16–$24/mo', freeplan: true, bestFor: 'Podcast editing + voice fix', ourPick: false },
    { name: 'Play.ht', price: 'Free–$39/mo', freeplan: true, bestFor: 'Blog-to-audio publishing', ourPick: false },
    { name: 'Speechify', price: 'Free–$139/yr', freeplan: true, bestFor: 'Personal listening & TTS', ourPick: false },
  ],
  jasper: [
    { name: 'Jasper', price: '$59–Custom/mo', freeplan: false, bestFor: 'Team brand voice control', ourPick: true },
    { name: 'Writesonic', price: 'Free–$99/mo', freeplan: true, bestFor: 'SEO blog posts at low cost', ourPick: false },
    { name: 'Copy.ai', price: 'Free–$36/mo', freeplan: true, bestFor: 'Quick marketing copy', ourPick: false },
    { name: 'Rytr', price: 'Free–$29/mo', freeplan: true, bestFor: 'Budget short-form writing', ourPick: false },
    { name: 'ChatGPT Plus', price: '$20/mo', freeplan: true, bestFor: 'Flexible general AI tasks', ourPick: false },
  ],
  descript: [
    { name: 'Descript', price: 'Free–$24/mo', freeplan: true, bestFor: 'Text-based audio & video editing', ourPick: true },
    { name: 'Podcastle', price: 'Free–$23.99/mo', freeplan: true, bestFor: 'Recording + AI cleanup', ourPick: false },
    { name: 'Riverside.fm', price: '$15–$24/mo', freeplan: true, bestFor: 'High-quality remote recording', ourPick: false },
    { name: 'Adobe Audition', price: '$20.99/mo', freeplan: false, bestFor: 'Professional audio engineering', ourPick: false },
    { name: 'Opus Clip', price: 'Free–$19/mo', freeplan: true, bestFor: 'Auto short-clip generation', ourPick: false },
  ],
  perplexity: [
    { name: 'Perplexity Pro', price: 'Free–$20/mo', freeplan: true, bestFor: 'Cited AI research search', ourPick: true },
    { name: 'ChatGPT Plus', price: '$20/mo', freeplan: true, bestFor: 'Creative & conversational AI', ourPick: false },
    { name: 'You.com', price: 'Free–$15/mo', freeplan: true, bestFor: 'Privacy-focused AI search', ourPick: false },
    { name: 'Bing AI', price: 'Free', freeplan: true, bestFor: 'Free AI search in browser', ourPick: false },
    { name: 'Elicit', price: 'Free–$10/mo', freeplan: true, bestFor: 'Academic paper research', ourPick: false },
  ],
  'canva-ai': [
    { name: 'Canva AI', price: 'Free–$15/mo', freeplan: true, bestFor: 'All-in-one design + AI creation', ourPick: true },
    { name: 'Adobe Express', price: 'Free–$9.99/mo', freeplan: true, bestFor: 'Adobe ecosystem integration', ourPick: false },
    { name: 'Leonardo.ai', price: 'Free–$24/mo', freeplan: true, bestFor: 'High-quality image generation', ourPick: false },
    { name: 'Looka', price: 'From $20 one-time', freeplan: false, bestFor: 'AI logo & brand identity', ourPick: false },
    { name: 'Gamma', price: 'Free–$8/mo', freeplan: true, bestFor: 'AI presentations only', ourPick: false },
  ],
});

export const TOOL_KEYWORDS: Record<string, string[]> = {
  podcastle: ['podcastle review', 'podcastle vs descript', 'best ai podcast recorder', 'podcastle free plan', 'ai podcast editing tool 2026'],
  rytr: ['rytr review', 'rytr vs chatgpt', 'best cheap ai writing tool', 'rytr free plan', 'rytr vs writesonic'],
  ocoya: ['ocoya review', 'ocoya vs buffer', 'best ai social media scheduler', 'ocoya alternative', 'ai caption generator tool'],
  replit: ['replit review', 'replit vs github copilot', 'best browser ide 2026', 'replit free plan', 'learn to code with ai'],
  taskade: ['taskade review', 'taskade vs notion', 'best ai task manager', 'taskade ai agents', 'taskade free plan 2026'],
  // Week 8: 5 new tools
  elevenlabs: ['elevenlabs review', 'elevenlabs vs murf ai', 'best ai voice generator 2026', 'elevenlabs free plan', 'ai voice cloning tool'],
  jasper: ['jasper ai review', 'jasper vs writesonic', 'best ai writing tool for teams', 'jasper brand voice', 'jasper ai pricing 2026'],
  descript: ['descript review', 'descript vs podcastle', 'text based audio editor ai', 'descript overdub review', 'best podcast editing software 2026'],
  perplexity: ['perplexity ai review', 'perplexity vs chatgpt', 'best ai search engine 2026', 'perplexity pro worth it', 'ai research tool with citations'],
  'canva-ai': ['canva ai review', 'canva ai tools 2026', 'canva magic write review', 'canva vs adobe express ai', 'best ai design tool free'],
  // Added August 2026 — AI agent builder cluster
  'relevance-ai': ['relevance ai review', 'relevance ai vs lindy', 'relevance ai vs gumloop', 'best multi agent ai builder 2026', 'relevance ai pricing 2026'],
  lindy: ['lindy ai review', 'lindy ai vs relevance ai', 'lindy free plan 2026', 'best ai executive assistant 2026', 'lindy ai pricing'],
  gumloop: ['gumloop review', 'gumloop vs zapier', 'gumloop vs relevance ai', 'best ai workflow automation 2026', 'gumloop pricing 2026'],
  juicebox: ['juicebox review', 'juicebox ai pricing', 'peoplegpt review', 'juicebox vs linkedin recruiter', 'best ai recruiting sourcing tool 2026', 'is juicebox free'],
  n8n: ['n8n review', 'n8n vs zapier', 'n8n vs make', 'n8n pricing 2026', 'n8n self hosted free', 'is n8n free'],
  make: ['make.com review', 'make vs zapier', 'make vs n8n', 'make.com pricing 2026', 'integromat review'],
  zapier: ['zapier review', 'zapier vs make', 'zapier vs n8n', 'zapier pricing 2026', 'zapier task pricing explained'],
};

// ── Week 1: TOOL_KEYWORDS for Cursor + Lovable ────────────────────────────
Object.assign(TOOL_KEYWORDS, {
  cursor: ['cursor ai review 2026', 'cursor vs github copilot', 'best ai code editor 2026', 'cursor ide free plan', 'cursor ai vs windsurf'],
  lovable: ['lovable ai review 2026', 'lovable vs bolt vs v0', 'best vibe coding tool 2026', 'lovable dev free plan', 'build app without coding ai'],
});

// ── Week 2: HeadshotPro — HEADSHOT category launch ────────────────────────
Object.assign(TOOL_FAQS, {
  headshotpro: [
    { q: 'How much does HeadshotPro cost?', a: 'HeadshotPro is a one-time payment with no subscription. Basic is $29 for 30 headshots in about 2 hours. Professional is $39 for 50 headshots in about 30 minutes, with a free redo. Executive is $59 for 70 headshots in 4K in about 15 minutes. Every package is covered by a money-back Realism Guarantee. There is no free plan.' },
    { q: 'How good are HeadshotPro AI headshots for LinkedIn?', a: 'With a 4.7/5 rating from 3,500+ Trustpilot reviews, HeadshotPro headshots consistently pass as professional photography at the thumbnail sizes LinkedIn uses. Profile views increase by up to 14x with a professional headshot versus a casual selfie according to LinkedIn\'s own published data. The caveat: input photo quality matters — well-lit selfies on plain backgrounds produce the best results.' },
    { q: 'How many photos do I need to upload to HeadshotPro?', a: 'HeadshotPro requires 10–20 clear selfies for best results. Photos should show your face clearly, feature good lighting, and avoid accessories like sunglasses or hats. Variety helps — different angles, slight head turns, and a few photos with and without glasses if you wear them. The more varied your input set, the more accurate and natural the AI output.' },
    { q: 'How long does HeadshotPro take to deliver headshots?', a: 'Most HeadshotPro orders are delivered within 1–2 hours. The website states up to 2 hours for standard orders; Premium plan orders are prioritised. Delivery is by email — you receive a download link when the batch is ready. Orders placed during off-peak hours are often faster.' },
    { q: 'Does HeadshotPro work for Indian users?', a: 'Yes — HeadshotPro works globally including India. Payment is in USD ($29–$59), so an international credit or debit card is required. UPI is not currently supported and forex charges apply. At current exchange rates, the Basic plan is approximately ₹2,415. The output quality is identical regardless of where you are located.' },
  ],
});

Object.assign(TOOL_COMPARISONS, {
  headshotpro: [
    { name: 'HeadshotPro', price: '$29–$59 one-time', freeplan: false, bestFor: 'LinkedIn & professional profiles', ourPick: true },
    { name: 'Aragon AI', price: '$29–$49 one-time', freeplan: false, bestFor: 'Creative & lifestyle headshots', ourPick: false },
    { name: 'Remini', price: 'Free–$9.99/mo', freeplan: true, bestFor: 'Quick photo enhancement', ourPick: false },
    { name: 'Try It On AI', price: '$14.99 one-time', freeplan: false, bestFor: 'Budget entry point', ourPick: false },
    { name: 'Fotor AI', price: 'Free–$8.99/mo', freeplan: true, bestFor: 'General photo editing + headshots', ourPick: false },
  ],
});

Object.assign(TOOL_KEYWORDS, {
  headshotpro: [
    'headshotpro review 2026',
    'best ai headshot tool for linkedin',
    'headshotpro vs aragon ai',
    'ai professional headshots cheap',
    'headshotpro worth it',
  ],
});

// ── Week 3: TOOL_FAQS for 5 new tools ────────────────────────────────────
Object.assign(TOOL_FAQS, {
  getresponse: [
    { q: 'Is GetResponse free?', a: 'GetResponse offers a 14-day free trial with no credit card; after it ends, a free version with limits continues (for example a GetResponse badge and 1,000 unique landing-page visitors a month). Paid plans start with Starter at €16/month (€13.12/month billed yearly) for 1,000 contacts. Prices are shown in EUR.' },
    { q: 'What makes GetResponse different from Mailchimp?', a: 'GetResponse is a full marketing platform — it includes email, visual automation builder, AI landing pages, webinars, and paid ad tools in a single subscription. Mailchimp is more beginner-friendly and has a larger template library, but its automation and AI features are locked to higher-cost tiers. For growing businesses needing automation, GetResponse offers better value at equivalent feature levels.' },
    { q: 'Does GetResponse have an AI email generator?', a: 'Yes. GetResponse\'s AI email generator creates complete email campaigns from a brief description — subject line, preheader, and body copy. The AI subject line optimizer analyzes likely open rates based on historical data. Both features were described as part of the GetResponse AI tooling; check the Starter plan (from €16/month for 1,000 contacts) on getresponse.com for current inclusions.' },
    { q: 'What is GetResponse\'s affiliate commission?', a: 'GetResponse pays a 40–60% recurring commission, depending on the affiliate program tier you qualify for. This is one of the highest recurring commissions available in the email marketing software niche. Commissions are paid monthly for as long as the referred customer remains subscribed.' },
  ],
  munch: [
    { q: 'What is Munch AI used for?', a: 'Munch AI, now branded Munch Studio, is used for video repurposing — taking long-form videos (YouTube videos, webinars, podcasts) and creating short-form clips and social content for channels like YouTube Shorts, TikTok, LinkedIn, and Instagram. The current product is positioned as done-for-you social content, with video scripts and generated videos alongside repurposing.' },
    { q: 'How is Munch AI different from Opus Clip?', a: 'Both tools turn long-form video into short clips. Opus Clip is faster and simpler for pure Shorts volume, while Munch Studio positions itself around done-for-you social content, including video scripts and generated videos. Compare the current plans on each vendor page before choosing.' },
    { q: 'How much does Munch AI cost?', a: 'On its current pricing page, Munch Studio lists Essential at $38/month billed annually ($456/year: 5 video scripts a week, 500 minutes of video repurposing a month, 10 generated videos a month) and Premium at $60/month billed annually ($720/year: unlimited scripts, 1,000 minutes of repurposing, 30 generated videos, unlimited team members). Every plan has a 7-day free trial. The monthly-billed price was not visible.' },
  ],
  fireflies: [
    { q: 'Is Fireflies.ai free to use?', a: 'Yes. Fireflies has a permanent free plan that includes 800 minutes of meeting storage, limited transcription credits (approximately 3 full meeting transcriptions per month), and basic AI meeting summaries. The free plan is enough to evaluate the tool. The Pro plan at $10/month per seat adds unlimited transcription, full AI summaries, and CRM integrations.' },
    { q: 'Which video conferencing tools does Fireflies work with?', a: 'Fireflies works with Zoom, Google Meet, Microsoft Teams, Webex, Ringcentral, BlueJeans, and 50+ other platforms. It joins meetings automatically via calendar invite — you connect your Google or Microsoft calendar and Fireflies attends meetings scheduled on it without any manual action.' },
    { q: 'Is Fireflies.ai safe for confidential meetings?', a: 'Fireflies processes meeting audio on their servers, which creates data residency considerations for highly sensitive meetings. Fireflies is SOC 2 Type II certified and encrypts data in transit and at rest. For most business meetings — sales calls, project reviews, team standups — the security posture is appropriate. For legally privileged, HIPAA-regulated, or highly confidential financial discussions, review Fireflies\' Data Processing Agreement and consider on-premise alternatives.' },
    { q: 'Does Fireflies integrate with CRMs?', a: 'Yes — Fireflies integrates with HubSpot, Salesforce, Pipedrive, and other major CRMs on the Pro plan ($10/month per seat). Meeting summaries, action items, and transcripts can be automatically logged to the relevant contact or deal record in your CRM immediately after each meeting.' },
  ],
});

// ── Week 3: TOOL_COMPARISONS for new tools ────────────────────────────────
Object.assign(TOOL_COMPARISONS, {
  getresponse: [
    { name: 'GetResponse', price: 'Trial + from €13.12/mo (yearly)', freeplan: true, bestFor: 'Full email + automation + landing pages', ourPick: true },
    { name: 'Mailchimp', price: 'Free + from $13/mo', freeplan: true, bestFor: 'Beginners — simplest editor', ourPick: false },
    { name: 'Brevo', price: 'Free + from $9/mo', freeplan: true, bestFor: 'Best free plan (300 emails/day)', ourPick: false },
    { name: 'ActiveCampaign', price: 'from $29/mo', freeplan: false, bestFor: 'Advanced behavioral automation', ourPick: false },
    { name: 'Kit (ConvertKit)', price: 'Free + from $9/mo', freeplan: true, bestFor: 'Content creators & newsletters', ourPick: false },
  ],
  munch: [
    { name: 'Munch AI', price: 'from $49/mo', freeplan: false, bestFor: 'Repurposing intelligence + multi-platform calendar', ourPick: true },
    { name: 'Opus Clip', price: 'Free + from $19/mo', freeplan: true, bestFor: 'Pure YouTube Shorts volume, virality scoring', ourPick: false },
    { name: 'InVideo AI', price: 'Free + from $20/mo', freeplan: true, bestFor: 'New video creation from text prompts', ourPick: false },
    { name: 'Descript', price: 'Free + from $16/mo', freeplan: true, bestFor: 'Text-based video editing', ourPick: false },
  ],
  fireflies: [
    { name: 'Fireflies.ai', price: 'Free + from $10/mo', freeplan: true, bestFor: 'Auto-join meetings, action items, CRM sync', ourPick: true },
    { name: 'Otter.ai', price: 'Free + from $16.99/mo', freeplan: true, bestFor: 'Real-time transcription, educational use', ourPick: false },
    { name: 'Fathom', price: 'Free + from $19/mo', freeplan: true, bestFor: 'Sales calls, Zoom-native', ourPick: false },
    { name: 'Notion AI', price: 'Free + $10/mo add-on', freeplan: true, bestFor: 'Note-taking & knowledge management', ourPick: false },
  ],
});

// ── Week 3: TOOL_KEYWORDS for new tools ──────────────────────────────────
Object.assign(TOOL_KEYWORDS, {
  getresponse: ['getresponse review 2026', 'getresponse vs mailchimp', 'best ai email marketing tool 2026', 'getresponse pricing', 'getresponse affiliate commission'],
  munch: ['munch ai review 2026', 'munch ai vs opus clip', 'best video repurposing ai tool', 'munch ai pricing', 'ai youtube shorts creator'],
  basedlabs: ['basedlabs review 2026', 'basedlabs affiliate', 'ai image generator alternatives', 'basedlabs vs leonardo ai', 'best ai image generator 2026'],
  narrato: ['narrato review 2026', 'narrato vs jasper', 'best ai content workspace', 'narrato pricing', 'ai content team tool'],
  fireflies: ['fireflies ai review 2026', 'fireflies vs otter ai', 'best ai meeting recorder 2026', 'fireflies free plan', 'ai meeting transcription tool'],
});

// ── Fix: grok-ai FAQs — mirrors the entry already in scripts/prerender.mjs.
// TOOL_FAQS here drives the client-rendered FAQ accordion (pages/ToolPage.tsx);
// prerender.mjs drives the FAQPage JSON-LD in the static/indexed HTML. Both must
// stay in sync — this was previously only in prerender.mjs, so real visitors never
// saw the FAQ section that Google was already indexing and ranking for.
Object.assign(TOOL_FAQS, {
  'grok-ai': [
    { q: "What is SuperGrok and is it worth $30/month?", a: "SuperGrok is xAI's standalone AI subscription at $30/month, providing full Grok 4.3 access (1M-token context), approximately 100 prompts per 2 hours, DeepSearch, Big Brain Mode, and unlimited Grok Imagine image generation plus daily video renders. At $30/month it is 50% more expensive than ChatGPT Plus and Claude Pro. Worth it if you value real-time X data access and bundled unlimited image generation." },
    { q: "What makes Grok different from ChatGPT and Claude?", a: "Grok's clearest differentiator is real-time, native access to X (Twitter) data — no other major AI assistant has live social media integration. The bundled unlimited Grok Imagine image and video generation on SuperGrok is also a value differentiator vs ChatGPT Plus (metered Sora) and Claude Pro (no native image gen). For writing, coding, or research, ChatGPT and Claude benchmark ahead." },
    { q: "Is Grok AI free to use?", a: "Yes — Grok has a free plan on grok.com and X, giving approximately 10 prompts every 2 hours and 5 image generations per month. Adequate for casual testing, not daily professional use. SuperGrok Lite at $10/month is the lowest-cost entry point for regular usage; SuperGrok at $30/month is recommended for professional use." },
    { q: "What is Grok DeepSearch?", a: "DeepSearch is Grok's multi-step research mode — it breaks complex questions into sub-queries, searches the web and X simultaneously, and synthesises a cited structured answer. Available on SuperGrok and X Premium+. Uniquely useful when live social data is relevant alongside web sources, compared to Perplexity Pro (web-only) or ChatGPT Deep Research (no X integration)." },
    { q: "Which Grok plan is best value?", a: "SuperGrok at $30/month is best for serious Grok users who want the full AI experience without X platform perks. X Premium+ at $40/month makes sense only if you also want ad-free X browsing and higher posting limits. SuperGrok Lite at $10/month works if you mainly want Grok Imagine image generation and longer chats without full DeepSearch or Big Brain Mode." },
    { q: "Is Grok AI good for coding?", a: "Grok handles coding reasonably well for text-based tasks like code review and debugging explanations, but independent testing and G2 reviewer feedback consistently place Claude Code and ChatGPT's Codex agent ahead of Grok on complex, multi-file agentic coding work. If coding is your primary use case, Claude or ChatGPT Plus is the stronger pick." },
  ],
  'chatgpt': [
    { q: "Is ChatGPT free to use?", a: "Yes — ChatGPT's Free tier gives GPT-5.3 access with 10 messages every 5 hours, limited image generation, and access to the GPT Store, though it now shows ads in the US. Go ($8/month) removes most of the message limits; Plus ($20/month) is where Agent Mode, Sora, and Deep Research unlock." },
    { q: "What is the difference between ChatGPT Plus and Go?", a: "Go ($8/month) gives 10x more messages than Free and unlimited GPT-5.3 Instant, but stays on the older model and remains ad-supported. Plus ($20/month) upgrades to GPT-5.5, adds Sora video generation, Deep Research, Agent Mode, and the Codex coding agent — the meaningful feature jump is at Plus, not Go." },
    { q: "Why is ChatGPT's Trustpilot rating so low?", a: "OpenAI's Trustpilot rating sits around 1.3–1.7/5, but this reflects a common pattern across major AI subscription products: reviews concentrate around billing disputes, cancellation friction, and reaction to model changes (particularly the GPT-4o deprecation), since satisfied daily users rarely leave reviews. Community sentiment on r/ChatGPT about day-to-day capability is considerably more positive." },
    { q: "Is ChatGPT good for coding?", a: "ChatGPT's Codex agent handles general coding tasks well and is free on every plan including Free and Go, which is a real advantage for occasional use. For complex, multi-file agentic coding work, independent benchmarks and community feedback consistently rate Claude Code and Cursor ahead of ChatGPT's Codex agent." },
    { q: "Which ChatGPT plan should I get?", a: "Plus at $20/month is the practical default for most people — it unlocks Agent Mode, Sora, and Deep Research. Go ($8/month) works if you only need more Free-tier headroom without the full feature set. Only consider Pro ($100–$200/month) if you're regularly hitting Plus's usage caps or specifically need the 1M-token context window." },
  ],
  'claude-ai': [
    { q: "Is Claude AI free to use?", a: "Yes — Claude's Free tier gives Sonnet 4.6 and Haiku 4.5 access with daily usage limits and no card required. It's usable for occasional writing and research tasks, but professional daily use typically requires Pro at $20/month ($17/month billed annually)." },
    { q: "Is Claude better than ChatGPT for writing?", a: "Claude is consistently rated ahead of ChatGPT for long-form writing quality and nuanced editing across community feedback and comparison testing. ChatGPT has broader feature coverage overall (image/video generation, voice), but for writing specifically, Claude is the more commonly recommended choice." },
    { q: "What is Claude Code?", a: "Claude Code is Anthropic's agentic coding tool, available via Claude Pro and Max plans (or standalone pay-per-use). It autonomously reads files, runs tests, and makes multi-file edits directly in your codebase from the terminal, and is consistently rated among the top agentic coding tools for complex, multi-file work." },
    { q: "Why is Claude AI's Trustpilot rating so low?", a: "Claude's Trustpilot rating sits around 1.4/5, largely driven by billing and subscription-tier disputes (including unexpected upgrades from Pro to Max) and support being routed primarily through an automated agent. This pattern is common across major AI subscription vendors' Trustpilot pages. Community sentiment on r/ClaudeAI about output quality and Claude Code specifically is considerably more positive." },
    { q: "Does Claude AI generate images?", a: "No — Claude has no native image or video generation as of mid-2026. For AI image generation, ChatGPT (via DALL-E/Sora), Midjourney, or Grok Imagine are better fits. Claude's strengths are text-based: writing, document analysis, and coding." },
  ],
  windsurf: [
    { q: 'What is Devin Desktop?', a: 'Devin Desktop is the current name for Windsurf following its June 2026 rename under Cognition. Devin’s official page lists Free, Pro, Max, and Teams plans.' },
    { q: 'What does Devin Desktop include for free?', a: 'Devin’s official plan page lists unlimited inline edits and Tab completions on Free. Check the live page for current agent usage limits and other plan details.' },
    { q: 'How much does Devin Desktop Teams cost?', a: 'Devin’s page lists Teams at a flat $80/month for up to 100 members, with shared on-demand credits. It is not a per-user price.' },
    { q: 'How does Devin Desktop compare with Grok Build?', a: 'The current vendor pages describe different plans and features but do not establish which performs better for a given workflow. Compare the official plan details and test the tools against your own needs.' },
  ],
  bolt: [
    { q: 'Is Bolt.new free?', a: 'Bolt.new has a free plan with a 300K daily token limit and 1M tokens a month, which is enough to test the prompt-to-app workflow and prototype smaller projects. Pro is $25/month (no daily limit, from 10M tokens a month, custom domain, no Bolt branding).' },
    { q: 'What is Bolt.new best for?', a: 'Bolt is best for rapid greenfield web-app prototyping in the browser. It shines when you want to describe an app, get a working JavaScript project, preview it instantly, and iterate without local setup.' },
    { q: 'How is Bolt different from Lovable?', a: 'Bolt is more developer-oriented and browser-IDE-like, especially for JavaScript frameworks. Lovable is more opinionated around full-stack React + Supabase app generation for non-developers and founders. Both are prompt-based, but their workflows feel different.' },
    { q: 'Can Bolt.new replace my normal code editor?', a: 'Not usually. Bolt is excellent for prototyping and first versions, but most developers still move mature codebases into a full editor such as Cursor, VS Code, or Windsurf for long-term maintenance.' },
  ],
  'claude-code': [
    { q: 'What is Claude Code?', a: 'Claude Code is Anthropic\'s terminal-native coding agent. It can inspect your local repository, read files, run commands, generate changes, and iterate on multi-file tasks directly from the command line.' },
    { q: 'Does Claude Code have a free plan?', a: 'No. Claude Code is not included in the Free Claude plan. It is included in Claude Pro ($20/month), Max ($100) and Ultra ($200), and can also be billed by Anthropic API token usage; Anthropic\'s docs cite an enterprise average of around $13 per developer per active day.' },
    { q: 'Is Claude Code better than Cursor?', a: 'They solve the same broad problem in different shapes. Claude Code is stronger for developers who want a terminal-first, highly autonomous agent. Cursor is stronger if you want AI embedded in a visual editor with inline edits, completions, and a smoother GUI workflow.' },
    { q: 'Who should use Claude Code?', a: 'Claude Code is best for professional developers comfortable in the terminal who want an agent for debugging, repo-wide changes, tests, and other multi-step coding tasks where simple autocomplete is not enough.' },
  ],
  'github-copilot': [
    { q: 'Is GitHub Copilot free?', a: 'Yes, with limits. GitHub offers a free plan with 2,000 completions a month and no credit card, plus a separate plan for verified students. Pro is $10/month (formerly Individual), with Pro+ at $39 and Max at $100.' },
    { q: 'What is GitHub Copilot best at?', a: 'Copilot is strongest at inline code completions inside editors developers already use every day. It is also useful for file-scoped chat, quick test generation, and GitHub-native PR assistance.' },
    { q: 'GitHub Copilot vs Cursor — which should I choose?', a: 'Choose Copilot if you want the lowest-cost mainstream AI assistant inside your existing IDE. Choose Cursor if you want a more AI-native editor with better multi-file editing and codebase-aware workflows.' },
    { q: 'Does Copilot work in JetBrains and VS Code?', a: 'Yes. Broad IDE support is one of Copilot\'s biggest advantages. It works in VS Code, JetBrains IDEs, Neovim, and GitHub itself.' },
  ],
  v0: [
    { q: 'Is v0 free to use?', a: 'Yes, with limits. v0\'s free plan allows 7 messages a day, which is enough to prototype a few components before deciding whether the workflow fits your frontend stack. Plus is $30/user/month and Business $100/user/month.' },
    { q: 'What is v0 best for?', a: 'v0 is best for generating React and Tailwind UI components quickly from natural-language descriptions. It is especially useful for Next.js teams and anyone already working in the Vercel ecosystem.' },
    { q: 'Can v0 build a full app?', a: 'Not by itself. v0 is primarily a frontend UI generator. It can help you scaffold page structure and components, but it is not a backend, database, or full product workflow tool like Lovable or Bolt.' },
    { q: 'v0 vs Lovable — what is the difference?', a: 'v0 focuses on component and UI generation for developers. Lovable focuses on full-stack app generation for founders and non-developers. If your main bottleneck is frontend UI, v0 is the better fit.' },
  ],
  midjourney: [
    { q: 'Does Midjourney have a free plan?', a: 'No. Midjourney requires a paid subscription from the first image. The Basic plan starts at $10/month, but the Standard plan is the one most regular users end up preferring because it adds Relax Mode.' },
    { q: 'Why do people still pay for Midjourney?', a: 'Because Midjourney consistently delivers some of the best default image aesthetics in the market. Many creators value the visual quality enough to accept the lack of a free tier and the closed ecosystem.' },
    { q: 'Midjourney vs Leonardo.ai — which is better?', a: 'Midjourney is usually better for pure aesthetic output. Leonardo.ai is better for free access, more control, and creator workflows like model training. The better choice depends on whether quality ceiling or flexibility matters more.' },
    { q: 'Can I use Midjourney commercially?', a: 'Yes. Paid Midjourney plans include commercial usage rights, which is one reason it remains popular with agencies, creators, and marketers despite the subscription cost.' },
  ],
  'stable-diffusion': [
    { q: 'Is Stable Diffusion really free?', a: 'Yes for local/self-hosted use under Stability AI\'s community-style licensing terms for qualifying users and organisations. If you run it on your own hardware, there is no monthly subscription. Hosted DreamStudio usage is billed separately via credits.' },
    { q: 'Why do people use Stable Diffusion instead of Midjourney?', a: 'Control. Stable Diffusion lets you self-host, fine-tune LoRAs, automate pipelines, and keep generation private. Midjourney is easier and prettier out of the box, but far more closed.' },
    { q: 'Is Stable Diffusion hard to use?', a: 'For beginners, yes. Tools like ComfyUI and AUTOMATIC1111 are powerful but have a real learning curve. Stable Diffusion becomes attractive once customisation, privacy, or workflow ownership matters enough to justify that complexity.' },
    { q: 'What is DreamStudio?', a: 'DreamStudio is Stability AI\'s hosted web app for using Stable Diffusion models without running them locally. It uses a pay-as-you-go credit system rather than a flat monthly subscription.' },
  ],
});

// ── Emergent (emergent.sh) FAQs — added July 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  emergent: [
    { q: 'Is Emergent (emergent.sh) free to use?', a: 'Yes, with real limits — the free plan gives 10 credits per month, which is enough to test the workflow but not to finish a real project. Most reviewers report needing the $20/month Standard plan (100 credits) for anything beyond a quick prototype.' },
    { q: 'Why does Emergent have so many negative reviews?', a: 'The dominant complaint across Trustpilot and Reddit (r/vibecoding, r/nocode) is the credit-based pricing model — costs can climb quickly mid-project if a build needs many iterations, and several users report spending far more than expected. Some users building larger, well-scoped apps report strongly positive results, particularly at the Pro tier with its 1M-token context window — but budget-conscious or frequent small-iteration use cases are the ones most likely to be frustrated.' },
    { q: 'Emergent vs Lovable vs Bolt — which Should I use?', a: 'Lovable is the cheaper, more predictable entry point for non-developers building a full-stack MVP with Supabase built in. Bolt is more developer-oriented for rapid frontend prototyping. Emergent covers similar full-stack ground to Lovable but is reported as more credit-hungry per action — better suited to well-scoped, higher-budget builds than frequent small tweaks.' },
    { q: 'Does Emergent have an affiliate program?', a: 'Yes — Emergent runs its own affiliate program at partners.emergent.sh (20% recurring commission for 6 months), separate from any third-party network.' },
    { q: 'What is the 1M-token context window on Emergent Pro actually useful for?', a: 'It lets the AI keep a much larger amount of your project — code, prior instructions, and context — "in view" at once, which matters most on complex, multi-step builds where losing earlier context causes the AI to contradict or break its own earlier work. For small, simple apps it makes little practical difference; it becomes valuable as project complexity grows.' },
  ],
});

// ── Nano Banana Pro (Google Gemini 3 Pro Image) FAQs — added July 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  'nano-banana-pro': [
    { q: 'Is Nano Banana Pro free to use?', a: 'Yes, on a limited basis — the Gemini app free tier gives roughly 2–3 images per day at lower resolution with a visible Gemini watermark. Removing the watermark and unlocking native 4K output requires Google AI Pro at $19.99/month or higher.' },
    { q: "What's the difference between Nano Banana 2 and Nano Banana Pro?", a: 'Nano Banana 2 (Gemini 3.1 Flash Image) is the faster, cheaper option built for high-volume everyday edits and near-Pro quality. Nano Banana Pro (Gemini 3 Pro Image) is a slower "thinking" model that reasons through composition, lighting, and spatial logic first — it wins on complex multi-element scenes, dense typography, and native 4K output.' },
    { q: 'Is Nano Banana Pro better than Midjourney for realistic photos?', a: 'For text accuracy, editing control, and photorealistic commercial work, yes — independent benchmarks put its text rendering at 94–96% versus roughly 71% for Midjourney V7. For stylised, cinematic, or artistically distinctive imagery, Midjourney still produces more visually striking default output.' },
    { q: 'Can I use Nano Banana Pro for commercial work?', a: 'Yes, images generated on paid Google AI plans can be used commercially, and paid-tier outputs drop the visible watermark (a SynthID digital watermark remains embedded regardless of tier for AI-content transparency).' },
    { q: 'Does Nano Banana Pro work in India, and is it free there?', a: 'Yes — the free tier is accessible through the Gemini app with no card required, and paid Google AI plans bill in USD-equivalent INR through Google One/Play Store, accepting UPI and Indian cards. No India-specific discounted pricing has been confirmed as of this review.' },
  ],
});


// ── Phase 1 Step B (Sep 2026): FAQs for the five new affiliate tool pages ──
Object.assign(TOOL_FAQS, {
  transkriptor: [
    { q: 'Is Transkriptor free?', a: "Transkriptor has a free tier, but it is a limited trial rather than a permanently usable plan — you get a restricted number of transcription minutes plus access to the web editor and basic export. It is enough to test accuracy on your own audio before paying. Paid plans start at $9.99/month for the Lite tier with 5 hours of transcription per month." },
    { q: 'How accurate is Transkriptor?', a: "Accuracy depends heavily on the recording. Clear, single-speaker English audio is the best case and reviewers consistently rate it highly there. Accuracy drops on overlapping speakers, heavy background noise and strong regional accents, where manual correction is needed. Transkriptor supports domain vocabulary for medical, legal and IT terminology, which narrows the gap on technical recordings with clean audio. For less widely spoken languages, test a sample before committing to a plan." },
    { q: 'How many languages does Transkriptor support?', a: "Transkriptor supports 100+ languages for transcription, with translation available on paid tiers. That breadth is its clearest advantage over English-first competitors. Quality is not uniform across all 100+ — major languages perform best, so run a sample file in your target language before subscribing." },
    { q: 'Can Transkriptor record Zoom and Teams meetings?', a: "Yes. Transkriptor can join and record meetings on Zoom, Microsoft Teams and Google Meet, then transcribe them alongside uploaded audio and video files. This is what separates it from upload-only transcription tools — one subscription covers both live meetings and your existing file backlog." },
    { q: 'Transkriptor vs pay-per-hour transcription — which is cheaper?', a: "It depends entirely on how consistent your volume is. Transkriptor charges a fixed monthly subscription with an hour cap, so a heavy month and a light month cost the same and unused hours do not roll over. If you transcribe a steady amount each month, the subscription is good value — the Pro tier works out at roughly $0.50 per hour at full usage. If your volume swings wildly, a pay-per-hour service will usually cost less." },
  ],
  wegic: [
    { q: 'Is Wegic free?', a: "Wegic gives new accounts a batch of starter credits, and there is a $2.99 one-time trial that includes one full website generation. Neither is a permanently free plan: credits are consumed by generations and edits, free-tier sites keep the Wegic badge, and published sites go offline without a paid subscription. Treat the free credits as evaluation, not as a long-term hosting option." },
    { q: 'How does Wegic actually work?', a: "Instead of opening a blank editor, you describe your project in a chat. Wegic asks follow-up questions about the business, style, colours and requirements, then generates a responsive multi-page draft. From there you keep refining by conversation rather than by dragging elements. A first full draft typically takes around a minute." },
    { q: 'Can I export my site from Wegic?', a: "Yes — Wegic supports code download, which is unusual in this category. Most AI website builders keep you on their platform; being able to export the underlying code means you can migrate elsewhere if you outgrow it. Code export sits on the paid tiers." },
    { q: 'What is the catch with Wegic credits?', a: "Two things. Credits are consumed even when an AI edit fails or produces something you reject, which is the single most documented complaint from users. And credits do not roll over between months. Budget by how often you expect to generate and revise, not by the headline monthly price — the working cost can be meaningfully higher than the sticker price suggests." },
    { q: 'Wegic vs Lovable — which Should I use?', a: "They solve different problems. Wegic builds marketing sites, portfolios and landing pages through conversation, with no code required and no expectation that you will read the output. Lovable builds functional full-stack web applications with a database and authentication. If you need pages, use Wegic. If you need an app with logic and user accounts, use Lovable." },
  ],
  'creao-ai': [
    { q: 'Is CREAO free?', a: "Yes — CREAO has a free plan with no credit card required, plus small daily bonus credits that accumulate over a month. It is generous enough to build and test a real agent rather than just click through a demo. The cheapest business-usable tier is Pro at $20/month (around $16 billed annually)." },
    { q: 'What can a CREAO agent actually do?', a: "CREAO runs generated code in a sandboxed environment, so agents produce real outputs rather than text descriptions of outputs. Documented uses include scraping a site into a comparison table, analysing a dataset and generating charts, drafting formatted reports, building PDFs and sending results to a connected channel. Agents can be saved and re-run with one click, or scheduled to run automatically." },
    { q: 'How is CREAO different from Make or Zapier?', a: "Make and Zapier connect pre-built app integrations through a visual node editor — mature, reliable, and constrained to what the integrations expose. CREAO writes and runs code from a plain-language description, so it can handle tasks nobody built an integration for. The trade-off is maturity: Make and Zapier are established and dependable, while CREAO is early-stage with a visibly rough edge in places." },
    { q: 'Is CREAO reliable enough for business-critical work?', a: "Not yet, as a default. The public review base is small — roughly a dozen independent reviews across a single platform — so there is little evidence about sustained reliability, uptime or support responsiveness. Reviewers also report that multi-turn conversation handling gets confused on complex prompts. It is a reasonable tool for individual and small-team automation where a failed run is an inconvenience rather than a problem." },
  ],
  flowith: [
    { q: 'Is Flowith free?', a: "Flowith has a free Starter plan, but its credits are a one-time allocation rather than a monthly refill. Once they are spent you need a paid plan to continue. Paid tiers start at $19.90/month for Pro, with Ultimate at $49.90/month and Infinite at $499.90/month. Annual billing reduces the effective monthly rate." },
    { q: 'What is Agent Neo?', a: "Agent Neo is Flowith's autonomous agent. Given a broad instruction it breaks the work into a visible sequence of subtasks, picks tools, creates intermediate nodes on the canvas and adapts its plan as it runs. The advantage over a black-box agent is inspectability — you can see each step and intervene rather than waiting for a final answer. Outputs still need source-checking and human approval." },
    { q: 'Why use a canvas instead of a chat?', a: "In a linear chat, exploring a second approach means losing or burying the first. On Flowith's canvas every prompt and reply is a node you can branch from, so you can run several directions in parallel and compare them side by side. For research and creative work with many possible paths, that structure is a genuine advantage. For a single quick question it is unnecessary overhead." },
    { q: 'Which Flowith plan should I pick?', a: "Pro at $19.90/month is the practical choice for a solo creator or researcher. Ultimate at $49.90/month is worth it if you generate video regularly, because designated top models come off the credit meter and top-up packs become available. Infinite at $499.90/month is a studio and team tier that most individuals and small teams should skip." },
    { q: 'What is the main downside of Flowith?', a: "Credit burn. It is the most consistent criticism across independent reviews: credits go faster than expected, video generation in particular drains them, and the free starter credits do not renew. The second issue is the learning curve — the canvas is powerful but not self-explanatory, so budget real time before judging whether it fits your work." },
  ],
  'popai-sheets': [
    { q: 'What is PopAi Sheets?', a: "PopAi Sheets is an AI spreadsheet editor for Excel and Google Sheets, sold as a standalone product separate from the main PopAi workspace. Its focus is extraction: you upload PDFs, receipts or messy CSVs, or describe what you need in plain English, and it produces a structured table you can export to Excel, CSV or PDF. It can also draft a report from the data it extracted." },
    { q: 'Is PopAi Sheets really hallucination-free?', a: "PopAi markets the extraction as \"100% hallucination-free\". That is a vendor claim, not an independently verified result, and no current AI system can guarantee zero errors on arbitrary documents. Treat it as a marketing statement and spot-check extracted figures against the source — particularly for financial data, where a single misread number carries real consequences." },
    { q: 'PopAi Sheets vs Copilot in Excel — which is better?', a: "They are built for different jobs. Microsoft 365 Copilot is the governed, in-suite option: tied to your organisation's identity and admin controls, and strong at general formula help, cleanup and analysis inside Excel. PopAi Sheets is narrower and extraction-first — pulling structured data out of PDFs and messy files. If your bottleneck is documents rather than formulas, that focus is the reason to use it." },
    { q: 'Does PopAi Sheets work with Google Sheets?', a: "Yes — it covers both Excel and Google Sheets rather than committing to one, and exports to Excel, CSV and PDF formats. That makes it workable for teams split across both environments, which several native assistants are not." },
  ],
});

// ── Phase 1 Step B (Sep 2026): keywords for the five new tool pages ────────
Object.assign(TOOL_KEYWORDS, {
  transkriptor: ['transkriptor review', 'transkriptor pricing', 'ai transcription software', 'transcribe audio to text', 'meeting transcription tool'],
  wegic: ['wegic review', 'wegic ai website builder', 'ai website builder', 'chat to build website', 'wegic pricing'],
  'creao-ai': ['creao ai review', 'no-code ai agent builder', 'creao pricing', 'ai workflow automation', 'build ai agents without code'],
  flowith: ['flowith review', 'flowith pricing', 'agent neo', 'ai agent workspace', 'ai canvas tool'],
  'popai-sheets': ['popai sheets review', 'ai spreadsheet tool', 'pdf to excel ai', 'ai data extraction', 'ai for google sheets'],
});

// ── Presentation Intelligence (Pi) — added Sep 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  'presentation-intelligence': [
    { q: 'Is Presentation Intelligence (Pi) free?', a: "Yes, to try. Pi's pricing page lists a Free plan with a 400-point welcome bonus, up to 10 cards per prompt and 100 MB of storage, and more points can be earned by inviting friends. The same page says export requires a membership, so plan on a paid plan if you need to download decks." },
    { q: 'How much does Pi cost?', a: "Pi's pricing page lists Free, Pro ($168/year, about $14/month, or $240/year paid monthly), Max ($336/year) and Studio ($888/year). Pro includes 12,000 credits a month and up to 50 cards per prompt. There is no publicly listed team or enterprise tier." },
    { q: 'What can I upload to Pi to build a deck?', a: "Pi accepts a plain text prompt, PDFs, Word documents, PowerPoint files, webpage URLs and images as source material, then produces a complete deck with structure, copy, layout and matched imagery already in place. Very large PDFs (400+ pages) and some image uploads have been reported to fail, so split oversized files before uploading." },
    { q: 'Is Pi better than Gamma?', a: "Both generate a designed deck from a prompt. Pi accepts the widest range of source files (PDF, Word, PowerPoint, webpages and images), while Gamma has a far larger independent review base. Pi's Pro plan is $168/year (about $14/month), and Pi's pricing page says free-plan export requires a membership. Treat Pi as an alternative worth testing for document-to-deck work rather than a like-for-like replacement." },
    { q: 'Is Pi (Presentation Intelligence) a trustworthy pick given the limited reviews?', a: "Treat it as an early-stage bet rather than an established default. There are no G2 reviews for Pi, and the Trustpilot listing under \"PI\" belongs to a different product (the pi.ai chatbot), not this tool — so there isn't yet an independent review base to verify vendor claims against. The free plan is genuinely usable for testing output quality before committing money, which is the lowest-risk way to judge it yourself." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  'presentation-intelligence': ['presentation intelligence review', 'pi ai presentation', 'pi.inc pricing', 'ai presentation generator', 'best gamma alternative'],
});

// ── AgentTeams — added Dec 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  'agent-teams': [
    { q: "Is AgentTeams free?", a: "Yes, to start. Independent listings checked in December 2026 show a Free plan with 1,000 credits a month, 2 user accounts and no card required. The Free plan runs one task at a time, so it suits a pilot on one workflow rather than a busy team. Paid plans start at $29 a month." },
    { q: "How much does AgentTeams cost?", a: "Pricing is credit-based. Listings show Free (1,000 credits a month), Starter from $29 a month (3,000 credits) and Business at $199 a month (25,000 credits), with about 20% off yearly billing. Enterprise is custom. AgentTeams has also shown older per-agent pricing, so confirm current terms on its site before you pay." },
    { q: "Does AgentTeams charge per agent?", a: "No, according to current listings. You can create as many agents as you like and pay for the credits their tasks use. Agents pause when credits run out unless automatic upgrades are switched on, so watch usage during the first weeks." },
    { q: "How does AgentTeams keep agents under control?", a: "Each agent follows directives you write, and you can set approval gates per action. Risky steps such as a refund or a customer-facing reply can wait in an approval queue until a person signs off. Every action is recorded in an activity feed with an audit trail." },
    { q: "Is AgentTeams a good replacement for Intercom Fin or Zendesk AI?", a: "Not directly. Fin and Zendesk AI are dedicated support tools built to resolve conversations in their own help desks. AgentTeams is a general agent platform that works inside tools you already run, including Help Scout, Zendesk and Intercom. It suits small teams that want drafting and triage with approvals, and there is no published resolution rate to compare." },
    { q: "Is AgentTeams the same as the Agent Teams AI desktop app?", a: "No. The Agent Teams AI app is an open-source desktop tool for orchestrating coding agents, and Claude Code has its own agent-teams feature. AgentTeams at agentteams.com is a separate commercial platform for business agents that work inside Slack, Gmail and help desks." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  'agent-teams': ['agentteams review', 'agentteams pricing', 'ai employees platform', 'hire ai agents', 'ai agents for slack and gmail'],
});

// ── Alf Website Studio + Jetpack AI Assistant — added Sep 2026 (Spaceship + Automattic) ──
Object.assign(TOOL_FAQS, {
  'alf-website-studio': [
    { q: 'Is Alf Website Studio free?', a: "Alf Website Studio has a 30-day free trial with full access to chat-based generation and the visual editor. After the trial it is $5/month, which includes fully managed hosting, domain connection and a free SSL certificate — you are not paying for hosting separately." },
    { q: 'Can I use Alf Website Studio with a domain from another registrar?', a: "Yes, but external domains need to be pointed to Spaceship's nameservers before the SSL certificate and full functionality will work. If your domain is already registered with Spaceship, this step is automatic." },
    { q: 'Can I export my site or move it to another host?', a: "No — unlike Wegic, Alf Website Studio does not offer code export. It is built to run on Spaceship's own managed hosting, so there is no migration path if you decide to move to a different host later." },
    { q: 'Can I sell products on a site built with Alf?', a: "In a limited way. Spaceship's May 2026 update added e-commerce: you connect a Stripe account and create products with payment links, and its August 2026 notes say product displays update without republishing. It is a lighter model than a full store platform, so check Stripe fees and your catalogue size before relying on it." },
    { q: 'Alf Website Studio vs Wegic — which Should I use?', a: "Both build a site through conversation with an AI, but they differ on lock-in. Wegic supports code export, so you can migrate elsewhere later. Alf Website Studio has no export path and only runs on Spaceship's hosting, but bundles hosting, domain connection and SSL into one $5/month price with no separate hosting decision to make. If you already use Spaceship for domains and want the simplest possible setup, Alf is the more convenient pick; if you want to keep an exit option, Wegic is the safer one." },
  ],
  'jetpack-ai-assistant': [
    { q: 'Is Jetpack AI Assistant free?', a: "There is a free tier with every feature unlocked for a fixed allowance of 20 requests total — it is not a recurring monthly quota, so it runs out for anyone posting regularly. After that, AI Assistant is $4.95/month billed yearly (around $9.95/month month-to-month) for unlimited requests." },
    { q: 'Do I need the paid version if I already pay for Jetpack?', a: "Not necessarily. AI Assistant is included at no extra cost inside Jetpack's Security, Growth and Complete bundles. If you are only on a free or single-product Jetpack plan, AI Assistant is billed separately." },
    { q: 'What can Jetpack AI Assistant actually do?', a: "It generates posts, product descriptions, titles and summaries from a prompt inside the WordPress block editor, adjusts the tone of existing text, corrects spelling and grammar, and translates content into more than a dozen languages — all without leaving the page you are editing." },
    { q: 'Does Jetpack AI Assistant work outside WordPress?', a: "No. It is a WordPress block-editor feature that requires the Jetpack plugin (and its connection to a WordPress.com account) to be active. It is not a standalone app, so it only makes sense if your site already runs on WordPress or WordPress.com." },
    { q: 'How does Jetpack AI Assistant compare to Grammarly or Rytr?', a: "It is narrower by design — an in-editor convenience rather than a dedicated writing suite. Grammarly works across 500+ apps and goes deeper on grammar and tone; Rytr is a dedicated content generator with more templates. Jetpack AI Assistant's advantage is that it never requires leaving the WordPress editor, which matters most if nearly all of your writing already happens there." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  'alf-website-studio': ['alf website studio review', 'alf website builder', 'spaceship ai website builder', 'chat to build website', 'alf pricing'],
  'jetpack-ai-assistant': ['jetpack ai assistant review', 'wordpress ai writing tool', 'jetpack ai pricing', 'ai content generator wordpress', 'wordpress editor ai'],
});

// ── AiPPT.com (Megadreams) — added Sep 2026 ──
Object.assign(TOOL_FAQS, {
  aippt: [
    { q: 'Is AiPPT.com free?', a: "There is a free plan, but it is a one-time allocation rather than a recurring monthly amount: 140 AI credits total, capped at 10 slides per deck, using AiPPT's base generation model. Once those credits are spent you either wait (there is no stated refresh) or upgrade to Plus or Pro for a monthly credit refill and higher slide limits." },
    { q: 'How much does AiPPT.com cost?', a: "AiPPT.com has three tiers: Free (140 one-time credits), Plus (600 credits/month, 20 slides per deck), and Pro (1,200 credits/month, 50 slides per deck, access to state-of-the-art generation models). Published dollar prices for Plus and Pro vary noticeably across third-party listing sites and were not independently confirmed on the live pricing page at review time, so treat any figure you see — including ours — as approximate and check the current price at checkout. A one-time Lifetime plan is also offered as an alternative to a recurring subscription." },
    { q: 'What Can I use to generate a deck in AiPPT.com?', a: "AiPPT.com accepts a text prompt, an uploaded Word or PDF document, a pasted outline, Markdown or a mind map, or a webpage URL as source material, then builds a complete deck with structure, copy and layout in place. It also ships standalone one-off tools for converting JPG, PNG, PDF or Excel files into a PPT, and for exporting a PPT back out to PDF, JPG or PNG." },
    { q: 'What are AiPPT.com\'s different generation modes?', a: "AiPPT.com offers three ways to build a deck: a fast one-shot \"Classic\" generator for a complete deck in one pass, an agent-driven \"Flow\" mode that adapts the deck's structure as it works, and a \"Visual\" mode weighted toward image-heavy, design-forward slides. Which mode fits best depends on whether you want speed, adaptability, or visual polish as the priority." },
    { q: 'Is AiPPT.com trustworthy given the limited independent reviews?', a: "Treat it as an early-stage evaluation rather than an established default. There is no meaningful G2 review base for AiPPT.com as of this write-up, and third-party pricing listings disagree with each other on exact dollar figures — a sign the published pricing page may vary by region or has changed since those listings were last updated. The free plan is a reasonable, no-card-required way to judge output quality yourself before committing to a paid tier." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  aippt: ['aippt review', 'aippt.com pricing', 'ai presentation generator', 'ai ppt maker', 'megadreams aippt', 'document to slides ai'],
});

// ── Renderforest — added Sep 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  renderforest: [
    { q: 'Is Renderforest free?', a: "There is a free plan, and it is a real evaluation tier rather than a locked preview: 300MB of storage, unlimited 360p video exports, and up to 1-minute videos, plus a downloadable logo PNG. Every free export — video or logo — carries a watermark, and the logo download is capped at low resolution for non-commercial use. Removing the watermark and unlocking HD exports requires a paid Lite plan or above." },
    { q: 'How much does Renderforest cost?', a: "Independent listings disagree on exact figures: GetApp lists Lite at $13.09/month, Amateur at $19.64/month and Pro at $39.29/month, while G2's listing shows Lite at $9/month and Pro at $19/month. Neither was confirmed against Renderforest's own live pricing page at review time, so treat any published dollar figure — including ours — as approximate and check the current price at checkout. A pay-per-export option also exists as an alternative to a monthly subscription for anyone who only needs one HD video or logo." },
    { q: 'What can I actually build with Renderforest?', a: "Renderforest bundles four tools into one account: an AI video maker for intros, explainers, slideshows, presentations and music visualisations; an AI logo maker that generates concepts from a business brief; a mockup generator for apparel, product and print assets; and a no-code website builder. Most competitors in this comparison set cover only one of these categories." },
    { q: 'Is Renderforest good for making a logo, or just video?', a: "Both, but the logo maker is the smaller half of the product. It describes your business and preferred style, generates a set of concepts, and lets you customise typography, colour and icon placement — with a low-resolution PNG download free for non-commercial use. Dedicated logo-only tools with a larger template range, such as Looka or Canva AI, generally produce more polished results if a logo is the only thing you need." },
    { q: 'Is Renderforest trustworthy given the mixed pricing information online?', a: "The product itself has a solid independent review base — 4.8/5 on Capterra across 407 reviews, with 97% positive sentiment and users specifically praising speed and ease of use. The inconsistency is in third-party pricing listings, not in review sentiment: GetApp and G2 show materially different monthly prices for the same tiers, which several Capterra reviewers also flag as a confusing part of evaluating the product. Verify the current price directly on Renderforest's pricing page before subscribing." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  renderforest: ['renderforest review', 'renderforest pricing', 'renderforest free plan', 'ai logo and video maker', 'renderforest alternatives'],
});

// ── PixVerse — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  pixverse: [
    { q: 'Is PixVerse free?', a: 'Yes. The free plan gives 60 starting credits plus 30 credits that refresh every day. Free videos are watermarked, capped at 540p and limited to PixVerse\'s own models. Daily credits expire at the end of the day if unused.' },
    { q: 'How much does PixVerse cost?', a: 'Standard is $10/month, or $8/month billed yearly, for 1,200 credits every 30 days, 720p output and no watermark. Pro is $30/month, or $24/month billed yearly, for 6,000 credits, up to 4K and access to third-party video models. Premium and Ultra add 15,000 and 25,000 credits. Credit packs start at $5 for 500 credits.' },
    { q: 'Can I use PixVerse videos commercially?', a: 'Paid plans remove the watermark, which most commercial use needs. Read PixVerse\'s terms of service for the current licensing rules before using clips in paid ads or client work.' },
    { q: 'Does PixVerse offer refunds?', a: 'Only in narrow cases. PixVerse says it does not refund because of dissatisfaction with generated results, and credit packs are non-refundable. An unused subscription that is still within its validity period can be refunded in full. Use the free daily credits to judge quality before paying.' },
    { q: 'What is PixVerse best for?', a: 'Short, stylized clips: social hooks, B-roll, product teasers and effect-driven Reels or Shorts. It is a weaker fit for long, cinematic scenes with complex physics.' },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  pixverse: ['pixverse review', 'pixverse pricing', 'pixverse free plan', 'pixverse v6', 'pixverse alternatives', 'ai short video generator'],
});

// ── YouCam Online Editor — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  youcam: [
    { q: 'Is YouCam Online Editor free?', a: 'You can start free. YouCam says new users get 5 free credits and no credit card is needed. Advanced tools run on credits, which you buy individually or through a membership, so check the official pricing page for current plans before you pay.' },
    { q: 'How much does YouCam Online Editor cost?', a: 'No price is quoted here, because we could not confirm a current official plan table and third-party listings disagree with each other. YouCam uses credits that you can buy individually or through a membership. Check the official pricing page for the current figures.' },
    { q: 'What can YouCam Online Editor do?', a: 'It is a browser-based AI photo editor with no download. Its photo tools include a Photo Enhancer that upscales to 4K and handles up to 50 photos at once, an Object Remover, background removal and change, Photo Repair for old photos, Face Retouch, Face Reshape, AI Lighting, Colorize, an Image Extender and an AI Headshot Generator. It also has video tools and an AI agent for editing by chat.' },
    { q: 'Is it safe to upload my photos to YouCam?', a: 'YouCam says it does not train on your images without consent and deletes files after a short period. That is the vendor\'s own statement and we have not tested it, so read the privacy policy before uploading sensitive photos.' },
    { q: 'Is YouCam good for LinkedIn headshots?', a: 'YouCam lists an AI Headshot Generator among its tools. We have not found enough independent evidence on its headshot quality to rank it against dedicated headshot tools, so treat it as an option to try with the free credits rather than a proven pick.' },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  youcam: ['youcam online editor review', 'youcam online editor pricing', 'youcam free credits', 'youcam photo enhancer', 'ai photo editor online', 'ai photo upscaler'],
});

// ── Spaceship + BigRock — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  spaceship: [
    { q: "How much does a .com cost at Spaceship?", a: "Spaceship's domains page lists .com at $8.88 for the first year (list price $9.66), $9.98 to renew and $9.48 to transfer, with a $0.20 ICANN fee added each year. We checked those figures in October 2026 and promotions change, so confirm the total at checkout. A price tracker that includes the ICANN fee lists $9.08 to register and $10.18 to renew." },
    { q: "Is domain privacy free at Spaceship?", a: "Yes, on eligible registrations and transfers. Spaceship says the privacy service is provided by Withheld for Privacy and that terms apply, so check that your extension is eligible." },
    { q: "Does Spaceship refund domain purchases?", a: "Generally not. Its refund policy says new registrations may be refunded at its discretion if you cancel for a valid reason within 5 days (120 hours), where the registry allows. Promotional purchases are not eligible, and renewals of .ai, .ca, .eu and .gg cannot be cancelled. Read the policy before you buy." },
    { q: "Does Spaceship offer business email?", a: "Yes, through Spacemail. The page lists Pro at $18.88 for two years (one mailbox, 5 GB), Business at $28.68 (three mailboxes, 10 GB) and Advanced at $44.69 (five mailboxes, 15 GB), each with a 30-day free trial. One subscription covers one domain and cannot be used with subdomains." },
    { q: "Is Spaceship the same company as Namecheap?", a: "Not exactly. A third-party review says Spaceship is its own ICANN-accredited registrar that sits in the same corporate group as Namecheap. We have not confirmed that with Spaceship, so check the company pages if the ownership matters to you." },
  ],
  bigrock: [
    { q: "Is a BigRock domain really ₹1?", a: "For the first year only, and only on a longer term. BigRock's .com and .in pages say the ₹1 price needs a three-year registration. On .com, years two and three cost ₹1,405 each, ₹2,811 in total. On .in, they cost ₹899 each, ₹1,799 in total. The offer is described as limited-time." },
    { q: "How much does BigRock charge to renew a domain?", a: "On the three-year offers, ₹1,405 a year for .com and ₹899 a year for .in. BigRock's .com page shows ₹1,479 as the standard renewal price. Figures differ slightly between pages, so check the total at checkout." },
    { q: "Does BigRock include WHOIS privacy?", a: "Not free on the pages we checked. Domain Protect+ is a separate add-on, and BigRock says that without it your contact details appear in WHOIS. The price was not shown, so check it before you buy." },
    { q: "Does BigRock offer refunds?", a: "Its 30-day money-back guarantee covers shared, reseller, self-managed VPS and business hosting, and excludes 1-month purchases and other products. Domains are not listed, so ask support about a domain refund before you pay." },
    { q: "What does BigRock sell besides domains?", a: "Shared, WordPress, reseller and VPS hosting, dedicated servers, Titan business email, Google Workspace, SSL certificates, a website builder and design and SEO services. Shared hosting starts at ₹69 a month with a free Let's Encrypt SSL certificate and daily backups." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  spaceship: ["spaceship review", "spaceship domain registrar review", "spaceship .com renewal price", "spaceship domain privacy", "spaceship spacemail pricing", "spaceship vs namecheap"],
  bigrock: ["bigrock review", "bigrock domain ₹1 offer", "bigrock renewal price", "bigrock hosting india", "bigrock domain privacy", "cheap domain registrar india"],
});

//  SITE123 + Network Solutions + Perplexity Comet  added Oct 2026, mirrors prerender.mjs TOOL_FAQS
Object.assign(TOOL_FAQS, {
  site123: [
    { q: "Is SITE123 free?", a: "Yes. SITE123's pricing page lists a Free plan at $0 with 250 MB of storage and 250 MB of bandwidth on a SITE123 subdomain, and says every site is free to use indefinitely. A custom domain and more advanced features need a paid plan." },
    { q: "How much does SITE123 cost?", a: "It depends on the plan and the term. One May 2026 reading of the pricing page shows the Basic plan from about $10.80 a month, while a third-party review lists Basic from $19 a month on a 3-month term to $5 on a 120-month term. Prices differ between sources, so confirm the total at checkout." },
    { q: "Does SITE123 have a money-back guarantee?", a: "Yes. The pricing page says all Premium plans carry a 14-day money-back guarantee. Read the terms for what it covers before you buy." },
    { q: "Is SITE123 an AI website builder?", a: "No. It is a template-based drag-and-drop builder. If you want a site drafted from a prompt, compare it with an AI builder such as Alf Website Studio or Wegic." },
    { q: "Does SITE123 include a free domain?", a: "Third-party reviews say paid annual plans include a free domain for the first year, and that it is not included on the free plan. Check the plan details at checkout, because terms differ between sources." },
  ],
  "network-solutions": [
    { q: "How much does a .com cost at Network Solutions?", a: "A price tracker read on 26 May 2026 listed a .com at $9.59 for the first year, $32.99 to renew and $10.99 to transfer. Other sources quote different numbers, with renewals between about $29 and $38, so confirm the total at checkout." },
    { q: "Is domain privacy free at Network Solutions?", a: "Not on the sources we checked. Privacy is sold as a paid add-on, and several rivals include it at no charge. Check the add-on price before you buy." },
    { q: "Why is the Network Solutions renewal price so high?", a: "The first-year price is often a promotion, and the renewal goes back to the standard rate. On the tracker figures the renewal is more than three times the first-year price, which is why we suggest budgeting for year two." },
    { q: "What does Network Solutions sell besides domains?", a: "Hosting, website builders, business email and SSL certificates, plus paid domain-protection options." },
    { q: "Is there a cheaper alternative to Network Solutions?", a: "Yes. Spaceship lists a .com renewal near $10 a year with free privacy on eligible domains, and BigRock is the rupee-priced option for India. See our domain renewal price comparison for the dated figures." },
  ],
  "perplexity-comet": [
    { q: "Is Perplexity Comet free?", a: "Yes. Perplexity made the Comet browser free for everyone on 2 October 2025, after launching it in July for Max subscribers. Some features and the Comet Plus add-on are paid." },
    { q: "What is Comet Plus and what does it cost?", a: "Comet Plus is a $5 a month add-on that brings publisher content into the browser. It is included at no extra cost with Perplexity Pro and Max." },
    { q: "Is Comet based on Chromium?", a: "Yes. Reviews describe it as a Chromium-based browser built around an AI assistant that understands the page you are on." },
    { q: "Is Comet safer or riskier than Chrome?", a: "We have not tested that. Because the assistant can act on pages while you are signed in, review what it is allowed to do and avoid using it on sensitive accounts until you are comfortable with its permissions." },
    { q: "How does Comet compare with ChatGPT Atlas and Dia?", a: "See our comparison of the three AI browsers, which covers what each assistant does and what each costs." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  site123: ["site123 review", "site123 pricing", "site123 free plan", "site123 vs wix", "simple website builder for beginners", "non-ai website builder"],
  "network-solutions": ["network solutions review", "network solutions domain renewal price", "network solutions .com price", "network solutions domain privacy", "network solutions alternatives", "cheap domain registrar"],
  "perplexity-comet": ["perplexity comet review", "perplexity comet pricing", "comet browser free", "comet plus", "perplexity comet vs chrome", "ai browser"],
});

// ── Tidio + Soundraw — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  tidio: [
    { q: "Is Tidio free?", a: "Yes. The Free plan costs $0 and includes 50 billable conversations a month, 10 seats and the first 100 Flows visitors a month. Tidio also offers a 7-day trial of paid features with no credit card, after which the account returns to Free unless you upgrade." },
    { q: "How much does Tidio cost?", a: "Starter is $24.17 a month on annual billing and Growth is from $49.17 (both are annual equivalents; a third-party tracker lists $29 and $59 on monthly billing). Plus starts at $300 a month plus usage and Premium is quote-only. Lyro and Flows are priced as add-ons, so confirm the total on tidio.com/pricing." },
    { q: "What is Lyro and does it cost extra?", a: "Lyro is Tidio's AI agent, which answers visitor questions. It is sold as an add-on from $32.50 a month on annual billing, with a 7-day free trial and quotas from 50 to 1,000 conversations. Starter includes 50 one-off Lyro conversations, and the Free plan lists 50 described as lifetime. Overage rates are not published." },
    { q: "What counts as a billable conversation at Tidio?", a: "The pricing page text we checked does not define it. A third-party pricing guide says it is a chat, ticket, email or social conversation that includes a message from a human agent, and that Lyro replies do not count. Confirm the definition in Tidio's help center before you rely on it." },
    { q: "Does Tidio offer refunds?", a: "We could not find a refund policy on Tidio's pricing page. Its help center has a Manage your subscription article, and third-party review sites report complaints about auto-upgrades and annual renewals. Those are customer reports that Tidio has not confirmed, so read the billing terms and track your usage before you commit to a year." },
  ],
  soundraw: [
    { q: "Is Soundraw free?", a: "Soundraw has a Try for free link that leads to the generator, but its pricing page lists only paid plans and describes no free plan or trial. Its terms mention a Free Plan that covers a portion of the service. We could not confirm what it includes, so test the generator before paying." },
    { q: "How much does Soundraw cost?", a: "Soundraw's licensing guide lists Creator at $16.99 a month and Artist plans at $29.99, $35.99 and about $50 a month, all on yearly billing. The Creator plan page shows $19.99 on monthly billing. The pricing page also shows lower figures such as $11.04 for Creator without labeling them, so confirm the checkout total." },
    { q: "Can I monetize YouTube videos with Soundraw music?", a: "Yes. Soundraw says paid plans allow commercial use, including monetizing YouTube and Twitch content. Registering tracks with Content ID is not allowed, and Soundraw says you can dispute a claim by providing your subscription details. Video content you do not own, such as movies or TV, needs a separate sync license." },
    { q: "What happens to my Soundraw tracks if I cancel?", a: "Soundraw says tracks you downloaded and used while subscribed stay usable and can still be monetized. The exceptions are music channels, lo-fi and meditation content and hold music, which must be removed when you unsubscribe. You lose new downloads, and unused credit works only until the renewal date." },
    { q: "Does Soundraw offer refunds?", a: "Rarely. Its terms say paid plans auto-renew and cannot be cancelled mid-term, and a refund is offered only if you cancel within one week of the auto-renewal date and have not downloaded music since. Ending an annual plan early means paying the remaining fees, so stop auto-renewal before the renewal date if you do not want to continue." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  tidio: ["tidio review", "tidio pricing", "tidio free plan", "tidio lyro ai", "tidio live chat", "tidio alternatives"],
  soundraw: ["soundraw review", "soundraw pricing", "soundraw license", "soundraw youtube monetization", "soundraw cancel subscription", "royalty free ai music generator"],
});

// ── vidIQ + AppSumo — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  vidiq: [
    { q: "Is vidIQ free?", a: "Yes. The Free plan costs $0 and includes 150 AI credits a month, niche trends, content ideas, AI Coach tips and the vidIQ MCP connection. A competitor guide says the credits run out quickly once you generate titles or thumbnails, and it lists no standard free trial for paid plans." },
    { q: "How much does vidIQ cost?", a: "vidIQ's plans page lists Boost and Max as billed yearly and cancel-anytime, but the page text we could read showed no prices. Third-party trackers list Boost at about $199 a year and Max at about $39 a month billed yearly, and they disagree on monthly pricing, so check the Monthly and Yearly toggle on vidiq.com/plans." },
    { q: "What are vidIQ AI credits?", a: "AI credits are the monthly allowance for vidIQ's AI features. Free gives 150 a month, Boost 2,000 and Max 6,000. A third-party guide says credits reset monthly and do not roll over, so unused credits are lost." },
    { q: "Does vidIQ refund annual plans?", a: "We could not find a refund policy. A competitor guide says annual plans are paid up front and that cancelling stops the next renewal rather than refunding the remaining months. Confirm the terms at checkout and in vidIQ's terms of service before paying for a year." },
    { q: "Who needs the vidIQ Enterprise plan?", a: "vidIQ's FAQ says Enterprise is for managing more than three channels or giving several team members access. It lists roles and permissions, cross-channel insights and reporting, and priority onboarding and support, and it is priced through sales." },
  ],
  appsumo: [
    { q: "Is AppSumo legit?", a: "AppSumo says it is a marketplace founded in 2010 by Noah Kagan and trusted by more than 1.25 million entrepreneurs; those are its own claims. The main risk is the vendors rather than the marketplace: lifetime access lasts only while the vendor operates and honors the deal." },
    { q: "Does AppSumo have a 60-day refund?", a: "AppSumo advertises a 60-day money-back guarantee. A third-party review says the window is most commonly 60 days but is listed on each deal page, and that some listings, particularly digital downloads, are excluded. Check the Deal Terms section before you buy." },
    { q: "What happens if an AppSumo vendor shuts down?", a: "Inside the refund window you can get a refund. After that, a third-party review says the We Got Your Back guarantee depends on the product tag, your Plus status and timing, with up to 100% in AppSumo credits in the best case and no credit in others. We could not read AppSumo's own terms on this, so check them before relying on it." },
    { q: "What is AppSumo Plus and is it worth it?", a: "A third-party review lists Plus at $12 a month, $99 a year with $100 a year in store credit, and $199 a year for Pro, with 10% off deals and early access. It suggests Plus only for buyers making four or more purchases a year. Confirm current terms on AppSumo." },
    { q: "How do I vet a lifetime deal?", a: "Check the vendor's own website first, read the deal's reviews and Q&A tab, and note whether it is tagged Select, LaunchPad or Radar, since that affects shutdown cover. A third-party review treats fewer than 100 reviews, or a launch in the last 30 days, as more uncertain. Buy only the tier you need now." },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  vidiq: ["vidiq review", "vidiq pricing", "vidiq free plan", "vidiq boost vs max", "vidiq alternatives", "youtube keyword research tool"],
  appsumo: ["appsumo review", "appsumo lifetime deals", "is appsumo legit", "appsumo refund policy", "appsumo plus worth it", "lifetime deal risks"],
});

// ── Notta — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  notta: [
    { q: 'Is Notta free?', a: 'Yes, but the free plan is a demo rather than a working tier. It gives 120 transcription minutes a month and 10 AI summaries a month, caps each recording at three minutes and restricts export. To transcribe a full meeting you need a paid plan. Test accuracy on a short clip of your own audio first.' },
    { q: 'How much does Notta cost?', a: 'Pro is $8.17/month billed annually ($97.99 a year) for 1,800 transcription minutes a month. Business is $16.67/seat/month billed annually ($199.99 a year) with unlimited minutes. Enterprise is custom. Monthly billing costs more: $13.49 for Pro and $27.99 per seat for Business. Real-time translation and bilingual transcription are paid add-ons from about $6/month. Prices vary by region, so confirm on notta.ai/pricing.' },
    { q: 'How many languages does Notta support?', a: 'Notta lists 58 transcription languages. That is narrower than Transkriptor, which supports 100+ languages, so check that your language is covered and test accuracy on your own recording before paying.' },
    { q: 'Does Notta work with Zoom, Google Meet and Teams?', a: 'Yes. Notta describes itself as able to schedule and transcribe Zoom, Google Meet and Microsoft Teams meetings, and it also transcribes uploaded audio and video files.' },
    { q: 'Are there billing complaints about Notta?', a: 'Several Trustpilot reviewers say they were charged for an annual plan after a free trial ended and had trouble getting a refund, while Notta\'s public replies point people to its support email. These are reported experiences that we have not verified. Read the billing terms before starting a trial, set a calendar reminder before it ends, and keep your receipts.' },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  notta: ['notta review', 'notta pricing', 'notta free plan', 'is notta free', 'notta alternatives', 'ai transcription 58 languages'],
});

// ── Readdy, GitMind, Retouch4me, WordToSite, signNow — added Oct 2026, mirrors prerender.mjs TOOL_FAQS ──
Object.assign(TOOL_FAQS, {
  readdy: [
    { q: 'Is Readdy free?', a: 'Yes. Readdy\'s free plan gives 250 credits a month and core website generation. Readdy\'s documentation lists 25 credits per generation or edit, so that is about 10 actions a month. Live publishing with a custom domain needs a paid plan.' },
    { q: 'How much does Readdy cost?', a: 'Starter is $25/month, or $15/month on yearly billing, for 2,500 credits. Pro is $40/month, or $24/month on yearly billing, for 6,000 credits. Agency and Ultimate tiers run from $80 to $1,299 a month. Verify the current plan table on readdy.ai/pricing before you pay.' },
    { q: 'What can Readdy build?', a: 'Websites, mainly marketing and small-business sites. It generates from text, templates, screenshots or a reference URL and adds a visual editor, forms and a backend on paid plans. It is not aimed at apps with user accounts and deep logic.' },
    { q: 'Does Readdy include hosting?', a: 'Paid plans include publishing with hosting and custom domain support, with a limited number of live sites per plan. Extra live sites on Starter and Pro cost $10 a month each.' },
    { q: 'Readdy or Lovable?', a: 'Choose Readdy for a website with a visual editor, forms and lead capture. Choose Lovable when the project needs user accounts or a database. See our four-way comparison with Wegic and CREAO for the credit limits side by side.' },
  ],
  webtwizz: [
    { q: 'Is WebTwizz free?', a: 'Yes, there is a free Starter plan with no card needed. It gives 100 credits to start, then 10 a day up to 50 a month, and publishes one site on a webtwizz.app address with a WebTwizz badge. A custom domain, unlimited sites and code export need Standard at $25 a month, or $21 a month billed yearly.' },
    { q: 'How much does WebTwizz cost?', a: 'Standard is $25 a month, or $21 a month billed yearly, with 1,500 credits a month. Pro is $50 a month, or $42 a month billed yearly, with 4,500 credits. WebTwizz\'s comparison page also lists a 9,000-credit option at $100 a month. Credits drive the real cost, because on paid plans traffic and database use past the plan allowance are paid from credits.' },
    { q: 'What can WebTwizz build?', a: 'Websites and web apps with a built-in database, sign-ins, file uploads and payments through your own Stripe account. It can also build a native iPhone and Android app in the same project. WebTwizz says it only builds new projects and does not import existing ones.' },
    { q: 'How many credits does a WebTwizz build use?', a: 'WebTwizz has no fixed price list, because each charge follows how much AI work a request takes. Its own figures for the last 30 days are 10 to 27 credits for a first build request and usually 1 to 6 for a later change asked in chat, with 90% under 17. WebTwizz says clicking on the page to change text or swap photos costs nothing, while generating a new image with AI uses credits.' },
    { q: 'What happens if my WebTwizz site gets a lot of traffic?', a: 'According to WebTwizz, Standard includes 100 GB of hosting traffic a month and Pro includes 500 GB. Past that, traffic costs 30 credits per GB, capped at 750 credits a month, after which sites pause until the 1st. Database use past the plan allowance is charged in credits at cost, and a database that reaches its storage limit (5 GB on Standard, 20 GB on Pro) turns read-only instead of charging.' },
    { q: 'Is there a WebTwizz discount code?', a: 'Yes. According to WebTwizz, arriving through the AI Nexus link applies AINEXUS20 automatically at checkout, and you can also type it in yourself. It gives 20% off the first three months of a monthly plan, or off the first payment of a yearly plan. AI Nexus earns a commission if you subscribe through our link or code.' },
    { q: 'WebTwizz or Lovable?', a: 'Both generate apps from prompts with a database, sign-ins and Stripe payments. WebTwizz adds a visual editor and native phone apps. According to WebTwizz\'s own comparison, Lovable is more chat-first, lists more payment connectors and offers two-way Git sync on its free plan. Choose WebTwizz for click-to-edit design or a phone app, and Lovable for a chat-first workflow.' },
  ],
  gitmind: [
    { q: 'Is GitMind free?', a: 'Yes. The free Basic plan allows up to 10 mind maps or whiteboards with no watermark and regular-format export. Paid plans lift the map limit and add HD export and priority support.' },
    { q: 'How much does GitMind cost?', a: 'Monthly billing is $9 a month and annual billing is $4.08 a month, billed annually, according to GitMind\'s pricing page. GitMind says no lifetime plan is offered. Confirm current prices at checkout.' },
    { q: 'Can GitMind create a mind map with AI?', a: 'Yes. It can generate a mind map from text, a file or a link. AI features use credits, and the pricing page does not list the allowance, so test it on the free plan.' },
    { q: 'Can several people edit a GitMind map at once?', a: 'Yes. GitMind supports real-time collaboration and commenting, though reviewers mention occasional lag during collaboration sessions.' },
    { q: 'What can I export from GitMind?', a: 'Maps export to PNG, PDF or text. The free plan offers regular-format export and paid plans add HD export.' },
  ],
  retouch4me: [
    { q: 'Is Retouch4me free?', a: 'Some tools are free, including Apex, Panel for Photoshop and Arams. Most plug-ins are paid, with demos available for many of them. Trial terms are not stated on the store page.' },
    { q: 'How much does Retouch4me cost?', a: 'Store prices are mostly $145 per plug-in, with Dodge & Burn and Clean Backdrop at $179. Fstoppers (April 2025) reports perpetual licences with free updates. Prices change, so verify on the store before buying.' },
    { q: 'Does Retouch4me work in Lightroom?', a: 'The store page we checked tags most plug-ins for Photoshop. Retouch4me\'s own site also lists other host apps, so confirm that the product you want supports your host app before buying.' },
    { q: 'Is Retouch4me an AI headshot generator?', a: 'No. It retouches photos you have already taken, so it suits photographers rather than people who want a headshot made from selfies.' },
    { q: 'Retouch4me or YouCam?', a: 'Retouch4me is for photographers who retouch in Photoshop and want per-plug-in control. YouCam Online Editor is a browser tool for quick fixes on a credit system.' },
  ],
  wordtosite: [
    { q: 'Is WordToSite free?', a: 'Yes, but the free plan is a trial. It gives one live site that expires after seven days, access to all 200 designs and a live preview URL, with a WordToSite badge in the footer.' },
    { q: 'How much does WordToSite cost?', a: 'Single Site is $12/month, Pro is $49/month for five live sites, and Business is $99/month for twenty, all billed monthly. Extra live sites are billed per day. Verify on wordtosite.com/pricing before you pay.' },
    { q: 'Is WordToSite an AI website builder?', a: 'Yes. It generates AI-written text and AI-generated images on ready-made designs and publishes WordPress sites, with a focus on agencies and freelancers.' },
    { q: 'Who is WordToSite for?', a: 'Web studios, agencies and freelancers who need to show prospective clients a finished-looking WordPress site quickly. It is a narrower fit for someone maintaining one personal site.' },
    { q: 'Are there independent reviews of WordToSite?', a: 'We could not find independent reviews, so this page relies on WordToSite\'s own pricing and product pages. Test the free plan before you commit.' },
  ],
  signnow: [
    { q: 'Is signNow free?', a: 'No permanent free plan. signNow offers a 7-day free trial, and independent listings say the trial leaves out some features, so check what it includes before relying on it.' },
    { q: 'How much does signNow cost?', a: 'Independent sources show roughly $8 to $50 a month depending on plan, and they disagree, so we do not quote a price. Check the official pricing page and whether prices are per user.' },
    { q: 'Is signNow an AI tool?', a: 'No. It is an e-signature service. It handles signing, not clause review, so pair it with a contract-analysis tool or a lawyer for the review step.' },
    { q: 'Does signNow review contracts?', a: 'No. It places signature fields, sends the document and keeps a record of who signed and when. Finish your review and negotiation before the document goes out for signature.' },
    { q: 'Who is signNow for?', a: 'Freelancers and small businesses that send contracts for signature regularly. If you sign once or twice a year, a free signing option may be enough.' },
  ],
});
Object.assign(TOOL_KEYWORDS, {
  readdy: ['readdy review', 'readdy pricing', 'readdy free plan', 'readdy ai website builder', 'readdy alternatives', 'no-code ai website builder'],
  webtwizz: ['webtwizz review', 'webtwizz pricing', 'webtwizz discount code', 'webtwizz vs lovable', 'webtwizz alternatives', 'ai app builder with stripe payments'],
  gitmind: ['gitmind review', 'gitmind pricing', 'gitmind free plan', 'gitmind ai mind map', 'gitmind alternatives', 'ai mind map generator'],
  retouch4me: ['retouch4me review', 'retouch4me pricing', 'retouch4me plugins', 'retouch4me free', 'ai skin retouching photoshop', 'retouch4me alternatives'],
  wordtosite: ['wordtosite review', 'wordtosite pricing', 'wordtosite free plan', 'ai wordpress site builder', 'wordtosite alternatives', 'ai website builder for agencies'],
  signnow: ['signnow review', 'signnow pricing', 'signnow free trial', 'is signnow free', 'signnow alternatives', 'esignature for freelancers'],
});

Object.assign(TOOL_FAQS, {
  'domain-com': [
    { q: 'How much does a Domain.com .com cost?', a: 'Existing 2026 price research lists $5.00 for the first year, $22.99 to renew and $10.99 to transfer. Those are dated figures, not a price guarantee. Confirm the current registration, renewal and add-on totals at checkout.' },
    { q: 'Is Domain.com good for a long-term domain?', a: 'It can work, but compare the renewal price before registering. The dated comparison used for this review lists a much higher renewal than the first-year promotion, so Spaceship may be better value for a domain you plan to keep for years.' },
    { q: 'What does Domain.com sell besides domains?', a: 'Domain.com also offers hosting, email, SSL certificates and website-building products. Product bundles and add-on prices can change, so check each line item in the current checkout.' },
    { q: 'Does Domain.com include SSL?', a: 'SSL certificates are available as a product, but whether HTTPS is included depends on the hosting or website plan you choose. Check the exact plan rather than assuming every domain purchase includes a certificate.' },
    { q: 'Is Domain.com better than Spaceship?', a: 'Domain.com may suit a short project where the first-year promotion matters most. Spaceship is the stronger long-term comparison on the dated figures because its .com renewal is lower and eligible domain privacy is free. Confirm current prices before deciding.' },
  ],
  ssls: [
    { q: 'What does SSLs.com sell?', a: 'SSLs.com sells TLS/SSL certificates including domain validation, organization validation and extended validation products. Its catalog includes single-domain, wildcard and multi-domain certificates.' },
    { q: 'How much does SSLs.com cost?', a: 'The official catalog showed examples including Standard SSL at $3.75/year, Standard Wildcard SSL at $38.53/year and EV SSL at $39.75/year. These figures can change, and renewal, validation and product terms vary, so check the current cart.' },
    { q: 'Do I need to buy an SSL certificate separately?', a: 'Often no. Many hosting providers and website builders include basic HTTPS. Buy a separate certificate only when your host does not provide the coverage you need or you require wildcard, multi-domain or organization validation.' },
    { q: 'What is the difference between DV, OV and EV SSL?', a: 'Domain Validation checks control of the domain. Organization Validation adds a business identity check. Extended Validation performs a deeper company verification. All use strong encryption; the main difference is the identity evidence shown during issuance.' },
    { q: 'Does SSLs.com support wildcard certificates?', a: 'Yes. SSLs.com lists wildcard certificates that cover a domain and its subdomains. Check the exact hostname coverage and renewal terms before buying.' },
  ],
  'wordpress-com': [
    { q: 'Is WordPress.com free?', a: 'Yes. WordPress.com has a free plan with platform limits. Paid Personal, Premium, Business and Commerce plans add features such as a custom domain, premium themes, plugins, analytics, backups and store tools depending on the tier.' },
    { q: 'Does WordPress.com include hosting and SSL?', a: 'Yes. WordPress.com is managed hosting, and its plan pages describe security and SSL as part of the platform. Confirm the exact plan features and any regional limitations before subscribing.' },
    { q: 'Can I install plugins on WordPress.com?', a: 'The current pricing page lists plugin installation on eligible paid plans, including Business and Commerce. The free and lower plans have more limited feature access, so check the current plan comparison if plugins are essential.' },
    { q: 'What is Pressable?', a: 'Pressable is Automattic\'s managed WordPress hosting service for sites that need more resource, support and operational features than a basic hosted site. Its Signature 1 plan is listed at $250 per year for one install, up to 30K visits and 20GB storage.' },
    { q: 'Should I choose WordPress.com or Pressable?', a: 'Choose WordPress.com for a simple blog, business site or store with an approachable free and paid plan ladder. Compare Pressable when you need higher-resource managed hosting, migrations, backups, support or a more predictable traffic-oriented hosting tier.' },
  ],
});
Object.assign(TOOL_COMPARISONS, {
  'domain-com': [{ tool: 'Spaceship', summary: 'Domain.com has the lower dated first-year .com promotion, while Spaceship has the lower dated renewal and free privacy on eligible domains.', slug: 'spaceship' }],
  ssls: [{ tool: 'Spaceship', summary: 'Spaceship bundles SSL with its hosting and site products; SSLs.com is for a separately managed certificate when the host does not provide one.', slug: 'spaceship' }],
  'wordpress-com': [{ tool: 'Jetpack AI Assistant', summary: 'WordPress.com is managed hosting and site building; Jetpack AI Assistant is the in-editor writing add-on for WordPress sites.', slug: 'jetpack-ai-assistant' }],
});
Object.assign(TOOL_KEYWORDS, {
  'domain-com': ['domain.com review', 'domain.com pricing', 'domain.com renewal price', 'domain.com vs spaceship', 'domain registrar review'],
  ssls: ['ssls.com review', 'ssls.com pricing', 'cheap ssl certificate', 'wildcard ssl certificate', 'ssl certificate comparison'],
  'wordpress-com': ['wordpress.com review', 'wordpress.com pricing', 'pressable review', 'managed wordpress hosting', 'wordpress.com vs pressable'],
});
