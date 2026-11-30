# Montrack Landing Page PRD

Version 2.0 (detailed) · Owner: Aryan · Target delivery: 1 week

## 1. Overview

Montrack is a free Android budgeting and expense tracking app. It needs no bank connection; users log spending manually. The app is pre-launch. This PRD covers a single-page marketing site whose only job is to drive Play Store downloads.

## 2. Goal and success metrics

**Primary goal:** Play Store downloads.

**Primary CTA:** "Get it on Google Play" linking to the Play Store listing.

**Suggested targets (no baseline exists, adjust after launch):**

- Visitor to Play Store click-through: 15–25%
- Page load (LCP) under 2.5s on 4G
- Lighthouse score 90+ on Performance, Accessibility, SEO

**Measurement:** No analytics requested for v1. Minimum recommendation: UTM parameters on the Play Store link (utm\_source=instagram) so the Play Console can attribute installs.

## 3. Target audience

- **Who:** Students, salaried employees, freelancers, families
- **Age:** 20–45
- **Pain point:** They don't know where their money goes. Today they use notes or Excel.
- **Channel:** Instagram (traffic arrives mostly on mobile)
- **Language:** English

## 4. Product positioning

**Core promise:** Understand your spending without linking your bank.

**Differentiators:**

- Better navigation and ease of use
- Built for budget planning, not just logging
- No bank account connection required
- Free

## 5. Page scope

Single landing page, three sections, matching the final Figma.

### 5.1 Hero

- Headline: "Take Control of Your Money."
- Subheadline (to be written by Aryan): one line on budgeting plus tracking, no bank link
- Primary CTA: Google Play button
- App screenshot or phone mockup

### 5.2 Features

| Feature | Purpose |
| --- | --- |
| Budget management | Plan monthly limits |
| Expense tracker | Log every spend |
| Fast amount entry | Add an expense in seconds |
| Simple analytics | Understand spending behaviour at a glance |
| Custom categories | Match your own life |
| Shared budgets, goals, bill reminders | Secondary features |

Each feature: icon or screenshot, short title, one-line benefit.

### 5.3 Footer

- Logo and tagline
- Play Store badge (repeat CTA)
- Contact email
- Privacy Policy link (see risks)

### Out of scope (v1)

Testimonials, pricing, FAQ, blog, multi-language, waitlist form, backend, analytics tooling, A/B testing.

## 6. Content requirements

- All copy written by Aryan
- Screenshots and demo video available; hero uses a screenshot or short loop, video optional and lazy-loaded
- No testimonials or user counts: do not invent social proof
- Brand assets (logo, colors, fonts, icons) ready from Figma

## 7. Design requirements

- Follow the final Figma exactly
- Tone: trustworthy, minimal
- Avoid: cluttered layouts, heavy bold typography
- Generous whitespace, one accent color for CTAs
- Subtle animations only (fade/slide on scroll, hover states); respect prefers-reduced-motion
- Desktop-first per brief; mobile layout must still be fully designed and tested (see risks)

## 8. Technical requirements

- **Stack:** Next.js (React), static export or SSG
- **Hosting:** Vercel
- **Backend:** None
- **Images:** next/image, WebP/AVIF, lazy loading below the fold
- **Fonts:** self-hosted or next/font, max 2 weights
- **Accessibility:** WCAG AA contrast, semantic HTML, alt text, keyboard focus states
- **Browser support:** latest Chrome, Safari, Firefox, Edge; Android Chrome priority

## 9. SEO requirements

- Title: "Montrack: Budget Planner & Expense Tracker for Android"
- Meta description, 150–160 characters
- One H1 (the headline), logical H2s per section
- Open Graph and Twitter card image (1200×630) for Instagram and link sharing
- Favicon set, sitemap.xml, robots.txt
- JSON-LD `SoftwareApplication` schema
- Suggested keywords: budget planner app, expense tracker India, budget app without bank link, monthly budget app Android

## 10. Risks and decisions needed

1. **Play Store listing:** The app is pre-launch. If the listing isn't live, the CTA has nowhere to go. Options: closed-testing or early-access link, or a "Coming soon" state on the button. Decide before build.
2. **Privacy Policy:** Play Store requires one for published apps, and the footer needs a link. Create a simple page or hosted doc before launch.
3. **Desktop-first vs Instagram traffic:** Instagram visitors are overwhelmingly on phones. Design desktop first if you like, but QA mobile as the primary experience.
4. **No analytics:** You won't see visitors or drop-off. At minimum add Vercel Analytics (one line, privacy-friendly) or UTM links.
5. **Secondary features:** Shared budgets, goals and bill reminders: confirm they ship at launch before advertising them.

