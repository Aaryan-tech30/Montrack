# Montrack Landing Page: Design System

Reverse-engineered from the final landing page design (`Landing_Page.png`, 1440 × 4563 px, desktop frame).
Version 1.0 · Owner: Aryan

---

## 0. How to read this document

**Method.** Colours, positions and sizes were measured by sampling pixels from the PNG. Typography and effects were judged visually. Nothing here was read from the Figma file itself, so Figma remains the source of truth where the two differ.

**Evidence tags** (used on every table row):

| Tag | Meaning |
|---|---|
| **M** | Measured directly from pixels (high trust, ±1–2 px or ±2 hex steps from anti-aliasing) |
| **E** | Estimated visually (verify in Figma before shipping) |
| **I** | Inferred from the design; not observable in a static image |
| **R** | Recommendation that preserves the original look; not in the design |

**Confidence:** High / Medium / Low.

**Limits of a static screenshot.** No hover, focus, active, loading or scroll behaviour can be observed. Section 9 separates what is inferred from what is recommended. Only the desktop frame was provided, so everything in Section 12 (responsive) is a recommendation.

---

## 1. Page anatomy

| # | Section | Y range (px, 1440 frame) | Summary |
|---|---|---|---|
| 1 | Hero (nav + headline + CTA + device mockups) | 0 – 960 | Deep-blue-to-white sky gradient, centered headline, one phone with two tilted floating cards |
| 2 | Trust strip | 1103 – 1315 | Left-aligned caption, six greyscale logos in one row |
| 3 | Feature 1: "See Where Your Money Goes" | 1556 – 2192 | Text left, lavender-blue panel right |
| 4 | Feature 2: "Manage Your Budget With Confidence" | 2320 – 2956 | Panel left (pink-lilac), text right |
| 5 | Feature 3: "Track Every Expense, Your Way" | 3084 – 3720 | Text left, sky-blue panel right |
| 6 | Footer | 3820 – 4563 | Social row, description, link columns, newsletter, giant faded wordmark |

Section rhythm: the three feature sections are separated by exactly **128 px** (M, High).

---

## 2. Visual audit by section

### 2.1 Navigation (M/E)

