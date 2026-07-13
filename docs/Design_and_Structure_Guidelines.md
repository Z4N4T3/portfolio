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