## 11. Timeline (7 days)

| Day | Milestone |
| --- | --- |
| 1 | Project setup, design tokens, layout shell |
| 2–3 | Hero and Features sections |
| 4 | Footer, responsive pass |
| 5 | Animations, SEO, accessibility |
| 6 | QA on real Android and desktop devices, performance |
| 7 | Deploy to Vercel, connect domain, final checks |

## 12. Acceptance criteria

- Matches Figma at desktop and mobile breakpoints
- Play Store CTA works and carries UTM parameters
- Lighthouse 90+ on all four categories
- No console errors; no layout shift on load
- OG preview renders correctly when the link is shared
- Privacy Policy link resolves

## 13. Personas and user stories

Four visitor types reach the page from Instagram; each needs to see within one screen that Montrack is free, bank-free and quick to use.

### 13.1 Personas

| Persona | Age | Situation | Pain point | What convinces them |
| --- | --- | --- | --- | --- |
| College student | 20–23 | Fixed allowance, irregular spends | Money runs out before month end | Free, fast entry, simple charts |
| Salaried professional | 24–35 | Monthly salary, EMIs, subscriptions | Doesn't know where the salary goes | Budget limits per category, bill reminders |
| Freelancer | 22–40 | Irregular income, mixed personal and work spends | Can't plan around uneven months | Custom categories, goals, analytics |
| Family manager | 28–45 | Shared household spending | No single view of household money | Shared budgets, easy entry for everyone |

### 13.2 Visitor user stories

| ID | As a... | I want to... | So that... | Priority |
| --- | --- | --- | --- | --- |
| US-01 | Visitor | Understand what Montrack does in 5 seconds | I decide whether to keep reading | Must |
| US-02 | Visitor | See that it needs no bank connection | I trust it with my money habits | Must |
| US-03 | Visitor | See real app screens | I know what I'm installing | Must |
| US-04 | Visitor | Tap one clear button to reach Google Play | I can install without hunting | Must |
| US-05 | Visitor | Learn the key features quickly | I can compare it to my Excel sheet | Must |
| US-06 | Visitor | Know it is free | I don't worry about hidden costs | Must |
| US-07 | Visitor on desktop | Reach the Play Store listing easily | I can install on my phone later | Should |
| US-08 | Visitor on phone | Read the page without zooming or horizontal scroll | I stay on the page | Must |
| US-09 | Visitor | Find a privacy policy and contact email | I trust the developer | Must |
| US-10 | Visitor sharing the link | See a proper preview card | The link looks credible on Instagram, WhatsApp | Should |

### 13.3 Visitor journey

1. Taps a link in an Instagram post, story or bio.
2. Lands on the hero (usually on a phone, in a browser inside Instagram).
3. Reads the headline, glances at the app screenshot.
4. Scrolls to features to check the specific capabilities.
5. Taps the Play Store button and installs.

The page succeeds when step 5 happens. Everything else supports it.

## 14. Functional requirements

Every requirement has an ID so it can be tested and traced. Priority: M = must, S = should, C = could.

### 14.1 Global

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-G01 | Page is a single route (`/`) with three sections in order: Hero, Features, Footer | M |
| FR-G02 | Layout and visuals match the final Figma at desktop (1440px) and the mobile frame | M |
| FR-G03 | Optional sticky top bar with logo and Play Store button; include only if present in Figma | C |
| FR-G04 | Smooth in-page scroll to sections if the top bar has anchor links | C |
| FR-G05 | Page works with JavaScript disabled for all content (static HTML rendered) | M |
| FR-G06 | Custom 404 page in the same visual style | S |
| FR-G07 | Page renders correctly inside the Instagram in-app browser | M |

### 14.2 Hero

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-H01 | H1 reads "Take Control of Your Money." | M |
| FR-H02 | Subheadline of one to two lines, supplied by Aryan; states budgeting plus expense tracking and no bank link | M |
| FR-H03 | Primary CTA is the official Google Play badge linking to the Montrack listing, opening in a new tab | M |
| FR-H04 | CTA link includes UTM parameters (see section 19) | M |
| FR-H05 | Hero shows an app screenshot or phone mockup from Figma, with descriptive alt text | M |
| FR-H06 | Hero image is preloaded and has explicit width and height to prevent layout shift | M |
| FR-H07 | Trust line under the CTA: "Free · No bank login needed · Android" | S |
| FR-H08 | Hero fits above the fold at 1440×800 desktop; CTA visible without scrolling on a 360×640 phone | M |
| FR-H09 | Optional short product video or loop, lazy-loaded, muted, never autoplaying with sound | C |

