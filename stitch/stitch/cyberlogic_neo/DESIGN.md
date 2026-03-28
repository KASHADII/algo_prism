# Design System Document: The High-Tech DSA Architect

## 1. Overview & Creative North Star
### Creative North Star: "The Algorithmic Prism"
This design system rejects the "flatness" of standard SaaS dashboards in favor of a high-fidelity, editorial experience. It is a collision of **Neo-Brutalism’s** unapologetic structural confidence and **Glassmorphism’s** ethereal depth. We treat Data Structures and Algorithms not as dry academic exercises, but as architectural constructs. 

The visual language is defined by intentional asymmetry, 3D geometric primitives (Cubes, Spheres, Pyramids) acting as anchor points, and a "High-Contrast Glow" that makes the UI feel like a liquid-crystal display floating in a dark void. We move beyond the grid by allowing 3D elements to break container boundaries, creating a sense of infinite workspace.

---

## 2. Colors & Surface Philosophy
The palette is anchored in a deep, nocturnal foundation, punctuated by high-energy phosphors.

### The "No-Line" Rule
Traditional 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined through **Background Color Shifts** or **Tonal Transitions**. For example, a `surface-container-low` module sits directly on a `surface` background. The change in hex code provides the "edge," keeping the interface sophisticated and fluid rather than boxed-in.

### Surface Hierarchy & Nesting
Depth is achieved through a "Glass-Stack" methodology. Each layer closer to the user gains luminosity:
- **Base Layer:** `surface` (#060e20) – The infinite void.
- **Sectioning:** `surface-container-low` (#091328) – For large layout divisions.
- **Interaction Cards:** `surface-container-high` (#141f38) – For primary content modules.
- **Floating Modals:** `surface-bright` (#1f2b49) with 60% opacity and `backdrop-filter: blur(20px)`.

### Signature Textures & Glows
To achieve the "Neo-Brutalism" edge, use the `secondary` (#bff365) and `primary` (#85adff) tokens as **Glow Sources**. 
- **CTA Soul:** Main buttons should never be flat. Use a linear gradient from `primary` to `primary-container` at a 135-degree angle.
- **Atmospheric Depth:** Place large, blurred 3D primitives behind the glass layers. A `tertiary` (#ac8aff) sphere behind a blurred `surface-variant` panel creates a high-end, bespoke aesthetic.

---

## 3. Typography
The typography strategy creates a tension between high-fashion editorial and technical precision.

| Level | Token | Font Family | Size | Character |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Space Grotesk | 3.5rem | Ultra-bold, tight tracking. For "Leetcoded" streaks. |
| **Headline**| `headline-md` | Space Grotesk | 1.75rem | The "Brutalist" anchor. Used for problem categories. |
| **Title**   | `title-lg` | Inter | 1.375rem | Human-centric readability. For problem names. |
| **Body**    | `body-md` | Inter | 0.875rem | Clean, functional text for explanations. |
| **Label**   | `label-md` | Space Grotesk | 0.75rem | All-caps, tracked out. For metadata and tags. |

**Code Elements:** All code snippets or algorithmic logic must use a monospace font (e.g., JetBrains Mono) at `body-sm` scale, styled with `on-surface-variant` for low-priority logic and `secondary` for key syntax.

---

## 4. Elevation & Depth
We eschew the standard "Shadow" button. Depth in this system is an atmospheric phenomenon.

*   **The Layering Principle:** Stack `surface-container-lowest` (#000000) inside a `surface-container-high` container to create "inset" wells for code editors, suggesting the code is etched into the glass.
*   **Ambient Shadows:** For floating 3D elements, use a shadow color of `surface-tint` (#85adff) at 8% opacity with a 40px blur. This creates a "blue-light" cast rather than a muddy grey shadow.
*   **The "Ghost Border" Fallback:** If a divider is required for extreme clarity (e.g., complex data tables), use `outline-variant` (#40485d) at **15% opacity**. It should be felt, not seen.
*   **3D Geometric Accents:** Use the 3D Cubes and Pyramids as "Visual Anchors" in the corners of sections. They should have a `surface-tint` specular highlight to match the glass elements.

---

## 5. Components

### Buttons (The "Power-Cell" Variants)
*   **Primary:** Gradient of `primary` to `primary-dim`. `0.25rem` (sm) radius. Subtle `primary` outer glow (4px blur) on hover.
*   **Secondary:** `surface-container-highest` background with a `secondary` (Cyber Lime) "Ghost Border" at 20% opacity. Text color is `secondary`.
*   **Tertiary:** Text-only using `label-md`, all-caps, with `primary` color.

### Data Cards (The "Glass Module")
*   **Structure:** No borders. Background: `surface-container-high`.
*   **Depth:** Apply a 1px inner-top-stroke of `outline-variant` at 30% opacity to simulate a glass edge catching light.
*   **Spacing:** Use `8` (2rem) for internal padding to ensure "Airy Neo-Brutalism."

### DSA Progress Chips
*   **Logic:** Status-based coloring. 
    *   *Solved:* `secondary` background with `on-secondary` text.
    *   *Attempting:* `primary-container` background with `on-primary-container`.
*   **Styling:** Sharp corners (`sm`: 0.125rem) to maintain the high-tech, brutalist feel.

### Input Fields & Search
*   **Base:** `surface-container-lowest` (pure black) to create a "terminal" feel.
*   **State:** On focus, the bottom edge gains a 2px `primary` glow. No full-box focus ring.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use the spacing scale `16` (4rem) and `20` (5rem) to create massive white space between major modules.
*   **Do** overlap 3D shapes with glass containers to create "Visual Tangencies."
*   **Do** use `secondary_fixed` (#bff365) for the most critical action on the screen—the "Aha!" moment or "Submit" button.

### Don't:
*   **Don't** use 100% opaque borders or dividers. It breaks the "Glassmorphism" illusion.
*   **Don't** use standard "Success Green." Use `secondary` (Cyber Lime) for success and `error` (#ff716c) for failing test cases.
*   **Don't** use large border-radii. Keep it between `none` and `md`. Neo-Brutalism demands a certain "sharpness."
*   **Don't** use pure grey shadows. Always tint shadows with the `surface-tint` or `primary` values.

### The Signature Component: The "Algorithm Cube"
For every DSA topic (Arrays, Graphs, Trees), create a dedicated 3D-styled icon using the `tertiary` (#ac8aff) and `primary` (#85adff) tokens. These cubes should float in the header of their respective sections, rotating slightly on scroll to reinforce the "High-Tech" architectural theme.