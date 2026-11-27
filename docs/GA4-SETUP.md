# GA4 measurement setup

The site emits these conversion and qualification events:

- `newsletter_signup` after a successful subscription
- `affiliate_click` for sponsored outbound links
- `engaged_human` after a visible 10-second session with real input
- `form_start` when a signup form receives focus
- `form_submit` when a signup form is submitted

In GA4 Admin, mark `newsletter_signup` and `affiliate_click` as key events.
Register these event parameters as custom dimensions: `signup_source`,
`post_slug`, `tool_name`, `cta_position`, and `page_type`.

Create a reporting segment containing sessions with `engaged_human`, and use it
for traffic-quality decisions. DebugView confirmation still requires the
property's Measurement ID and a real browser session; it cannot be completed
from the repository.

## Registering custom dimensions (fixing "(not set)" in reports)

The code already sends every parameter below on the correct events (see
`components/BeehiivForm.tsx`, `lib/subid-tracking.ts`, and
`lib/human-engagement.ts`). A parameter showing as `(not set)` in a GA4 report
almost always means the **custom dimension itself was never registered** in
GA4 Admin, or was registered after the date range being reported on — GA4 does
not backfill history once a dimension is registered, so old rows stay
`(not set)` permanently and only new events populate it.

Register these as **event-scoped** custom dimensions (Admin → Custom
definitions → Custom dimensions → Create):

| Dimension name | Event(s) it's sent on |
| --- | --- |
| `signup_source` | `form_start`, `form_submit`, `newsletter_signup` |
| `post_slug` | `form_start`, `form_submit`, `newsletter_signup`, `affiliate_click`, `outbound_click`, `engaged_human` (blog pages only) |
| `tool_name` | `affiliate_click`, `outbound_click` |
| `cta_position` | `affiliate_click`, `outbound_click` |
| `content_position` | `affiliate_click`, `outbound_click` (blog post body links only) |
| `link_type` | `affiliate_click` |
| `network` | `affiliate_click` |
| `interaction` | `engaged_human` |
| `page_type` | `engaged_human` |

Register `human_verified` separately as a **user-scoped** custom dimension
(Admin → Custom definitions → Custom dimensions → scope "User"). It's set via
`gtag('set', 'user_properties', ...)` in `lib/human-engagement.ts`, not as an
event parameter, so it will not appear — or will stay `(not set)` — if
registered with Event scope instead.

### Verification checklist

1. Register all dimensions above in GA4 Admin (takes effect immediately for
   new events; does not affect historical rows).
2. Open **Admin → DebugView** with a real browser session (optionally install
   the GA Debugger extension, or add `?gtm_debug=x` / use a debug-enabled
   client).
3. On the live site: focus the newsletter form (fires `form_start`), submit it
   (fires `form_submit` then `newsletter_signup`), and click an affiliate CTA
   on a tool page and inside a blog post body (fires `affiliate_click` twice,
   with different `cta_position` values: `hero`/`quick_answer` vs
   `blog_body`).
4. In DebugView's event parameter panel, confirm `signup_source`,
   `cta_position`, `tool_name`, and `post_slug` (on blog pages) show real
   values, not blank, on each corresponding event.
5. Wait 24–48 hours, then check **Reports → Engagement → Events** with the
   new custom dimensions added as a secondary dimension. Only sessions
   recorded *after* step 1 will show real values — this is expected GA4
   behavior, not a tracking bug.
