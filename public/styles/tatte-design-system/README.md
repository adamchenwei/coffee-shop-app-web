# Tatte Bakery Design System

A portable design system inspired by tattebakery.com for use in Next.js projects.

## Quick Start

### Option 1: Import CSS directly

```css
@import '/styles/tatte-design-system/index.css';
```

### Option 2: Use with Tailwind CSS

```js
const tatteConfig = require('./public/styles/tatte-design-system/tailwind.config.extend.js');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      ...tatteConfig.theme.extend,
    },
  },
};
```

## Files

| File | Description |
|------|-------------|
| `index.css` | Main entry point |
| `variables.css` | CSS custom properties |
| `typography.css` | Font faces & typography |
| `base.css` | CSS reset & foundations |
| `components.css` | Buttons, forms, cards |
| `animations.css` | Animation utilities |
| `tailwind.config.extend.js` | Tailwind extension |

## Color Palette

| Name | Value | Usage |
|------|-------|-------|
| Primary | `#1a2e33` | Main brand color |
| Primary Light | `#edf7f7` | Light backgrounds |
| Secondary | `#b1ff0a` | Accent/highlights |
| Black | `#171717` | Text |
| White | `#ffffff` | Background |
| Beige | `#e9e4db` | Warm neutral |
| Error | `#dc362e` | Error states |

## Fonts Required

Place in `/public/fonts/`:

- **MrEavesXLSanOT** (sans-serif body): 14 variants
- **AGaramondPro** (serif headings): 3 variants
- **T1Garamond** (serif alt): 2 variants

See `/public/fonts/view.md` for download URLs.

## Breakpoints

| Name | Width |
|------|-------|
| sm | 600px |
| md | 900px |
| lg | 1200px |
| xl | 1440px |
