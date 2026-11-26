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
