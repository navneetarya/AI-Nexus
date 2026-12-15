# Monthly names and prices check

Run on the 1st of each month.

1. Open each source in `data/pricing/shared-prices.json` and compare plan names and prices.
2. Check the vendors' news pages for renames (Cursor and Windsurf were renamed in 2026).
3. Update `shared-prices.json` first, including `lastCheckedISO`, `renames` and `retiredModelNames`.
4. Run `npm run check:prices`. Fix every flagged line in the blog, compare pages, `constants.ts` and `scripts/prerender.mjs`.
5. Keep slugs and URLs unchanged on a rename. Use "New name (formerly Old name)" on first mention.
6. Add a dated post if a rename or price change affects existing subscribers.

`data/pricing/latest.json` remains the vendor-verified snapshot for the 16 tracked tools. `shared-prices.json` covers
coding tools and LLM subscriptions that are not in that snapshot.
