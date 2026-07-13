# Design and Structure Guidelines

This document outlines the architectural patterns, styling conventions, and workflows used to build the **Terminal Archive** portfolio. It serves as a reference for extending the application with new pages, components, and content.

---

## 1. Design Philosophy

The application follows a strictly **Brutalist and Minimalist** design language, heavily inspired by archival web interfaces, command-line tools, and technical documentation.

### Key Principles
- **Raw & Utilitarian**: Prioritize data density and structure over decoration.
- **High Contrast**: Rely on stark black-and-white (monochromatic) inversion for hierarchy and interaction states.
- **Strict Geometry**: All shapes must have a **0px border radius**. Intersections should be perfectly perpendicular.
- **Structural Lines**: Use heavy `1px` or `2px` solid borders to define regions, sections, and interactive elements. Avoid drop shadows or blurs.

---

## 2. Typography & Styling (Tailwind)

The project leverages **TailwindCSS** for rapid UI construction, supplemented by custom utility classes in `src/index.css`.

### Typography
The application uses two primary typefaces:
- **Display / Headers (`font-display`, `font-headline`)**: Uses a sharp sans-serif (e.g., Hanken Grotesk or Inter) for a bold, structural feel. Typically uppercase with tight tracking.
- **Body / Data (`font-mono`, `font-body-md`)**: Uses a technical monospaced font (e.g., JetBrains Mono) for all list views, metadata, timestamps, and interactive labels.

### Color Palette (Tailwind Tokens)
The palette is built into the Tailwind configuration via CSS variables.
- **`bg-primary` / `text-primary`**: Pure black (`#000000`). Used for solid backgrounds, primary text, and structural borders.
- **`bg-surface` / `text-on-surface`**: Base page backgrounds (typically white or off-white).
- **`bg-surface-container`**: Light grey variations for hover states, zebra-striping, and secondary containers (e.g., `#E5E5E5`).
- **`text-surface-tint` / `text-on-surface-variant`**: Grey tones used for secondary metadata or disabled text.

### Custom Utility Classes
Found in `src/index.css`, these enforce the brutalist aesthetic across components:
- **`.brutalist-border`**: Applies a standard 1px solid black border with 0px radius.
- **`.brutalist-button`**: Standardizes button hover states (inverts background and text color instantly).
- **`.brutalist-border-b`, `.brutalist-border-r`**: Directional structural lines used primarily in grid layouts (like the Catalogue screen).

---

## 3. Code Structure & Architecture

The application is built as a lightweight, vanilla JavaScript Single Page Application (SPA).

### `index.html`
- **Role**: Serves as the structural skeleton and DOM container.
- **Structure**:
  - Global navigation sidebar and mobile drawer.
  - Distinct container `<div>` elements for each "View" (e.g., `changelog-container`, `projects-panel`, `catalogue-panel`).
  - Containers are toggled visible/hidden via Tailwind's `hidden` class.

### `src/main.js`
- **Role**: Acts as the central state engine and rendering controller.
- **Data Layers**: 
  - Houses the static datasets (`EXPERIENCES`, `PROJECTS`, `CATALOGUE_DATA`).
- **State Management**: 
  - The `setView("VIEW_NAME")` function controls which panel is currently active.
  - Handles state for filtering, sorting, pagination, and active selections.
- **Rendering Logic**: 
  - Contains modular render functions (`renderChangelog`, `renderDetails`, `renderProjectsTable`, `renderCatalogueGrid`).
  - These functions inject dynamic HTML string templates directly into their respective DOM containers.
- **Event Initialization**: 
  - The `initEvents()` function binds all static UI interactions (search bars, filter tabs, drawer toggles) at startup.

### `src/index.css`
- **Role**: Imports Tailwind layers and defines base CSS variables for the color system (light/dark modes).
- Defines global HTML/body overrides to ensure fonts and base background colors are applied universally.

---

## 4. Workflow: Stitch MCP to Tailwind Integration

When extending the portfolio with new screens (like the Project Catalogue), we utilize the **Stitch MCP** to bridge generative design prototypes with our local codebase.

