# CMS API integration checklist

Use this checklist for every page that reads authored content from the CMS.

## Implementation rules

- Add page IDs and global slugs only to `src/lib/cms/pageIds.js` and `src/lib/cms/globalSlugs.js`.
- Fetch page and global content through `src/lib/cms/client.js` on the server. Keep the CMS origin in a server-only environment variable; do not make client-side requests for page content.
- Preserve the shared timeout, response checks, media URL resolution, and revalidation policy. Reuse the same request in page rendering and metadata generation so Next can memoize it.
- Keep markup, layout, interactions, and fixed interface labels in components. Read authored titles, copy, images, icons, CTA labels, and link destinations from CMS fields whenever present.
- Never mask a missing CMS field with local sample copy, a guessed route, or a local sample image. Hide that content/action or show the page's established unavailable state, and record the CMS data gap.
- Give content images a descriptive alt. If the CMS alt is blank or an internal placeholder, use a concise alternative derived from the visible CMS content. Use an empty alt for decorative icons, background imagery, and images already named by an adjacent control.
- Prefer CMS SEO title/description. When metadata is empty, derive it from the page's CMS hero heading/description or visible CMS copy; do not add page-specific hardcoded SEO copy. Keep Open Graph and Twitter title/description aligned with the page metadata and use the CMS hero image for sharing when available.
- Keep date display tied to publication/date fields. Do not treat CMS `createdAt` as publication date.
- Treat CMS links as data: preserve their label, URL/reference, and new-tab setting. Do not silently replace missing or incorrect destinations with a frontend guess.
- Check every rendered section against the live response, including empty/malformed records, media, alts, CTA destinations, and dates. Verify the page in a browser, then run lint and production build.
- Report content/editorial defects to the CMS owner instead of patching them with frontend title-based guesses.

## Current connected page review

Connected routes: `/`, `/departments`, `/diagnostic-services`, `/laboratory-services`, `/news-and-events`, `/careers`, and `/contact`. Header and footer are loaded from CMS globals.

- Homepage: hero, About, department cards, 24/7 services, stats, documentaries, and FAQ are API-backed. API media is used; local JSON is not imported by these connected routes. Invalid documentary video URL fields are not made playable.
- Departments: page sections and cards are API-backed. The live payload currently has department descriptions attached to the wrong specialties and contains duplicate Oncology records. Correct these records in CMS.
- Diagnostic Services: hero, service cards, and CTA are API-backed. Popup details/images remain static as explicitly agreed. The API's appointment CTA currently points to `/departments`; correct its destination in CMS.
- Laboratory Services: sections, packages, process steps, and CTAs are API-backed. The API's “Download Test Directory” and “Book a Test” destinations currently resolve back to `/laboratory-services`; correct them in CMS.
- News & Events: visible editorial sections are API-backed. Campaign records currently have no destination link, so their Learn More action is omitted; add a CMS link per campaign. News story links currently resolve to the News & Events page itself; provide story destinations if detail pages are intended.
- Careers: sections, openings, internships, process steps, and CTA are API-backed. The live payload currently repeats some job records; remove duplicates in CMS.
- Contact: hero, form fields/copy, contact image, address, map media/actions, and visitor information are API-backed. The form's `emails` list is empty and this app has no submission endpoint, so the UI reports that delivery is not configured instead of displaying a false success.
- Footer: global content is API-backed. Its “Welfare Programs” link currently resolves to `/`, and the 24/7 Services link resolves to `/services`; correct the global link references in CMS.

## Review note

`AGENTS.md` is ignored by Git in this project, so keep this tracked checklist as the shared, durable reference for future CMS integrations.
