---
name: Terminal Archive
colors:
  surface: '#fbf9f8'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.2'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono-bold:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
  label-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: 0.05em
  meta-data:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '400'
    lineHeight: '1'
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 1px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

This design system is a synthesis of **Brutalism** and **Minimalism**, heavily inspired by archival web interfaces and technical documentation. The aesthetic is raw, utilitarian, and unapologetically high-contrast. It evokes a sense of digital permanence and systematic organization.

The brand personality is authoritative yet underground, characterized by a "no-nonsense" approach to information density. It prioritizes data over decoration, using structural elements like heavy borders and monospaced typography to create a sense of mechanical precision. The UI should feel like a living document or a high-end command-line interface.

## Colors

The palette is strictly monochromatic. High-contrast interactions are driven by the inversion of black and white.

- **Primary (#000000):** Used for all structural borders, primary headings, and inverted "solid" blocks.
- **Secondary (#FFFFFF):** The primary background color and text color for inverted elements.
- **Neutral (#666666):** Reserved for low-priority metadata, timestamps, and secondary labels.
- **Accent (#E5E5E5):** Used for row zebra-striping and subtle hover states to maintain density without sacrificing legibility.

## Typography

The system utilizes a pairing of a sharp, contemporary sans-serif for primary headings and a technical monospaced font for all data-heavy content. 

- **Headlines:** Use Hanken Grotesk for a bold, structural feel. Tight tracking and uppercase transformations are preferred for section headers.
- **Data & Body:** JetBrains Mono provides the "changelog" aesthetic. It ensures perfect alignment in list views and reinforces the brutalist, technical nature of the system.
- **Hierarchy:** Contrast is achieved through weight and case (UPPERCASE vs. Sentence case) rather than excessive size differences.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy with a heavy emphasis on horizontal boxing. 

- **Changelog View:** A 1-column list where items are separated by `1px` solid black borders. Padding is tight (`8px` top/bottom) to maximize information density.
- **Metadata Sidebar:** A fixed-width column (approx. 300px) that sits to the right of the main content on desktop. It uses a key-value pair alignment for structured data.
- **Breakpoints:**
  - **Mobile (<768px):** Sidebar reflows to the bottom of the content. Margins are reduced to `16px`.
  - **Desktop (>1024px):** Main content is centered with a max-width of `1200px`. 
- **The "Rule":** Every major section is defined by a visible `1px` or `2px` black border. White space is used intentionally as a separator, but structural lines are the primary navigators.

## Elevation & Depth

This system avoids shadows and blurs entirely to adhere to its minimalist-brutalist roots. 

- **Tonal Layering:** Hierarchy is created by "filling" sections. A black header with white text (inverted) signifies the highest level of a container.
- **Bold Borders:** All "cards" or containers use a `1px` solid black border. 
- **Interaction Depth:** On hover, items should either swap colors (invert) or change background to a light grey (#E5E5E5). This creates a "mechanical" feel of a physical switch or highlight.
- **Flatness:** The UI exists on a single plane. Content appears "behind" or "inside" containers, never floating above them.

## Shapes

The shape language is strictly **Sharp (0px)**. 

No border-radii are permitted. This applies to buttons, input fields, badges, and containers. The intersection of horizontal and vertical lines must remain perfectly perpendicular to maintain the rigid, systematic archive aesthetic.

## Components

### Buttons
- **Primary:** Solid black background, white uppercase monospaced text. 0px radius.
- **Secondary:** White background, 1px black border, black uppercase text.
- **Hover State:** Full color inversion.

### Changelog Items
- **Structure:** `Action (Label)` | `Subject (Bold)` | `Metadata (Grey)` | `Timestamp (Mono)`.
- **Styling:** Separated by 1px horizontal lines. 8px vertical padding. Use `11px label-mono-sm` for the action labels (e.g., "EDIT", "CREATED").

### Chips / Badges
- Small, rectangular blocks with solid black backgrounds and white text. 
- Used for status tags (e.g., "HYDRA", "DISPATCH"). 
- Text is always 9px or 10px uppercase JetBrains Mono.

### Metadata Sidebar
- Title bar: Solid black with white text.
- Content: Key (left-aligned, bold mono) and Value (right-aligned, regular mono).
- Use `1px` dotted or solid lines between rows for legibility.

### Input Fields
- 1px black border, no radius.
- Placeholder text in #666666.
- Focus state: 2px black border.
