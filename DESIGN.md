---
name: Sthiratha Press & Digital Printing
description: Established Kozhikode print house since 1980, shown as a finished, trustworthy print brand.
colors:
  press-blue: "#2f55d4"
  press-blue-deep: "#1f3789"
  proof-red: "#d4262f"
  ink: "#161e2d"
  paper: "#faf7f2"
  blue-wash: "#eef2fd"
  whatsapp-green: "#1faa59"
  cyan: "#00aeef"
  magenta: "#ec008c"
  yellow: "#ffd400"
typography:
  display:
    fontFamily: "Source Serif 4, Noto Sans Devanagari, Noto Sans Malayalam, Noto Sans Arabic, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: "Poppins, Noto Sans Devanagari, Noto Sans Malayalam, Noto Sans Arabic, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "2px"
  lg: "8px"
  card: "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.press-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp-green}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  service-card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.card}"
    padding: "20px"
---

# Design System: Sthiratha Press & Digital Printing

## Overview
**Creative North Star: "The Finished Proof Sheet"** (proposed by the assistant, not yet confirmed by the owner)

A press that has run since 1980 should look like a sheet that has passed proofing: confident blue and red from the logo, warm paper tones, serif headlines, and the CMYK dots and halftone texture that printers recognise. Colour and texture carry the richness; layout stays calm so the next action (WhatsApp, call) is always obvious.

Rejected looks: flat grey placeholder tiles, thin-ruled "editorial" cards that read as unfinished, Kerala-only decoration in the English UI, and fake social proof.

**Key Characteristics:**
- Blue and red from the logo, CMYK dots as a small recurring mark
- Rounded white cards with soft shadows on blue-tinted gradient sections
- Serif display type with a clean sans body; square-cornered buttons
- Full RTL and multi-script support

## Colors
Rich brand blue and red on a cool, ink-tinted white.
### Primary
- **Press Blue** (#2f55d4): buttons, links, CTA band and gradient tiles; deepens to #1f3789.
- **Proof Red** (#d4262f): "Popular" badges, tiles without photos, accents. Used sparingly.
### Neutral
- **Ink** (#161e2d): headings, dark sections, footer.
- **Blue Wash** (#eef2fd): section backgrounds and cut-out image backdrops.
- **Paper** (#faf7f2): legacy warm tone, now rare.
### Functional
- **WhatsApp Green** (#1faa59): only for WhatsApp actions.
### Named Rules
**The Print Dots Rule.** Cyan, magenta, yellow and black appear only as the small CMYK dot motif, never as fills.

## Typography
**Display:** Source Serif 4 (Noto fallbacks per script). **Body:** Poppins.
### Hierarchy
- **Display** (600, ~3.75rem desktop, 1.1): hero and section titles; script fonts reset letter-spacing.
- **Title** (600, 1.25rem): card titles.
- **Body** (400, 1rem/1.6, 65-75ch): copy; small card text 0.875rem.
- **Label** (600, 11px uppercase, wide tracking): badges only.

## Layout
Container up to 1320px; service grids use 4 columns for Printing and 3 for other groups from 1024px, 2 from 640px, 1 on mobile. Sections use 48px vertical padding on mobile and 96px from 640px. Mobile has a sticky Call/WhatsApp bar (67px).

## Elevation & Depth
Soft ambient shadows on cards (0 4px 24px rgba(15,23,42,.08)), lifting on hover (0 16px 40px -8px rgba(15,23,42,.18)). No hard offset shadows.

## Shapes
Cards 16px radius; buttons 2px (square, press-like); badges and dot chips fully round.

## Components
**Service card:** white, 16px radius, image on top (cut-outs contained on blue gradient, photos cover, photo-less services use a blue or red gradient tile with halftone and icon), title, short description, full-width green "Get a quote" button.
**Buttons:** square; WhatsApp green, primary blue, outline, ghost-light.
**Language switcher:** button with listbox, keyboard operable.

## Do's and Don'ts
### Do:
- **Do** keep copy factual; the owner confirms anything new.
- **Do** use logical (start/end) spacing so RTL works.
- **Do** keep tap targets at least 44px.
### Don't:
- **Don't** add kickers above headings or numbered sections.
- **Don't** show prices, delivery promises, ratings or client names.
- **Don't** mix Malayalam text into the English UI.
- **Don't** use hard offset shadows or gradient text.
