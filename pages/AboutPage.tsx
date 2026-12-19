import React from 'react';
import { ArrowLeft, CheckCircle, Mail, ExternalLink, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../constants';
import { SharedNav } from './SharedNav';
import { Breadcrumb } from '../components/Breadcrumb';

const C = {
  bg:'var(--bg)', surf:'var(--surf)', a1:'var(--a1)', a2:'var(--a2)',
  txt:'var(--txt)', mut:'var(--mut)', mut2:'var(--mut2)',
  a1card:'var(--a1-card)', a1brd:'var(--a1-brd)',
  barBg:'var(--bar-bg)', barBrd:'var(--bar-brd)',
};

const DOT_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44'%3E%3Ccircle cx='22' cy='22' r='1.4' fill='rgba(13%2C148%2C136%2C0.1)'/%3E%3C/svg%3E")`;

export function AboutPage({ navigate, isDark, toggleTheme }: { navigate: (to: string) => void; isDark: boolean; toggleTheme: () => void }) {

  // M3 (SEO-Medium): ProfilePage schema wrapping Person — Google EEAT requires
  // ProfilePage on /about pages with mainEntity Person for quality rater signals.
  const authorSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "name": "About Navneet Arya — AI Tools Researcher | AI Nexus",
    "url": `${SITE_CONFIG.siteUrl}/about`,
    "dateModified": "2026-09-20",
    "mainEntity": {
      "@type": "Person",
      "@id": `${SITE_CONFIG.siteUrl}/about#author`,
      "name": SITE_CONFIG.authorName,
      "url": `${SITE_CONFIG.siteUrl}/about`,
      "image": `${SITE_CONFIG.siteUrl}/author-photo.jpg`,
      "description": SITE_CONFIG.authorBio,
      "jobTitle": "Independent AI Tools Researcher",
      "sameAs": [
        "https://www.linkedin.com/in/navneetarya/",
        "https://x.com/aryanavneet",
        `${SITE_CONFIG.siteUrl}/about/`,
        "https://medium.com/@navneetarya1989"
      ],
      "knowsAbout": [
        "Artificial Intelligence", "AI Writing Tools", "AI Image Generators",
        "Podcast Software", "AI Video Tools", "Productivity Software",
        "Affiliate Marketing", "Content Creation", "SEO Content Strategy",
        "AI Automation", "Performance Testing"
      ],
      // T6 (EEAT-High): worksFor now lists BOTH organisations — AI Nexus (founder)
      // and BOLD (primary employer). Google's quality raters and AI engines use
      // worksFor to establish real-world authority for "Independent AI Researcher"
      // claims. Listing only AI Nexus left the strongest credibility signal (day-job
      // at BOLD) completely absent from structured data. Schema.org allows an array.
      "worksFor": [
        {
          "@type": "Organization",
          "name": "AI Nexus",
          "url": SITE_CONFIG.siteUrl,
          "description": "Independent AI tool research and comparison platform — every tool independently researched before publication"
        },
        {
          "@type": "Organization",
          "name": "BOLD",
          "url": "https://bold.com",
          "description": "AI Automation & Performance Testing — Navneet Arya's primary employer where AI tools are evaluated for real production workflows"
        }
      ],
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Independent AI Tools Researcher",
        "description": "Independently researches and compares AI tools for writers, creators, freelancers, and developers using official documentation, verified user reviews, and pricing analysis."
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: "'Inter', system-ui, sans-serif", color: C.txt }}>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }} />

      <SharedNav navigate={navigate} isDark={isDark} toggleTheme={toggleTheme} activePage="about" />

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 28px 80px' }}>

        <Breadcrumb navigate={navigate} crumbs={[{ label: 'Home', href: '/' }, { label: 'About Navneet Arya' }]} />

        {/* Author hero card */}
        <div style={{ background: C.surf, borderRadius: 20, border: `1.5px solid ${C.a1brd}`, padding: '40px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, background: `linear-gradient(180deg,${C.a1},${C.a2})` }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: DOT_BG, opacity: 0.4, pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span style={{ display: 'inline-block', background: `linear-gradient(135deg,${C.a1},${C.a2})`, color: 'var(--gradient-on)', fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', padding: '5px 14px', borderRadius: 100, marginBottom: 18 }}>ABOUT THE REVIEWER</span>

            {/* Author identity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: `linear-gradient(135deg,${C.a1},${C.a2})`, padding: 3, boxShadow: `0 0 0 3px ${C.a1card}, 0 4px 16px rgba(13,148,136,.25)` }}>
                  <img
                    src="/author-photo.jpg"
                    alt="Navneet Arya, independent AI tools researcher and founder of AI Nexus — researching AI writing, audio, video, and productivity tools since 2022"
                    width={74} height={74}
                    style={{ width: 74, height: 74, borderRadius: '50%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                  />
                </div>
                <div style={{ position: 'absolute', bottom: 2, right: 2, width: 18, height: 18, borderRadius: '50%', background: '#22c55e', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }}/>
                </div>
              </div>
              <div>
                <h1 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 'clamp(22px,4vw,32px)', color: C.txt, margin: '0 0 4px', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
                  {SITE_CONFIG.authorName}
                </h1>
                <div style={{ fontSize: 13, color: C.mut2 }}>Independent AI Tools Researcher &nbsp;|&nbsp; Researching AI tools since 2022 · Independent of tool vendors</div>
              </div>
            </div>

            <p style={{ fontSize: 15, color: C.mut, lineHeight: 1.75, fontWeight: 300, marginBottom: 14 }}>
               — AI Automation &amp; Performance Testing Leader at BOLD, and founder of AI Nexus. In my day role, I evaluate and implement AI tools for automation and performance testing pipelines — so I research these tools with real-world workflows in mind before writing about them. I've researched tools across writing, audio, video, design, coding, and productivity, comparing official documentation, published user reviews, and pricing before recommending any of them.
            </p>
            <p style={{ fontSize: 15, color: C.mut, lineHeight: 1.75, fontWeight: 300, marginBottom: 14 }}>
              AI Nexus was created because many "best AI tools" articles I found were built on recycled marketing copy with no visible sourcing. Review sites were copying vendor pages and calling it a review. I decided to build something where every review is based on independent research — official documentation, published user reviews, and real pricing data.
            </p>
            <p style={{ fontSize: 15, color: C.mut, lineHeight: 1.75, fontWeight: 300 }}>
              Every tool on this site is independently researched — verified against official documentation, compared with published user reviews on Trustpilot, G2, and Capterra where they exist, and cross-referenced with Reddit community discussion before I write about it. I don't test each product hands-on. I focus on what works for <strong style={{ color: C.txt }}>solo creators, freelancers, and small teams</strong> — not enterprise buyers with unlimited budgets. Every tool on this site is useful regardless of where you're based.
            </p>

            {/* Contact row */}
            <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' as const }}>
              <a href={`mailto:${SITE_CONFIG.email}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: C.a1, padding: '7px 16px', border: `1.5px solid ${C.a1brd}`, borderRadius: 100, background: C.a1card, textDecoration: 'none' }}>
                <Mail size={13} /> {SITE_CONFIG.email}
              </a>
              <a href="https://www.linkedin.com/in/navneetarya/" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: '#0A66C2', padding: '7px 16px', border: '1.5px solid rgba(10,102,194,.25)', borderRadius: 100, background: 'rgba(10,102,194,.06)', textDecoration: 'none' }}>
                <Linkedin size={13} /> LinkedIn
              </a>
            </div>

            {/* Featured In */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.mut, letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: 10 }}>Find me on</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' as const }}>
                <a href="https://alternativeto.net/software/ai-nexus/" target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 500, color: C.mut, padding: '5px 14px', border: `1.5px solid ${C.barBrd}`, borderRadius: 100, background: C.surf, textDecoration: 'none' }}>
                  🔗 AlternativeTo
                </a>
                <a href="https://medium.com/@navneetarya1989" target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 500, color: C.mut, padding: '5px 14px', border: `1.5px solid ${C.barBrd}`, borderRadius: 100, background: C.surf, textDecoration: 'none' }}>
                  ✍️ Medium
                </a>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 500, color: C.mut, padding: '5px 14px', border: `1.5px solid ${C.barBrd}`, borderRadius: 100, background: C.surf }}>
                  🤖 Cited in AI Overview responses
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Methodology in numbers */}
        <div style={{ background: C.surf, borderRadius: 18, border: `1.5px solid ${C.barBrd}`, padding: '24px 28px', marginBottom: 14 }}>
          <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 16, color: C.txt, margin: '0 0 6px', letterSpacing: '-0.02em' }}>Methodology in numbers</h2>
          {/* AEO: concise answer paragraph after H2 */}
          <p style={{ fontSize: 13, color: C.mut2, margin: '0 0 16px', fontWeight: 300 }}>
            Research depth and transparency metrics — verified reviews, pricing verification, and publications across AI Nexus.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {[
              { n: 'No hands-on testing', label: 'reviews are desk research, not product testing' },
              { n: 'Monthly', label: 'live pricing verified against official pages' },
              { n: '8',       label: 'categories researched from official docs, reviews, and documented free-plan limits' },
              { n: 'Public sources', label: 'every review is built from official docs, user reviews, and pricing pages' },
            ].map(({ n, label }, i) => (
              <div key={i} style={{ padding: '16px', borderRadius: 12, background: `${i % 2 === 0 ? C.a1 : C.a2}08`, border: `1px solid ${i % 2 === 0 ? C.a1 : C.a2}20`, textAlign: 'center' as const }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: i % 2 === 0 ? C.a1 : C.a2, lineHeight: 1.15, marginBottom: 4 }}>{n}</div>
                <div style={{ fontSize: 12, color: C.mut, fontWeight: 500, lineHeight: 1.4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials & research coverage */}
        <div style={{ background: C.surf, borderRadius: 18, border: `1.5px solid ${C.barBrd}`, padding: '28px 30px', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: 10, marginBottom: 6 }}>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 18, color: C.txt, margin: 0, letterSpacing: '-0.02em' }}>
              What I've researched
            </h2>
            {/* W4-T3 (Task 21): Prominent last-verified badge — Google quality raters check for
                freshness signals on YMYL-adjacent pages. Small muted text is insufficient.
                Badge format: "Page last reviewed: <Month YYYY>" */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: `${C.a1}12`, border: `1.5px solid ${C.a1}30`, borderRadius: 100, padding: '5px 14px' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.a1, flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: C.a1, fontFamily: "'Inter', sans-serif", letterSpacing: '0.01em' }}>
                Page last reviewed: September 2026
              </span>
            </div>
          </div>
          {/* AEO: concise answer paragraph after H2 */}
          <p style={{ fontSize: 13, color: C.mut2, margin: '0 0 18px', fontWeight: 300 }}>
            Independently researched AI tools across 8 categories — verified against official docs, user reviews, and live pricing data since 2022.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
            {[
              ['Writing tools', 'Grammarly, Rytr, QuillBot, Writesonic, Jasper, Frase, ProWritingAid + more', C.a1],
              ['AI image tools', 'Leonardo.ai, PhotoRoom, Midjourney, Looka, Canva AI, Adobe Firefly + more', C.a2],
              ['Video AI tools', 'InVideo AI, Pictory, Opus Clip, Descript, Kapwing + more', C.a1],
              ['Podcast & audio', 'Podcastle, Murf AI, ElevenLabs, Riverside.fm, Adobe Podcast + more', C.a2],
              ['Productivity apps', 'Taskade, Notion AI, Perplexity, Otter.ai, Motion, Reclaim + more', C.a1],
              ['Marketing tools', 'Ocoya, Buffer, Hootsuite, Beehiiv, Mailchimp + more', C.a2],
              ['Coding platforms', 'Replit, GitHub Copilot, Grok Build (formerly Cursor), v0 + more', C.a1],
              ['Design tools', 'Gamma, Beautiful.ai, Canva AI, Figma AI + more', C.a2],
            ].map(([cat, tools, color], i) => (
              <div key={i} style={{ padding: '14px 16px', borderRadius: 12, background: `${color}08`, border: `1px solid ${color}20` }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.txt, marginBottom: 3 }}>{cat}</div>
                {/* M3 (SEO-Medium): Specific tool names add E-E-A-T depth Google quality raters look for */}
                <div style={{ fontSize: 11, color: color, fontWeight: 500, lineHeight: 1.5 }}>{tools}</div>
              </div>
            ))}
          </div>

          {/* W1-T1: Research environment — replaced false testing claims */}
          <div style={{ marginTop: 16, padding: '14px 16px', borderRadius: 12, background: `${C.a1}06`, border: `1px solid ${C.a1}18` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.txt, marginBottom: 4 }}>Research environment</div>
            <div style={{ fontSize: 12, color: C.mut2, lineHeight: 1.6 }}>
              Official documentation review · Published Trustpilot, G2 &amp; Capterra reviews where available · Reddit community discussion · Live pricing page verification · INR pricing included for India market · No hands-on product testing
            </div>
          </div>
        </div>

        {/* Review process */}
        <div style={{ background: C.surf, borderRadius: 18, border: `1.5px solid ${C.barBrd}`, padding: '28px 30px', marginBottom: 14 }}>
          <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 18, color: C.txt, margin: '0 0 8px', letterSpacing: '-0.02em' }}>
            Research methodology — how every review is done
          </h2>
          <p style={{ fontSize: 13, color: C.mut2, margin: '0 0 18px', fontWeight: 300 }}>
            <a href="/methodology" onClick={e => { e.preventDefault(); navigate('/methodology'); }}
              style={{ color: C.a1, fontWeight: 500 }}>Read the full review methodology →</a>
          </p>

          {/* E-E-A-T: exact research standard — keep in sync with the About block in scripts/prerender.mjs */}
          <div style={{ background: C.a1card, borderRadius: 12, border: `1.5px solid ${C.a1brd}`, padding: '18px 20px', marginBottom: 22 }}>
            <p style={{ fontSize: 14.5, color: C.txt, lineHeight: 1.75, fontWeight: 400, margin: 0 }}>
              Every review is based on independent desk research: official documentation review, published user feedback (Trustpilot, G2, Capterra), Reddit community discussion, and live pricing verification. AI Nexus does not perform hands-on product testing. INR equivalents are included for the India market. Reviews are updated when tools change their pricing or features.
            </p>
          </div>

          {[
            ['1. Official documentation review', 'Every feature claim is verified against the tool\'s official documentation and changelog — not marketing copy. If the docs say something is a paid feature, that\'s what the review reflects.'],
            ['2. Published user feedback', 'Ratings and review text published on Trustpilot, G2, and Capterra are read where a tool has them. Reddit and product-forum discussions are checked for real-world sentiment that doesn\'t appear in official reviews. The amount of feedback differs by tool, so no fixed review count is promised.'],
            ['3. Pricing verification', 'All pricing is verified against the tool\'s live pricing page at the time of publication. INR equivalents are included for the India market. Free plan limitations are documented explicitly.'],
            ['4. Competitor comparison', 'Each tool is compared against its closest alternatives on feature parity, pricing, and use-case fit, using public documentation and pricing pages. The comparison tables on each review page come from this structured comparison, not hands-on benchmark runs.'],
            ['5. Review freshness', 'Each review is updated when tools change their pricing or ship significant new features. The "last updated" date at the top of every review reflects the most recent verification pass.'],
          ].map(([title, desc], i) => (
            <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 18, alignItems: 'flex-start' }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: C.a1card, border: `1px solid ${C.a1brd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                <CheckCircle size={14} color={C.a1} />
              </div>
              <div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, color: C.txt, marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 14, color: C.mut, lineHeight: 1.65, fontWeight: 300 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Affiliate transparency */}
        <div style={{ background: 'rgba(13,148,136,.04)', borderRadius: 16, border: `1.5px solid ${C.a1brd}`, padding: '22px 26px', marginBottom: 16 }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 14, color: C.a1, letterSpacing: '0.08em', textTransform: 'uppercase' as const, marginBottom: 10 }}>Full transparency on how this site earns money</div>
          <p style={{ fontSize: 14, color: C.mut, lineHeight: 1.75, fontWeight: 300, marginBottom: 10 }}>
            This site earns money through affiliate commissions. When you click a link and sign up for a paid plan, I may earn a commission. Rates and terms vary by program. This does not affect my reviews, and affiliate status doesn't decide which tools are covered or how they are rated.
          </p>
          <p style={{ fontSize: 14, color: C.mut, lineHeight: 1.75, fontWeight: 300 }}>
            Every tool listed here has been researched using the process described on the methodology page.{' '}
            <a href="/disclosure" onClick={e => { e.preventDefault(); navigate('/disclosure'); }} style={{ color: C.a1, fontWeight: 500 }}>Read the full affiliate disclosure →</a>
          </p>
        </div>

        {/* Contact / collab */}
        <div style={{ background: C.surf, borderRadius: 18, border: `1.5px solid ${C.barBrd}`, padding: '24px 28px', textAlign: 'center' as const }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 16, color: C.txt, marginBottom: 8 }}>Want to get in touch?</div>
          <p style={{ fontSize: 14, color: C.mut, lineHeight: 1.65, marginBottom: 16, maxWidth: 420, margin: '0 auto 16px' }}>
            If you have a question about a tool I've reviewed, a suggestion for a tool I should research, or want to flag something inaccurate — email me.
          </p>
          <a href={`mailto:${SITE_CONFIG.email}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `linear-gradient(135deg,${C.a1},${C.a2})`, color: 'var(--gradient-on)', borderRadius: 100, padding: '12px 24px', fontSize: 14, fontWeight: 600, fontFamily: "'Inter', sans-serif", textDecoration: 'none' }}>
            <Mail size={14} /> {SITE_CONFIG.email}
          </a>
        </div>

      </div>
    </div>
  );
}
