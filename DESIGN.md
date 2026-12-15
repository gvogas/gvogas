---
name: George Vogas
description: A portfolio issued as a set of construction drawings, on plotted bond with hairline ink and one red markup colour.
colors:
  paper: "#f7f7f4"
  paper-2: "#efefea"
  ink: "#14161a"
  ink-2: "#3d434c"
  label: "#5c6470"
  rule: "#d8dbe0"
  markup-red: "#c8371f"
  markup-red-ink: "#ffffff"
  selection: "#f6d5cf"
  night-paper: "#121418"
  night-paper-2: "#1a1d22"
  night-ink: "#e9e9e4"
  night-ink-2: "#c3c6cb"
  night-label: "#949ba5"
  night-rule: "#2c3038"
  night-red: "#ff6a52"
  night-red-ink: "#121418"
  night-selection: "#5a2a22"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(4.5rem, min(16vw, 27svh, 30cqi), 15rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 66"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 5vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 66"
  headline-section:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 66"
  title:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.6
  lede:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  field-value:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "0.12em"
    fontVariation: "'wdth' 85"
  button:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 85"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.04em"
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
  note-key: "50%"
spacing:
  frame-inset: "5px"
  gutter: "clamp(14px, 2.4vw, 28px)"
  pad: "clamp(20px, 3vw, 40px)"
  bar-height: "56px"
  field: "10px 14px 12px"
  row: "13px 0"
components:
  button-stamp:
    backgroundColor: "{colors.markup-red}"
    textColor: "{colors.markup-red-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "17px 22px"
  button-stamp-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  button-outline-hover:
    backgroundColor: "{colors.markup-red}"
    textColor: "{colors.markup-red-ink}"
  title-block-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.field-value}"
    rounded: "{rounded.none}"
    padding: "{spacing.field}"
  index-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "{spacing.row}"
  index-row-current:
    textColor: "{colors.markup-red}"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "{spacing.bar-height}"
  photo-caption:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "7px 9px"
  photo-caption-hover:
    backgroundColor: "{colors.markup-red}"
    textColor: "{colors.markup-red-ink}"
---

# Design System: George Vogas

## Overview

**Creative North Star: "The Drawing Set"**

Every page is a sheet in an issued set of construction drawings. Plotted bond paper, hairline ink borders, ruled title blocks and one red pen for markups. The home page is the cover sheet with a drawing index; each project is a numbered sheet (A-01 of 9) with a body, a line drawing and a title block of fields. Hierarchy comes from lettering size, ruled lines and position on the sheet, never from fills, cards or shadow.

Density is that of a real drawing: generous padding inside each frame, tight ruled grids of fields, and condensed uppercase lettering that fills the measure. Colour is almost absent. Ink and grey carry everything; red appears only where a reviewer would mark a drawing: revision clouds, revision deltas, the current index row, the status field, hover and the primary stamp.

Dark mode is the "night plot": the same set with inverted ink, not a different design. Every token swaps one for one; nothing is added or removed.

**Key Characteristics:**
- Double-ruled sheet frame (2px outer, 1px inner at 5px inset) around every major section.
- Square corners everywhere in the interface.
- Condensed Archivo lettering for names and titles; tracked uppercase Archivo for field labels; Public Sans for reading; JetBrains Mono only for sheet numbers, dates and counts.
- One red, used as markup, never as decoration.
- Line drawings that plot themselves once, then sit still; interface states snap.

## Colors

Plotted bond and drafting ink with a single red markup pen; dark mode re-plots the same set on near-black stock.

### Primary
- **Markup Red** (`markup-red`): the reviewer's pen. Primary stamp button, revision clouds and deltas on drawings, the drawing-index row for the sheet in view, the nav link for the section in view, the Status field value, every hover state, and the focus ring. Text on it is `markup-red-ink`.
- **Night Red** (`night-red`): the same role in the night plot, lightened for contrast; text on it is `night-red-ink` (the night paper).

