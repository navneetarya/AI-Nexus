// Flags retired model names and known-stale prices in editorial copy.
// Source of truth: data/pricing/shared-prices.json. Usage: npm run check:prices
// A line that mentions "retired", "retire", "legacy", "history", "formerly", "successor" or "no longer"
// is treated as intentional history and skipped.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shared = JSON.parse(readFileSync(join(root, 'data/pricing/shared-prices.json'), 'utf8'));
const patterns = [
  ...shared.retiredModelNames.map((n) => new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))),
  ...shared.stalePatterns.map((p) => new RegExp(p)),
];
const HISTORY = /retired|retire|legacy|history|historical|formerly|successor|no longer|earlier|older|dropped off|disappeared|outdated|stale|changed from|often ignored|not verified|verify|not a like-for-like|not recommend|not (a|an|recommended|long-form)\b/i;
const SKIP_FILE = /llm-api-pricing-comparison|ai-api-pricing-comparison|emergent-ai-explained|cursor-grok-build-windsurf|metadata\.ts$/;
const dirs = ['blog', 'pages'];
const files = ['constants.ts'];

function walk(dir) {
  for (const name of readdirSync(join(root, dir))) {
    const rel = join(dir, name);
    if (statSync(join(root, rel)).isDirectory()) walk(rel);
    else if (['.ts', '.tsx'].includes(extname(name))) files.push(rel);
  }
}
dirs.forEach(walk);

let problems = 0;
for (const rel of files) {
  if (SKIP_FILE.test(rel)) continue;
  readFileSync(join(root, rel), 'utf8').split('\n').forEach((line, i) => {
    if (HISTORY.test(line)) return;
    for (const re of patterns) {
      if (re.test(line)) {
        problems++;
        console.log(`${rel}:${i + 1}: matches ${re}`);
        break;
      }
    }
  });
}

if (problems) {
  console.log(`\n${problems} line(s) need review against data/pricing/shared-prices.json`);
  process.exit(1);
}
console.log('check-price-consistency: OK');