### 14.3 Features

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-F01 | Section heading and one-line intro | M |
| FR-F02 | Five core feature blocks: Budget management, Expense tracker, Fast amount entry, Simple analytics, Custom categories | M |
| FR-F03 | Secondary features (shared budgets, goals, bill reminders) shown as a smaller group or labelled strip, only if they ship at launch | S |
| FR-F04 | Each block has an icon or screenshot, a title (max 4 words) and a description (max 20 words) | M |
| FR-F05 | Grid layout: 3 columns desktop, 2 tablet, 1 mobile (confirm against Figma) | M |
| FR-F06 | Screens shown in feature blocks use real app UI, not placeholders | M |
| FR-F07 | A repeat Play Store CTA appears at the end of the section | S |

### 14.4 Footer

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-T01 | Logo, one-line tagline | M |
| FR-T02 | Repeat Google Play badge | M |
| FR-T03 | Contact email as a `mailto:` link | M |
| FR-T04 | Privacy Policy link to a live page | M |
| FR-T05 | Terms link (once the page exists) | S |
| FR-T06 | Copyright line with the current year computed at build time | M |
| FR-T07 | Social link to the Instagram account driving traffic | S |

### 14.5 CTA behaviour

- Every Play Store button uses the same URL and the same UTM scheme.
- While the app is not yet live, the button shows "Coming soon to Google Play" (disabled style, not a dead link). Switch to the live link at launch by changing a single constant.
- Link text and aria-label: "Get Montrack on Google Play".

### 14.6 Out of scope for v1

Newsletter or waitlist forms, login, pricing table, FAQ, blog, testimonials, language switcher, cookie banner (no tracking cookies in v1), live chat.

## 15. Design system and responsive layout

The final Figma is the source of truth. Values below are the token structure; fill exact values from Figma before development starts.

### 15.1 Design tokens (to extract from Figma)

| Token group | Tokens | Source |
| --- | --- | --- |
| Color | primary, primary-hover, accent (CTA), background, surface, text-primary, text-secondary, border, success, error | Figma color styles |
| Typography | font-family (1 family, max 2 weights), size scale, line-height, letter-spacing | Figma text styles |
| Spacing | 4px base grid: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 | Figma auto-layout values |
| Radius | sm, md, lg, full | Figma corner values |
| Shadow | card, elevated (subtle only) | Figma effect styles |
| Container | max-width, side padding per breakpoint | Figma frames |

Implementation: CSS custom properties on `:root` (or Tailwind theme config), referenced everywhere. No hard-coded hex values in components.

### 15.2 Typography rules

- One typeface, loaded through `next/font`, max two weights (regular and semibold).
- Brief says avoid heavy bold: no weight above semibold in headings.
- Type scale (suggested, confirm in Figma): H1 56/64 desktop and 36/44 mobile; H2 36/44 and 28/36; H3 20/28; body 16/26; small 14/22.
- Line length for body text 45–75 characters.

### 15.3 Color and contrast

- Body text and background meet WCAG AA contrast (4.5:1); large text 3:1.
- CTA button meets 4.5:1 for its label against its fill.
- Color is never the only way to convey meaning.
- Minimal tone: one accent color, used mostly for the CTA and key highlights.

### 15.4 Breakpoints and layout

| Breakpoint | Width | Layout |
| --- | --- | --- |
| Mobile S | 320–359px | Single column, 16px side padding |
| Mobile | 360–599px | Single column, 20px side padding (primary Instagram width) |
| Tablet | 600–1023px | Two-column features, hero stacked or split per Figma |
| Desktop | 1024–1439px | Full layout, 12-column grid |
| Wide | 1440px and up | Container capped, centered; background extends |

### 15.5 Section layout rules

| Section | Desktop | Mobile |
| --- | --- | --- |
| Hero | Text left, device mockup right (or per Figma); min-height about 90vh | Text first, mockup below; CTA above the fold |
| Features | 3-column card grid, 24–32px gap | One column stack, full-width cards |
| Footer | Multi-column: brand, CTA, links | Stacked, centered |

- Vertical rhythm: section padding 96–128px desktop, 64px mobile.
- Touch targets at least 44×44px; CTA at least 48px tall.
- No horizontal scroll at any width from 320px up.

### 15.6 Imagery

- Screenshots exported from Figma at 2x, delivered as WebP or AVIF with PNG fallback only if needed.
- Phone mockups as one image per screen, not live-rendered.
- Icons as inline SVG, single color via `currentColor`.
- Every informative image has alt text; decorative images have empty alt.

## 16. Interaction and motion

Motion stays subtle to match the trustworthy, minimal tone. Nothing moves unless it helps the reader.

### 16.1 Motion principles

