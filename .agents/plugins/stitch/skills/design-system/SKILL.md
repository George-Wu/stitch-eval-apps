---
name: design-system
description: >-
  Manage design systems in Stitch. Includes full retrieval, analysis, synthesis,
  two-step DS creation pattern, apply_design_system, and .stitch/DESIGN.md
  source-of-truth management.
---

# Design-System

Create a "source of truth" for your project's design language to ensure
consistency across all future screens.

> [!NOTE]
> Refer to your system prompt for instruction on handling MCP tool prefixes for
> all tools mentioned in this skill (e.g., `get_screen`, `create_design_system`,
> `update_design_system`, `apply_design_system`).

## 📥 Retrieval

To analyze a Stitch project, you must retrieve metadata and assets using the
Stitch MCP tools:

1. **Project lookup**: Use `list_projects` to find the target `projectId`.
2. **Screen lookup**: Use `list_screens` for that `projectId` to find
   representative screens (e.g., "Home", "Main Dashboard").
3. **Metadata fetch**: Call `get_screen` for the target screen to get
   `screenshot.downloadUrl` and `htmlCode.downloadUrl`.
4. **Asset download**: Use `read_url_content` to fetch the HTML code.

## 🧠 Analysis & Synthesis

There are two paths depending on whether you are analyzing existing screens or
creating a design system from a user's description.

### Path A: Synthesize from Existing Screens

After downloading HTML from the Retrieval step, perform these concrete
extraction steps:

#### 1. Identify Identity

- Capture the Project Title (from `get_project`) and Project ID.

#### 2. Define Atmosphere

