# Concerned Files

This document lists the files involved in the implementation of each component and briefly describes their responsibility.

---

## 1. Glassmorphism Header

**Files:**
- `glass-header.liquid`  
  Shopify section file responsible for rendering the header structure, logo(s), navigation, and schema settings.

- `glass-header.css`  
  Contains all styling related to the glassmorphism effect, sticky behavior, color schemes, logo switching, and responsive navigation (desktop vs mobile).

- `glass-header.js`  
  Handles scroll-based state changes (adding/removing the scrolled class), blur intensity handling, and mobile hamburger menu toggle logic.

---

## 2. Adaptive Feature Grid

**Files:**
- `adaptive-feature-grid.liquid`  
  Shopify section file that renders the feature grid using dynamic blocks, handles layout modifiers, mobile carousel markup, and schema-driven settings.

- `adaptive-feature-grid.css`  
  Manages grid layouts, mobile-first styling, mirror (left/right) alignment, carousel styles, arrows, spacing, and responsive behavior.

- `adaptive-feature-grid.js`  
  Adds interactive behavior for the mobile carousel, including arrow navigation and optional wheel-based horizontal scrolling.

---

## 3. Sticky Add to Cart

**Files:**
- `main-product.liquid`  
  Contains the Liquid-rendered markup for the sticky Add to Cart bar, including the initial variant data, availability state, and button labels.

- `sticky-add-to-cart.css`  
  Styles the sticky Add to Cart container, button states, spinner behavior, and layout consistency across loading states.

- `sticky-add-to-cart.js`  
  Handles add-to-cart interactions using Shopify’s `add.js` / AJAX Cart API and manages loading states for the sticky button.

- `product-info.js`  
  Contains the variant change logic. On variant updates, this file syncs the selected variant data and updates the sticky Add to Cart content to match the active variant.

---

## Notes

- This project is based on DAWN theme.
