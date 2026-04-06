# Design System Specification: Editorial Minimalism

## 1. Overview & Creative North Star
**Creative North Star: The Digital Curator**

This design system is not merely a collection of components; it is an editorial framework designed to treat interface content as high-art. Moving away from the "boxed-in" nature of traditional SaaS layouts, this system adopts a philosophy of **Atmospheric Clarity**. 

We achieve a premium, Apple-inspired aesthetic by breaking the traditional grid with intentional asymmetry, allowing content to breathe through "over-generous" whitespace, and replacing rigid borders with tonal depth. The goal is to create a UI that feels less like software and more like a physical gallery—structured yet ethereal, professional yet inviting.

---

## 2. Colors & Surface Philosophy
The palette is rooted in high-contrast neutrals and deep, authoritative navies.

### The Color Tokens
*   **Primary Hierarchy:** `primary` (#0058bc) for high-intent actions; `tertiary` (#2d5c9d) for secondary branding and deep navy accents.
*   **Surface Neutrals:** From `surface-container-lowest` (#ffffff) to `surface-dim` (#d9dadc).

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. 
In this system, boundaries are created through "Background Logic." Use `surface` (#f9f9fb) as your base canvas. To define a new section, shift the background to `surface-container-low` (#f3f3f5). The human eye perceives the color shift as a structural change more elegantly than a line.

### The "Glass & Gradient" Rule
To elevate the UI beyond flat design:
*   **Glassmorphism:** For floating headers, navigation bars, and overlays, use `surface` at 70% opacity with a `20px` backdrop blur. This "frosted" effect connects the foreground to the background content.
*   **Signature Textures:** Use subtle linear gradients for Hero CTAs, transitioning from `primary` (#0058bc) to `primary_container` (#0070eb) at a 135-degree angle. This adds a "lithographic" soul to the color that flat hex codes cannot achieve.

---

## 3. Typography
Typography is the architectural backbone of this system. We use **Manrope** for its geometric clarity and **Inter** for functional utility.

*   **Display (lg/md/sm):** 3.5rem to 2.25rem. Use `on-surface` with `-0.02em` letter spacing. These are your "Editorial Statements."
*   **Headline & Title:** Use `headline-lg` (2rem) for section entries. Ensure a line height of `1.2` to maintain a tight, professional "lockup."
*   **Body (lg/md/sm):** 1rem to 0.75rem. Always use `on-surface-variant` (#414755) for long-form text to reduce visual vibration and improve readability.
*   **Labels:** Inter is reserved for `label-md` and `label-sm`. Use these for micro-copy, tags, and button text to provide a technical, high-precision contrast to the humanist Manrope headers.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering** rather than traditional drop shadows.

*   **The Layering Principle:** 
    *   Base: `surface`
    *   Low-Level Content (e.g., Feed): `surface-container-low`
    *   Interactive Cards: `surface-container-lowest` (White)
    This creates a "natural lift" where the most important content physically appears "closer" to the user because it is the brightest element.
*   **Ambient Shadows:** If a shadow is required for a floating Modal or Pop-over, use a high-diffusion shadow: `0px 20px 40px rgba(26, 28, 29, 0.06)`. The shadow color is a 6% opacity version of `on-surface`, creating an atmospheric glow rather than a muddy grey smudge.
*   **The "Ghost Border":** For accessibility in input fields, use `outline-variant` (#c1c6d7) at **20% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** Background: `primary` gradient; Text: `on-primary` (White); Radius: `lg` (1rem). 
*   **Secondary:** Background: `secondary-container` (#e2dfe1); Text: `on-secondary-fixed-variant`. No border.
*   **Tertiary/Ghost:** No background. `label-md` weight. Transition to a subtle `surface-container-high` on hover.

### Cards & Lists
*   **The Divider Forbid:** Never use `<hr>` tags or border-bottoms. 
*   **Styling:** Use `md` (0.75rem) or `lg` (1rem) spacing between list items. Separate content blocks by nesting a `surface-container-lowest` card inside a `surface-container-low` section. 
*   **Corner Radius:** Consistently use `lg` (1rem) for containers and `xl` (1.5rem) for large hero sections to maintain a "friendly yet structured" feel.

### Input Fields
*   **Styling:** Background: `surface-container-lowest`. Soft `lg` (1rem) corners. 
*   **Focus State:** A 2px "Ghost Border" using `primary` at 40% opacity. Avoid heavy glow effects.

### Floating Navigation (Signature Component)
*   Instead of a pinned top bar, use a floating dock at the bottom or a centered top-pill. 
*   Apply the **Glassmorphism** rule: 80% opacity `surface-container-lowest` with a heavy backdrop blur and a `0.5px` ghost border.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Place a `display-lg` header on the left with a massive `body-lg` paragraph offset to the right.
*   **Trust the Whitespace:** If a layout feels "crowded," double the padding. This system relies on breathing room to feel premium.
*   **Use Tonal Transitions:** Use `surface-dim` to define the footer area instead of a line.

### Don’t:
*   **Don’t use 100% Black:** Always use `on-surface` (#1a1c1d) for text. True black (#000000) is too harsh for this minimalist aesthetic.
*   **Don’t use Sharp Corners:** Nothing in this system should be less than `0.5rem` (DEFAULT) radius. Sharp corners break the "Apple-inspired" softness.
*   **Don’t over-shadow:** If you can define a shape with a background color change, do that instead of using a shadow. Shadows are for "Floating" objects only, not "Sitting" objects.