### Step-by-Step Workflow
1. **Extraction**:
   - Use the Stitch MCP API (e.g., `get_screen` or `download_screens` script) to fetch the raw design prototype (HTML/CSS) and its associated design tokens.
2. **Analysis**:
   - Review the extracted HTML structure and CSS variables to understand the intended grid layout, responsiveness, and interaction states.
3. **Tailwind Adaptation**:
   - Translate raw CSS rules and generic Stitch classes into our project's Tailwind utility classes.
   - For example, convert `border: 1px solid black; border-radius: 0;` directly into `border border-primary rounded-none` or our custom `.brutalist-border`.
4. **Integration into `index.html`**:
   - Paste the adapted HTML framework as a new view container (e.g., `<div id="new-panel" class="hidden">...</div>`).
5. **Dynamic Wiring in `main.js`**:
   - Create a new dataset array for the screen if required.
   - Write a `renderX()` function that loops over the data and outputs the newly adapted HTML structure.
   - Wire the new view into the `setView()` routing logic and attach any required event listeners in `initEvents()`.

By following this workflow, new features maintain strict adherence to the foundational brutalist design system while remaining highly maintainable within the vanilla JS/Tailwind stack.

---

## 5. Responsive Design Guidelines

This section documents the responsive layout patterns and rules enforced across the application. All decisions below reflect fixes validated in the responsive audit (July 2026).

---

### 5.1 Breakpoint System

The project uses Tailwind's default breakpoint scale:

| Prefix | Min Width | Usage |
|--------|-----------|-------|
| _(none)_ | `0px` | Mobile-first base styles |
| `sm:` | `640px` | _(currently unused — avoid)_ |
| `md:` | `768px` | Sidebar appears, single-line row layout activates |
| `lg:` | `1024px` | Catalogue switches to 3-column grid |

> **Rule**: Prefer `md:` as the primary responsive breakpoint for layout switches. Do **not** use `sm:` for structural layout changes — 640px is too narrow once the 256px sidebar is factored in.

---

### 5.2 Main Layout Architecture

The shell layout is a two-column design: a fixed sidebar (desktop) and a main content area.

```
┌───────────────────────────────────────────┐
│  TopAppBar (fixed, full-width, z-50)      │
├──────────┬────────────────────────────────┤
│ Sidebar  │  <main>                        │
│ 256px    │  flex-1, min-w-0              │
│ (md:)    │  p-margin-mobile / md:p-margin │
├──────────┴────────────────────────────────┤
│  BottomNavBar (mobile only, fixed, z-50)  │
└───────────────────────────────────────────┘
```

#### Critical Rules

- `<main>` must use `md:ml-64 flex-1 min-w-0` — **never** `w-full` combined with `md:ml-64`.
  - `w-full` = 100vw. Adding `ml-64` makes it `100vw + 256px`, causing horizontal overflow.
  - `flex-1 min-w-0` lets `<main>` fill only the *remaining* space after the sidebar.
- `<body>` and `<html>` must have `overflow-x: hidden` to prevent any rogue element from causing horizontal scroll.
- The inner content wrapper inside `<main>` uses `w-full max-w-5xl mx-auto min-w-0` to cap width and stay centered.

---

### 5.3 Row Layout Pattern (Changelog / Projects)

All table-style list rows follow a **responsive 4-column pattern**:

```
Mobile  (< 768px): stacked
┌──────────────────────────────────┐
│ [ACTION TAG]  Role / Name        │  ← line 1
│ Company / Tech       [META]      │  ← line 2
└──────────────────────────────────┘

Desktop (≥ 768px): single horizontal line
┌──────────────────────────────────────────────────────────┐
│ [ACTION]   Role / Name          Company / Tech   [META]  │
└──────────────────────────────────────────────────────────┘
```

#### HTML Pattern