### Neutral
- **Plotted Bond** (`paper` / `night-paper`): page and sheet background. Frames repeat it so sheets read as paper on paper.
- **Bond Tint** (`paper-2` / `night-paper-2`): the only fill: hatched areas inside line drawings and the photo placeholder. Drawings also mix ink into paper at 14% for alternating fills.
- **Drafting Ink** (`ink` / `night-ink`): all borders, frames, lettering and primary text.
- **Second Ink** (`ink-2` / `night-ink-2`): ledes, numbered notes, schedule cells, materials lists; reading text one step quieter than ink.
- **Field Grey** (`label` / `night-label`): title-block field labels, table heads, sheet numbers, dimension lines and their text, the signature line.
- **Rule Grey** (`rule` / `night-rule`): light separators between rows inside a ruled area (index rows, notes, schedule rows). Structural borders stay ink.
- **Selection** (`selection` / `night-selection`): text selection only.

### Named Rules
**The One Pen Rule.** Red is the markup pen. It marks the current thing, the changed thing or the thing to press. If it is not a markup, a status or a state, it is not red.

**The Two Weights of Line Rule.** Structure is drawn in ink (frame 2px, internal divisions 1px, outline buttons 1.5px). Rows inside a structure are separated by Rule Grey 1px. Never draw a structural division in grey or a row separator in ink.

**The Night Plot Rule.** Dark mode swaps tokens one for one. It never introduces a colour, glow or surface the light set lacks.

## Typography

**Display Font:** Archivo variable (with Arial Narrow), width axis 62 to 125, self-hosted
**Body Font:** Public Sans variable (with system-ui), self-hosted, roman and italic
**Label/Mono Font:** JetBrains Mono (with ui-monospace), self-hosted

**Character:** Archivo at width 66 and weight 800 is hand-lettering on a drawing: tall, condensed, uppercase, stacked tight. Public Sans is a plain civic sans that reads easily at length. Mono is the plotter's numbering, with tabular figures.

### Hierarchy
- **Display** (800, width 66, `clamp(4.5rem, min(16vw, 27svh, 30cqi), 15rem)`, line-height 0.88, uppercase): the name on the cover sheet only, sized against its own column (`cqi`). On narrow screens it becomes `clamp(3.5rem, min(24vw, 30cqi), 10rem)`.
- **Headline** (800, width 66, `clamp(2.75rem, 5vw, 5.5rem)`, 0.88, uppercase): project sheet titles. Breaks anywhere rather than overflow.
- **Headline, section** (800, width 66, `clamp(2.5rem, 4.6vw, 4.25rem)`, 0.88, uppercase): secondary sheet titles (notes, schedule, photographs). The contact sheet uses a larger closing size (`clamp(3.5rem, 9vw, 8.5rem)`); the 404 sheet `clamp(4rem, 14vw, 11rem)`.
- **Title** (Public Sans 600, 1.0625rem): project names in the drawing index; bold row headers in the schedule.
- **Lede** (Public Sans 400, 1.125rem, 1.55, max 60ch): the first paragraph on a sheet. The cover lede scales `clamp(1.125rem, 1.5vw, 1.3125rem)` at 52ch in Second Ink.
- **Body** (Public Sans 400, 1rem, 1.6, 62 to 64ch): notes and running text.
- **Field value** (Public Sans 400, 0.9375rem, 1.4): title-block values.
- **Label / draft** (Archivo 650, width 85, 0.75rem, 1.2, tracked 0.12em, uppercase): title-block field names, table heads, the index heading. The top bar and photo captions use the same face at 0.1em; index kind/team columns and the signature drop to weight 500 at 0.08 to 0.1em. Disclosure summaries use it at 0.8125rem.
- **Button** (Archivo 700, width 85, 1rem, 1, tracked 0.1em, uppercase): the stamp button.
- **Mono** (JetBrains Mono, 0.75rem, tabular figures): sheet numbers (A-01, A-01 of 9), dates, counts (9 sheets, 750+), revision numbers, note keys, dimension text on drawings (12.5px, 14px on phones).

### Named Rules
**The Lettering Fills the Measure Rule.** Condensed lettering is set large enough to span its column. Titles are uppercase Archivo at width 66; never set a title in Public Sans or at normal width.

**The Plotter Numbers Rule.** Mono is for things a plotter would number: sheet numbers, dates, counts, revision marks. Words are never set in mono.

**The Field Label Rule.** A field name is uppercase, tracked, Field Grey Archivo above its value. Field labels name data in a title block or table; they do not introduce sections.

## Layout

The page is a stack of framed sheets separated by the gutter (`clamp(14px, 2.4vw, 28px)`), with the body padded by the same gutter on all sides. Inside a sheet, cells are padded by `clamp(20px, 3vw, 40px)` and divided by 1px ink lines, never by gaps or background changes.