- Duration 150–400ms; easing ease-out for entrances, ease-in-out for hovers.
- Animate only `transform` and `opacity` (no layout-shifting properties).
- No parallax, no auto-playing carousels, no scroll-jacking.
- All motion disabled or reduced under `prefers-reduced-motion: reduce`.

### 16.2 Interaction spec

| ID | Element | Trigger | Behaviour | Duration |
| --- | --- | --- | --- | --- |
| IX-01 | Hero text and CTA | Page load | Fade up 12px, staggered 60ms | 400ms |
| IX-02 | Hero mockup | Page load | Fade in, slight rise 16px | 500ms |
| IX-03 | Feature cards | Enter viewport (once) | Fade up 16px, staggered 80ms | 400ms |
| IX-04 | Feature cards | Hover (desktop) | Lift 4px, shadow deepens | 200ms |
| IX-05 | Play Store button | Hover | Slight scale 1.03 or brightness shift | 150ms |
| IX-06 | Play Store button | Focus-visible | 2px outline with offset, high contrast | instant |
| IX-07 | Play Store button | Active (press) | Scale 0.98 | 100ms |
| IX-08 | Footer links | Hover | Underline appears | 150ms |
| IX-09 | Top bar (if used) | Scroll down | Gains subtle border or shadow | 200ms |

### 16.3 States

| Component | States to design and build |
| --- | --- |
| CTA button | default, hover, focus-visible, active, coming-soon (disabled) |
| Links | default, hover, focus-visible, visited (same as default) |
| Images | loading (blurred or solid placeholder), loaded, error (alt text visible) |
| Video (if used) | poster, playing, paused, failed to load |

### 16.4 Implementation notes

- Use CSS transitions and `IntersectionObserver`, or a small library such as Framer Motion only if the bundle budget allows (see section 18).
- Scroll-triggered animations run once and never re-trigger.
- Content must be visible if JavaScript fails: start visible, add the animation class after hydration.

## 17. Technical architecture

A statically generated Next.js site with no backend, deployed on Vercel. Every page is pre-rendered HTML; JavaScript is used only for small interactions.

### 17.1 Stack decisions

| Area | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js (App Router) with static generation | Fast, SEO-friendly, Vercel-native |
| Language | TypeScript | Catches errors, safer refactors |
| Styling | Tailwind CSS or CSS Modules with CSS variables | Fast to build, maps to design tokens |
| Fonts | `next/font` (self-hosted) | No layout shift, no third-party request |
| Images | `next/image` | Responsive sizes, modern formats, lazy loading |
| Icons | Inline SVG components | No icon-font download |
| Animation | CSS transitions plus `IntersectionObserver` | Smallest bundle |
| Linting | ESLint, Prettier | Consistent code |
| Package manager | npm or pnpm | Either; pick one and commit the lockfile |

### 17.2 Project structure

```text
montrack-landing/
  app/
    layout.tsx          # html shell, fonts, metadata
    page.tsx            # composes Hero, Features, Footer
    not-found.tsx       # custom 404
    privacy/page.tsx    # privacy policy page
    sitemap.ts
    robots.ts
  components/
    Hero.tsx
    Features.tsx
    FeatureCard.tsx
    Footer.tsx
    PlayStoreButton.tsx
    Reveal.tsx          # scroll-reveal wrapper
  lib/
    constants.ts        # PLAY_STORE_URL, SITE_URL, CONTACT_EMAIL
    utm.ts              # builds tracked Play Store link
  public/
    images/             # screenshots, mockups (WebP/AVIF)
    og-image.png        # 1200x630
    favicon set
  styles/
    globals.css         # tokens as CSS variables
```

### 17.3 Component inventory

| Component | Props | Notes |
| --- | --- | --- |
| `Hero` | none (content from constants) | Contains H1, subhead, CTA, mockup |
| `PlayStoreButton` | `variant`, `location` | `location` feeds the UTM content value |
| `Features` | none | Maps over a features array |
| `FeatureCard` | `icon`, `title`, `description` | One per feature |
| `Reveal` | `delay`, `children` | Client component; the only one needing JS |
| `Footer` | none | Links from constants |

Keep features in a typed array in one file so copy changes need no component edits.

### 17.4 Rendering rules

- Server components by default; mark a component `use client` only when it needs state or observers.
- No client-side data fetching, no API routes, no environment secrets in v1.
- Page exports static metadata, not runtime-generated.

### 17.5 Configuration

| Constant | Example | Notes |
| --- | --- | --- |
| `SITE_URL` | https://montrack.app (confirm domain) | Used for canonical, OG, sitemap |
| `PLAY_STORE_URL` | Play listing URL | Single source for every CTA |
| `CONTACT_EMAIL` | contact address | Footer mailto |
| `APP_LIVE` | `true` or `false` | Switches the CTA between live and coming soon |

