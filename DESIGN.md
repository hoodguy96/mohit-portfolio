---
name: "Mohit Jha Portfolio"
description: "A familiar, factual portfolio for a Java backend developer."
colors:
  page: "#f6f7f9"
  page-dark: "#11151b"
  surface: "#ffffff"
  surface-dark: "#191e26"
  surface-soft: "#e8eef8"
  surface-soft-dark: "#182337"
  ink: "#17202c"
  ink-dark: "#f1f3f6"
  muted: "#566174"
  muted-dark: "#b7c0ce"
  subtle: "#697588"
  subtle-dark: "#a0abba"
  line: "#dce1e8"
  line-dark: "#303946"
  accent: "#245bd6"
  accent-dark: "#9ebdff"
  accent-hover: "#1748b8"
  accent-hover-dark: "#c1d4ff"
  accent-contrast: "#ffffff"
  accent-contrast-dark: "#111827"
  header-bg: "rgb(246 247 249 / 92%)"
  header-bg-dark: "rgb(17 21 27 / 92%)"
  selection: "#245bd6"
  selection-dark: "#527cc9"
  image-bg: "#e4e8ee"
  image-bg-dark: "#242b35"
  hero-field: "#245bd6"
  hero-field-dark: "#234a91"
  hero-field-ink: "#ffffff"
  ambient-glow: "rgb(36 91 214 / 15%)"
  ambient-haze: "rgb(36 91 214 / 7%)"
  ambient-glow-dark: "rgb(82 124 201 / 27%)"
  ambient-haze-dark: "rgb(82 124 201 / 13%)"
  skill-chip-bg: "rgb(36 91 214 / 8%)"
  skill-chip-bg-dark: "rgb(158 189 255 / 12%)"
typography:
  display:
    fontFamily: "Onest, sans-serif"
    fontSize: "clamp(3.35rem, 7vw, 5.7rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Onest, sans-serif"
    fontSize: "clamp(2.35rem, 5vw, 4.1rem)"
    fontWeight: 600
    lineHeight: 1.08
  title:
    fontFamily: "Onest, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 600
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Onest, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  label:
    fontFamily: "Onest, sans-serif"
    fontSize: "0.79rem"
rounded:
  control: "999px"
  card: "16px"
  feature: "24px"
spacing:
  container-gutter-wide: "64px"
  container-gutter-medium: "48px"
  container-gutter-narrow: "40px"
  section-block-wide: "clamp(52px, 5vw, 72px)"
  section-block-narrow: "48px"
  header-height-wide: "76px"
  header-height-narrow: "68px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-contrast}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 17px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  nav-contact:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "42px"
    padding: "0 14px"
  text-link:
    textColor: "{colors.muted}"
  hero-profile-image:
    backgroundColor: "{colors.hero-field}"
    rounded: "50%"
    width: "min(100%, 310px)"
    padding: "10px"
  hero-index-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "16px 42px 16px 18px"
  project-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "22px"
  certification-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "22px"
  gallery-image:
    backgroundColor: "{colors.image-bg}"
    rounded: "{rounded.card}"
  skill-feature:
    backgroundColor: "{colors.hero-field}"
    textColor: "{colors.hero-field-ink}"
    rounded: "{rounded.feature}"
    padding: "25px"
  contact-detail:
    backgroundColor: "{colors.page}"
    rounded: "{rounded.card}"
    padding: "18px"
---

# Design System: Mohit Jha Portfolio

## Overview
**Creative North Star: "The Usual"**

The Usual makes the professional portfolio legible through familiar navigation, a centered frame, clear section headings, and distinct content bands. A concise introduction and real portrait establish the person and backend focus; experience, categorized skills, selected application examples, credentials, interests, and direct contact details follow in scannable groups. The Personal route keeps photography separate from the professional home.

Onest carries the hierarchy, while cool neutrals and a blue accent distinguish reading surfaces from actions. The light and charcoal palettes change together with the visitor's system preference. A restrained radial wash adds atmosphere behind content; borders and tonal surfaces do the structural work. Motion is brief, functional, and reduced when the visitor requests reduced motion.

**Key Characteristics:**
- Familiar navigation and a 1120px centered frame with responsive section layouts.
- One Onest family, tight bold headings, and compact labels against readable body copy.
- Paired neutral themes, blue action emphasis, categorized skill chips, rounded cards, and thin borders.

## Colors
Cool, low-chroma neutrals make room for a single blue family that carries action, focus, and featured emphasis; light and dark roles are authored as pairs.