- **Top bar:** sticky, 56px, fused to the first sheet (shares the frame; the cover drops its top border beneath it). A paper-coloured upward shadow masks content scrolling behind the gutter above it.
- **Cover sheet:** two columns, the main cell and a 320 to 420px drawing index, at least the viewport height (capped at 1000px) and growing when its content needs more, so nothing clips on short screens or at 200% zoom. The name is sized to its own column (`30cqi`), so it never runs into the index. Name and lede at the top, title block and actions pinned to the bottom; from 901 to 1180px the title block goes two by two.
- **Project sheet:** three columns: body (1.05fr), drawing (1fr), title block (248px). Below 1180px the title block drops under the body and drawing as a two-column field grid; below 900px everything stacks.
- **Split sheet:** two equal cells with a 1px ink divider, stacking below 900px.
- **Drawing index:** a fixed column grid (50px number, flexible name, 76px kind, 88px team, right-aligned), reduced to three columns below 640px.
- **Breakpoints:** 1180px, 900px, 640px.
- **Rhythm:** ruled rows at 9 to 14px vertical padding; 18 to 26px between blocks inside a cell.

## Elevation & Depth

There is no elevation. The system is flat paper; depth is conveyed by the double frame and by line weight alone. The only `box-shadow` in the system is the top bar's solid paper-coloured mask (`0 calc(var(--gutter) * -1) 0 var(--paper)`), which hides scrolled content in the gutter. It is a paper patch, not a shadow. The photo viewer dims the page behind it with a near-black backdrop at 82%.

### Named Rules
**The Flat Sheet Rule.** Nothing floats above the sheet. No drop shadows, glows, blurs or raised hover states. A sheet is distinguished by its border, never by lift.

## Shapes

Square corners throughout the interface (`rounded.none`). Borders are the form language: the double sheet frame, 1px ruled grids, and 1.5px outlines on small controls (theme toggle, nav call-to-action, viewer buttons, the boxed initials in the bar). Two shapes break the square, both native to drawings: numbered note keys are 20px circles with a 1px Field Grey outline (`rounded.note-key`), and the revision delta is a red outlined triangle. Rounded corners inside line drawings belong to the objects drawn (phone bodies, windows), not to the interface.

## Components

### Buttons
Rubber-stamped and square.
- **Shape:** square corners (0), 2px border in the fill colour.
- **Stamp (primary):** Markup Red fill, white text in the button type, 17px 22px padding, a 14px diagonal-arrow line icon. One per sheet at most; full width on phones.
- **Hover:** the stamp re-inks: fill and border become ink, text becomes paper. No transition; it snaps.
- **Focus:** 2px Markup Red outline at 3px offset (global).
- **Outline (secondary):** transparent with a 1.5px ink border in the label type (nav call-to-action, viewer controls). Hover fills Markup Red with white text.
- **Text link:** Public Sans 600 with a 1px Field Grey underline at 4px offset; hover turns text and underline red.

### Title Block
The ruled field grid that carries a sheet's provenance.
- **Structure:** a 1px ink box divided into fields by 1px ink lines. Each field is a label (draft type, Field Grey) over a value (field-value type), padded 10px 14px 12px.
- **Row variant:** four fields across (two by two on phones), used on the cover and the 404 sheet. The cover's fields are School, City, Available and Status.
- **Column variant:** fields stacked in the sheet's right column (Sheet, Type, Role, Source or Commits, Materials).
- **Values:** sheet numbers, dates and counts in mono; a status value may be red; materials lists in Second Ink.

### Drawing Index (signature)
A fixed-column table of contents on the cover.
- **Rows:** mono sheet number, project name (title type), kind and team (light draft type, Field Grey), separated by 1px Rule Grey lines.
- **Title:** plain "Projects", with "Drawing index · 9 sheets" as the grey tag on the right.
- **States:** hover, focus and the row whose sheet is currently in view turn entirely red, including the rule beneath; the current row also underlines its name and carries `aria-current`, so the state never rests on colour alone. Nothing is current while the cover is in view. The current row is tracked by scroll and snaps; it never animates.

