# Advertisement maintenance guide

This guide explains where to edit the Unesstudy advertisement without changing unrelated parts of the website.

## Main files

| File | Responsibility | Edit it when… |
|---|---|---|
| `js/config.js` | Advertisement text, WhatsApp number, packages, offer settings, Instagram URL and mini-banner text | You want to change wording, contact details, offer values or links |
| `js/ad.js` | Advertisement HTML, WhatsApp message generation, Instagram lazy loading, display locations and mini-banner behavior | You want to change the structure or behavior |
| `css/ad.css` | Advertisement appearance, layout, responsive rules and animation | You want to change colors, spacing, typography or mobile layout |

## Common edits

- **WhatsApp number:** update `AD_WHATSAPP` in `js/config.js` (digits only, with country code).
- **Main title and subtitle:** update `AD_TITLE` and `AD_SUBTITLE`.
- **Services/packages:** update the `AD_PACKAGES` array. Each item uses `t` for its title and `d` for its description.
- **Offer and remaining places:** update `AD_DISCOUNT_TEXT`, `AD_SPOTS_TOTAL`, and `AD_SPOTS_LEFT`.
- **Instagram video:** update `AD_VIDEO_URL`, `AD_VIDEO_HINT`, and `AD_VIDEO_FALLBACK`. Keep the click-to-load behavior in `bindVideo()`.
- **WhatsApp prefilled message:** update `AD_MSG_INTRO`, `AD_MSG_FIELDS`, and `AD_MSG_DISCOUNT`.
- **Small sidebar banner:** update `AD_MINI_TEXT`.
- **Design:** make visual changes in `css/ad.css`; avoid inline styles in JavaScript.
- **Where the ad appears:** the `mount()` function in `js/ad.js` controls the home card, Contact card, and sidebar mini-banner.

## Safety rules for future changes

1. Keep advertisement code in these three files; do not mix it into unrelated page scripts or global styles.
2. Keep all editable text and business settings in `js/config.js`, not hard-coded in the HTML template.
3. Keep visual styling in `css/ad.css`.
4. Preserve the Instagram privacy behavior: do not load its iframe until the visitor clicks.
5. Preserve the sidebar mini-banner close behavior and its localStorage key unless explicitly requested.
6. Work on a separate branch and review the diff before merging.
7. Test the home page, Contact page, sidebar, WhatsApp link, Instagram click-to-load, and mobile layout.
8. Do not change the rest of the website when the task only concerns the advertisement.

## Current state

The original large advertisement design is restored. The Instagram video and sidebar mini-banner remain part of the advertisement module.