| Property | Value | Tag |
|---|---|---|
| Logo | Mark + "Montrack" wordmark, white, left at x = 120, vertically centered at y ≈ 45 | M |
| Link group | Glass pill, x 432–1007 (575 wide), y ≈ 25–65 (40 tall), fully rounded | M |
| Pill fill | White at about 10% over the hero blue (#1A7ED6 on #0170D1) | M |
| Pill border | 1 px, white at about 40% (#70AEE5 on #0170D1) | M |
| Links | Features ⌄ · How it works · Solutions ⌄ · About · Contact; white, about 15 px regular; chevrons on two items | E |
| CTA | "Join waitlist" button at far right (x 1205–1313, about 30 tall), accent fill with a faint outer halo ring | M |

**Why it works:** the translucent pill floats over the gradient without adding a heavy bar, which keeps the "minimal" tone from the brief. The CTA is the only saturated element in the header, so it reads as the action.

### 2.2 Hero (M/E)

- Centered stack: H1, two-line subheadline, one white button. Everything sits on the horizontal axis at x = 720.
- H1 "Take Control of Your Money." white, tight tracking, one line, spanning about 350–1085 px.
- Subheadline, two lines, white, about 85% opacity feel.
- Button "Start for free": white, 158 × 43, radius about 8, dark label.
- Device cluster below: one phone centered (about 285 px wide, near-black bezel) flanked by two white floating cards tilted in mirrored directions (about ±5°, E/Low).
- Decorative layers: bright accent arcs at left and right, thin concentric rings behind the phone, photographic clouds, dot-grid texture at the top.
- The hero fades to pure white at y ≈ 960, so the next section needs no divider.

### 2.3 Trust strip (M)

- Caption "Trusted by leading workforce teams across the globe" in two lines, left-aligned at x = 120, colour #62748E, about 24 px.
- Six logos in a single row (y 1278–1315, about 37 px tall), all desaturated to grey (sampled #6A6A6A to #A8A8A8), evenly spaced across about 100–1340.
- See Section 16: this section conflicts with the product facts and the PRD.

### 2.4 Feature sections (M)

Repeating two-column module, columns mirror on alternate sections.

| Property | Value | Tag |
|---|---|---|
| Container | 1200 px (x 120–1320) | M |
| Columns | 2 × 567 px, gap about 64 px (1200 = 2 × 568 + 64) | M |
| Panel | 567 × 636 px (about 8:9), radius about 24 px | M |
| Panel fill | Flat tint, one hue per section (see Section 3.3) | M |
| Panel content | Phone mockup (about 285 px wide) centered, cropped by the panel bottom, plus one white overlay card that breaks out of the phone | M |
| Text column | Vertically centered against the panel | M |
| Heading | 2 lines, about 48 / 60 px, ink colour #11181C, tight tracking | E |
| List | Four rows with 1 px dividers; the second row is expanded with a description and a 2 px coloured underline | M |

**Why it works:** the flat pastel panel isolates the product shot from the white page, so the phone becomes the single focal object. Alternating sides prevents the page from reading as a template.

### 2.5 Footer (M)

- Row 1: four social items (Instagram, Twitter/X, LinkedIn, Facebook) in uppercase, separated by thin vertical dividers.
- Row 2 left: description sentence, then "Never miss the best deals" with an email pill and cyan "Subscribe" button.
- Row 2 right: three link columns (Products, Company, Resources) at x = 674 / 884 / 1094, a 34 px link pitch, and legal links on the bottom line.
- Bottom: oversized logo + wordmark watermark in near-white grey that fades downward.
- The footer starts at x = 80, while all other sections start at x = 120 (see Section 16).

---

## 3. Colour system

### 3.1 Measured palette

| Name | HEX | RGB | HSL | Usage | Role | Tag / Conf. |
|---|---|---|---|---|---|---|
| Hero Deep Blue | #0170D1 | 1, 112, 209 | 208°, 99%, 41% | Hero top background | Brand / surface | M / High |
| Hero Mid Blue | #017EDD | 1, 126, 221 | 206°, 99%, 43% | Hero at y ≈ 300 | Gradient stop | M / High |
| Accent Cyan | #00A5FF | 0, 165, 255 | 201°, 100%, 50% | Join waitlist, Subscribe, hero arcs, Feature 3 underline | Accent / interactive | M / High |
| Accent Highlight | #53C2FF | 83, 194, 255 | 201°, 100%, 66% | 1 px top edge of the accent button | Highlight | M / Medium |
| Sky 500 | #4CB7F7 | 76, 183, 247 | 203°, 91%, 63% | Hero at y ≈ 500 | Gradient stop | M / Medium |
| Sky 300 | #A0DDFF | 160, 221, 255 | 201°, 100%, 81% | Hero at y ≈ 600 | Gradient stop | M / Medium |
| Sky 100 | #DCF3FF | 220, 243, 255 | 201°, 100%, 93% | Hero at y ≈ 700 | Gradient stop | M / Medium |
| Sky 50 | #F7FCFF | 247, 252, 255 | 204°, 100%, 98% | Hero at y ≈ 800 | Gradient stop | M / Medium |
| White | #FFFFFF | 255, 255, 255 | 0°, 0%, 100% | Page background, cards, hero button | Surface | M / High |
| Ink | #11181C | 17, 24, 28 | 202°, 24%, 9% | Headings, phone bezel | Text primary | M / High |
| Row Text | #363A40 | 54, 58, 64 | 215°, 8%, 23% | Feature list labels | Text secondary | M / High |
| Muted Text | #70757E | 112, 117, 126 | 218°, 6%, 47% | Feature descriptions | Text muted | M / High |
| Slate Text | #62748E | 98, 116, 142 | 215°, 19%, 49% | Trust caption | Text muted | M / High |
| Navy Text | #394466 | 57, 68, 102 | 225°, 28%, 31% | Footer headings, social labels | Text strong | M / High |
| Footer Link | #777C91 | 119, 124, 145 | 228°, 11%, 52% | Footer links and description | Text muted | M / Medium |
| Legal Grey | #9095A5 | 144, 149, 165 | 226°, 10%, 61% | Footer legal links | Text disabled | M / Medium |
| Divider | #E6E8EB | 230, 232, 235 | 216°, 11%, 91% | 1 px list dividers | Border | M / High |
| Input Fill | #F0F1F3 | 240, 241, 243 | 220°, 11%, 95% | Footer email pill | Surface | M / High |
| Watermark Top | #E6E7EC | 230, 231, 236 | 230°, 14%, 91% | Footer logo mark | Decorative | M / Medium |
| Watermark Bottom | #F9F9FA | 249, 249, 250 | 240°, 9%, 98% | Footer wordmark fade | Decorative | M / Medium |

### 3.2 Feature panel tints and underlines (the section theme)

Each feature section carries its own hue, applied to the panel and to the 2 px underline of the expanded row.

| Theme | Panel fill | Underline | Hue family |
|---|---|---|---|
| Feature 1 | #D0D2FF (237°, 100%, 91%) | #7A7CA4 | Periwinkle |
| Feature 2 | #EDCFFF (279°, 100%, 91%) | #AA8EBB | Lilac |
| Feature 3 | #B7E6FF (201°, 100%, 86%) | #01A5FF | Sky (matches accent) |

All M / High for fills and underlines. Panel edges are about 3% darker than the centre (#CACCF8 near the border versus #D0D2FF inside), which suggests a faint inner edge or inner shadow (E / Low).

### 3.3 Product-UI colours visible inside the mockups

These belong to the app, not the landing page, but the page reuses them as decoration.

| Name | HEX | Where | Tag / Conf. |
|---|---|---|---|
| Chart purple (top) | #BCABEC | Weekly bar, top | M / Medium |
| Chart purple (bottom) | #8061DB | Weekly bar, bottom | M / Medium |
| Progress purple | #A18CE6 | Budget progress bar | M / Medium |
| Progress track | #E2E4FF | Progress track | M / High |
| Category purple (stacked bar) | #9656F6 | "By Category" bar | M / Medium |
| Indigo figure | #3B2C6E | "Total Spendings" amount | M / Medium |
| Chip backgrounds | #F9EEFF · #E5F6FF · #F3FCF3 · #FFF8ED | Shopping · Travel · Groceries · Household | M / High |
| Income green | about #297A3A | Income text | M / Low (anti-aliased) |
| Expense red | about #924331 | Expense text | M / Low (anti-aliased) |

### 3.4 Colour relationships present

- **Monochromatic blue:** the hero is a single hue (about 201°–208°) varying only in lightness and saturation.
- **Analogous:** periwinkle (237°) and sky (201°) panels sit about 36° apart, with lilac (279°) about 42° beyond; the three panel tints form an analogous run.
- No complementary, triadic or tetradic relationship is present. The only warm tones (orange chip, red expense) live inside the product mockups, not in the page chrome.

### 3.5 Semantic tokens (summary; full list in Section 14)

| Token | Value |
|---|---|
| `color-primary` | #0170D1 |
| `color-accent` / `color-interactive` | #00A5FF |
| `color-background` | #FFFFFF |
| `color-surface` | #F0F1F3 |
| `color-text-primary` | #11181C |
| `color-text-secondary` | #363A40 |
| `color-text-muted` | #70757E |
| `color-border` | #E6E8EB |
| `color-disabled` | #9095A5 |

---

## 4. Gradients

Only one true gradient system is used on the page chrome (the hero sky). Everything else is flat fill or a short fade.

| ID | Name | Type | Where | Tag / Conf. |
|---|---|---|---|---|
| G1 | Hero sky | Linear, 180°, multi-stop | Hero background | M / High (endpoints), Medium (mid stops) |
| G2 | Accent button | Flat #00A5FF + 1 px inner top highlight | Join waitlist, Subscribe | M / Medium |
| G3 | Chart bars | Linear, 180°, #BCABEC to #8061DB | Bars in mockups | M / Medium |
| G4 | Watermark fade | Linear, 180°, #E6E7EC to #F9F9FA to transparent | Footer logo | M / Medium |
| G5 | Phone screen header | Blue fading to white inside the phone | Phone top area | E / Low |

### G1: Hero sky (sampled down a clean column, hero height about 960 px)

| Y (px) | Colour |
|---|---|
| 0–200 | #0170D1 |
| 300 | #017EDD |
| 400 | #1091E9 |
| 500 | #4CB7F7 |
| 600 | #A0DDFF |
| 700 | #DCF3FF |
| 800 | #F7FCFF |
| 960 | #FFFFFF |

```css
--gradient-hero-sky: linear-gradient(
  180deg,
  #0170D1 0%,
  #0170D1 20%,
  #017EDD 31%,
  #1091E9 42%,
  #4CB7F7 52%,
  #A0DDFF 62%,
  #DCF3FF 73%,
  #F7FCFF 83%,
  #FFFFFF 100%
);
```

The left edge reads lighter than the right around y = 340–500 because the bright accent arc crosses there. That is the arc layer (Section 5), not a second gradient.

### G3: Chart bars (inside mockups)

```css
--gradient-chart-bar: linear-gradient(180deg, #BCABEC 0%, #8061DB 100%);
```

### G4: Footer watermark

```css
--gradient-watermark: linear-gradient(180deg, #E6E7EC 0%, #F4F5F7 45%, rgba(249,249,250,0) 100%);
/* Apply as background-clip: text / SVG fill on the logo + wordmark. */
```

### Gradients not present

No conic gradients, mesh gradients, gradient borders or gradient text were observed.

---

## 5. Textures, patterns and decorative layers

Analysed separately from gradients. No noise, grain, paper, metal or fabric texture was found.

| ID | Layer | Appearance | Where | Tag / Conf. |
|---|---|---|---|---|
| T1 | Dot grid (halftone) | Small white dots on a regular grid, brightness varies dot to dot, densest at the top and fading out by about y = 320 | Hero background; also the header of the phone screen | E / Medium |
| T2 | Concentric rings | Thin 1 px light-blue circles centred behind the phone, widening outward | Hero, behind the device cluster | E / Low |
| T3 | Accent arcs | Thick bands in accent cyan (#04A6FF–#05A7FF sampled), one on the left (y about 360–420, rising from the edge), one large swoosh on the right (from about (1150, 420) up to (1440, 150)) | Hero | M (colour) / E (shape) |
| T4 | Clouds | Soft white photographic clouds, about 4–5 clusters: left (y 440–520), centre-left (y 445–520), right (y 385–480) | Hero | E / Low (likely raster) |
| T5 | Glass | Pill with 10% white fill and 40% white border (no visible blur measurable on a flat gradient) | Nav pill, accent-button halo ring | M / Medium |
| T6 | Watermark fade | Oversized logo and wordmark in near-white grey fading to white | Footer bottom | M / Medium |

### T1: Dot grid recreation (estimates, verify spacing in Figma)

Measured pitch is about 8 px (peaks at roughly 8 px intervals along a sampled row), dot diameter about 2 px.

```css
.texture-dots {
  background-image: radial-gradient(circle, rgba(255, 255, 255, 0.28) 1px, transparent 1.6px);
  background-size: 8px 8px;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.6) 45%, transparent 330px);
          mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.6) 45%, transparent 330px);
  pointer-events: none;
}
```

For the "random brightness" look, export the dot field from Figma as a single SVG or WebP and use it as the background image instead of a CSS pattern.

### T2: Rings recreation (estimate)

```svg
<svg viewBox="0 0 1440 960" fill="none" aria-hidden="true">
  <g stroke="#00A5FF" stroke-opacity="0.3" stroke-width="1">
    <circle cx="720" cy="900" r="260"/>
    <circle cx="720" cy="900" r="340"/>
    <circle cx="720" cy="900" r="420"/>
    <circle cx="720" cy="900" r="500"/>
    <circle cx="720" cy="900" r="580"/>
  </g>
</svg>
```

The centre, radii and count are estimates. Export the real ring group from Figma as SVG.

### Layer order in the hero (back to front)

1. Sky gradient (G1)
2. Dot grid (T1), top only
3. Concentric rings (T2)
4. Accent arcs (T3)
5. Clouds (T4)
6. Floating cards and phone
7. Nav, headline, subheadline, CTA

---

## 6. Typography

The exact typefaces could not be confirmed from pixels. Headline and UI text look like one neo-grotesque family. **Estimate: Inter** for UI text (High-Medium) and **Inter / Inter Tight** with strong negative tracking for display (Low-Medium). Read the real font names from the Figma text styles and replace the estimate.

| Role | Size / line-height | Weight | Tracking | Colour | Tag / Conf. |
|---|---|---|---|---|---|
| Display / Hero H1 | about 64 / 72 px | Medium (500) | about -0.04em | #FFFFFF | E / Medium |
| Hero subheadline | about 16 / 26 px | Regular (400) | 0 | White at about 85% | E / Medium |
| Section heading (H2) | about 48 / 60 px (measured line pitch 60 px, cap height 34 px) | Medium (500) | about -0.04em | #11181C | M-E / Medium |
| Trust caption | about 24 / 30 px | Regular | 0 | #62748E | M-E / Medium |
| Feature row label | about 20 / 28 px | Regular to Medium | 0 | #363A40 | E / Medium |
| Feature row description | about 14 / 20 px | Medium | 0 | #70757E | E / Medium |
| Nav link | about 15 px | Regular | 0 | #FFFFFF | E / Medium |
| Button label | about 14–15 px | Medium | 0 | #11181C (on white) / #FFFFFF (on accent) | E / Medium |
| Footer heading | about 14 px, uppercase | Medium | slight positive | #394466 | E / Medium |
| Footer link | about 14 px | Regular | 0 | #777C91 | E / Medium |
| Social label | about 14 px, uppercase | Regular | 0 | #394466 | E / Medium |
| Legal | about 12 px, underlined | Regular | 0 | #9095A5 | E / Medium |

Observations tied to the brief:

- Headings use a medium weight with heavy negative tracking. This delivers the "minimal, not bold" direction. Keep weights at 500 or below for headings.
- The footer wordmark is very bold, but it is a decorative asset at about 5% contrast, not text.

### Type scale tokens

```css
:root {
  --font-family-display: "Inter Tight", "Inter", system-ui, sans-serif; /* estimate */
  --font-family-body:    "Inter", system-ui, -apple-system, "Segoe UI", sans-serif; /* estimate */

  --font-weight-regular: 400;
  --font-weight-medium: 500;

  /* Fluid sizes: desktop value is the measured/estimated size; minimums are recommendations */
  --text-display: clamp(2.5rem, 1.4rem + 4.4vw, 4rem);   /* 40 → 64px */
  --text-h2:      clamp(2rem, 1.3rem + 2.8vw, 3rem);     /* 32 → 48px */
  --text-h3:      clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);/* 20 → 24px (trust caption) */
  --text-body-lg: 1.25rem;                                /* 20px feature labels */
  --text-body:    1rem;                                   /* 16px hero subhead */
  --text-body-sm: 0.875rem;                               /* 14px descriptions, footer */
  --text-caption: 0.75rem;                                /* 12px legal */

  --leading-display: 1.125;  /* 72/64 */
  --leading-h2: 1.25;        /* 60/48 */
  --leading-body: 1.6;
  --leading-tight: 1.4;

  --tracking-display: -0.04em;
  --tracking-h2: -0.04em;
  --tracking-normal: 0;
  --tracking-overline: 0.04em;
}
```

---

## 7. Spacing, grid and layout

### Measured layout facts

| Item | Value | Tag |
|---|---|---|
| Frame width | 1440 px | M |
| Page container | 1200 px, x 120–1320 | M |
| Feature columns | 2 × 567 px (about 568) with a 64 px gap | M |
| Feature panel size | 567 × 636 px | M |
| Gap between feature sections | 128 px | M |
| Text row pitch (collapsed) | 69 px (68 px + 1 px divider) | M |
| Expanded row height | 115 px | M |
| Footer link pitch | 34 px | M |
| Footer link columns | x = 674, 884, 1094 (210 px pitch) | M |
| Footer left edge | x = 80 (does not match page container) | M |

### Spacing scale (8 px base, all values observed or directly implied)

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;   /* list row padding (E) */
  --space-6: 24px;
  --space-7: 32px;
  --space-8: 48px;
  --space-9: 64px;   /* feature column gap */
  --space-10: 80px;  /* footer inset */
  --space-11: 96px;
  --space-12: 128px; /* section gap */
}
```

### Layout tokens

```css
:root {
  --container-max: 1200px;
  --container-pad: clamp(20px, 5vw, 120px); /* 120px at 1440 */
  --grid-cols: 2;
  --grid-gap: 64px;
  --section-gap: 128px;
  --breakpoint-sm: 600px;   /* recommended */
  --breakpoint-md: 1024px;  /* recommended */
  --breakpoint-lg: 1440px;
}
```

---

## 8. Components

### 8.1 Glass nav pill

| Property | Value | Tag |
|---|---|---|
| Size | 575 × 40 px | M |
| Radius | full (999px) | M |
| Background | rgba(255,255,255,0.10) | M |
| Border | 1px solid rgba(255,255,255,0.40) | M |
| Link text | 15px, white | E |
| Item gap | about 30 px | E |

### 8.2 Button: light (hero "Start for free")

| Property | Value | Tag |
|---|---|---|
| Size | 158 × 43 px | M |
| Background | #FFFFFF (sampled #FCFCFC) | M |
| Label | #11181C, 14–15px medium | E |
| Radius | about 8px | E |
| Shadow | none visible | M |

### 8.3 Button: accent ("Join waitlist", "Subscribe")

| Property | Value | Tag |
|---|---|---|
| Fill | #00A5FF | M |
| Top edge highlight | 1px inner #53C2FF (about white 35%) | M |
| Label | #FFFFFF 14px | E |
| Join waitlist size | 108 × 30 px, radius about 6px | M / E |
| Subscribe size | 112 × 44 px, fully rounded | M |
| Halo (Join waitlist only) | About 5 px ring of white at about 12% with a faint border | M / Medium |

Contrast warning: white on #00A5FF is 2.68:1 (see Section 13).

### 8.4 Feature panel

Flat tinted rounded rectangle, 567 × 636, radius about 24, holding a centered phone (285 px wide, near-black #11181C bezel about 8 px) cropped by the panel bottom, with one white overlay card.

Overlay card: about 358 × 269 px, radius about 14 px, white, soft ambient shadow, offset about 38 px left of the phone and overlapping it, so one chart "breaks out" of the device.

### 8.5 Feature list row (accordion / tab)

| State | Look |
|---|---|
| Collapsed (3 per section) | Label 20px #363A40, 20px vertical padding, 1px bottom border #E6E8EB, 69px total |
| Expanded (the 2nd row in each section) | Label plus 2-line description (14px #70757E), 2px bottom line in the section's theme colour instead of the grey divider, 115px total |

### 8.6 Trust strip

Caption (24px, #62748E) plus logo row. Logos are flattened to grey so no third-party brand colour enters the palette.

### 8.7 Footer elements

| Element | Spec | Tag |
|---|---|---|
| Social row | 4 cells, uppercase 14px #394466, icon 18px left of the label, thin vertical dividers between cells | M |
| Column heading | Uppercase 14px #394466 | M |
| Link | 14px #777C91, 34px pitch | M |
| Email pill | About 361 × 44, fill #F0F1F3, fully rounded, envelope icon + placeholder, Subscribe button inset on the right | M |
| Legal row | 12px underlined #9095A5; copyright right-aligned | M |
| Vertical divider | 1px, very light, between left block and link columns | M |

### 8.8 Chips (inside mockups, reusable)

Fully rounded, tinted background (#F9EEFF, #E5F6FF, #F3FCF3, #FFF8ED), small leading icon, label and amount in the same hue family as the chip. Consistent height about 28 px.

---

## 9. Interaction states

**Directly observed:** none. The file is a static frame.

**Inferred (I):**

- The feature list is a tab or accordion. Each section shows exactly one expanded row with a coloured underline, which is the usual selected-state pattern. Selecting a row likely changes the visual in the panel. (Medium)
- The nav items with chevrons (Features, Solutions) imply dropdown menus. (Medium) Note: the PRD scope is a single page with no dropdown destinations; see Section 16.
- The arrow icon in "Subscribe ↗" implies a submit action. (Low)

**Recommended (R), staying inside the existing language:**

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
}

/* Light button */
.btn-light { transition: transform var(--duration-fast) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out); }
.btn-light:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(1, 60, 130, 0.22); }
.btn-light:active { transform: translateY(0) scale(0.98); }
.btn-light:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }

/* Accent button */
.btn-accent { transition: background-color var(--duration-fast) var(--ease-out), transform var(--duration-fast) var(--ease-out); }
.btn-accent:hover { background-color: #0096E8; }
.btn-accent:active { background-color: #0087D0; transform: scale(0.98); }
.btn-accent:focus-visible { outline: 2px solid #11181C; outline-offset: 3px; }

/* Nav links */
.nav-link { opacity: 0.9; transition: opacity var(--duration-fast) ease; }
.nav-link:hover { opacity: 1; }

/* Feature row */
.feature-row { transition: border-color var(--duration-base) var(--ease-out); }
.feature-row[aria-expanded="true"] { border-bottom: 2px solid var(--feature-line); }
.feature-row__desc { overflow: hidden; transition: grid-template-rows var(--duration-base) var(--ease-out), opacity var(--duration-base) ease; }

/* Footer links */
.footer-link { transition: color var(--duration-fast) ease; }
.footer-link:hover { color: #394466; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
}
```

Disabled state for the accent button (coming-soon, see PRD section 14.5): background #9095A5 at 40% opacity equivalent, `cursor: not-allowed`.

Entrance animation suggestion (R): fade up 12 px over 400 ms for the hero text stack, then the phone cluster; scroll-reveal each feature panel once. No parallax.

---

## 10. Shadow, depth and border system

The design is mostly flat. Depth comes from layering (white cards over tinted panels, floating cards over the sky), not from heavy shadows.

| Token | Value | Use | Tag / Conf. |
|---|---|---|---|
| `shadow-none` | none | Buttons, panels, chips | M / High |
| `shadow-card` | `0 8px 30px rgba(17, 24, 28, 0.10)` | White overlay cards inside panels | E / Low |
| `shadow-float` | `0 20px 50px rgba(1, 60, 130, 0.18)` | Tilted hero cards, phone | E / Low |
| `shadow-halo` | `0 0 0 5px rgba(255, 255, 255, 0.12)` | Join waitlist ring | M / Medium |
| `shadow-inset-top` | `inset 0 1px 0 rgba(255, 255, 255, 0.35)` | Accent button top highlight | M / Medium |
| `shadow-panel-edge` | `inset 0 0 0 1px rgba(0, 0, 0, 0.03)` | Feature panel edge (faint) | E / Low |

Borders: 1px `#E6E8EB` for list and footer dividers; 1px white 40% for glass; 2px theme colour for the active row line. No gradient borders or neumorphism present.

Radius scale (measured or estimated):

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 6px | Join waitlist button (E) |
| `radius-md` | 8px | Light button (E) |
| `radius-lg` | 14px | Overlay cards (E) |
| `radius-xl` | 24px | Feature panels (M) |
| `radius-full` | 999px | Nav pill, chips, input pill, Subscribe (M) |

---

## 11. Iconography and image treatment

| Item | Treatment | Tag |
|---|---|---|
| Nav chevrons | Thin outline chevron, about 10 px, white | E |
| Footer social icons | Outline/simple glyphs, about 18 px, #394466 | M |
| Envelope icon (input) | Outline, 16 px, grey | E |
| Category chip icons | Small filled glyph in each chip's hue, about 14 px | E |
| Logo mark | Bold geometric rising bars with a circle (sun/dot), white on blue, grey in the watermark | M |
| Trust logos | Greyscale only | M |
| Device mockups | Android frame, near-black #11181C bezel, about 8 px, screen radius matches device | M / E |
| Panels | Phone crops at the bottom edge so the content continues past the frame | M |

Style: outline icons for utility (nav, footer), filled tinted glyphs inside product chips. No duotone or image filters observed.

Image aspect ratio: feature panels 567 : 636 (about 8 : 9).

---

## 12. Responsive guidelines (recommendations only: only the desktop frame exists)

| Breakpoint | Layout |
|---|---|
| ≥ 1200 | As designed: 1200 container, 2-column features, full nav pill |
| 768 – 1199 | Feature columns remain two up with panel scaled to column width; nav pill shrinks (hide dropdown chevrons if needed); footer link columns wrap to two rows |
| 600 – 767 | Features stack: heading and list first, panel below; hero cards shrink and one overlaps behind the phone |
| < 600 | Single column. Nav collapses to logo + CTA + menu button (the pill becomes a menu sheet). H1 wraps to 2–3 lines (clamp min 40px). Hero floating cards are hidden or heavily cropped; keep the phone. Feature panels full width, radius 20px. Footer becomes one stacked column, social row becomes 2 × 2 |

Preserve at every width: the flat pastel panels, the 2px themed underline on the active row, the hero sky gradient and the white fade into the page.

Alternate-order sections (Feature 2) should always put the heading **above** the panel when stacked, so reading order matches the desktop order.

---

## 13. Accessibility audit (WCAG 2.2 AA)

Contrast ratios are computed from measured colours.

| Pair | Ratio | Requirement | Result |
|---|---|---|---|
| White H1 on #0170D1 | 4.95 | 3.0 (large) | Pass |
| White on #017EDD (hero y ≈ 300) | 4.18 | 4.5 for normal text | **Fail** for the subheadline if it sits here at 16px; verify its actual background position |
| White nav text on glass pill (#0B7FDC-ish) | 4.13 | 4.5 | **Fail (borderline)** at 15px |
| White "Join waitlist" / "Subscribe" on #00A5FF | 2.68 | 4.5 | **Fail** |
| Ink #11181C on #00A5FF | 6.68 | 4.5 | Pass (use as the alternative label colour) |
| Headings #11181C on white | 17.93 | 4.5 | Pass |
| Row label #363A40 on white | 11.44 | 4.5 | Pass |
| Row description #70757E on white | 4.63 | 4.5 | Pass (just) |
| Trust caption #62748E on white | 4.76 | 4.5 | Pass |
| Footer heading #394466 on white | 9.58 | 4.5 | Pass |
| Footer link #777C91 on white | 4.14 | 4.5 | **Fail** |
| Legal link #9095A5 on white | 2.99 | 4.5 | **Fail** |
| Placeholder (about #A9ADB8) on #F0F1F3 | about 1.99 | 4.5 | **Fail** |
| Feature underline #AA8EBB on white | 2.88 | 3.0 (non-text) | **Fail (borderline)**; #00A5FF = 2.68 also fails |
| Feature underline #7A7CA4 on white | 4.00 | 3.0 | Pass |

### Fixes that preserve the look

- Accent buttons: keep the fill #00A5FF but switch the label to **#11181C** (6.68:1), or darken the fill to about #0077C8 and keep white text. Do one of the two.
- Footer links: darken #777C91 to about #656A7F (about 5.3:1). Legal links: use #6E7385 or more.
- Placeholder: use #6B7280 (about 4.6:1 on #F0F1F3).
- Underlines: make the 2 px line at least 3:1 against white; Lilac #AA8EBB becomes about #8A6BA3, Sky becomes about #0087D0.
- Nav text on the hero: verify with the final background; add `text-shadow: 0 1px 2px rgba(0,60,130,0.25)` only if the ratio stays under 4.5.

### Other checks

- Focus: nothing is visible in a static frame. Use 2 px outlines with 3 px offset (white on blue, ink on white).
- Hit area: Join waitlist is 30 px tall. WCAG 2.2 target-size minimum is 24 px (passes), but 44 px is recommended on touch.
- The feature list must be real buttons or a tablist with `aria-expanded` / `aria-selected`; do not rely on the underline alone.
- Hover-only content: none observed. Keep it that way on touch devices.
- Mockup images need descriptive alt text (for example, "Montrack weekly spending chart"). Decorative layers (dots, rings, arcs, clouds, watermark) get empty alt / `aria-hidden`.
- Motion: respect `prefers-reduced-motion` (rule in Section 9).

---
