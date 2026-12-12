import { describe, it, expect } from 'vitest';
import { appendSubId, deriveToolName, getAffiliateNetwork, getSubIdParam, normalizeToolName, reportedLinkDomain } from '../lib/subid-tracking';

describe('GA4 link_domain', () => {
  it('maps /go/ links back to the vendor host', () => {
    expect(reportedLinkDomain('https://ainexustools.online/go/murf?sid1=x')).toBe('get.murf.ai');
    expect(reportedLinkDomain('https://ainexustools.online/go/elevenlabs')).toBe('try.elevenlabs.io');
  });
});

describe('tool name normalization', () => {
  it('reports "Murf AI" and "murf" as one tool', () => {
    expect(normalizeToolName('Murf AI')).toBe('murf');
    expect(normalizeToolName('murf')).toBe('murf');
  });
});

describe('PartnerStack Sub IDs', () => {
  const murf = 'https://get.murf.ai/ilypoqhxvxsj';

  it('uses sid1 for PartnerStack, subId1 for impact, sid otherwise', () => {
    expect(getSubIdParam(murf)).toBe('sid1');
    expect(getSubIdParam('https://invideo.sjv.io/k42zM3')).toBe('subId1');
    expect(getSubIdParam('https://gamma.app?via=ainexus')).toBe('sid');
  });

  it('adds sid1 and sid2 to PartnerStack links, once', () => {
    const once = appendSubId(murf, '123.456', 'murf-ai-pricing-2026');
    expect(once).toBe(`${murf}?sid1=123.456&sid2=murf-ai-pricing-2026`);
    expect(appendSubId(once, '123.456', 'murf-ai-pricing-2026')).toBe(once);
  });

  it('treats /go/ links as PartnerStack with the tool name from the path', () => {
    const go = 'https://ainexustools.online/go/murf';
    expect(getAffiliateNetwork(go)).toBe('partnerstack');
    expect(deriveToolName(go)).toBe('murf');
    expect(appendSubId(go, 'c', 's')).toBe(`${go}?sid1=c&sid2=s`);
  });

  it('does not add sid2 to non-PartnerStack links', () => {
    expect(appendSubId('https://invideo.sjv.io/k42zM3', 'c', 'slug')).toBe(
      'https://invideo.sjv.io/k42zM3?subId1=c'
    );
  });
});
