```markdown
# Design System: The Editorial Harvest

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Orchardist"**
This design system moves beyond the transactional nature of e-commerce to embrace the tactile, slow-paced luxury of a high-end botanical journal. We are not building a "website"; we are curating a digital exhibition of nature’s finest work. 

To break the "template" look, this system rejects the rigid 12-column grid in favor of **intentional asymmetry**. Hero elements should bleed off-canvas, and typography should overlap image containers to create a sense of physical layering. The goal is a layout that feels "breathed into existence" rather than snapped into place.

---

## 2. Colors: Tonal Depth & Organic Warmth
Our palette is a dialogue between the sun-drenched earth (`surface`) and the deep, silent shadows of a forest canopy (`primary`).

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning. 
Structure must be defined through **Background Color Shifts**. To separate the Hero from the "Seasonal Selection," transition from `surface` (#fbfbe2) to `surface-container-low` (#f5f5dc). This creates a sophisticated, architectural boundary that feels organic.

### Surface Hierarchy & Nesting
Treat the UI as stacked sheets of fine, textured paper.
*   **Base:** `surface` (#fbfbe2)
*   **Secondary Content:** `surface-container-low` (#f5f5dc)
*   **Interactive Cards:** `surface-container-lowest` (#ffffff) sitting atop a `surface-container` background to create a "lifted" effect without heavy shadows.

### The Glass & Gradient Rule
To prevent a "flat" appearance, floating navigation or quick-view modals must use **Glassmorphism**.
*   **Token:** `surface-variant` (#e4e4cc) at 70% opacity with a `24px` backdrop-blur.
*   **Signature Textures:** Use subtle radial gradients for CTA backgrounds, transitioning from `primary` (#001b0f) to `primary-container` (#013220). This adds a "velvet" depth to the buttons that flat hex codes cannot replicate.

---

## 3. Typography: The Editorial Voice
We use high-contrast scales to establish a clear hierarchy that mirrors a premium print magazine.

*   **Display & Headlines (Noto Serif):** These are your "Statement" pieces. Use `display-lg` (3.5rem) for hero titles. Tighten letter-spacing by `-0.02em` to give it a custom, typeset feel.
*   **Body & Labels (Manrope):** A clean, modern Sans-Serif that provides a technical counterpoint to the romantic Serifs. 
    *   Use `body-lg` (1rem) for product descriptions with a generous `1.6` line-height to ensure the text "breathes."
    *   `label-md` (0.75rem) should always be in `uppercase` with `0.1em` letter-spacing for a refined, utilitarian look.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are too "software-heavy" for an organic brand. We achieve depth through **Ambient Light Physics**.

*   **The Layering Principle:** Instead of a drop shadow, place a `surface-container-lowest` card on a `surface-container-low` background. The slight shift in brightness creates a "natural lift."
*   **Ambient Shadows:** For floating elements (like a "Cart" drawer), use an extra-diffused shadow:
    *   `box-shadow: 0 20px 50px rgba(27, 29, 14, 0.06);` (using a 6% opacity of the `on-surface` color).
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at **15% opacity**. High-contrast outlines are the enemy of premium design.

---

## 5. Components

### Buttons (The "Heirloom" Style)
*   **Primary:** Background: `primary` (#001b0f) | Text: `on-primary` (#ffffff). Shape: `md` (0.375rem). Use a subtle inner-glow gradient for depth.
*   **Tertiary (Text-only):** `on-surface` text with a `label-md` weight. No box, just an underline that appears on hover using the `primary-fixed` color.

### Cards & Lists (The "Breathable" Grid)
*   **Forbid Dividers:** Never use horizontal lines to separate list items. Use `32px` or `48px` of vertical white space from the spacing scale.
*   **The "Orchard" Card:** Use `surface-container-lowest` with a `xl` corner radius (0.75rem). Images should be inset with a `16px` margin to create a "framed print" effect.

### Input Fields
*   **Style:** Minimalist. No background fill. Use a bottom-only `outline-variant` (20% opacity). On focus, the line transitions to `primary` (#001b0f) with a `2px` weight.

### Signature Component: The "Provenance Tag" (Chips)
*   Used for "Organic," "Local," or "Seasonal." 
*   Style: `secondary-container` (#d1e4d7) background with `on-secondary-container` (#55675c) text. Use `full` rounding for a soft, pebble-like feel.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace White Space:** Treat the "empty" cream space as a design element itself. It represents luxury and room to breathe.
*   **Use Asymmetrical Alignment:** Align a headline to the left but the sub-text to the center-right to create visual "tension" and interest.
*   **Tonal Transitions:** Always check that `on-surface` text (#1b1d0e) has at least a 7:1 contrast ratio against the `surface` for maximum readability.

### Don’t:
*   **No Pure Black:** Never use `#000000`. Use `primary` or `on-surface` to keep the palette warm and integrated.
*   **No Sharp Corners:** Avoid `none` (0px) rounding. It feels too aggressive and industrial. Even the smallest `sm` (0.125rem) radius softens the digital edge.
*   **No Standard Grids:** Avoid placing three cards in a perfectly centered row. Try a 2+1 layout where one card is larger to emphasize "The Fruit of the Month."

---
*Director's Final Note: Design is the silence between the notes. Let the cream backgrounds do the heavy lifting, and let the typography provide the melody.*```