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

## 3A. Dark Mode colour system

This section extends Section 3 and leaves every Light Mode value in Sections 0–13 exactly as written. Dark Mode is documented in this section and in Sections 14–24.

**Where Dark Mode lives in this document**

| Topic | Section |
|---|---|
| Dark palette, brand colours retained, supporting colours | 3A (this section) |
| Light / Dark semantic token comparison and CSS | 14 |
| Dark gradients | 15 |
| Dark textures and decorative layers | 16 |
| Dark typography colour mapping | 17 |
| Dark component specifications | 18 |
| Dark interaction states | 19 |
| Dark shadows, borders and elevation | 20 |
| Dark product UI mockups | 21 |
| Dark accessibility audit | 22 |
| Theme switching architecture | 23 |
| CSS implementation examples and validation checklist | 24 |

**Additional evidence tag used for Dark Mode**

| Tag | Meaning |
|---|---|
| **D** | Dark Mode design decision (new, defined for this system; there is nothing in the screenshot to measure) |

All other tags (M, E, I, R) keep the meaning from Section 0. Brand colours carried over from Light Mode keep their original **M** tag.

### 3A.1 Design intent

- Foundation is a deep navy-charcoal (#0B1220), never pure black, so the blue brand reads as part of the same family.
- Elevation is shown by lightness steps and thin rings, not by large shadows (shadows are weak on dark surfaces).
- Brand blue and cyan are unchanged. Only supporting neutrals, tints and accessible text variants are new.
- The hero keeps its saturated brand blue at the top, then fades into the page background so there is no hard edge between the hero and the next section.
- Layout, dimensions, spacing, type scale and radii are identical to Light Mode. Only colour, shadow and edge treatments change.

### 3A.2 Foundation palette (Dark Mode)

| Name | HEX | RGB | HSL | Usage | Role | Tag / Conf. |
|---|---|---|---|---|---|---|
| Dark Background | #0B1220 | 11, 18, 32 | 220°, 49%, 8% | Page background, end of hero gradient, trust strip, feature sections | Background | D / High |
| Dark Surface | #111C2E | 17, 28, 46 | 217°, 46%, 12% | Primary cards and containers | Surface | D / High |
| Dark Elevated Surface | #18263A | 24, 38, 58 | 215°, 41%, 16% | Overlay cards, floating hero cards, dark phone cards | Elevated surface | D / High |
| Dark Surface Secondary | #1D2D42 | 29, 45, 66 | 214°, 39%, 19% | Secondary surfaces, hover fill on rows | Surface secondary | D / High |
| Dark Border | #293B52 | 41, 59, 82 | 214°, 33%, 24% | 1 px dividers (list rows, footer rules) | Border | D / High |
| Dark Text Primary | #F5F8FC | 245, 248, 252 | 214°, 54%, 97% | Headings, selected labels, light-button fill | Text primary | D / High |
| Dark Text Secondary | #CBD5E1 | 203, 213, 225 | 213°, 27%, 84% | Feature row labels, footer headings, social labels | Text secondary | D / High |
| Dark Text Muted | #94A3B8 | 148, 163, 184 | 215°, 20%, 65% | Descriptions, trust caption, footer links, placeholders | Text muted | D / High |
| Dark Text Disabled | #64748B | 100, 116, 139 | 215°, 16%, 47% | Disabled labels and icons (exempt from contrast rules) | Disabled | D / High |
| Dark Input Background | #172438 | 23, 36, 56 | 216°, 42%, 15% | Footer email pill fill | Input surface | D / High |
| Dark Input Border | #34465C | 52, 70, 92 | 213°, 28%, 28% | Decorative input outline (see 3A.4 for the accessible variant) | Border (decorative) | D / High |

| Token | Value | Usage |
|---|---|---|
| Dark Overlay | rgba(3, 10, 22, 0.72) | Modal and sheet scrims (none exist in the v1 page; reserved for the mobile menu sheet) |

### 3A.3 Brand colours retained in Dark Mode

All values below are the original Light Mode brand colours. None is changed. The last column states how each is used in Dark Mode, and where a brand colour is not accessible for a given use, which supporting variant replaces it for that use only.

| Brand colour | HEX | Dark Mode treatment | Classification |
|---|---|---|---|
| Hero Deep Blue | #0170D1 | Hero top background and primary brand fill. Not used for body text on dark surfaces (3.78:1 on #0B1220). | Original brand |
| Hero Mid Blue | #017EDD | Gradient colour only (Light Mode hero stop; not needed in the dark hero because the dark hero fades earlier) | Original brand |
| Accent Cyan | #00A5FF | Accent button fill, active underline (Feature 3), arcs, rings. Usable as text and graphics on dark (6.98:1 on #0B1220). | Original brand |
| Accent Highlight | #53C2FF | Top edge highlight on the accent button; link and focus-ring colour on dark surfaces (9.39:1) | Original brand |
| Sky 500 | #4CB7F7 | Secondary blue for small highlights and data accents (8.40:1 on #0B1220) | Original brand |
| Sky 300 | #A0DDFF | Light decorative accent; cloud tint in the dark hero | Original brand |
| Chart Purple | #BCABEC | Top of chart bars (unchanged) | Original brand (product UI) |
| Chart Purple Dark | #8061DB | Bottom of chart bars (unchanged, 3.38:1 on #18263A) | Original brand (product UI) |
| Progress Purple | #A18CE6 | Progress bar fill (unchanged, 4.46:1 on the dark track) | Original brand (product UI) |

### 3A.4 Dark Mode supporting colours (new)

Grouped by classification, as requested.

**Supporting neutrals and surfaces**

| Name | HEX | RGB | HSL | Usage | Role | Tag / Conf. |
|---|---|---|---|---|---|---|
| Dark Deep | #080E19 | 8, 14, 25 | 219°, 52%, 6% | Footer background (one step below the page background) | Surface (deep) | D / High |
| Phone Ring | #3A4E6B | 58, 78, 107 | 216°, 30%, 32% | 1 px inset ring around phone bezels so the near-black bezel stays visible | Edge | D / Medium |
| Card Ring | #2A3C55 | 42, 60, 85 | 215°, 34%, 25% | 1 px inset ring on floating and overlay cards | Edge | D / Medium |
| Watermark Top | #26384F | 38, 56, 79 | 214°, 35%, 23% | Footer logo mark, top of fade | Decorative | D / Medium |
| Watermark Mid | #162338 | 22, 35, 56 | 217°, 44%, 15% | Footer logo mark, middle of fade | Decorative | D / Medium |

**Feature section themes (Periwinkle, Lilac, Sky Blue stay recognisable)**

| Name | HEX | RGB | HSL | Usage | Role | Tag / Conf. |
|---|---|---|---|---|---|---|
| Feature 1 panel, Periwinkle | #242B63 | 36, 43, 99 | 233°, 47%, 26% | Panel fill (Light: #D0D2FF) | Surface (themed) | D / High |
| Feature 2 panel, Lilac | #3B2354 | 59, 35, 84 | 269°, 41%, 23% | Panel fill (Light: #EDCFFF) | Surface (themed) | D / High |
| Feature 3 panel, Sky Blue | #124A74 | 18, 74, 116 | 206°, 73%, 26% | Panel fill (Light: #B7E6FF) | Surface (themed) | D / High |
| Feature 1 underline | #9DA0F0 | 157, 160, 240 | 238°, 73%, 78% | Active row line (Light: #7A7CA4) | Interactive indicator | D / High |
| Feature 2 underline | #C79CE6 | 199, 156, 230 | 275°, 60%, 76% | Active row line (Light: #AA8EBB) | Interactive indicator | D / High |
| Feature 3 underline | #00A5FF | 0, 165, 255 | 201°, 100%, 50% | Active row line (Light: #01A5FF). Brand cyan, unchanged hue. | Interactive indicator | D / High |

**Interactive state and control colours**

| Name | HEX | RGB | HSL | Usage | Role | Tag / Conf. |
|---|---|---|---|---|---|---|
| Accent Hover | #33B5FF | 51, 181, 255 | 202°, 100%, 60% | Accent button hover fill (lighter, because dark UIs lighten on hover) | Interactive state | D / High |
| Accent Active | #0096E8 | 0, 150, 232 | 201°, 100%, 45% | Accent button pressed fill | Interactive state | D / High |
| Accent Label | #0B1220 | 11, 18, 32 | 220°, 49%, 8% | Label on cyan fill (white on cyan is 2.68:1) | Text on accent | D / High |
| Light Button Surface | #F5F8FC | 245, 248, 252 | 214°, 54%, 97% | Hero light button fill in Dark Mode | Interactive surface | D / High |
| Input Border Accessible | #627A99 | 98, 122, 153 | 214°, 22%, 49% | Email pill outline that meets 3:1 against the page (4.25:1) | Control boundary | D / High |
| Legal Text | #8494AB | 132, 148, 171 | 215°, 19%, 59% | Footer legal links (6.26:1 on #080E19) | Text muted (small) | D / High |

**Semantic and product-UI colours (used inside dark mockups, see Section 21)**

| Name | HEX | RGB | HSL | Usage | Role | Tag / Conf. |
|---|---|---|---|---|---|---|
| Income Positive | #4ADE80 | 74, 222, 128 | 142°, 69%, 58% | Income figures and up-arrows (Light: about #297A3A) | Semantic positive | D / High |
| Expense Negative | #F87171 | 248, 113, 113 | 0°, 91%, 71% | Expense figures and arrows (Light: about #924331) | Semantic negative | D / High |
| Indigo Figure | #C9BFFF | 201, 191, 255 | 249°, 100%, 87% | "Total Spendings" amount (Light: #3B2C6E) | Text (product UI) | D / High |
| Progress Track | #2A2F5C | 42, 47, 92 | 234°, 37%, 26% | Track behind progress bars (Light: #E2E4FF) | Surface (product UI) | D / High |
| Chip Purple BG | #2A2145 | 42, 33, 69 | 255°, 35%, 20% | Shopping chip background (text #D8C7FF) | Chip | D / High |
| Chip Blue BG | #12344D | 18, 52, 77 | 205°, 62%, 19% | Travel chip background (text #9FDCFF) | Chip | D / High |
| Chip Green BG | #123425 | 18, 52, 37 | 154°, 49%, 14% | Groceries chip background (text #86EFAC) | Chip | D / High |
| Chip Orange BG | #3A2A14 | 58, 42, 20 | 35°, 49%, 15% | Household chip background (text #FDBA74) | Chip | D / High |

**Translucent values (not single HEX colours)**

| Name | Value | Usage | Tag |
|---|---|---|---|
| Nav Glass Fill (Dark) | rgba(11, 18, 32, 0.32) | Nav pill fill over the hero (renders about #045298 on #0170D1) | D |
| Nav Glass Border (Dark) | rgba(255, 255, 255, 0.22) | Nav pill 1 px border | D |
| Nav Glass Fill, sticky over page (Dark) | rgba(17, 28, 46, 0.72) | Optional: pill when it overlaps the dark page background after scrolling | D / R |
| Panel Ring (Dark) | rgba(255, 255, 255, 0.10) | 1 px inset ring on feature panels | D |
| Halo Ring (Dark) | rgba(255, 255, 255, 0.10) | Ring around Join waitlist (Light: 0.12) | D |

### 3A.5 Colour relationships in Dark Mode

- **Monochromatic navy and blue:** page background, surfaces, elevated surfaces and borders are all one hue family (about 214°–220°) stepped in lightness. The brand blues (201°–208°) sit one step away from that family.
- **Analogous:** the three panel tints (Periwinkle about 233°, Lilac about 273°, Sky about 205°) keep the same analogous run as Light Mode, only darker and less saturated.
- No complementary, triadic or tetradic relationship is introduced. Warm tones (orange chip, red expense) remain confined to the product UI, as in Light Mode.

### 3A.6 Elevation palette summary

| Level | Colour | Used for |
|---|---|---|
| L0 | #080E19 | Footer |
| L0 | #0B1220 | Page |
| L1 | #111C2E | Cards, containers |
| L2 | #18263A | Overlay cards, floating hero cards |
| L3 | #1D2D42 | Secondary surfaces, row hover |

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

## 14. Light and Dark semantic tokens

Every token is defined once per theme. Light Mode values are copied from Sections 3, 4, 8, 9 and 10 without change. Where Light Mode has no equivalent (a modal, a secondary surface), the Light value reuses the closest existing colour or is marked provisional.

### 14.1 Token architecture

1. **Brand layer:** the original brand colours, defined once and shared by both themes (below).
2. **Semantic layer:** theme-scoped tokens (`--color-*`, `--nav-*`, `--feature-*`, `--ui-*`, `--shadow-*`) that components use.
3. **Component layer:** components only read semantic tokens, never raw HEX values.

Theme scope selectors: `:root, [data-theme="light"]` for Light and `[data-theme="dark"]` for Dark. Section 23 explains how "System" resolves to one of these two.

### 14.2 Brand layer (shared)

```css
/* Shared brand colours: defined once, never overridden per theme */
:root {
  --brand-primary: #0170D1;
  --brand-primary-mid: #017EDD;
  --brand-accent: #00A5FF;
  --brand-accent-highlight: #53C2FF;
  --brand-sky-500: #4CB7F7;
  --brand-sky-300: #A0DDFF;
  --brand-chart-purple: #BCABEC;
  --brand-chart-purple-dark: #8061DB;
  --brand-progress-purple: #A18CE6;
}
```

### 14.3 Light Mode token block

```css
:root,
[data-theme="light"] {
  color-scheme: light;

  /* Surfaces */
  --color-background: #FFFFFF;
  --color-surface: #F0F1F3;
  --color-surface-elevated: #FFFFFF;
  --color-surface-secondary: #F0F1F3;
  --color-footer-bg: #FFFFFF;
  --color-input-bg: #F0F1F3;

  /* Text */
  --color-text-primary: #11181C;
  --color-text-secondary: #363A40;
  --color-text-muted: #70757E;
  --color-text-slate: #62748E;
  --color-text-strong: #394466;
  --color-text-footer-link: #777C91;
  --color-text-legal: #9095A5;
  --color-disabled: #9095A5;
  --color-input-placeholder: #A9ADB8;
  --color-on-hero: #FFFFFF;
  --color-on-hero-sub: rgba(255, 255, 255, 0.85);

  /* Borders */
  --color-border: #E6E8EB;
  --color-input-border: transparent;
  --color-input-border-accessible: transparent;

  /* Interactive */
  --color-link: #0170D1;
  --color-accent-hover: #0096E8;
  --color-accent-active: #0087D0;
  --color-on-accent: #FFFFFF;
  --color-btn-light-bg: #FFFFFF;
  --color-btn-light-label: #11181C;
  --color-focus-ring: #11181C;
  --color-focus-ring-on-brand: #FFFFFF;

  /* Nav */
  --nav-glass-bg: rgba(255, 255, 255, 0.10);
  --nav-glass-border: rgba(255, 255, 255, 0.40);
  --nav-glass-bg-sticky: rgba(255, 255, 255, 0.10);

  /* Hero */
  --gradient-hero: linear-gradient(180deg, #0170D1 0%, #0170D1 20%, #017EDD 31%, #1091E9 42%, #4CB7F7 52%, #A0DDFF 62%, #DCF3FF 73%, #F7FCFF 83%, #FFFFFF 100%);
  --dots-alpha: 0.28;
  --rings-opacity: 0.30;
  --arcs-opacity: 1;
  --clouds-opacity: 1;
  --clouds-blend: normal;

  /* Features */
  --feature-1-panel: #D0D2FF;
  --feature-1-line: #7A7CA4;
  --feature-2-panel: #EDCFFF;
  --feature-2-line: #AA8EBB;
  --feature-3-panel: #B7E6FF;
  --feature-3-line: #01A5FF;

  /* Footer */
  --shadow-footer-edge: 0 0 0 0 transparent;
  --watermark-top: #E6E7EC;
  --watermark-mid: #F4F5F7;
  --watermark-bottom: #F9F9FA;

  /* Product UI */
  --ui-screen-bg: #FFFFFF;
  --ui-card-bg: #FFFFFF;
  --ui-progress-track: #E2E4FF;
  --ui-income: #297A3A;
  --ui-expense: #924331;
  --ui-figure: #3B2C6E;
  --ui-chip-purple-bg: #F9EEFF;
  --ui-chip-purple-text: #7F668E;
  --ui-chip-blue-bg: #E5F6FF;
  --ui-chip-green-bg: #F3FCF3;
  --ui-chip-orange-bg: #FFF8ED;

  /* Shadows */
  --shadow-card: 0 8px 30px rgba(17, 24, 28, 0.10);
  --shadow-float: 0 20px 50px rgba(1, 60, 130, 0.18);
  --shadow-halo: 0 0 0 5px rgba(255, 255, 255, 0.12);
  --shadow-inset-top: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --shadow-panel-edge: inset 0 0 0 1px rgba(0, 0, 0, 0.03);
  --shadow-card-ring: 0 0 0 0 transparent;
  --shadow-phone-ring: 0 0 0 0 transparent;
  --shadow-modal: 0 24px 64px rgba(17, 24, 28, 0.18);
  --color-overlay: rgba(17, 24, 28, 0.40);
}
```

### 14.4 Dark Mode token block

```css
[data-theme="dark"] {
  color-scheme: dark;

  /* Surfaces */
  --color-background: #0B1220;
  --color-surface: #111C2E;
  --color-surface-elevated: #18263A;
  --color-surface-secondary: #1D2D42;
  --color-footer-bg: #080E19;
  --color-input-bg: #172438;

  /* Text */
  --color-text-primary: #F5F8FC;
  --color-text-secondary: #CBD5E1;
  --color-text-muted: #94A3B8;
  --color-text-slate: #94A3B8;
  --color-text-strong: #CBD5E1;
  --color-text-footer-link: #94A3B8;
  --color-text-legal: #8494AB;
  --color-disabled: #64748B;
  --color-input-placeholder: #94A3B8;
  --color-on-hero: #FFFFFF;
  --color-on-hero-sub: rgba(255, 255, 255, 0.92);

  /* Borders */
  --color-border: #293B52;
  --color-input-border: #34465C;
  --color-input-border-accessible: #627A99;

  /* Interactive */
  --color-link: #53C2FF;
  --color-accent-hover: #33B5FF;
  --color-accent-active: #0096E8;
  --color-on-accent: #0B1220;
  --color-btn-light-bg: #F5F8FC;
  --color-btn-light-label: #0B1220;
  --color-focus-ring: #53C2FF;
  --color-focus-ring-on-brand: #FFFFFF;

  /* Nav */
  --nav-glass-bg: rgba(11, 18, 32, 0.32);
  --nav-glass-border: rgba(255, 255, 255, 0.22);
  --nav-glass-bg-sticky: rgba(17, 28, 46, 0.72);

  /* Hero */
  --gradient-hero: linear-gradient(180deg, #0170D1 0%, #0170D1 16%, #016CCA 26%, #0263B8 36%, #04559D 46%, #06447F 56%, #073460 66%, #09223E 78%, #0B1627 90%, #0B1220 100%);
  --dots-alpha: 0.22;
  --rings-opacity: 0.22;
  --arcs-opacity: 0.75;
  --clouds-opacity: 0.18;
  --clouds-blend: screen;

  /* Features */
  --feature-1-panel: #242B63;
  --feature-1-line: #9DA0F0;
  --feature-2-panel: #3B2354;
  --feature-2-line: #C79CE6;
  --feature-3-panel: #124A74;
  --feature-3-line: #00A5FF;

  /* Footer */
  --shadow-footer-edge: inset 0 1px 0 #293B52;
  --watermark-top: #26384F;
  --watermark-mid: #162338;
  --watermark-bottom: rgba(11, 18, 32, 0);

  /* Product UI */
  --ui-screen-bg: #0D1626;
  --ui-card-bg: #18263A;
  --ui-progress-track: #2A2F5C;
  --ui-income: #4ADE80;
  --ui-expense: #F87171;
  --ui-figure: #C9BFFF;
  --ui-chip-purple-bg: #2A2145;
  --ui-chip-purple-text: #D8C7FF;
  --ui-chip-blue-bg: #12344D;
  --ui-chip-green-bg: #123425;
  --ui-chip-orange-bg: #3A2A14;

  /* Shadows */
  --shadow-card: 0 8px 24px rgba(0, 0, 0, 0.45);
  --shadow-float: 0 24px 60px rgba(0, 0, 0, 0.55);
  --shadow-halo: 0 0 0 5px rgba(255, 255, 255, 0.10);
  --shadow-inset-top: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --shadow-panel-edge: inset 0 0 0 1px rgba(255, 255, 255, 0.10);
  --shadow-card-ring: inset 0 0 0 1px #2A3C55;
  --shadow-phone-ring: inset 0 0 0 1px #3A4E6B;
  --shadow-modal: 0 32px 80px rgba(0, 0, 0, 0.60);
  --color-overlay: rgba(3, 10, 22, 0.72);
}
```

Brand tokens (`--brand-*`) do not appear in the Dark block because they do not change. Components that need the brand cyan use `var(--brand-accent)`; for example, the accent button fill.

### 14.5 Light / Dark comparison table

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--color-background` | `#FFFFFF` | `#0B1220` | Page background |
| `--color-surface` | `#F0F1F3` | `#111C2E` | Primary cards and containers |
| `--color-surface-elevated` | `#FFFFFF` | `#18263A` | Overlay cards and floating cards (Light maps to the observed white card) |
| `--color-surface-secondary` | `#F0F1F3` | `#1D2D42` | Secondary surfaces and row hover (Light maps to the existing Input Fill) |
| `--color-footer-bg` | `#FFFFFF` | `#080E19` | Footer background |
| `--color-input-bg` | `#F0F1F3` | `#172438` | Footer email pill fill |
| `--color-text-primary` | `#11181C` | `#F5F8FC` | Headings and selected labels |
| `--color-text-secondary` | `#363A40` | `#CBD5E1` | Feature row labels |
| `--color-text-muted` | `#70757E` | `#94A3B8` | Feature descriptions, supporting text |
| `--color-text-slate` | `#62748E` | `#94A3B8` | Trust strip caption |
| `--color-text-strong` | `#394466` | `#CBD5E1` | Footer headings and social labels |
| `--color-text-footer-link` | `#777C91` | `#94A3B8` | Footer links and description |
| `--color-text-legal` | `#9095A5` | `#8494AB` | Footer legal links |
| `--color-disabled` | `#9095A5` | `#64748B` | Disabled content |
| `--color-input-placeholder` | `#A9ADB8` | `#94A3B8` | Email placeholder (Light value is the Section 13 estimate) |
| `--color-on-hero` | `#FFFFFF` | `#FFFFFF` | Headline, nav links on the hero (same in both themes) |
| `--color-on-hero-sub` | `rgba(255, 255, 255, 0.85)` | `rgba(255, 255, 255, 0.92)` | Hero subheadline (Dark is higher because the hero darkens beneath it) |
| `--color-border` | `#E6E8EB` | `#293B52` | 1 px dividers |
| `--color-input-border` | `transparent` | `#34465C` | Decorative input outline (Light has none) |
| `--color-input-border-accessible` | `transparent` | `#627A99` | Input outline meeting 3:1 (Light has none) |
| `--color-link` | `#0170D1` | `#53C2FF` | Text links; Light reuses the brand primary |
| `--color-accent-hover` | `#0096E8` | `#33B5FF` | Accent button hover (Light value from Section 9) |
| `--color-accent-active` | `#0087D0` | `#0096E8` | Accent button pressed (Light value from Section 9) |
| `--color-on-accent` | `#FFFFFF` | `#0B1220` | Label on accent fill (Light keeps the original white label) |
| `--color-btn-light-bg` | `#FFFFFF` | `#F5F8FC` | Hero light button fill |
| `--color-btn-light-label` | `#11181C` | `#0B1220` | Hero light button label |
| `--color-focus-ring` | `#11181C` | `#53C2FF` | Focus ring on page surfaces |
| `--color-focus-ring-on-brand` | `#FFFFFF` | `#FFFFFF` | Focus ring on the blue hero |
| `--nav-glass-bg` | `rgba(255, 255, 255, 0.10)` | `rgba(11, 18, 32, 0.32)` | Nav pill fill over the hero |
| `--nav-glass-border` | `rgba(255, 255, 255, 0.40)` | `rgba(255, 255, 255, 0.22)` | Nav pill border |
| `--nav-glass-bg-sticky` | `rgba(255, 255, 255, 0.10)` | `rgba(17, 28, 46, 0.72)` | Optional pill fill when over the page after scrolling |
| `--gradient-hero` | `linear-gradient(180deg, #0170D1 0%, #0170D1 20%, #017EDD 31%, #1091E9 42%, #4CB7F7 52%, #A0DDFF 62%, #DCF3FF 73%, #F7FCFF 83%, #FFFFFF 100%)` | `linear-gradient(180deg, #0170D1 0%, #0170D1 16%, #016CCA 26%, #0263B8 36%, #04559D 46%, #06447F 56%, #073460 66%, #09223E 78%, #0B1627 90%, #0B1220 100%)` | Hero background (Light is the exact Section 4 gradient) |
| `--dots-alpha` | `0.28` | `0.22` | Dot grid dot opacity |
| `--rings-opacity` | `0.30` | `0.22` | Concentric ring stroke opacity |
| `--arcs-opacity` | `1` | `0.75` | Accent arc layer opacity |
| `--clouds-opacity` | `1` | `0.18` | Cloud layer opacity |
| `--clouds-blend` | `normal` | `screen` | Cloud blend mode |
| `--feature-1-panel` | `#D0D2FF` | `#242B63` | Periwinkle panel |
| `--feature-1-line` | `#7A7CA4` | `#9DA0F0` | Periwinkle active underline |
| `--feature-2-panel` | `#EDCFFF` | `#3B2354` | Lilac panel |
| `--feature-2-line` | `#AA8EBB` | `#C79CE6` | Lilac active underline |
| `--feature-3-panel` | `#B7E6FF` | `#124A74` | Sky Blue panel |
| `--feature-3-line` | `#01A5FF` | `#00A5FF` | Sky Blue active underline |
| `--shadow-footer-edge` | `0 0 0 0 transparent` | `inset 0 1px 0 #293B52` | Footer top edge (inset, so no layout change; Light has none) |
| `--watermark-top` | `#E6E7EC` | `#26384F` | Footer logo fade, top |
| `--watermark-mid` | `#F4F5F7` | `#162338` | Footer logo fade, middle |
| `--watermark-bottom` | `#F9F9FA` | `rgba(11, 18, 32, 0)` | Footer logo fade, bottom |
| `--ui-screen-bg` | `#FFFFFF` | `#0D1626` | Phone screen background |
| `--ui-card-bg` | `#FFFFFF` | `#18263A` | Cards inside the phone and overlay cards |
| `--ui-progress-track` | `#E2E4FF` | `#2A2F5C` | Progress track |
| `--ui-income` | `#297A3A` | `#4ADE80` | Income indicator |
| `--ui-expense` | `#924331` | `#F87171` | Expense indicator |
| `--ui-figure` | `#3B2C6E` | `#C9BFFF` | Total Spendings figure |
| `--ui-chip-purple-bg` | `#F9EEFF` | `#2A2145` | Shopping chip background |
| `--ui-chip-purple-text` | `#7F668E` | `#D8C7FF` | Shopping chip text |
| `--ui-chip-blue-bg` | `#E5F6FF` | `#12344D` | Travel chip background |
| `--ui-chip-green-bg` | `#F3FCF3` | `#123425` | Groceries chip background |
| `--ui-chip-orange-bg` | `#FFF8ED` | `#3A2A14` | Household chip background |
| `--shadow-card` | `0 8px 30px rgba(17, 24, 28, 0.10)` | `0 8px 24px rgba(0, 0, 0, 0.45)` | Overlay cards inside panels |
| `--shadow-float` | `0 20px 50px rgba(1, 60, 130, 0.18)` | `0 24px 60px rgba(0, 0, 0, 0.55)` | Tilted hero cards and phone |
| `--shadow-halo` | `0 0 0 5px rgba(255, 255, 255, 0.12)` | `0 0 0 5px rgba(255, 255, 255, 0.10)` | Join waitlist ring |
| `--shadow-inset-top` | `inset 0 1px 0 rgba(255, 255, 255, 0.35)` | `inset 0 1px 0 rgba(255, 255, 255, 0.35)` | Accent button top highlight |
| `--shadow-panel-edge` | `inset 0 0 0 1px rgba(0, 0, 0, 0.03)` | `inset 0 0 0 1px rgba(255, 255, 255, 0.10)` | Feature panel edge |
| `--shadow-card-ring` | `0 0 0 0 transparent` | `inset 0 0 0 1px #2A3C55` | Ring on overlay and floating cards (inset so size never changes) |
| `--shadow-phone-ring` | `0 0 0 0 transparent` | `inset 0 0 0 1px #3A4E6B` | Ring on phone bezel |
| `--shadow-modal` | `0 24px 64px rgba(17, 24, 28, 0.18)` | `0 32px 80px rgba(0, 0, 0, 0.60)` | Reserved: no modal exists; both values are provisional |
| `--color-overlay` | `rgba(17, 24, 28, 0.40)` | `rgba(3, 10, 22, 0.72)` | Reserved: scrim for the mobile menu sheet; Light value is provisional |

### 14.6 Notes on token rules

- **No hardcoded colours in components.** A component reads `var(--color-*)`, `var(--nav-*)`, `var(--feature-*)` and so on.
- **No conflicting definitions.** The assertion that every token name is unique is enforced at documentation build time; keep the same discipline in the codebase (one definition per theme).
- **Dimension safety.** Dark-only edges are `inset` box-shadows (`--shadow-panel-edge`, `--shadow-card-ring`, `--shadow-phone-ring`). Real `border` widths are identical in both themes, so layout never shifts when the theme changes.
- **Light inputs have no outline.** `--color-input-border` and `--color-input-border-accessible` are `transparent` in Light Mode because the Light design has no outline; the Dark pill adds one through `box-shadow: inset 0 0 0 1px`.

---

## 15. Dark Mode gradients

Light Mode gradients in Section 4 are unchanged. Gradients not listed here (accent button, chart bars) are shared.

| ID | Name | Scope | Usage |
|---|---|---|---|
| G1-D | Dark hero | Theme-specific | Hero background |
| G2-D | Dark navigation glass | Theme-specific (flat translucent, not a gradient) | Nav pill |
| G3-D | Dark feature panels | Theme-specific (flat fills) | Feature panel backgrounds |
| G4-D | Dark chart gradient | Shared with Light (G3) | Chart bars |
| G5-D | Dark watermark | Theme-specific | Footer logo |
| G6-D | Dark CTA | Shared with Light (flat accent plus inset highlight) | Join waitlist, Subscribe |

### G1-D: Dark hero

Direction 180° (top to bottom), same 960 px hero height as Light. The first 16% holds the original brand blue #0170D1 so the nav and headline sit on the same colour as in Light Mode. The remaining 84% eases (smoothstep) from #0170D1 into the page background #0B1220, so the hero ends exactly on the colour of the next section.

| Stop | Position | Approx. Y (px) | White text contrast |
|---|---|---|---|
| #0170D1 | 0% | 0 | 4.95:1 |
| #0170D1 | 16% | 154 | 4.95:1 |
| #016CCA | 26% | 250 | 5.25:1 |
| #0263B8 | 36% | 346 | 6.04:1 |
| #04559D | 46% | 442 | 7.52:1 |
| #06447F | 56% | 538 | 9.81:1 |
| #073460 | 66% | 634 | 12.58:1 |
| #09223E | 78% | 749 | 16.03:1 |
| #0B1627 | 90% | 864 | 18.13:1 |
| #0B1220 | 100% | 960 | 18.72:1 |

```css
[data-theme="dark"] {
  --gradient-hero: linear-gradient(180deg, #0170D1 0%, #0170D1 16%, #016CCA 26%, #0263B8 36%, #04559D 46%, #06447F 56%, #073460 66%, #09223E 78%, #0B1627 90%, #0B1220 100%);
}
```

Opacity: 100% (opaque). Because the stops are interpolated, there is no visible banding step; the lowest stop equals `--color-background`, so there is no seam at the hero/next-section boundary.

### G2-D: Dark navigation glass

Not a gradient. Flat translucent fill and border so the pill still reads as glass over the blue.

```css
.nav-pill {
  background: var(--nav-glass-bg);       /* rgba(11, 18, 32, 0.32) in Dark */
  border: 1px solid var(--nav-glass-border); /* rgba(255, 255, 255, 0.22) in Dark */
}
```

Rendered over #0170D1 the fill becomes about #045298; white nav text on it measures 7.88:1 (Light Mode glass: 4.13:1).

### G3-D: Dark feature panel treatments

Flat fills with a 1 px inset ring. No gradient is added, which matches the flat Light panels.

| Panel | Fill | Ring | Contrast vs #0B1220 | Role |
|---|---|---|---|---|
| Feature 1, Periwinkle | #242B63 | rgba(255, 255, 255, 0.10) inset | 1.43:1 | Decorative separation |
| Feature 2, Lilac | #3B2354 | rgba(255, 255, 255, 0.10) inset | 1.39:1 | Decorative separation |
| Feature 3, Sky Blue | #124A74 | rgba(255, 255, 255, 0.10) inset | 2.01:1 | Decorative separation |

Panels are decorative containers, so a 3:1 ratio is not required; the ring plus lightness step keeps them distinct from the page.

### G4-D: Dark chart gradient

Shared with Light Mode (`#BCABEC` to `#8061DB`, 180°). On the dark elevated card (#18263A) the darker end measures 3.38:1, which keeps bars distinguishable (graphical objects need 3:1).

```css
:root {
  --gradient-chart-bar: linear-gradient(180deg, #BCABEC 0%, #8061DB 100%); /* shared */
}
```

### G5-D: Dark watermark

```css
[data-theme="dark"] {
  --gradient-watermark: linear-gradient(180deg, #26384F 0%, #162338 50%, rgba(11, 18, 32, 0) 100%);
}
```

Apply as the fill of the logo mark and wordmark on the #080E19 footer. Top of the fade is 1.62:1 against the footer, subtle but visible; decorative, so no minimum applies.

### G6-D: Dark CTA

Unchanged from Light Mode: flat `var(--brand-accent)` (#00A5FF) plus `var(--shadow-inset-top)`. Only the label changes (to `var(--color-on-accent)`, #0B1220), for contrast.

---

## 16. Dark Mode textures and decorative layers

Layer order from Section 5 is unchanged. Only opacity and blend change.

| ID | Layer | Light (Section 5) | Dark | Rationale |
|---|---|---|---|---|
| T1 | Dot grid | White dots at 0.28 alpha, 8 px pitch, fades by about 330 px | White dots at 0.22 alpha, same pitch and mask | Hero top is still brand blue, so dots stay; slightly lower alpha avoids sparkle against the deeper blue |
| T2 | Concentric rings | Accent stroke at 0.30 | Accent stroke at 0.22, with a radial mask fading the outer rings | Rings now sit on navy; lower alpha avoids glow |
| T3 | Accent arcs | Accent cyan, full opacity | Accent cyan at 0.75 opacity | Full-strength cyan on the darkening gradient would compete with the phone |
| T4 | Clouds | Normal blend, full opacity | `mix-blend-mode: screen`, opacity 0.18, tinted toward Sky 300 (#A0DDFF) | White clouds at full strength would look like fog on navy |
| T5 | Glass | 10% white fill, 40% white border | 32% dark navy fill, 22% white border | Higher text contrast (see G2-D) while keeping the glass look |
| T6 | Watermark | #E6E7EC to #F9F9FA | #26384F to #162338 to transparent | Subtle but visible on #080E19 |

```css
.texture-dots {
  background-image: radial-gradient(circle, rgba(255, 255, 255, var(--dots-alpha)) 1px, transparent 1.6px);
  background-size: 8px 8px;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.6) 45%, transparent 330px);
          mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.6) 45%, transparent 330px);
}
.hero-rings  { opacity: var(--rings-opacity); }
.hero-arcs   { opacity: var(--arcs-opacity); }
.hero-clouds { opacity: var(--clouds-opacity); mix-blend-mode: var(--clouds-blend); }
```

The hero keeps these layers in the same order and the same positions, so no geometry changes between themes. No noise or grain is introduced in Dark Mode.

---

## 17. Dark Mode typography colour mapping

Type sizes, weights, line heights and tracking are unchanged (Section 6). Only the colour token changes.

| Role | Light colour | Dark colour | Dark contrast |
|---|---|---|---|
| Hero H1 | #FFFFFF | #FFFFFF | 4.95:1 on #0170D1 |
| Hero subheadline | white 85% | white 92% | 4.69:1 on #016CCA (worst case, at about 26% of the hero) |
| Section heading (H2) | #11181C | #F5F8FC | 17.58:1 on #0B1220 |
| Trust caption | #62748E | #94A3B8 | 7.30:1 on #0B1220 |
| Feature row label | #363A40 | #CBD5E1 | 12.61:1 on #0B1220 |
| Feature row label, expanded | #363A40 | #F5F8FC | 17.58:1 on #0B1220 |
| Feature row description | #70757E | #94A3B8 | 7.30:1 on #0B1220 |
| Nav link | #FFFFFF | #FFFFFF | 7.88:1 on the dark glass |
| Light button label | #11181C | #0B1220 | 17.58:1 on #F5F8FC |
| Accent button label | #FFFFFF | #0B1220 | 6.98:1 on #00A5FF |
| Footer heading | #394466 | #CBD5E1 | 13.01:1 on #080E19 |
| Social label | #394466 | #CBD5E1 | 13.01:1 on #080E19 |
| Footer link and description | #777C91 | #94A3B8 | 7.53:1 on #080E19 |
| Legal link | #9095A5 | #8494AB | 6.26:1 on #080E19 |
| Input placeholder | #A9ADB8 | #94A3B8 | 6.09:1 on #172438 |

---

## 18. Dark Mode component specifications

Dimensions, padding, radii and layout for every component are exactly those in Section 8 (and Section 2). The tables below define colour, edge and shadow only. Dark-only edges are inset shadows, so no component changes size between themes.

### 18.1 Glass navigation pill

| Property | Dark Mode |
|---|---|
| Background | `var(--nav-glass-bg)`: rgba(11, 18, 32, 0.32) over the hero blue |
| Text | #FFFFFF (7.88:1 on the rendered glass) |
| Border | 1 px `var(--nav-glass-border)`: rgba(255, 255, 255, 0.22) |
| Shadow | none |
| Radius | full (unchanged) |
| Chevrons | #FFFFFF at 0.85 opacity |
| Hover (link) | Opacity 0.9 to 1 (unchanged behaviour), plus 2 px underline offset 6 px in `--brand-accent-highlight` is optional (R) |
| Active (link) | Opacity 1, no transform |
| Focus-visible | 2 px outline `--color-focus-ring-on-brand` (#FFFFFF), offset 3 px |
| Disabled | n/a (links are always active) |
| When sticky over the dark page | Fill switches to `--nav-glass-bg-sticky` (rgba(17, 28, 46, 0.72)); border unchanged (R) |

### 18.2 Light button (hero "Start for free")

| Property | Dark Mode |
|---|---|
| Background | `var(--color-btn-light-bg)`: #F5F8FC |
| Label | `var(--color-btn-light-label)`: #0B1220 (17.58:1) |
| Border | none |
| Shadow | none at rest |
| Radius | about 8 px (unchanged) |
| Hover | Fill #FFFFFF, translateY(-1px), shadow `0 6px 16px rgba(1, 40, 90, 0.35)` |
| Active | Fill #E2E8F0, translateY(0) scale(0.98) |
| Focus-visible | 2 px outline #FFFFFF, offset 3 px (the button sits on the blue hero) |
| Disabled | Fill rgba(245, 248, 252, 0.24), label #64748B, `cursor: not-allowed` |

### 18.3 Accent button ("Join waitlist", "Subscribe", Play Store CTA)

| Property | Dark Mode |
|---|---|
| Background | `var(--brand-accent)`: #00A5FF (unchanged brand fill) |
| Label | `var(--color-on-accent)`: #0B1220 (6.98:1; white would be 2.68:1) |
| Top highlight | `var(--shadow-inset-top)` (unchanged) |
| Halo (Join waitlist only) | `var(--shadow-halo)`: 5 px ring at 10% white |
| Radius | 6 px (Join waitlist), full (Subscribe), unchanged |
| Hover | Fill `var(--color-accent-hover)`: #33B5FF; label stays #0B1220 (8.20:1) |
| Active | Fill `var(--color-accent-active)`: #0096E8; label #0B1220 (5.82:1); scale(0.98) |
| Focus-visible | 2 px outline `var(--color-focus-ring)` (#53C2FF), offset 3 px |
| Disabled / coming soon | Fill #1D2D42, label #64748B, no highlight, `cursor: not-allowed` |

### 18.4 Feature panels

| Property | Feature 1 | Feature 2 | Feature 3 |
|---|---|---|---|
| Background | #242B63 | #3B2354 | #124A74 |
| Edge | `var(--shadow-panel-edge)`: inset 1 px, white 10% | same | same |
| Shadow | none | none | none |
| Radius | 24 px (unchanged) | 24 px | 24 px |
| Hover | none (not interactive) | none | none |
| Focus / Active / Disabled | n/a | n/a | n/a |

Panels remain flat. Feature identity (Periwinkle, Lilac, Sky Blue) is kept by hue, not by brightness.

### 18.5 Feature accordion

| Property | Dark Mode |
|---|---|
| Row label (collapsed) | `var(--color-text-secondary)`: #CBD5E1 |
| Row label (expanded) | `var(--color-text-primary)`: #F5F8FC |
| Description | `var(--color-text-muted)`: #94A3B8 (7.30:1) |
| Divider | 1 px `var(--color-border)`: #293B52 |
| Active underline | 2 px `var(--feature-line)`: #9DA0F0 / #C79CE6 / #00A5FF (7.77 / 8.32 / 6.98:1 on #0B1220) |
| Radius | none |
| Hover | Label to #F5F8FC, 150 ms; no layout change |
| Active (pressed) | Label to #F5F8FC, opacity 0.9 |
| Focus-visible | 2 px outline `var(--color-focus-ring)` (#53C2FF), offset 4 px, with 4 px radius |
| Selected / expanded | Underline switches from the divider colour to the feature line colour; description visible |
| Disabled | Label #64748B |

### 18.6 Overlay cards and floating hero cards

| Property | Dark Mode |
|---|---|
| Background | `var(--ui-card-bg)` / `var(--color-surface-elevated)`: #18263A |
| Text | Figures #F5F8FC; labels #94A3B8 |
| Edge | `var(--shadow-card-ring)`: inset 1 px #2A3C55 |
| Shadow | Overlay cards `var(--shadow-card)`; hero floating cards `var(--shadow-float)` |
| Radius | about 14 px (unchanged) |
| Hover / Active / Focus | n/a (static illustrations) |

If dark product screenshots are not ready, use the Light overlay cards unchanged with `var(--shadow-card-ring)` omitted; see Section 21 for the fallback.

### 18.7 Trust strip (if kept)

| Property | Dark Mode |
|---|---|
| Background | Page background #0B1220 |
| Caption | `var(--color-text-slate)`: #94A3B8 |
| Logo treatment | `filter: brightness(0) invert(1); opacity: 0.5` (renders about #858890, 5.28:1 on the page), single neutral tone |
| Logo hover | none |
| Dividers | none (as in Light) |

Logos remain visible but never brighter than the caption, so they do not compete with the hero. As noted in the existing page review, this section should be removed unless the logos are genuine customers.

### 18.8 Footer

| Property | Dark Mode |
|---|---|
| Background | `var(--color-footer-bg)`: #080E19 |
| Top edge | `var(--shadow-footer-edge)`: inset 1 px #293B52 (inset so the footer height is unchanged) |
| Social icons and labels | #CBD5E1 |
| Column headings | #CBD5E1, uppercase (typography unchanged) |
| Links | #94A3B8; hover #F5F8FC; active #F5F8FC at 0.9 opacity |
| Legal links | #8494AB, underlined |
| Vertical divider | `var(--color-border)` |
| Watermark | `var(--gradient-watermark)` |
| Focus-visible | 2 px outline #53C2FF, offset 3 px |
| Disabled | #64748B |

### 18.9 Email input pill (footer)

| Property | Dark Mode |
|---|---|
| Background | `var(--color-input-bg)`: #172438 |
| Outline | `box-shadow: inset 0 0 0 1px var(--color-input-border-accessible)`: #627A99 (4.25:1 on the page, 3.54:1 on the fill) |
| Text | #F5F8FC |
| Placeholder | #94A3B8 (6.09:1) |
| Icon | #94A3B8 |
| Radius | full (unchanged) |
| Hover | Outline #7F95B2 |
| Focus-within | Outline 2 px #53C2FF (inset ring replaced, size unchanged) |
| Error | Outline #F87171, message text #F87171 (5.64:1 on the fill) |
| Disabled | Fill #111C2E, outline #293B52, text #64748B |
| Subscribe button | Accent button (18.3) |

The decorative value from the brief (#34465C) measures 1.94:1 against the page and 1.62:1 against the fill, so it is kept as `--color-input-border` for non-essential edges only. The default outline uses the accessible variant.

### 18.10 Chips (inside mockups)

| Property | Dark Mode |
|---|---|
| Backgrounds | Purple #2A2145, Blue #12344D, Green #123425, Orange #3A2A14 |
| Text and icon | #D8C7FF, #9FDCFF, #86EFAC, #FDBA74 (8.2:1 to 9.7:1 on their fills) |
| Radius, height | full, about 28 px (unchanged) |
| Interaction | none on the landing page |

### 18.11 Phone mockups

| Property | Dark Mode |
|---|---|
| Bezel | #11181C (unchanged) |
| Edge | `var(--shadow-phone-ring)`: inset 1 px #3A4E6B so the bezel stays visible against #0B1220 (without it the bezel is 1.08:1 on the page) |
| Screen content | Original light product UI is acceptable (preserved); preferred is the dark UI variant from Section 21 |
| Shadow | `var(--shadow-float)` |
| Radius | unchanged |

---

## 19. Dark Mode interaction states

States, durations and easing come from Section 9 (`--ease-out`, `--duration-fast` 150 ms, `--duration-base` 250 ms, `--duration-slow` 400 ms). Nothing new is animated.

| Component | Default | Hover | Active / pressed | Focus-visible | Disabled | Selected / expanded |
|---|---|---|---|---|---|---|
| Light button | #F5F8FC fill | #FFFFFF, lift 1 px | #E2E8F0, scale 0.98 | 2 px #FFFFFF outline | 24% fill, #64748B label | n/a |
| Accent button | #00A5FF, label #0B1220 | #33B5FF | #0096E8 | 2 px #53C2FF outline | #1D2D42 fill, #64748B label | n/a |
| Nav link | White, opacity 0.9 | Opacity 1 | Opacity 1 | 2 px #FFFFFF outline | n/a | n/a |
| Accordion row | #CBD5E1 label | #F5F8FC label | #F5F8FC at 0.9 | 2 px #53C2FF outline | #64748B | #F5F8FC label, themed 2 px underline |
| Footer link | #94A3B8 | #F5F8FC | #F5F8FC at 0.9 | 2 px #53C2FF outline | #64748B | n/a |
| Email input | #172438 with #627A99 outline | Outline #7F95B2 | n/a | 2 px #53C2FF outline | #111C2E, #293B52 outline | n/a |

```css
/* Light button (hero) */
.btn-light {
  background: var(--color-btn-light-bg);
  color: var(--color-btn-light-label);
  transition: transform var(--duration-fast) var(--ease-out),
              background-color var(--duration-fast) var(--ease-out),
              box-shadow var(--duration-fast) var(--ease-out);
}
[data-theme="dark"] .btn-light:hover  { background-color: #FFFFFF; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(1, 40, 90, 0.35); }
[data-theme="dark"] .btn-light:active { background-color: #E2E8F0; transform: translateY(0) scale(0.98); }
.btn-light:focus-visible { outline: 2px solid var(--color-focus-ring-on-brand); outline-offset: 3px; }
.btn-light:disabled      { opacity: 1; background: rgba(245, 248, 252, 0.24); color: var(--color-disabled); cursor: not-allowed; }

/* Accent button */
.btn-accent {
  background: var(--brand-accent);
  color: var(--color-on-accent);
  box-shadow: var(--shadow-inset-top);
  transition: background-color var(--duration-fast) var(--ease-out), transform var(--duration-fast) var(--ease-out);
}
.btn-accent:hover          { background: var(--color-accent-hover); }
.btn-accent:active         { background: var(--color-accent-active); transform: scale(0.98); }
.btn-accent:focus-visible  { outline: 2px solid var(--color-focus-ring); outline-offset: 3px; }
.btn-accent:disabled       { background: var(--color-surface-secondary); color: var(--color-disabled); box-shadow: none; cursor: not-allowed; }

/* Nav link */
.nav-link { color: var(--color-on-hero); opacity: 0.9; transition: opacity var(--duration-fast) ease; }
.nav-link:hover { opacity: 1; }
.nav-link:focus-visible { outline: 2px solid var(--color-focus-ring-on-brand); outline-offset: 3px; border-radius: 6px; }

/* Feature accordion row */
.feature-row { color: var(--color-text-secondary); border-bottom: 1px solid var(--color-border);
               transition: color var(--duration-fast) ease, border-color var(--duration-base) var(--ease-out); }
.feature-row:hover { color: var(--color-text-primary); }
.feature-row:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 4px; border-radius: 4px; }
.feature-row[aria-expanded="true"] { color: var(--color-text-primary); border-bottom: 2px solid var(--feature-line); }
.feature-row__desc { color: var(--color-text-muted); }

/* Footer link */
.footer-link { color: var(--color-text-footer-link); transition: color var(--duration-fast) ease; }
.footer-link:hover  { color: var(--color-text-primary); }
.footer-link:focus-visible { outline: 2px solid var(--color-focus-ring); outline-offset: 3px; border-radius: 4px; }

/* Email input pill */
.email-pill {
  background: var(--color-input-bg);
  color: var(--color-text-primary);
  box-shadow: inset 0 0 0 1px var(--color-input-border-accessible);
  transition: box-shadow var(--duration-fast) var(--ease-out);
}
.email-pill::placeholder { color: var(--color-input-placeholder); }
[data-theme="dark"] .email-pill:hover { box-shadow: inset 0 0 0 1px #7F95B2; }
.email-pill:focus-within { outline: 2px solid var(--color-focus-ring); outline-offset: 2px; }
.email-pill[aria-invalid="true"] { box-shadow: inset 0 0 0 1px #F87171; }
.email-pill:disabled { background: var(--color-surface); box-shadow: inset 0 0 0 1px var(--color-border); color: var(--color-disabled); }
```

In Light Mode these rules resolve to the same values as Section 9 (`--color-accent-hover` = #0096E8, `--color-accent-active` = #0087D0, label #FFFFFF, no input outline), so Light behaviour is unchanged.

The `prefers-reduced-motion` rule from Section 9 applies to both themes.

---

## 20. Dark Mode shadows, borders and elevation

Shadows are weak on dark surfaces, so depth is built from three cues together: lightness step, 1 px inset ring, then shadow.

### 20.1 Elevation ladder

| Level | Surface | Ring | Shadow token | Example |
|---|---|---|---|---|
| 0 | #0B1220 | none | none | Page |
| 1 | #111C2E | none | none | Containers |
| 2 | #18263A | `--shadow-card-ring` (#2A3C55) | `--shadow-card` | Overlay cards in panels |
| 3 | #18263A | `--shadow-card-ring` | `--shadow-float` | Hero floating cards, phone |
| 4 | #1D2D42 | `--shadow-card-ring` | `--shadow-modal` | Reserved: sheets and modals |

### 20.2 Dark shadow and ring tokens

| Token | Dark value | Use |
|---|---|---|
| `--shadow-card` | `0 8px 24px rgba(0, 0, 0, 0.45)` | Overlay cards |
| `--shadow-float` | `0 24px 60px rgba(0, 0, 0, 0.55)` | Hero floating cards, phone |
| `--shadow-modal` | `0 32px 80px rgba(0, 0, 0, 0.60)` | Reserved (none in v1) |
| `--shadow-halo` | `0 0 0 5px rgba(255, 255, 255, 0.10)` | Join waitlist ring |
| `--shadow-inset-top` | `inset 0 1px 0 rgba(255, 255, 255, 0.35)` | Accent button highlight (shared) |
| `--shadow-panel-edge` | `inset 0 0 0 1px rgba(255, 255, 255, 0.10)` | Feature panel edge |
| `--shadow-card-ring` | `inset 0 0 0 1px #2A3C55` | Overlay and floating card edge |
| `--shadow-phone-ring` | `inset 0 0 0 1px #3A4E6B` | Phone bezel edge |
| Focus ring (page) | `outline: 2px solid #53C2FF; outline-offset: 3px` | All focusable controls (9.39:1) |
| Focus ring (hero) | `outline: 2px solid #FFFFFF; outline-offset: 3px` | Controls on the blue hero |

### 20.3 Borders

| Border | Dark value | Notes |
|---|---|---|
| Divider (list rows, footer rules) | 1 px #293B52 | Same width as Light, so no layout change |
| Active row underline | 2 px themed line colour | Same width as Light |
| Input outline | inset 1 px #627A99 | Inset shadow, not a border, so the pill keeps its Light dimensions |
| Glass border | 1 px rgba(255, 255, 255, 0.22) | Lower than Light (0.40) because the fill is already darker |
| Gradient borders | none | None in Light; none introduced |

### 20.4 Glass

Glass is limited to the nav pill and the Join waitlist halo, as in Light Mode. No blur, glow or neumorphism is introduced. The optional sticky nav (R) may add `backdrop-filter: blur(12px)` only because content scrolls underneath it.

### 20.5 Light Mode shadow tokens

Section 10 is unchanged. Light values appear in the token table in Section 14 exactly as defined there.

---

## 21. Dark Mode product UI mockups

The phone screens and overlay cards are pictures of the Montrack app, so their Dark Mode treatment depends on whether the app itself has a dark theme. Two options, in order of preference:

| Option | What it is | When to use |
|---|---|---|
| A (preferred) | Dark UI variants of the phone screens and overlay cards, using the colours below | When the app has, or will have, a dark theme |
| B (fallback) | Keep the original light-UI screenshots unchanged inside dark panels, add `--shadow-phone-ring` to the bezel | When no dark app UI exists yet. The light screens then act as bright focal objects on the dark panels |

Do not ship a landing page that shows a dark theme the app does not have. Decision needed: does the Montrack app ship dark mode at launch?

### 21.1 What changes and what stays

| Element | Light | Dark (Option A) | Changes? | Reason |
|---|---|---|---|---|
| Phone bezel | #11181C | #11181C plus 1 px ring #3A4E6B | Ring added | Bezel is 1.08:1 on the dark page without it |
| Phone screen background | #FFFFFF | #0D1626 | Yes | Dark app surface |
| Cards inside the phone | #FFFFFF | #18263A | Yes | One step above the screen |
| Overlay card (chart card) | #FFFFFF | #18263A | Yes | Elevated dark surface |
| Chart bars | #BCABEC to #8061DB | #BCABEC to #8061DB | **No** | Purple identity preserved |
| Chart gridlines | light grey dashed | #293B52 dashed | Yes | Visible, not dominant |
| Axis labels | grey | #94A3B8 | Yes | 5.95:1 on #18263A |
| Total Spendings figure | #3B2C6E | #C9BFFF | Yes | Keeps the indigo/purple tone, readable on dark |
| Progress fill | #A18CE6 | #A18CE6 | **No** | Brand purple |
| Progress track | #E2E4FF | #2A2F5C | Yes | 4.46:1 against the fill |
| Chip backgrounds | #F9EEFF, #E5F6FF, #F3FCF3, #FFF8ED | #2A2145, #12344D, #123425, #3A2A14 | Yes | Muted tints of the same hues |
| Chip text | Hue-matched mid tones | #D8C7FF, #9FDCFF, #86EFAC, #FDBA74 | Yes | 8.2:1 to 9.7:1 |
| Income indicator | about #297A3A | #4ADE80 | Yes | Stays green, reads as positive |
| Expense indicator | about #924331 | #F87171 | Yes | Stays red, reads as negative |
| Primary text in the UI | #000000 / #11181C | #F5F8FC | Yes | Balance and amounts |
| Secondary text in the UI | greys | #94A3B8 | Yes | |
| "Add Transaction" button | #E6E8EB | #1D2D42 with #F5F8FC label | Yes | Secondary surface |
| Stacked category bar | #9656F6 and other hues | #9656F6, #29B6F6, #4CB86A, #F97316 | Hue kept | Each segment 3:1 or more on the card |

### 21.2 Data visualisation rules (do not invert)

- Income is always green with an up-arrow; expense is always red with an arrow in the opposite direction. The arrows carry meaning, so the two stay distinguishable without colour.
- Charts keep their purple gradient. Do not recolour bars to the cyan accent.
- Category colours keep their hue order (purple, sky, green, orange) so a user who switches themes sees the same mapping.
- Never use the Light tint backgrounds (#F9EEFF and so on) on dark surfaces; they would glare.

### 21.3 Status colours in the dark mockups

| Meaning | Light | Dark | Contrast on #18263A |
|---|---|---|---|
| Positive (income) | about #297A3A | #4ADE80 | 8.75:1 |
| Negative (expense) | about #924331 | #F87171 | 5.51:1 |
| Neutral figure | #3B2C6E | #C9BFFF | 8.99:1 |

---

## 22. Dark Mode accessibility audit (WCAG 2.2 AA)

Ratios are computed from the HEX values shown. Where a colour has transparency, the composited colour is used. Requirements: normal text 4.5:1, large text (24 px and above, or 19 px bold) 3:1, UI boundaries and graphical objects 3:1. Decorative elements and disabled controls are exempt.

### 22.1 Audit table

| # | Pair (foreground on background) | Foreground | Background | Ratio | Required | Result |
|---|---|---|---|---|---|---|
| 1 | Hero H1 on hero top (large) | #FFFFFF | #0170D1 | 4.95:1 | 3.0:1 | Pass |
| 2 | Hero subheadline, white 92% on the darkest-contrast hero stop (#016CCA) | #EBF3FB | #016CCA | 4.69:1 | 4.5:1 | Pass |
| 3 | Nav link on dark glass over the hero | #FFFFFF | #045298 | 7.88:1 | 4.5:1 | Pass |
| 4 | Section heading on page (large) | #F5F8FC | #0B1220 | 17.58:1 | 3.0:1 | Pass |
| 5 | Text primary on surface | #F5F8FC | #111C2E | 16.04:1 | 4.5:1 | Pass |
| 6 | Text primary on elevated | #F5F8FC | #18263A | 14.32:1 | 4.5:1 | Pass |
| 7 | Text secondary on page | #CBD5E1 | #0B1220 | 12.61:1 | 4.5:1 | Pass |
| 8 | Text secondary on surface | #CBD5E1 | #111C2E | 11.51:1 | 4.5:1 | Pass |
| 9 | Text secondary on secondary surface | #CBD5E1 | #1D2D42 | 9.39:1 | 4.5:1 | Pass |
| 10 | Text muted on page | #94A3B8 | #0B1220 | 7.30:1 | 4.5:1 | Pass |
| 11 | Text muted on surface | #94A3B8 | #111C2E | 6.66:1 | 4.5:1 | Pass |
| 12 | Text muted on elevated | #94A3B8 | #18263A | 5.95:1 | 4.5:1 | Pass |
| 13 | Text muted on secondary surface | #94A3B8 | #1D2D42 | 5.44:1 | 4.5:1 | Pass |
| 14 | Trust caption on page (large) | #94A3B8 | #0B1220 | 7.30:1 | 3.0:1 | Pass |
| 15 | Feature row label (collapsed) | #CBD5E1 | #0B1220 | 12.61:1 | 4.5:1 | Pass |
| 16 | Feature row label (expanded) | #F5F8FC | #0B1220 | 17.58:1 | 4.5:1 | Pass |
| 17 | Feature row description | #94A3B8 | #0B1220 | 7.30:1 | 4.5:1 | Pass |
| 18 | Footer heading on footer | #CBD5E1 | #080E19 | 13.01:1 | 4.5:1 | Pass |
| 19 | Footer link on footer | #94A3B8 | #080E19 | 7.53:1 | 4.5:1 | Pass |
| 20 | Footer link hover on footer | #F5F8FC | #080E19 | 18.13:1 | 4.5:1 | Pass |
| 21 | Footer legal link on footer | #8494AB | #080E19 | 6.26:1 | 4.5:1 | Pass |
| 22 | Input placeholder on input fill | #94A3B8 | #172438 | 6.09:1 | 4.5:1 | Pass |
| 23 | Input text on input fill | #F5F8FC | #172438 | 14.65:1 | 4.5:1 | Pass |
| 24 | Error text on input fill | #F87171 | #172438 | 5.64:1 | 4.5:1 | Pass |
| 25 | Light button label | #0B1220 | #F5F8FC | 17.58:1 | 4.5:1 | Pass |
| 26 | Accent button label (default) | #0B1220 | #00A5FF | 6.98:1 | 4.5:1 | Pass |
| 27 | Accent button label (hover) | #0B1220 | #33B5FF | 8.20:1 | 4.5:1 | Pass |
| 28 | Accent button label (active) | #0B1220 | #0096E8 | 5.82:1 | 4.5:1 | Pass |
| 29 | Link text (Accent Highlight) on page | #53C2FF | #0B1220 | 9.39:1 | 4.5:1 | Pass |
| 30 | Accent Cyan as text on page | #00A5FF | #0B1220 | 6.98:1 | 4.5:1 | Pass |
| 31 | Income text on elevated card | #4ADE80 | #18263A | 8.75:1 | 4.5:1 | Pass |
| 32 | Expense text on elevated card | #F87171 | #18263A | 5.51:1 | 4.5:1 | Pass |
| 33 | Total Spendings figure on elevated card | #C9BFFF | #18263A | 8.99:1 | 4.5:1 | Pass |
| 34 | Chip text, purple | #D8C7FF | #2A2145 | 9.65:1 | 4.5:1 | Pass |
| 35 | Chip text, blue | #9FDCFF | #12344D | 8.72:1 | 4.5:1 | Pass |
| 36 | Chip text, green | #86EFAC | #123425 | 9.69:1 | 4.5:1 | Pass |
| 37 | Chip text, orange | #FDBA74 | #3A2A14 | 8.19:1 | 4.5:1 | Pass |
| 38 | Active underline, Feature 1 on page | #9DA0F0 | #0B1220 | 7.77:1 | 3.0:1 | Pass |
| 39 | Active underline, Feature 2 on page | #C79CE6 | #0B1220 | 8.32:1 | 3.0:1 | Pass |
| 40 | Active underline, Feature 3 on page | #00A5FF | #0B1220 | 6.98:1 | 3.0:1 | Pass |
| 41 | Input outline (accessible) on page | #627A99 | #0B1220 | 4.25:1 | 3.0:1 | Pass |
| 42 | Input outline (accessible) on input fill | #627A99 | #172438 | 3.54:1 | 3.0:1 | Pass |
| 43 | Input outline (decorative value from the brief) on page | #34465C | #0B1220 | 1.94:1 | 3.0:1 | **Fail** |
| 44 | Focus ring on page | #53C2FF | #0B1220 | 9.39:1 | 3.0:1 | Pass |
| 45 | Focus ring on the hero | #FFFFFF | #0170D1 | 4.95:1 | 3.0:1 | Pass |
| 46 | Accent button fill against page | #00A5FF | #0B1220 | 6.98:1 | 3.0:1 | Pass |
| 47 | Chart bar, dark end, on elevated card | #8061DB | #18263A | 3.38:1 | 3.0:1 | Pass |
| 48 | Chart bar, light end, on elevated card | #BCABEC | #18263A | 7.39:1 | 3.0:1 | Pass |
| 49 | Progress fill on progress track | #A18CE6 | #2A2F5C | 4.46:1 | 3.0:1 | Pass |
| 50 | Category segment, purple, on elevated card | #9656F6 | #18263A | 3.60:1 | 3.0:1 | Pass |
| 51 | Category segment, sky, on elevated card | #29B6F6 | #18263A | 6.62:1 | 3.0:1 | Pass |
| 52 | Category segment, green, on elevated card | #4CB86A | #18263A | 6.08:1 | 3.0:1 | Pass |
| 53 | Category segment, orange, on elevated card | #F97316 | #18263A | 5.44:1 | 3.0:1 | Pass |
| 54 | Brand Hero Deep Blue as text on page (reference only, not used for text) | #0170D1 | #0B1220 | 3.78:1 | 4.5:1 | **Fail** |
| 55 | White label on Accent Cyan (reference only, not used in Dark Mode) | #FFFFFF | #00A5FF | 2.68:1 | 4.5:1 | **Fail** |
| 56 | Divider on page | #293B52 | #0B1220 | 1.64:1 | none | N/A (decorative) |
| 57 | Panel Periwinkle against page | #242B63 | #0B1220 | 1.43:1 | none | N/A (decorative) |
| 58 | Panel Lilac against page | #3B2354 | #0B1220 | 1.39:1 | none | N/A (decorative) |
| 59 | Panel Sky Blue against page | #124A74 | #0B1220 | 2.01:1 | none | N/A (decorative) |
| 60 | Watermark top against footer | #26384F | #080E19 | 1.62:1 | none | N/A (decorative) |
| 61 | Disabled text against page | #64748B | #0B1220 | 3.93:1 | none | N/A (decorative) |

Trust strip logos at 50% white over the page render about #858890 (5.28:1). They are brand-identifying imagery rather than required text; remove the strip if the logos are not genuine customers.

### 22.2 Failures and the semantic fixes applied

| Original colour | Where it fails | Ratio | Fix | Where the fix applies |
|---|---|---|---|---|
| Hero Deep Blue #0170D1 | As text on #0B1220 | 3.78:1 | Use Accent Highlight #53C2FF (`--color-link`) | Text links and inline emphasis on dark surfaces only. The brand fill is unchanged |
| White label on Accent Cyan #00A5FF | Any label size | 2.68:1 | Label #0B1220 (`--color-on-accent`) | Accent buttons in Dark Mode. The Light Mode white label is left as documented in Section 8 |
| Decorative input border #34465C | Outline of the email pill | 1.94:1 | Outline #627A99 (`--color-input-border-accessible`) | The email pill default state. #34465C stays available for decorative edges |
| Input Border from the brief on the fill | Pill against its own fill | 1.62:1 | Same fix as above | Same |

No original brand HEX is changed globally. Fixes are separate semantic tokens used only where the brand colour cannot meet the ratio.

### 22.3 Other Dark Mode checks

- **Focus:** every focusable element has a visible 2 px outline with 3 px offset. #53C2FF on pages (9.39:1), #FFFFFF on the blue hero (4.95:1).
- **Target size:** unchanged from Light Mode; Join waitlist is 30 px tall and still meets the 24 px minimum.
- **Colour-only meaning:** income and expense keep arrows; selected rows keep the 2 px underline in addition to the brighter label.
- **Hover-only content:** none.
- **Motion:** reduced-motion rule applies in both themes; the theme switch itself uses no animation (Section 23).
- **High-contrast / forced colours:** under `forced-colors: active`, remove the hero gradient and rely on system colours; keep `border` on the nav pill as `1px solid CanvasText`.
- **Glare:** Dark Mode never uses pure #000000 backgrounds or pure #FFFFFF body text, which avoids halation. White is used only for hero text on brand blue.

---

## 23. Theme switching architecture

### 23.1 Options and resolution

| User choice (`data-theme-pref`) | Resolved theme (`data-theme`) | Rule |
|---|---|---|
| `light` | `light` | Always Light |
| `dark` | `dark` | Always Dark |
| `system` (default) | `light` or `dark` | Follows `prefers-color-scheme` and updates live if the OS setting changes |

CSS only ever sees `data-theme="light"` or `data-theme="dark"`. The choice (`light`, `dark`, `system`) lives in `data-theme-pref` and `localStorage`. This keeps the token blocks in Section 14 to exactly two scopes with no duplicated dark block.

```html
<html lang="en" data-theme="light" data-theme-pref="system">
<html lang="en" data-theme="dark"  data-theme-pref="dark">
```

### 23.2 Preventing a flash of the wrong theme

Run a tiny blocking script in `<head>`, before any CSS paints, that resolves the preference and sets the attributes. Do not wait for React hydration.

```html
<script>
  (function () {
    try {
      var KEY = 'montrack-theme';
      var pref = localStorage.getItem(KEY);
      if (pref !== 'light' && pref !== 'dark' && pref !== 'system') pref = 'system';
      var dark = pref === 'dark' ||
        (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var root = document.documentElement;
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      root.setAttribute('data-theme-pref', pref);
      root.style.colorScheme = dark ? 'dark' : 'light';
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  })();
</script>
<meta name="color-scheme" content="light dark">
```

In Next.js (App Router) put the script inline in `app/layout.tsx` inside `<head>` and add `suppressHydrationWarning` to `<html>` because the attribute is set before React hydrates.

```tsx
// app/layout.tsx
const themeInit = `(function(){try{var k='montrack-theme',p=localStorage.getItem(k);if(p!=='light'&&p!=='dark'&&p!=='system')p='system';var d=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.setAttribute('data-theme',d?'dark':'light');r.setAttribute('data-theme-pref',p);r.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" data-theme-pref="system" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

The `data-theme="light"` on the server HTML is only the fallback for visitors with JavaScript disabled. With JavaScript enabled the head script overrides it before first paint.

### 23.3 Persistence

- Store only the user's choice (`light`, `dark`, `system`) under `localStorage['montrack-theme']`, wrapped in `try/catch` because storage can be blocked (some in-app browsers).
- Write the key only when the user chooses; never store the resolved value for `system`.
- Sync tabs with the `storage` event.
- No cookie is needed for a statically generated page. Add one only if the page later renders on the server and the first paint must match without JavaScript.

### 23.4 Runtime behaviour

```js
(function () {
  var KEY = 'montrack-theme';
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var root = document.documentElement;

  function resolve(pref) {
    return pref === 'dark' || (pref === 'system' && mq.matches) ? 'dark' : 'light';
  }
  function apply(pref) {
    var theme = resolve(pref);
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-theme-pref', pref);
    root.style.colorScheme = theme;
  }
  window.setThemePreference = function (pref) {
    try { localStorage.setItem(KEY, pref); } catch (e) {}
    apply(pref);
  };
  mq.addEventListener('change', function () {
    if (root.getAttribute('data-theme-pref') === 'system') apply('system');
  });
  window.addEventListener('storage', function (e) {
    if (e.key === KEY && e.newValue) apply(e.newValue);
  });
})();
```

### 23.5 No-JavaScript fallback

If scripts are blocked, the page stays in Light (the server default). To let the browser honour the OS preference even without scripts, generate a second copy of the dark block under a media query from the same source (a Sass mixin or PostCSS include), never by hand-copying:

```scss
@mixin dark-tokens { /* every token from Section 14.4 */ }

[data-theme="dark"] { @include dark-tokens; }

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { @include dark-tokens; }
}
```

This is the only place where the dark block exists twice, and it comes from one definition. If you prefer the pure-CSS `[data-theme="system"]` form from the brief, the same mixin works with the selector `[data-theme="system"]` inside the media query; the JavaScript approach above is still recommended because it also supports a live toggle.

### 23.6 Theme toggle control

Use a three-option control (Light, Dark, System). It is a radio group, not a single flipping button, so the "System" state is visible and screen-reader friendly.

```tsx
'use client';
import { useEffect, useState } from 'react';

type Pref = 'light' | 'dark' | 'system';
const OPTIONS: { value: Pref; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

export default function ThemeToggle() {
  const [pref, setPref] = useState<Pref>('system');
  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme-pref') as Pref | null;
    if (current) setPref(current);
  }, []);
  return (
    <div role="radiogroup" aria-label="Theme" className="theme-toggle">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={pref === o.value}
          onClick={() => { (window as any).setThemePreference(o.value); setPref(o.value); }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
```

Placement: the footer, next to the legal row, so the page keeps the nav pill and layout unchanged. The v1 page may skip the control and follow the system setting (the default) with no loss of function.

### 23.7 Rules that protect the layout

- Theme tokens change colour, shadow and opacity only. They never change width, height, padding, margin, font size, border width or radius.
- Dark-only edges use `inset` box-shadow, not `border` (Section 14.6).
- Do not apply a transition to `background-color` on `html` or `body` at load. For a manual toggle, disable transitions for one frame (add `data-theme-switching` to `<html>` and zero `transition-duration`) to avoid a visible colour sweep.
- Images that differ per theme (dark phone screenshots) use the same width, height and aspect ratio in both themes; swap with `<picture>` and a `prefers-color-scheme` source, or with CSS `content`/`display` on a pair of equally sized `<img>` elements, never by changing sizes.
- `<meta name="theme-color">`: use #0170D1 in both themes, because the top of the page is the brand-blue hero in both.

### 23.8 Test checklist

- [ ] Hard reload in Light, Dark and System with the OS set to each: no flash of the other theme
- [ ] Change the OS setting while the tab is open (System selected): page updates, nothing else changes
- [ ] Block localStorage: page still renders in a theme (System resolves from the OS)
- [ ] JavaScript disabled: Light renders; with the no-JS fallback the OS preference is honoured
- [ ] Toggle the theme: no element changes size or position (compare screenshots)
- [ ] Instagram in-app browser: theme resolves correctly

---

## 24. CSS implementation examples and validation

### 24.1 Component CSS using semantic tokens only

Layout properties (sizes, padding, radii) are those from Sections 7 and 8 and are not repeated.

```css
body { background: var(--color-background); color: var(--color-text-primary); }

/* Hero */
.hero { background: var(--gradient-hero); color: var(--color-on-hero); }
.hero__title { color: var(--color-on-hero); }
.hero__sub { color: var(--color-on-hero-sub); }

/* Nav */
.nav-pill {
  background: var(--nav-glass-bg);
  border: 1px solid var(--nav-glass-border);
  color: var(--color-on-hero);
}
.nav-cta { box-shadow: var(--shadow-inset-top), var(--shadow-halo); }

/* Feature sections: set the theme once per section */
.feature--1 { --feature-panel: var(--feature-1-panel); --feature-line: var(--feature-1-line); }
.feature--2 { --feature-panel: var(--feature-2-panel); --feature-line: var(--feature-2-line); }
.feature--3 { --feature-panel: var(--feature-3-panel); --feature-line: var(--feature-3-line); }

.feature-panel {
  background: var(--feature-panel);
  box-shadow: var(--shadow-panel-edge);
  border-radius: 24px;
}
.overlay-card {
  background: var(--ui-card-bg);
  box-shadow: var(--shadow-card), var(--shadow-card-ring);
  border-radius: 14px;
}
.phone { box-shadow: var(--shadow-float), var(--shadow-phone-ring); }

/* Trust strip */
.trust__caption { color: var(--color-text-slate); }
[data-theme="dark"] .trust__logo { filter: brightness(0) invert(1); opacity: 0.5; }

/* Footer */
.footer { background: var(--color-footer-bg); box-shadow: var(--shadow-footer-edge); }
.footer__heading, .footer__social { color: var(--color-text-strong); }
.footer__legal { color: var(--color-text-legal); }
.footer__watermark { background: linear-gradient(180deg, var(--watermark-top) 0%, var(--watermark-mid) 50%, var(--watermark-bottom) 100%);
                     -webkit-background-clip: text; background-clip: text; color: transparent; }
```

In Light Mode, `--shadow-footer-edge`, `--shadow-card-ring` and `--shadow-phone-ring` resolve to `0 0 0 0 transparent`, so the Light rendering is identical to Sections 8 to 10.

### 24.2 Light Mode preservation summary

- Sections 0 to 13 appear in this file exactly as in the original `design.md`; the only additions are Section 3A (inserted before Section 4) and Sections 14 to 24 (appended).
- Every Light value in Section 14.3 is taken from Sections 3, 4, 8, 9 and 10 of the original document. Where Light has no equivalent, the Light value reuses an existing colour or is marked provisional (modal shadow, overlay).

### 24.3 Final validation checklist

**Light Mode preservation**

- [x] All original Light Mode HEX values are unchanged
- [x] All RGB and HSL values are unchanged
- [x] Original gradients are unchanged
- [x] Original typography is unchanged
- [x] Original spacing and dimensions are unchanged
- [x] Original component specifications are unchanged
- [x] No existing content has been deleted (checked line by line against the original file)

**Dark Mode completeness**

- [x] Complete dark colour palette added (3A)
- [x] Semantic CSS tokens added (14)
- [x] Hero gradient defined (15, G1-D)
- [x] Navigation styling defined (18.1)
- [x] Feature panels defined (18.4)
- [x] Footer styling defined (18.8)
- [x] Buttons and inputs defined (18.2, 18.3, 18.9)
- [x] Accordion states defined (18.5, 19)
- [x] Product mockup colours addressed (21)
- [x] Shadows and borders defined (20)
- [x] Interactive states defined (19)
- [x] Accessibility contrast checked (22)
- [x] Theme switching architecture documented (23)

**Implementation quality**

- [x] No hardcoded component colours where semantic tokens exist (24.1)
- [x] No duplicate token names (checked programmatically)
- [x] Both themes maintain the same layout (dark edges are inset shadows)
- [x] Brand identity consistent (brand layer defined once)
- [x] Dark Mode designed by role, not inverted
- [x] CSS examples parsed for syntax errors

---