- Read the HTML and look for overall patterns:
  - **Background colors**: What is the `<body>` or root `background-color`?
    Light (#f-range) → Airy/Clean. Dark (#0-#2 range) → Moody/Dark Mode.
  - **Whitespace**: Are there large `padding`/`margin` values (32px+)?
    → "Generous whitespace, breathing room".
  - **Overall density**: Lots of components packed tightly → "Information-dense".
    Few components with space → "Minimal, focused".
- Summarize in 1–2 sentences using atmosphere vocabulary (see text-to-design
  skill's `references/design-mappings.md` for descriptors).

#### 3. Map Color Palette

Scan the HTML for these CSS properties and Tailwind classes:

| What to search for | CSS Properties | Tailwind patterns |
|:---|:---|:---|
| **Backgrounds** | `background-color`, `background` | `bg-*` |
| **Text colors** | `color` | `text-*` |
| **Borders/Accents** | `border-color`, `outline-color` | `border-*`, `ring-*` |
| **Button/CTA colors** | Background of `<button>`, `<a>` elements | `bg-*` on buttons |
| **Hover/Active states** | `:hover` pseudo-class colors | `hover:bg-*` |

For each unique color found, assign a functional role with a descriptive name:
- `#2563eb` on primary buttons → **"Electric Blue"** (#2563eb) — Primary Action
- `#6b7280` on body text → **"Slate Gray"** (#6b7280) — Body Text
- `#f9fafb` on page background → **"Whisper White"** (#f9fafb) — Page Background

#### 4. Extract Typography

Search for font declarations:

| What to search for | CSS Properties | Tailwind patterns |
|:---|:---|:---|
| **Font families** | `font-family` | `font-sans`, `font-serif`, `font-mono` |
| **Heading sizes** | `font-size` on `<h1>`–`<h6>` | `text-xl`, `text-2xl`, etc. |
| **Font weights** | `font-weight` | `font-bold`, `font-semibold`, etc. |
| **Line heights** | `line-height` | `leading-*` |

Document as: "**Headings**: [Font], [Weight] — [Usage]" (e.g., "**Headings**:
Inter, Bold (700) — Section titles and hero headlines").

#### 5. Translate Geometry

Search for border-radius values and convert to natural language:

| CSS / Tailwind | Description |
|:---|:---|
| `border-radius: 0` / `rounded-none` | Sharp, squared-off edges |
| `border-radius: 4px` / `rounded` | Slightly softened corners |
| `border-radius: 8px` / `rounded-lg` | Generously rounded corners |
| `border-radius: 12px` / `rounded-xl` | Very rounded, pillow-like |
| `border-radius: 9999px` / `rounded-full` | Pill-shaped, circular |

#### 6. Document Depth & Shadows

Search for `box-shadow` properties or Tailwind `shadow-*` classes:

| Shadow Pattern | Description |
|:---|:---|
| No shadows, only borders | **Flat**: Color blocking and borders |
| `0 1px 2px` / `shadow-sm` | **Whisper-soft**: Subtle lift |
| `0 4px 6px` / `shadow-md` | **Moderate**: Gentle elevation |
| `0 10px 15px` / `shadow-lg` | **Floating**: High above the surface |
| `inset` shadows | **Inset**: Pressable or nested elements |

### Path B: Create from User Description

If there are no existing screens (new project), or the user provides a direct
description (e.g., "dark theme, blue and purple, rounded, Inter font"):

1. Map the user's vague terms to precise values using the design mappings.
2. Select concrete hex codes, font families, and roundness values.
3. Generate the DESIGN.md directly from the user's requirements.
4. Proceed to the "Create or Update Design System in Stitch" step below.

## 📝 Output Structure

Create a `.stitch/DESIGN.md` file in the project directory with this structure:

```markdown
# Design System: [Project Title]
**Project ID:** [Insert Project ID Here]

## 1. Visual Theme & Atmosphere
[1–2 sentences describing the mood, aesthetic philosophy, and overall feel.
Use specific atmosphere descriptors like "Calm, airy, and nurturing" not
vague ones like "modern".]

## 2. Color Palette & Roles
[List each color with a descriptive name, hex code, and functional role:]
- **[Descriptive Name]** (#hexcode) — [Role in the UI]
- **[Descriptive Name]** (#hexcode) — [Role in the UI]

## 3. Typography Rules
- **Headings**: [Font Family], [Weight] — [Usage]
- **Body**: [Font Family], [Weight] — [Usage]
- **Base size**: [size]px, H1 at [size]px

## 4. Component Stylings
* **Buttons**: [Shape], [colors], [hover behavior]
* **Cards**: [Border style], [shadow/elevation]
* **Navigation**: [Style description]

## 5. Layout Principles
- [Content width strategy]
- [Vertical spacing between sections]
- [Responsive approach]
```

See [examples/DESIGN.md](examples/DESIGN.md) for a complete example ("Solace"
design system).

## 🚀 Create or Update Design System in Stitch

After generating `.stitch/DESIGN.md`, make sure to also create or update the
design system in Stitch using MCP tools.

**Two-step design system creation:**

> [!CAUTION]
> Do NOT pass an empty `designSystem: {}` to `create_design_system`. This
> creates an asset with an empty `theme: {}` that `update_design_system` cannot
> fix — all subsequent updates fail with "invalid argument".

1. Call `create_design_system` with the **full theme configuration** including
   all required fields. Map DESIGN.md content to the `theme` fields:
   - `colorMode` — `LIGHT` or `DARK`
   - `font` — Legacy font field — **must match `headlineFont`**
   - `headlineFont` — Font for headlines (e.g., `PLUS_JAKARTA_SANS`)
   - `bodyFont` — Font for body text (e.g., `BE_VIETNAM_PRO`)
   - `roundness` — `ROUND_FOUR`, `ROUND_EIGHT`, `ROUND_TWELVE`, or `ROUND_FULL`
   - `customColor` — Primary brand color hex (e.g., `#E8732A`)
   - `colorVariant` — (optional) `FIDELITY`, `TONAL`, `VIBRANT`, etc.
   - `overridePrimaryColor`, `overrideSecondaryColor`, `overrideTertiaryColor`,
     `overrideNeutralColor` — (optional) hex color overrides
   - `spacingScale` — (optional) spacing scale factor (default: `3`)
   - `designMd` — (optional) full DESIGN.md markdown for detailed specs
2. Immediately call `update_design_system` with the **same full theme** using
   the returned asset ID (format: `assets/{asset_id}`). This step is required
   to display the design system in the Stitch UI.

> [!IMPORTANT]
> Always set both `font` and `headlineFont` to the same value. The `font` field
> is a legacy requirement — omitting it may cause validation failures.

Once both `create_design_system` and `update_design_system` have been called,
Stitch holds the design tokens at the project level — you do NOT need to repeat
them in generation prompts.

## 🎨 Apply Design System to Screens

Use `apply_design_system` to apply a design system to existing screens.

> [!IMPORTANT]
> `selectedScreenInstances` must contain **only** `id` and `sourceScreen` — do
> NOT include position/dimension fields (`x`, `y`, `width`, `height`) or the
> request will fail with "invalid argument". Get the screen instance IDs from
> `get_project`.

```json
{
  "projectId": "...",
  "assetId": "...",
  "selectedScreenInstances": [
    {
      "id": "...",
      "sourceScreen": "projects/.../screens/..."
    }
  ]
}
```

**How to get the required IDs:**
1. Call `get_project` to retrieve `screenInstances` — each has an `id` and
   `sourceScreen`.
2. Call `list_design_systems` to retrieve the design system `name` (format:
   `assets/{assetId}`) — use the part after `assets/` as the `assetId`.
3. Filter out any instances with `type: "DESIGN_SYSTEM_INSTANCE"` — only pass
   real screens.

## 📋 Update Project Metadata

After writing `.stitch/DESIGN.md`, also create or update `.stitch/metadata.json`
to track the `projectId`, `title`, all known screens, and design system summary.
See [examples/metadata.json](examples/metadata.json) for the format.

## Schema Reference

See [reference/tool-schema.md](reference/tool-schema.md) for the full
`designSystem` object schema with all available options.

## 💡 Best Practices

- **Be Precise**: Always include hex codes in parentheses.
- **Be Descriptive**: Use natural language like "Deep Ocean Blue" instead of
  just "Blue".
- **Be Functional**: Explain *why* an element is used.
