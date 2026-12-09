# HostelERP Public Website — HTML & CSS

## Pages included
- `index.html` — Homepage
- `platform.html` — Platform overview and module architecture
- `features.html` — Feature catalogue
- `solutions.html` — University, college, hostel operator and residential school solutions
- `pricing.html` — Pricing presentation (illustrative values; verify before publishing)
- `partners.html` — Partner program and referral journey
- `resources.html` — Resource and insight landing page
- `stories.html` — Customer success/use-case page
- `contact.html` — Demo request page
- `login.html` — Public login screen mockup

All pages share `styles.css`, `script.js`, a common header and footer. Navigation links connect the pages.

## Run locally
No build process or package installation is required.
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run `python -m http.server 8080`
4. Visit `http://localhost:8080`.

You can also open `index.html` directly, though a local server is recommended.

## Brand tokens
- Primary blue: `#1265E8`
- Deep navy: `#08285C`
- Pale blue: `#EEF6FF`
- White: `#FFFFFF`
- Success green: `#15965F`
- Fonts: DM Sans + Manrope (Google Fonts)

## Important
- The forms are visual front-end prototypes; they do not store or transmit submissions.
- Login is a visual mockup and is not connected to authentication.
- Pricing is illustrative and must be confirmed before publication.
- Customer story copy is illustrative, not a verified testimonial.
- Campus images load from Unsplash and require internet access. Replace with licensed HostelERP photography for production.
- The metrics shown are sample placeholders. Publish only figures that your organization can substantiate.

## Updated navigation
The header now uses responsive mega menus for Platform, Solutions, Resources and Partners, with grouped links, short descriptions, direct navigation to relevant sections and mobile click-to-expand behavior. Features and Pricing remain direct links. The mega menu supports hover/focus on desktop and click expansion on mobile.

## Navigation refinement (v2)
- Replaced text arrows with animated CSS chevrons.
- Added hover/focus underline indicator, active menu background and polished mega-menu surface.
- Added subtle sticky-header shadow after scrolling.
- Improved link hover arrows, keyboard focus rings, Escape-to-close and mobile menu close behavior.
- Added reduced-motion support.

## Customers and Company navigation
- Added a direct **Customers** navigation link and a dedicated `customers.html` landing page.
- Added a **Company** mega dropdown with About Us, Our Story, Careers, Contact Us, Book a Demo and Partner Enquiries.
- Added dedicated `about.html` and `careers.html` pages.
- Updated all page headers and footers so navigation is consistent site-wide.
- The Company dropdown uses the same desktop hover/focus and mobile click-to-expand behavior as the other mega menus.
