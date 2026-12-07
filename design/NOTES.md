# Figma redesign: build notes (work in progress)

Source: `design/figma-draft.pdf` (Ira's Figma export, one 1280 × 4130 frame).
Status: measured, not built yet. Production (main) shows the holding page;
the previous redesign is on `claude/nice-euler-3xzg1p`.

## Decisions from Ira
- Fonts: Playfair Display (italic: "Ira.", "experiences", project titles),
  Geist (everything else), Figma Hand (polaroid captions). Figma Hand isn't
  available for the web, so the collage is used as an image cut from the PDF.
- Placeholders: fill from the current site (real testimonials as short
  verbatim excerpts, a Hunar Voice line mentioning 200+ users, contact
  details in the dark footer). Notebook pages stay as image slots.
- Mobile: adapt it ourselves; desktop must match the Figma at 1280px.
- Testimonial cards shuffle on scroll.
- Selected Work: one tab per project, switching on scroll (pinned card).
  Projects: Hunar Voice, Voice AI for Construction Workers, Hunar Connect, JIVA.
- Notebook arrows: click to flip, not scroll.
- Nav "All Work" / "Explorations": separate pages, to design with Ira later.
- Coral notebook tab: purpose TBD by Ira.
- The black "not fully updated" banner isn't in the design; turn it off.

## Tokens (sampled from the PDF)
- Backgrounds: page #fafafa (zinc-50), grid sections #f4f4f5 (zinc-100),
  grid lines #e4e4e7 (zinc-200), cards #ffffff, footer #18181b (zinc-900).
- Text: #18181b main, #52525b secondary, #71717a labels/nav, #09090b strong.
- Accent red #ff0000 (renders #fd0000). Yellow tabs #fbda8d, coral tab #fb8d8d,
  notebook spiral #797979.
- Grid: 40px columns (first line x=21) × ~32.4px rows.

## Type (sizes fitted from text widths)
- Nav: Geist 16, uppercase, medium; HOME red, others #71717a; "Say Hello!" in
  a white pill with a coral glow (y 53).
- Logo "Ira.": Playfair italic ~28, x 56, y 53.
- Hero: "Ira’s designing" 20 at (98, 346); "experiences" Playfair italic ~64–66
  at (98, 394); "Across languages, literacy levels and mediums." 20 at y 464.
  Right block x 856: "previously," 16 #52525b at y 401; "Founding Product
  Designer @ Hunar.ai" 20 (Hunar.ai red) y 437; "Building Conversational AI at
  Scale" 20 y 464.
- Grid band y 570–1090: "Over the last 5 years" 20 at (98, 723); "I’ve designed,
  built and shipped / (and even sold) 0-1 products." 28, lines at 772 / 810,
  "0-1 products" red; "People have really kind words to say about me! :)" 20
  #52525b at 874.
- Testimonial cards 276 × 291, bg #fafafa, shadowed, 18px body, red name 20,
  grey uppercase role 14 with a dot. Front card (Krishna) x 781–1057,
  y 676–967. Back cards centred at (754, 834) rotated about −5°, and
  (1033, 836) rotated about +4.6°. Big grey quote mark top-left.
- Selected Work: label 16 medium #71717a at (66, 1200). Folder tabs top-right
  around x 875–1205, y 1187–1232 (active red, slanted left edge; others
  white). Card x 56–1224, y 1232–1823, 5px red top bar, rounded top. Left
  half has a dot grid (~36px spacing, zinc-300). Meta 16 uppercase #71717a at
  (98, 1310), dots between parts; title Playfair italic ~40 at (98, 1464);
  description 20 #52525b at 1514; "View Platform ↗" 20 at (98, 1755).
  Screenshot slot x 566–1224, y 1293–1823 (Hunar Voice:
  `assets/hunar-voice-ui@3x.webp`).
- "Apart from design" 28 centred y 1957; lines at 1995 / 2033 (line height 38),
  red words: marketing, fundraise, APIs, enterprise. "THE MULTIPLE HATS I WEAR"
  16 medium #71717a centred y 2121.
- Notebook: red binding x 207–1071, y 2181–2771; pages 225–637 and 641–1054,
  y 2174–2765, radius ~12, white with grid lines (31.4 × 28, first x 242).
  Spiral rings 33 × 5 at x ~623–656, y 2252 + 62n (8 rings). Photo slots:
  left 284–591 × 2239–2617 (plus a sheet behind, rotated about 2°), right
  690–1005 × 2245–2631 rotated about 1.4°. Captions 20 #52525b centred at
  x 420 and 842, y 2665 (2nd line 2692). Tabs: left yellow 167–225 ×
  2300–2343 (← arrow), right coral 1054–1122 × 2448–2491, right yellow
  1054–1122 × 2510–2553 (→ arrow).
- "OUT OF OFFICE" 16 medium #71717a at (553, 2894) (centre ~611);
  "Outside of work I am a freakin’ maniac!" 28 at (396, 2937).
  Collage y 2960–3724 full width: `assets/out-of-office-collage@3x.webp`
  (grid band inside it from y ~3314, ends x 1252).
- Footer #18181b y 3724–4130 (empty in the design; fill with contact).

## Assets (`design/assets/`)
Photos extracted from the PDF at source resolution: avatar-memoji, sketchbook,
mini-series, ai-summit, karaoke, pizza-party; plus the two 3× renders above.

## Status (end of day)
- Built on `claude/nice-euler-3xzg1p` (preview only; main still shows the holding page).
- Desktop matched to the PDF at 1280px: text within ~1px; tabs, notebook layering,
  Playfair -4%, shadows tuned to the PDF render.

## Next session
- Ira found the PDF export shifted colours (her red is warmer, around #E8352A; coral
  and yellow are softer) and is out of date (red tab's right edge slants in Figma).
  Waiting on: a fresh 2x PNG export of the frame, plus Figma hex values (red, coral,
  yellow, arrow) and drop-shadow values (Say Hello, work card, tabs, testimonial
  cards, notebook pages/cover, photo sheets). Re-tune from those.
- Ira will design the mobile version in Figma; the current phone layout is a stopgap.
- Still open: notebook page images and more "hats", what the coral tab does,
  All Work / Explorations pages.