### 17.6 Repository and workflow

- Git repository on GitHub; `main` deploys to production, pull requests get Vercel preview URLs.
- Commit convention: short imperative messages.
- One lockfile, Node LTS version pinned in `.nvmrc` or `engines`.

## 18. Performance, accessibility and SEO

Instagram visitors arrive on mid-range Android phones over mobile data, so performance is a conversion issue, not a polish item.

### 18.1 Performance budget

| Metric | Target | Measured on |
| --- | --- | --- |
| Largest Contentful Paint | under 2.5s | Mobile, Slow 4G, mid-range Android |
| Interaction to Next Paint | under 200ms | Mobile |
| Cumulative Layout Shift | under 0.1 | Mobile and desktop |
| Total Blocking Time | under 200ms | Mobile |
| Initial JavaScript (gzipped) | under 100KB | Production build |
| Total page weight | under 1.5MB | Production build, first load |
| Hero image | under 150KB | Optimized WebP or AVIF |
| Lighthouse (mobile) | 90+ in Performance, Accessibility, Best Practices, SEO | Production URL |

**Tactics:** preload the hero image, use `priority` on it, lazy-load everything below the fold, set width and height on all images, self-host one font with `display: swap`, avoid third-party scripts, and compress screenshots before export.

### 18.2 Accessibility checklist (WCAG 2.1 AA)

- [ ] One H1, then H2 and H3 in order; no skipped levels
- [ ] Landmarks: `header`, `main`, `footer`, `nav` where present
- [ ] Skip-to-content link as the first focusable element
- [ ] All interactive elements reachable and operable by keyboard
- [ ] Visible focus indicator on every focusable element
- [ ] Text contrast at least 4.5:1; large text 3:1
- [ ] Alt text on informative images; empty alt on decorative ones
- [ ] Link text is descriptive (no "click here")
- [ ] Page language set: `lang="en"`
- [ ] Layout works at 200% zoom and 320px width
- [ ] Reduced-motion preference respected
- [ ] Tested with TalkBack on Android and a desktop screen reader

### 18.3 SEO requirements

| Item | Requirement |
| --- | --- |
| Title | Montrack: Budget Planner & Expense Tracker for Android (under 60 characters) |
| Meta description | 150–160 characters: free, no bank login, budgets plus expense tracking |
| Canonical | `SITE_URL` root |
| Open Graph | title, description, image 1200×630, type website, url |
| Twitter card | `summary_large_image` |
| Structured data | JSON-LD `SoftwareApplication` (applicationCategory FinanceApplication, operatingSystem Android, price 0) |
| Indexing | `sitemap.xml` and `robots.txt` generated; page indexable |
| Icons | favicon.ico, 32px and 180px PNG, web manifest |
| Headings | H1 contains the product promise; H2s contain feature keywords |

**Target keywords:** budget planner app, expense tracker app, monthly budget app, budget app without bank link, money manager Android.

### 18.4 Metadata example

```ts
export const metadata = {
  title: 'Montrack: Budget Planner & Expense Tracker for Android',
  description: 'Plan your budget and track every expense. Free, no bank login needed.',
  openGraph: {
    title: 'Montrack: Take Control of Your Money',
    description: 'Free budget planner and expense tracker for Android.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};
```

## 19. Analytics and Play Store compliance

The brief has no analytics in v1. Without any measurement, the primary goal (downloads) can't be attributed to the page. This section defines a zero-cost minimum and an optional upgrade.

### 19.1 Measurement approach

| Level | What | Cost | Recommended |
| --- | --- | --- | --- |
| Minimum | UTM parameters on every Play Store link; read installs by source in Google Play Console | Free, no code | Yes |
| Light | Vercel Web Analytics (page views, referrers, no cookies) | Free tier | Yes |
| Full | GA4 plus event tracking for CTA clicks | Free, needs consent banner in some cases | Later |

### 19.2 UTM scheme

Format: `?utm_source=instagram&utm_medium=social&utm_campaign=landing_launch&utm_content=<location>`

| `utm_content` value | Placement |
| --- | --- |
| hero | Hero CTA |
| features | CTA at end of Features |
| footer | Footer CTA |
| topbar | Top bar CTA (if used) |

Play Store listing links accept the `referrer` parameter for install attribution; confirm the exact format in the Play Console before launch.

### 19.3 Events (when analytics is added)

| Event | Trigger | Parameters |
| --- | --- | --- |
| `cta_click` | Any Play Store button | location, device type |
| `scroll_depth` | 25, 50, 75, 100% | depth |
| `feature_view` | Feature card enters viewport | feature name |
| `outbound_click` | Footer links | link name |

