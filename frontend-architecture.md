# Frontend Architecture

This project implements three Shopify OS 2.0–compliant components with a focus on performance, accessibility, and clean state management.

---

## 1. Glassmorphism Header

- Implemented as a global sticky header with a scroll-based glass effect.
- Scroll state is handled via lightweight vanilla JavaScript that toggles a CSS class after a threshold.
- Glassmorphism visuals are CSS-driven (`backdrop-filter`, opacity, borders) with Safari-safe fallbacks.
- Default and scrolled logos are rendered upfront and switched using CSS to avoid layout shifts.
- Navigation menu is configurable via schema, with an accessible hamburger menu on mobile.
- All behavior is controlled through schema settings (sticky toggle, blur intensity, color scheme).

**Why:** Minimal JavaScript, CLS-safe, highly customizable, and OS 2.0–ready.

---

## 2. Adaptive Feature Grid

- Built using dynamic blocks, allowing merchants to add, remove, and reorder features freely.
- Desktop column count and mobile layout (grid or carousel) are controlled via schema settings.
- Image alignment (left/right) is handled using flex-direction modifiers, avoiding duplicate markup.
- Mobile carousel uses native horizontal scrolling with `scroll-snap` and optional arrows—no third-party libraries.
- Images use responsive `srcset` and `sizes` to prevent loading oversized assets.

**Why:** Scalable, mobile-first, performant, and editor-friendly.

---

## 3. Sticky Add to Cart (Variant Syncing)

- Initial sticky Add to Cart state is rendered using Liquid with the selected or first available variant.
- On variant change, JavaScript updates:
  - The active variant ID
  - Availability and disabled state
  - Button label and UI content
- Add to Cart action uses Shopify’s `add.js` / AJAX Cart API with the currently synced variant.
- The sticky bar UI is updated by replacing its inner HTML, keeping it fully in sync with the main product form.

**Why:** Single source of truth for variants, no race conditions, and a consistent user experience.

---

## Summary

- Liquid handles initial rendering and data
- JavaScript enhances interactivity only where required
- CSS manages layout and visual states
- All components follow Shopify OS 2.0 standards and are built for performance and maintainability