### Primary
- **Action blue** (`accent` #245bd6; dark `accent-dark` #9ebdff): primary action, interactive emphasis, and focus outline.
- **Action hover** (`accent-hover` #1748b8; dark `accent-hover-dark` #c1d4ff): filled action hover state.
- **Action contrast** (`accent-contrast` #ffffff; dark `accent-contrast-dark` #111827): foreground on the filled action.
- **Selection** (`selection` #245bd6; dark `selection-dark` #527cc9): selected-text background.

### Neutral
- **Page** (`page` #f6f7f9; dark `page-dark` #11151b): document canvas and narrow-screen navigation surface.
- **Surface** (`surface` #ffffff; dark `surface-dark` #191e26): cards, contact details, and the working-principle note.
- **Soft surface** (`surface-soft` #e8eef8; dark `surface-soft-dark` #182337): alternating full-width sections.
- **Ink** (`ink` #17202c; dark `ink-dark` #f1f3f6): primary text.
- **Muted text** (`muted` #566174; dark `muted-dark` #b7c0ce): explanatory copy and secondary links.
- **Subtle text** (`subtle` #697588; dark `subtle-dark` #a0abba): captions, dates, and tertiary details.
- **Line** (`line` #dce1e8; dark `line-dark` #303946): one-pixel borders and dividers.
- **Header veil** (`header-bg` rgb(246 247 249 / 92%); dark `header-bg-dark` rgb(17 21 27 / 92%)): sticky navigation backing.
- **Image mat** (`image-bg` #e4e8ee; dark `image-bg-dark` #242b35): backing for photography frames.
- **Featured field** (`hero-field` #245bd6; dark `hero-field-dark` #234a91): portrait surround and featured Java panel; foreground stays white.
- **Ambient washes** (`ambient-glow`, `ambient-haze`; paired dark values): layered radial atmosphere behind the page and selected section surfaces.
- **Skill-chip tint** (`skill-chip-bg` rgb(36 91 214 / 8%); dark `skill-chip-bg-dark` rgb(158 189 255 / 12%)): restrained technology and experience category pills.

### Named Rules
**The Paired Theme Rule.** Change the whole role palette with `prefers-color-scheme`; do not choose isolated dark-mode colors per component.

**The Ambient Wash Rule.** Keep the page-wide layered radial backdrop and its authored section-local repeats behind content; these are atmospheric layers, not component fills.

## Typography
**Display / Body / Label Fonts:** Onest with a sans-serif fallback. One family covers every text role; weight, size, and tracking provide contrast without a separate display face.

### Hierarchy
- **Display** (600, `clamp(3.35rem, 7vw, 5.7rem)`, 0.98 line height, -0.04em tracking): the hero name; on narrow screens it becomes `clamp(3.3rem, 14vw, 4.4rem)`.
- **Headline** (600, `clamp(2.35rem, 5vw, 4.1rem)`, 1.08 line height): section titles; narrow screens use `clamp(2.25rem, 10.5vw, 3.2rem)`.
- **Title** (600, 1.08rem, -0.02em tracking): experience, skill-group, and interest titles.
- **Body** (400, 1rem; reading blocks use roughly 1.6–1.75 line height): introductory and explanatory copy.
- **Label** (0.7–0.9rem across authored uses; 0.79rem is the navigation reference): navigation, captions, dates, category metadata, and supporting details.

**The One-Family Rule.** Keep the authored hierarchy in Onest; use weight, size, and tracking for contrast rather than introducing another typeface.

## Layout
The centered container is capped at 1120px with 64px total side gutters. At 900px and below it uses a 720px cap with 48px gutters; at 640px and below it uses a 500px cap with 40px gutters. The desktop hero uses two columns and becomes a single stacked column at 640px. Three hero entry links stack at the same breakpoint. The photography grid moves from three columns to two at 900px, then one at 640px; projects, credentials, and contact details use two or three columns as space permits and become single-column on narrow screens.

Sections use `clamp(52px, 5vw, 72px)` block padding, changing to 48px at 640px. The hero has a 520px minimum height, 480px through the intermediate range, and content-driven height on narrow screens. The sticky header is 76px high, then 68px at 640px. Scroll padding is 88px on larger screens and 72px on narrow screens.

## Elevation & Depth
The build is flat: no box shadows are authored. White/charcoal surfaces, soft section bands, and one-pixel borders distinguish regions. The page-wide and section-local radial gradients remain behind content. The sticky header uses a 14px backdrop blur over its translucent theme-matched backing.

**Shadow Vocabulary:** `box-shadow: none` — separation comes from color roles and borders.

**The Flat Plane Rule.** Use the page, surface, and soft-surface roles with their borders; do not imply elevation with a shadow.

## Shapes
Pill controls and chips use a 999px radius; content cards use 16px, and the featured-skill panel uses 24px. The portrait surround and image are circular, with 10px of featured-field padding. Borders are generally one pixel. The mobile menu toggle keeps a local 12px corner radius. Photography uses clipped 16:9 cover frames, with the Ba Na Hills image positioned at `center 38%`.

**The Radius by Role Rule.** Use pill controls, 16px cards, and the 24px featured-skill panel where assigned; keep the circular portrait and the mobile menu's local 12px corner treatment scoped to those components.

## Components
- **Navigation:** A sticky, full-width frame pairs a translucent theme-matched backing, 14px backdrop blur, and bottom line. The wordmark is 1.05rem/700; section links are 0.79rem and muted. The contact link has a 42px minimum height, 14px horizontal padding, border, and pill radius. At 640px the links become a closed/open vertical menu; its 44px toggle has a local 12px radius and line border. Hover and keyboard focus use the accent; the toggle exposes its expanded state. No distinct disabled treatment is authored.
- **Primary action:** A filled pill link is at least 48px tall with 17px horizontal padding, a 14px icon gap, and 0.82rem/600 text. It uses the paired accent and contrast roles, shifting to the hover pair on hover. Keyboard focus uses the shared outline; no separate disabled state is authored.
- **Secondary text link:** A compact inline action uses muted text and a 9px icon gap, turning accent-colored on hover. Its arrow nudges 3px horizontally; reduced motion removes the spatial response.
- **Profile figure:** The home introduction pairs copy with a centered figure capped at 360px. Its 310px square image surround is circular, blue, and padded by 10px; the image fills and crops at `center 25%`. The caption is a bordered surface pill with 9px 16px padding. It centers beneath the copy on narrow screens.
- **Hero entry links:** Three bordered cards use 16px corners, 88px minimum height, and 16px 42px 16px 18px padding. Each presents a strong title, subtle supporting line, and right-aligned accent arrow; the cards stack on narrow screens.
- **Section heading and note:** Section titles and optional descriptions use a 760px heading measure and 620px description measure. The “Working principle” note is a bordered surface card with 21px padding and a clear heading-to-copy hierarchy.
- **Experience entries:** Bordered 16px cards group employer and period in a metadata column beside role, focus, and resume-backed highlights. The focus is shown as a tinted pill; the columns stack at 640px.
- **Skills showcase:** A two-column feature-and-groups layout leads with Java in a 280px-minimum blue panel, 25px padding, and 24px corners. Adjacent bordered cards group skills into Languages, Frameworks & APIs, Data & messaging, Delivery & testing, and Systems focus; technology names sit in compact tinted pills. At 640px the feature and skill groups stack and the groups become one column.
- **Selected-work cards:** Two bordered surface cards lead with the project title, then place muted project context beneath it, followed by concise details and technology pills. Their two-column grid becomes one column at 640px.
- **Education and certification cards:** Paired bordered cards align academic details and credentials. The certification card has its own “Certifications” heading above the list; their grid becomes one column on narrow screens.
- **Photography tile:** The `/personal` route owns the three titled photos; it is separate from the professional home. Frames use a 16:9 ratio and 16px corners. Hover lowers image opacity to 0.9 over 240ms ease and scales to 1.025 over 240ms with `cubic-bezier(0.16, 1, 0.3, 1)`; reduced motion removes the scale.
- **Contact details:** Three bordered cards use page-colored backing and 18px padding, arranged in a three-column grid that becomes two columns at 900px and one at 640px. Hover changes the border to accent and lifts the card 2px. Location and relocation status sit beneath as text and a tinted pill.

Reveal elements enter once when 16% is visible, moving upward 10px and fading in over 380ms with `cubic-bezier(0.22, 1, 0.36, 1)`. Reduced motion disables that entrance. A 2px accent scroll-progress line sits at the sticky header's lower edge and uses a spring (stiffness 150, damping 30, mass 0.2); reduced motion binds it directly to scroll progress. CTA, link, and arrow responses use 180ms ease. Keyboard focus uses a visible 2px accent outline with a 4px offset. No authored error, loading, or disabled variants are present.

## Do's and Don'ts
### Do:
- **Do** use the paired light/dark color roles selected by the visitor's system preference.
- **Do** use the shared 1120px container and 64px/48px/40px total gutters at their existing breakpoints.
- **Do** use the recorded 999px control, 16px card, and 24px feature radii where assigned; keep the circular portrait and 12px mobile menu treatment local to those components.
- **Do** use one-pixel borders and tonal surfaces to distinguish structural regions.
- **Do** keep action and focus emphasis in the authored accent family.
- **Do** keep personal photography on its own page, separate from the professional home.

### Don't:
- **Don't** add box shadows to create elevation; the built system separates regions with color and borders.
- **Don't** introduce a second typeface or override the paired theme with isolated component colors.