### 19.4 Success metrics

| Metric | How measured | Target (initial guess) |
| --- | --- | --- |
| Play Store CTA click rate | Vercel Analytics or events | 15–25% of visitors |
| Installs from landing page | Play Console, by UTM | Set baseline in week 1 |
| Bounce rate | Analytics | under 60% |
| Mobile share of traffic | Analytics | Expect 80%+ from Instagram |

No baseline exists, so treat targets as hypotheses and adjust after two weeks of real traffic.

### 19.5 Legal and store compliance

| Item | Requirement | Status |
| --- | --- | --- |
| Privacy Policy | Required by Google Play for published apps; must be a public URL and linked in the footer | Missing: must create |
| Policy content | What data the app stores, where, whether any is shared, how users delete data, contact email | To write |
| Terms of Use | Recommended, not mandatory | Missing |
| Data Safety form | Filled in Play Console; must match the privacy policy | Owner: Aryan |
| Finance app claims | Avoid promising financial results or advice; say "track" and "plan" | Copy review |
| Trademark | Use the official Google Play badge and follow Google's badge guidelines | Design check |
| Cookies | v1 sets no tracking cookies; if GA4 is added later, add a consent notice | Future |

**Security claim rule:** do not write "bank-grade security" or similar unless it is true. Safe claim based on the product: "No bank login needed."

## 20. Content inventory

Copy is written by Aryan. Development can't finish until every item marked Must is delivered. Target: all Must items by end of day 2.

### 20.1 Copy

| ID | Item | Limit | Owner | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| C-01 | Hero headline: "Take Control of Your Money." | 5 words | Aryan | Must | Done |
| C-02 | Hero subheadline | 1–2 lines, under 120 characters | Aryan | Must | To write |
| C-03 | CTA label and aria-label | 4 words | Aryan | Must | Draft: "Get it on Google Play" |
| C-04 | Trust line under CTA | under 60 characters | Aryan | Should | To write |
| C-05 | Features section heading and intro | heading 6 words, intro 1 line | Aryan | Must | To write |
| C-06 | Five feature titles and descriptions | title 4 words, description 20 words | Aryan | Must | To write |
| C-07 | Secondary features strip text | 3 short items | Aryan | Should | To write |
| C-08 | Footer tagline | 1 line | Aryan | Must | To write |
| C-09 | Meta title and description | 60 and 160 characters | Aryan or Claude draft | Must | Draft in section 18 |
| C-10 | Alt text for every image | 1 sentence each | Aryan | Must | To write |
| C-11 | Privacy policy text | 1 page | Aryan | Must | To write |
| C-12 | 404 page message | 1 line | Aryan | Could | To write |

### 20.2 Visual assets

| ID | Asset | Spec | Owner | Priority |
| --- | --- | --- | --- | --- |
| A-01 | Logo (SVG, light and dark if needed) | Vector | Aryan | Must |
| A-02 | Hero app screenshot or mockup | 2x export, PNG or WebP | Aryan (Figma) | Must |
| A-03 | Feature screenshots (5) | 2x export | Aryan (Figma) | Must |
| A-04 | Feature icons (5–8) | SVG, single color | Aryan (Figma) | Must |
| A-05 | Open Graph image | 1200×630 PNG | Aryan (Figma) | Must |
| A-06 | Favicon and app icon | 512px PNG source | Aryan | Must |
| A-07 | Google Play badge | Official asset from Google | Developer | Must |
| A-08 | Demo video or loop | MP4 or WebM under 3MB | Aryan | Could |
| A-09 | Background shapes or illustrations | SVG | Aryan (Figma) | Should |

### 20.3 Accounts and access

| Item | Needed for |
| --- | --- |
| Domain name (purchased and DNS access) | Production URL |
| Vercel account | Hosting |
| GitHub repository | Source control, auto-deploy |
| Google Play listing URL or early-access link | CTA destination |
| Contact email address | Footer, privacy policy |
| Figma file access | Design extraction |

### 20.4 Copy guidelines

- Plain, calm language. No hype words, no exclamation marks.
- Speak to the reader as "you".
- Lead with the outcome ("see where your money goes"), not the mechanism.
- Describe what the app does, not what it guarantees financially.
- Keep each feature description to one idea.

## 21. QA plan

Testing starts on day 5 and finishes on day 6. Android Chrome and the Instagram in-app browser are the priority targets because that is where traffic comes from.

### 21.1 Device and browser matrix

