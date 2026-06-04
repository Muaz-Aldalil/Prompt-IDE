# Muaz IDE — AI Prompt Engineering IDE

A frontend-only IDE for crafting production-grade UI prompts. Fill in structured fields, select component libraries, and compile everything into a detailed prompt ready for AI coding agents. Optionally enhance via OpenRouter (GPT-4o-mini) with one click.

**Stack:** React 19 + Vite 8 + TailwindCSS v4 + CodeMirror 6  
**Aesthetic:** Dark/light HUD terminal theme (Syne + Manrope + Fira Code)

---

## Features

- **Structured Editor** — Form fields for project name, description, audience, tech stack, features, design direction, constraints, UX rules, accessibility
- **CodeMirror Editor** — Syntax-highlighted description field (markdown) with one-dark or custom light theme
- **Component Library Browser** — 60+ libraries across 10 categories with select-all/clear-all per category
- **Live Preview** — Compiled prompt rendered in read-only CodeMirror with AI-enhanced toggle and quality scoring (0–100)
- **AI Enhance** — Sends form fields to OpenRouter GPT-4o-mini and returns a complete production-ready prompt
- **Version Management** — Save and restore prompt versions
- **Export** — Download as JSON or TXT
- **Templates** — Blank, SaaS Application, Portfolio Website, Analytics Dashboard
- **Light/Dark Mode** — Toggle with persistent preference
- **Copy Overlay** — Space-launch themed destination picker (ChatGPT, Claude, Cursor, Kimi, v0)
- **Auto-save** — All state persisted to `localStorage`

## Quick Start

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` (or 5174 if occupied).

## Build

```bash
npm run build   # outputs to dist/
npm run preview # serve the build locally
```

## Project Structure

```
src/
├── App.jsx                       # Root layout with resizable panels + theme toggle
├── ThemeContext.jsx               # Light/dark theme context
├── main.jsx                      # React entry
├── components/
│   ├── Editor/
│   │   ├── EditorForm.jsx        # Structured form with all input fields
│   │   ├── Field.jsx             # Generic field renderer (text, textarea, select, combobox)
│   │   ├── CodeEditor.jsx        # CodeMirror 6 wrapper (editable or read-only)
│   │   └── LibraryBrowser.jsx    # Component library category tree
│   ├── Preview/
│   │   ├── PreviewPanel.jsx      # Output panel with score + AI toggle
│   │   └── PromptOutput.jsx      # Read-only prompt display
│   ├── Sidebar/
│   │   ├── Sidebar.jsx           # Logo, template panel, system status
│   │   └── TemplatePanel.jsx     # Template selector
│   └── Toolbar/
│       ├── Toolbar.jsx           # Copy, export, enhance, version, share, theme toggle
│       └── CopyOverlay.jsx       # Destination picker overlay
├── engine/
│   ├── enhancer.js               # OpenRouter API call with hardcoded key
│   ├── promptCompiler.js         # Compiles form fields + libraries into structured prompt
│   ├── templateEngine.js         # Template definitions and listing
│   └── validator.js              # Quality scoring (0–100) with section warnings
├── store/
│   └── EditorContext.jsx         # React Context + useReducer + localStorage persistence
└── data/
    ├── libraries.js              # 60+ categorized component libraries
    └── templates.js              # Template presets + project types + accessibility levels
```

## Configuration

### OpenRouter API Key

The Enhance feature uses a hardcoded API key in `src/engine/enhancer.js`. To use your own:

```js
// src/engine/enhancer.js — line 2
const DEFAULT_API_KEY = 'sk-or-v1-21bef3eef...'
```

### State Persistence

All fields, selected libraries, and versions are saved to `localStorage` under the key `muaz_ide_state`. Theme preference is stored under `muaz_ide_theme`.

## Keyboard & Accessibility

- `focus-visible` outlines on all interactive elements (WCAG compliant)
- CodeMirror editors accept keyboard focus via `focus-within` on the wrapper
- All form labels are properly associated with inputs
- Light mode meets 4.5:1 minimum contrast ratio

## Tech Notes

- CodeMirror 6 chunk adds ~730KB to the production build (gzip ~250KB). Acceptable for a dev tool; can be code-split if needed.
- Zero backend, zero runtime dependencies beyond the UI layer.
- No authentication required — everything runs client-side.