### Navigation
- **Style:** the sticky bar is part of the first sheet's frame, set in the draft type at width 85, tracked 0.1em, uppercase. Boxed initials (1.5px ink outline) on the left, section links on the right ending in an outlined Contact link, then a square 36px theme toggle with a half-filled circle icon.
- **States:** hover and the section in view turn red; the section in view also takes a 2px underline (`aria-current`). The Contact link fills red on hover.
- **Mobile:** below 900px the mark's wordmark hides; below 640px the mark and the Photos link hide and the links tighten; below 370px the Skills link hides too. On touch screens the toggle and links grow to 44px targets.

### Line Drawings, Revision Clouds and Deltas (signature)
A project sheet with no real capture of the work carries a single-weight line drawing of its subject; one with a capture carries a print instead (below).
- **Object lines:** 1.4px ink, round joins and caps, no fill. Hatched areas use Bond Tint and a 14% ink mix.
- **Dimensions:** 0.9px Field Grey leader lines with dot terminals and mono dimension text naming features.
- **Revision cloud:** a scalloped red path (1.6px, round caps) drawn around the one feature that proves the claim.
- **Revision delta:** a red triangle carrying a mono number, leading a red caption under the drawing. The number matches the sheet.

### Numbered Notes
Lists on sheets are drawing notes: each item sits on a 1px Rule Grey top rule with a 20px circled mono number to its left. General notes use a mono "1." numeral column instead. Extra notes fold into a disclosure whose summary is an underlined draft-type label with a plus or minus sign.

### Prints
A real capture of the work (a screen, an app, a device), pinned to a project sheet in place of its drawing. It sits in a 1px ink frame on Bond Tint with a caption tab in the draft type in the bottom-left corner, as on photographs, naming the view; staged content is labelled "sample data" in the tab. The revision delta caption stays beneath. Captures never show real personal data or a client's private app.

### Contact Form
A title block you fill in. Name and Email sit side by side over a full-width Message (one column on phones), each a ruled field with its draft-type label over a borderless 1rem Public Sans input. Focus draws a 2px Markup Red outline inside the field; an invalid field's label turns red. The submit is the sheet's one stamp ("Send message"); the profile links become text links. One status line beside the stamp says Sending, Sent, or what went wrong and how to fix it, in red for errors. Without JavaScript the form posts straight to Formspree.

### Photographs
Square, 1px ink frames on a Bond Tint ground, 3:2 crops. A caption tab in the draft type sits in the bottom-left corner on paper with ink rules; on hover or focus it fills red. Opening a photo shows a square 2px-framed viewer with a ruled header and footer.

### Motion
- **Plotting:** when a drawing first enters the viewport (15% above the bottom edge), its object lines draw on as strokes over 1.1s (`cubic-bezier(0.16, 1, 0.3, 1)`), dimensions follow after 0.45s, and the red revision cloud draws last (0.8s, after 0.9s). Hatched fills, dimension text and clock numerals fade in over 0.4s after 0.7s. It plays once per drawing.
- **Fallbacks:** without JavaScript, with reduced motion, or with `?static`, drawings appear finished.
- **States snap:** hover, focus, press, current-row and current-section changes have no transition.
- **Hover needs a hovering pointer:** hover rules sit inside `@media (hover: hover)`, so a tap never leaves a red state behind. `:active` shows the same state on every input.

## Do's and Don'ts

### Do:
- **Do** wrap every major section in the double sheet frame (2px ink outside, 1px ink inside at 5px inset) and divide its cells with 1px ink lines.
- **Do** give every sheet a title block of labelled fields, with the sheet number in mono (A-0n of N).
- **Do** set titles in uppercase Archivo 800 at width 66, line-height 0.88, large enough to fill the column.
- **Do** title sections in plain words (Projects, About, Skills, Photos, Open to internships) and carry the drawing-set name (Drawing index, General notes, Materials schedule, Site photographs, Issued for internship) as a grey draft-type tag beside or below the title, never above it.
- **Do** reserve Markup Red for markups, the current item, status, hover and the single stamp button per sheet.
- **Do** make state changes snap; the only motion is a drawing plotting itself once.
- **Do** swap every colour token one for one in the night plot.

### Don't:
- **Don't** round interface corners; the only circles are note keys, and drawn objects keep their own shape.
- **Don't** use drop shadows, glows, gradients or raised hover states.
- **Don't** put content in cards or tinted panels; separate with ruled lines and frames.
- **Don't** set words in mono or use mono as a decorative "code" voice.
- **Don't** add a second accent colour or use red as a background wash.
- **Don't** tween hover or focus states.