```html
<!-- Row wrapper -->
<div class="flex flex-col md:flex-row md:items-center py-sm brutalist-border-b px-xs">

  <!-- Col 1: action tag + mobile role (hidden on desktop) -->
  <div class="flex items-center gap-sm min-w-0 md:w-[22%] md:shrink-0">
    <span class="[tag-classes] shrink-0">ACTION</span>
    <span class="truncate font-bold min-w-0 md:hidden">Role</span>
  </div>

  <!-- Col 2: role name (desktop only, hidden on mobile) -->
  <span class="hidden md:block truncate font-bold flex-1 min-w-0">Role</span>

  <!-- Col 3: secondary info (company / tech stack) -->
  <span class="text-secondary truncate flex-1 min-w-0 text-sm mt-xs md:mt-0 md:px-sm">Company</span>

  <!-- Col 4: metadata (tag badge, date, version) — never truncates -->
  <div class="flex items-center gap-xs whitespace-nowrap shrink-0 justify-end">
    <span class="tag-badge">TAG</span>
    <span>DATE</span>
    <span>VERSION</span>
  </div>

</div>
```

#### Rules
- **Role name is duplicated**: once inside the mobile `div` (hidden at `md:`), once as a standalone `md:block` element. This avoids complex conditional rendering.
- **Col 4 (metadata)** is always `shrink-0 whitespace-nowrap` — it must never truncate or wrap.
- **Col 3 (company)** gets `flex-1 min-w-0 truncate` — it absorbs excess space and truncates gracefully.
- **`md:w-[22%]`** for Col 1 gives the action tag enough room without being too greedy.

---

### 5.4 Detail / Summary Views

The Professional Summary and Project Summary views use a two-column layout that stacks on mobile.

```
Mobile:   article (full-width) → aside (full-width below)
Desktop:  article (flex-grow, md:w-2/3) | aside (md:w-1/3, sticky)
```

#### Key Rules for `<article>` (main content)

- Must have `flex-grow md:w-2/3 min-w-0`.
- **Header**: Use `flex items-start justify-between gap-sm` — `items-start` prevents the version badge from overlapping a multi-line title.
- The `<h2>` title must have `break-words` to handle long role/project names on narrow screens.

#### Key Rules for `<aside>` (metadata sidebar)

- Must have `md:w-1/3 min-w-0` — the `min-w-0` prevents the aside from overflowing its flex container.
- Metadata table rows use `flex justify-between items-start gap-sm`:
  - **Label**: `font-bold shrink-0` — never wraps.
  - **Value**: `text-right break-words min-w-0` — wraps long values (e.g., long location strings) instead of overflowing.
- Replace `w-2/3` on value cells with `min-w-0 break-words`. Fixed-width fractions (`w-2/3`) do not adapt when the container itself is narrow.

---

### 5.5 Overflow Prevention Checklist

When building any new component or view, verify the following:

| Rule | Why |
|------|-----|
| `html` and `body` have `overflow-x: hidden` | Catches any rogue element causing page-level scroll |
| `<main>` uses `flex-1 min-w-0`, not `w-full` with a margin offset | Prevents layout from exceeding viewport width |
| Every flex container that holds truncating children has `min-w-0` | Without it, flex children can grow past their container |
| Text that could be long uses `truncate` or `break-words` | Prevents horizontal overflow from a single long string |
| Metadata / badge elements use `whitespace-nowrap shrink-0` | Keeps labels/badges from wrapping unexpectedly |
| Never use `sm:flex-row` for structural layout changes | At 640px + 256px sidebar = only 384px for content |

---

### 5.6 Mobile-Specific Considerations

- **Top bar** is `fixed top-0 h-xl` (48px). Body must have `pt-xl` to avoid content hiding under it.
- **Bottom nav** is `fixed bottom-0 h-xl` (48px), mobile-only (`md:hidden`). Body must have `pb-xl` on mobile and `md:pb-xs` on desktop.
- **Sidebar** is hidden on mobile (`-translate-x-full hidden`), toggled by the hamburger button. Use JS to toggle `-translate-x-full` and `hidden` classes together.
- **Drawer close**: Always close the drawer when a nav link is clicked on mobile (`window.innerWidth < 768`).
