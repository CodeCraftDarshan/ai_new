```markdown
# Design System Specification: High-End Enterprise Investigation

## 1. Overview & Creative North Star: "The Digital Curator"
This design system is built for the high-stakes environment of enterprise quality investigations. To move beyond the "generic SaaS" look, we employ a philosophy called **The Digital Curator**. 

In an investigation, data is often chaotic. This system acts as a calm, authoritative lens that organizes information with editorial precision. We break the "template" feel through **intentional asymmetry**—offsetting headers and using wide margins—to create a layout that feels designed, not just generated. We lean into the "Apple-esque" aesthetic not by copying it, but by adopting its discipline: prioritizing the void (white space) over the container.

---

## 2. Colors & Surface Philosophy
The palette is rooted in crisp neutrals to ensure that when color is used, it carries immense weight and intent.

### The "No-Line" Rule
Traditional enterprise software uses 1px borders to separate everything. **This design system prohibits 1px solid borders for sectioning.** Boundaries must be defined solely through background color shifts.
*   **Surface Hierarchy:** Use the `surface-container` tiers to create "nested" depth. 
    *   **App Background:** `surface` (#f9f9fb).
    *   **Content Sections:** `surface-container-low` (#f3f3f5).
    *   **Primary Cards:** `surface-container-lowest` (#ffffff).
*   **The "Glass & Gradient" Rule:** Floating elements (modals, dropdowns) should use `surface-container-lowest` with an 80% opacity and a `24px` backdrop-blur. 
*   **Signature Textures:** For primary actions, use a subtle linear gradient from `primary` (#0058bc) to `primary_container` (#0070eb) at a 135-degree angle to add a "liquid" premium feel.

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | `primary` | #0058bc | Primary actions, branding. |
| **Neutral** | `surface` | #f9f9fb | Main application background. |
| **Secondary**| `secondary` | #5e5e63 | Meta-data, inactive states. |
| **Error** | `tertiary` | #bc000a | High-priority alerts/investigation failures. |

---

## 3. Typography: Editorial Authority
We utilize a dual-font strategy to balance character with utility. **Manrope** provides a modern, geometric flair for headlines, while **Inter** ensures maximum readability for dense investigation data.

*   **Display (Manrope):** Use `display-lg` (3.5rem) with `-0.02em` letter spacing for dashboard hero stats. 
*   **Headline (Manrope):** `headline-md` (1.75rem) should be used for section titles to establish a confident "Editorial" hierarchy.
*   **Body (Inter):** `body-md` (0.875rem) is the workhorse. Use `on_surface_variant` (#414755) for secondary body text to reduce visual noise.
*   **Labels (Inter):** `label-md` (0.75rem) must always be Uppercase with `0.05em` tracking when used for table headers or metadata categories.

---

## 4. Elevation & Depth: Tonal Layering
Depth in this system is organic, mimicking light falling on fine paper rather than digital "glows."

*   **The Layering Principle:** Instead of a shadow, place a `surface-container-lowest` card on top of a `surface-container-low` background. This "tonal lift" is cleaner and more professional.
*   **Ambient Shadows:** For high-level floating elements (like an Investigation Report preview), use:
    *   `box-shadow: 0 20px 40px rgba(26, 28, 29, 0.04), 0 1px 4px rgba(26, 28, 29, 0.02);`
    *   The shadow color must be a tint of `on_surface` (#1a1c1d), never pure black.
*   **The "Ghost Border" Fallback:** If a layout requires a boundary for accessibility (e.g., in a high-density data grid), use `outline_variant` at **15% opacity**. It should be felt, not seen.

---

## 5. Components: Tactile & Intuitive
All components utilize the **Roundedness Scale**, primarily `md` (0.75rem / 12px) for cards and `full` for interactive chips.

*   **Buttons:**
    *   **Primary:** Gradient fill (`primary` to `primary_container`), `full` roundedness, white text.
    *   **Secondary:** No fill, `ghost-border` (15% `outline_variant`), `primary` text.
*   **Investigation Cards:** Forbid the use of divider lines. Separate "Case Details" from "Assignee" using `1.5rem` of vertical whitespace and a background shift to `surface_container_high`.
*   **Input Fields:** Use a "soft-inset" look. Background: `surface_container_highest`; Border: None; Focus state: `2px` solid `primary`.
*   **Glass Overlays:** For tooltips or hover-states, use `surface_container_lowest` at 70% opacity with a `12px` blur and a `0.5px` border of `outline_variant` at 20% opacity.
*   **The "Status Pillar":** Instead of a standard dot for status, use a vertical pill (4px wide, 24px tall) to the left of a list item using `tertiary` or `primary` colors. It feels more like a professional filing system.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts. For example, left-align a headline but right-align the primary action with 64px of "dead space" between them.
*   **Do** prioritize `surface-container-lowest` (#ffffff) for the most important interactive data.
*   **Do** use `1.5rem` (xl) corner radius for "Hero" sections or large dashboard cards to emphasize a friendly, premium feel.

### Don't
*   **Don't** use 100% opaque grey borders (#CCCCCC). They make the UI look like a legacy spreadsheet.
*   **Don't** use "Alert Red" for anything other than a critical investigative failure. Use `secondary` for neutral alerts.
*   **Don't** crowd the screen. If you feel the need to add a divider, try adding `24px` of white space instead. If it still feels cluttered, simplify the information architecture.

---

## 7. Spacing & Rhythm
We follow a 4px baseline grid, but emphasize "Breathing Zones." 
- **Internal Card Padding:** Always `1.5rem` or `2rem`. 
- **Section Gaps:** Always `3rem` or `4rem`.
This aggressive use of space signals that the information is important enough to be given its own "stage."```