| Priority | Environment | Why |
| --- | --- | --- |
| P0 | Android Chrome, 360×800 and 412×915 | Main audience |
| P0 | Instagram in-app browser on Android | Traffic source |
| P0 | Desktop Chrome, 1440 and 1920 wide | Desktop-first design |
| P1 | Desktop Safari, Firefox, Edge | Reviewers, investors |
| P1 | iPhone Safari | Visitors who open links on iOS (Play Store won't install there, but the page must still render) |
| P1 | Tablet, 768 and 1024 wide | Intermediate breakpoints |
| P2 | Samsung Internet | Common on Samsung phones in India |
| P2 | Throttled Slow 4G profile | Realistic network |

### 21.2 Functional test cases

| ID | Test | Expected result |
| --- | --- | --- |
| T-01 | Load the page on each P0 environment | No console errors; all sections render |
| T-02 | Tap the hero Play Store button | Opens the Play listing (or shows coming-soon state) in a new tab |
| T-03 | Check the Play Store URL in each CTA | Same base URL, correct UTM content per location |
| T-04 | Tap the footer email | Opens mail client with correct address |
| T-05 | Tap the Privacy Policy link | Opens a live page |
| T-06 | Reload with JavaScript disabled | All text and images still visible |
| T-07 | Resize from 320px to 1920px | No horizontal scroll, no overlap, no clipped text |
| T-08 | Tab through the page with a keyboard | Logical order, visible focus, no traps |
| T-09 | Enable reduced motion in the OS | Animations are off or minimal |
| T-10 | Share the URL in WhatsApp and Instagram DM | Correct OG title, description and image appear |
| T-11 | Open a nonexistent URL | Custom 404 appears |
| T-12 | View page source | Title, meta description, canonical, JSON-LD present |

### 21.3 Visual QA against Figma

- Overlay the build on the Figma frame at 1440px and the mobile frame; spacing, type size and color match within 2px.
- Check that no bold weight above semibold is used and no section feels cluttered.
- Verify all text wraps gracefully with longer or shorter copy than the design.

### 21.4 Automated checks

| Tool | Check | Pass condition |
| --- | --- | --- |
| Lighthouse (mobile) | All four categories | 90+ |
| axe DevTools or Lighthouse a11y | Accessibility violations | Zero critical or serious |
| PageSpeed Insights | Core Web Vitals on production URL | All green |
| Rich Results Test | JSON-LD validity | No errors |
| Link checker | Broken links | Zero |

### 21.5 Bug severity

| Severity | Definition | Action |
| --- | --- | --- |
| Blocker | CTA broken, page blank, layout unusable on a P0 device | Fix before launch |
| Major | Visible layout break, wrong copy, failed a11y check | Fix before launch |
| Minor | Small spacing or polish issue | Fix if time allows |

## 22. Deployment and launch checklist

### 22.1 Environments

| Environment | URL | Trigger | Purpose |
| --- | --- | --- | --- |
| Local | localhost:3000 | Dev server | Development |
| Preview | Auto-generated Vercel URL per pull request | Push to a branch | Review and QA |
| Production | Custom domain | Merge to `main` | Public site |

### 22.2 Deployment steps

1. Push the repository to GitHub.
2. Import the repo into Vercel; framework preset Next.js, default build settings.
3. Confirm the production build passes with zero warnings that affect output.
4. Add the custom domain in Vercel; set DNS records at the registrar.
5. Wait for HTTPS certificate issuance; confirm HTTP redirects to HTTPS.
6. Choose the canonical host (with or without `www`) and redirect the other.
7. Enable Vercel Analytics if chosen in section 19.
8. Submit the sitemap to Google Search Console and verify the domain.

### 22.3 Pre-launch checklist

- [ ] All Must content and assets from section 20 delivered and placed
- [ ] Final Figma match signed off by Aryan at desktop and mobile
- [ ] Play Store listing live, or coming-soon state confirmed
- [ ] `PLAY_STORE_URL` and UTM parameters verified on all CTAs
- [ ] Privacy Policy page live and linked
- [ ] Contact email working (send a test message)
- [ ] Lighthouse mobile 90+ in all four categories on the production URL
- [ ] All P0 QA test cases pass
- [ ] Open Graph preview checked on WhatsApp and Instagram
- [ ] Favicon and web manifest load
- [ ] 404 page works
- [ ] `robots.txt` allows indexing; sitemap resolves
- [ ] No placeholder text, lorem ipsum or console errors remain

### 22.4 Launch day

- [ ] Merge to `main`; confirm the production deployment succeeds
- [ ] Open the live URL on a real Android phone over mobile data
- [ ] Tap through to the Play Store from each CTA
- [ ] Add the URL to the Instagram bio and first post, using the UTM-tagged link
- [ ] Record the launch time and baseline metrics

### 22.5 Rollback

Vercel keeps every deployment. If a serious issue appears, promote the previous deployment to production from the Vercel dashboard; no code change is needed.

### 22.6 Handover

- Short README: how to run, build, deploy, and where to change copy, links and the `APP_LIVE` flag.
- All copy lives in `lib/constants.ts` and the features array, so non-developers can edit it safely.
- No CMS in v1, per the brief; copy changes are a code edit and a redeploy.

## 23. Risks and open questions

### 23.1 Risk register

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
| --- | --- | --- | --- | --- | --- |
| R-01 | Play Store listing isn't live at launch, so the CTA has no destination | High | High | Use the early-access link, or the coming-soon state controlled by `APP_LIVE` | Aryan |
| R-02 | No privacy policy blocks the Play listing and weakens trust | High | High | Write and publish a one-page policy before launch | Aryan |
| R-03 | Desktop-first design underperforms on Instagram's mobile traffic | Medium | High | QA mobile as P0; confirm mobile Figma frame is complete | Aryan |
| R-04 | No analytics, so success can't be measured | High | Medium | UTM links plus Vercel Analytics | Developer |
| R-05 | Copy or assets arrive late and miss the one-week deadline | Medium | High | Deadline for Must content is day 2; use clearly marked placeholders after that | Aryan |
| R-06 | Page weight from large screenshots slows loading on mobile data | Medium | Medium | Export 2x WebP, enforce the 1.5MB budget | Developer |
| R-07 | Figma details (states, mobile frames) are missing for edge cases | Medium | Medium | List gaps on day 1; decide in one batch | Aryan |
| R-08 | Secondary features advertised before they ship | Medium | Medium | Confirm launch scope before publishing copy | Aryan |
| R-09 | Instagram in-app browser renders differently | Low | Medium | Test it as a P0 environment | Developer |
| R-10 | Domain or DNS delays | Low | Medium | Launch on the Vercel URL first, attach the domain after | Aryan |

### 23.2 Assumptions

- The Figma file is final and includes a mobile frame for each section.
- The app name Montrack and the headline are final.
- The site is static; no user data is collected, so no consent banner is needed in v1.
- One developer builds it; Aryan reviews and supplies content.
- Only English content is needed.

### 23.3 Dependencies

- Content and assets (section 20) before day 3.
- Play Store listing URL before launch day.
- Domain and DNS access before day 7.

### 23.4 Open questions

| # | Question | Needed by | Default if unanswered |
| --- | --- | --- | --- |
| Q-1 | Is the Play Store listing (or early-access link) available by launch? | Day 4 | Coming-soon CTA |
| Q-2 | What domain will the site use? | Day 6 | Vercel URL |
| Q-3 | Does the Figma include a top navigation bar? | Day 1 | No top bar |
| Q-4 | Do shared budgets, goals and bill reminders ship at launch? | Day 2 | Show as a small "also includes" strip |
| Q-5 | Is a mobile Figma frame ready for every section? | Day 1 | Derive from desktop and review with Aryan |
| Q-6 | Add Vercel Analytics in v1? | Day 3 | Yes |
| Q-7 | Who writes the privacy policy, and by when? | Day 4 | Aryan, using a standard template |
| Q-8 | Support email address for the footer? | Day 3 | Required, no default |
| Q-9 | Include the optional demo video in the hero? | Day 3 | No video |
| Q-10 | Should the page carry a standard disclaimer that Montrack is a tracking tool, not financial advice? | Day 4 | Yes, one line in the footer |

## 24. Post-launch roadmap

Not part of the one-week build. Sequence these after two weeks of real traffic data.

| Phase | Item | Trigger or reason |
| --- | --- | --- |
| v1.1 | Add GA4 or event tracking for CTA clicks and scroll depth | Need finer funnel data |
| v1.1 | Terms of Use page | Legal completeness |
| v1.1 | Real testimonials and a user count once available | Social proof lifts conversion |
| v1.2 | FAQ section (privacy, pricing, data, bank link) | Reduces objections seen in comments and DMs |
| v1.2 | "How it works" section with three steps | Clearer onboarding story |
| v1.2 | Short demo video in the hero | Show entry speed in seconds |
| v2 | Waitlist or email capture (needs a backend or form service) | If launch is staged |
| v2 | Hindi version of the page | Wider audience beyond English readers |
| v2 | A/B test headline and hero image | Once traffic is steady |
| v2 | Blog or help center for SEO | Long-term organic traffic |
| v2 | iOS badge and platform detection | If an iOS app is built |

### Document history

| Version | Change |
| --- | --- |
| 1.0 | Summary PRD: goals, scope, requirements, timeline |
| 2.0 | Detailed PRD: personas, functional requirements, design system, motion, architecture, QA, launch plan, risks |
