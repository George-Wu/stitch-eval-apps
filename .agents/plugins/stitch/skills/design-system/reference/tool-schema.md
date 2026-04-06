# Design System Tool Schemas

Use these examples to format your Stitch MCP design system tool calls correctly.

> [!CAUTION]
> The `create_design_system` call MUST include a full `theme` object. Passing an
> empty `designSystem: {}` creates an asset with `theme: {}` that
> `update_design_system` cannot fix — all subsequent updates fail with
> "invalid argument". Always provide the complete theme in the create call.

---

## `create_design_system`

Creates a new design system for a project. Include the **full theme** in this
call — do NOT defer to `update_design_system`.

> [!IMPORTANT]
> After creating, call `update_design_system` to apply the design system to the
> project and display it in the UI. Use the asset ID returned from
> `create_design_system` as the `name` field (format: `assets/{asset_id}`).

```json
{
  "projectId": "4044680601076201931",
  "designSystem": {
    "displayName": "My Design System",
    "theme": {
      "colorMode": "LIGHT",
      "font": "INTER",
      "headlineFont": "INTER",
      "bodyFont": "INTER",
      "labelFont": "INTER",
      "roundness": "ROUND_EIGHT",
      "customColor": "#0EA5E9",
      "colorVariant": "FIDELITY",
      "overridePrimaryColor": "#996e47",
      "overrideSecondaryColor": "#0EA5E9",
      "overrideTertiaryColor": "#c4956a",
      "overrideNeutralColor": "#0D0D0D",
      "spacingScale": 3,
      "designMd": "# Design System..."
    }
  }
}
```

### Field Reference

#### Required Fields

| Field | Type | Description |
|:------|:-----|:------------|
| `colorMode` | enum | `LIGHT` or `DARK` |
| `font` | enum | **Legacy top-level font**. Must match `headlineFont`. See font options below. |
| `headlineFont` | enum | Font for headlines and display text. See font options below. |
| `bodyFont` | enum | Font for body text. See font options below. |
| `roundness` | enum | `ROUND_FOUR`, `ROUND_EIGHT`, `ROUND_TWELVE`, `ROUND_FULL` |
| `customColor` | hex | Primary brand / seed color for the dynamic color system (e.g., `#E8732A`) |

#### Optional Fields

| Field | Type | Description |
|:------|:-----|:------------|
| `displayName` | string | Human-readable name for the design system |
| `labelFont` | enum | Font for labels and captions. Defaults to `bodyFont` if omitted. |
| `colorVariant` | enum | `FIDELITY`, `TONAL`, `VIBRANT`, `EXPRESSIVE`, `CONTENT`, `MONOCHROME`, `FRUIT_SALAD`, `RAINBOW` |
| `overridePrimaryColor` | hex | Override primary color (e.g., `#E8732A`) |
| `overrideSecondaryColor` | hex | Override secondary color (e.g., `#1B6B93`) |
| `overrideTertiaryColor` | hex | Override tertiary color (e.g., `#F2A541`) |
| `overrideNeutralColor` | hex | Override neutral color (e.g., `#FAF7F2`) |
| `spacingScale` | integer | Spacing scale factor (observed value: `3`) |
| `designMd` | string | Markdown string with detailed design system specifications |

#### Font Options

The following font enum values are confirmed to work (server-validated):

| Value | Font Name |
|:------|:----------|
| `INTER` | Inter |
| `ROBOTO` | Roboto |
| `OPEN_SANS` | Open Sans |
| `LATO` | Lato |
| `MONTSERRAT` | Montserrat |
| `NOTO_SANS` | Noto Sans |
| `NOTO_SERIF` | Noto Serif |
| `PLUS_JAKARTA_SANS` | Plus Jakarta Sans |
| `BE_VIETNAM_PRO` | Be Vietnam Pro |

> [!NOTE]
> The `font` and `headlineFont` fields appear redundant. `font` is the legacy
> field; `headlineFont` is the newer field. **Always set both** to the same value
> for the headline font to avoid unexpected behavior.

#### Server-Generated Fields (read-only)

When you call `list_design_systems`, the server returns additional computed
fields that you do NOT need to set in create/update calls:

| Field | Type | Description |
|:------|:-----|:------------|
| `namedColors` | object | Full Material Design 3 color map (~50+ tokens) auto-generated from `customColor` and overrides. Includes `primary`, `secondary`, `tertiary`, `surface`, `error`, and all container variants. |
| `version` | string | Internal version counter |

---

## `update_design_system`

Updates an existing design system for a project. This is needed to display the
design system in the UI.

> [!IMPORTANT]
> This call will fail with "invalid argument" if the original
> `create_design_system` did not include a full `theme` object. See the caution
> at the top of this document.

```json
{
  "name": "assets/15996705518239280238",
  "projectId": "4044680601076201931",
  "designSystem": {
    "displayName": "My Design System",
    "theme": {
      "colorMode": "LIGHT",
      "font": "INTER",
      "headlineFont": "INTER",
      "bodyFont": "INTER",
      "labelFont": "INTER",
      "roundness": "ROUND_EIGHT",
      "customColor": "#0EA5E9",
      "colorVariant": "FIDELITY",
      "overridePrimaryColor": "#996e47",
      "overrideSecondaryColor": "#0EA5E9",
      "overrideTertiaryColor": "#c4956a",
      "overrideNeutralColor": "#0D0D0D",
      "spacingScale": 3,
      "designMd": "# Design System..."
    }
  }
}
```

The field reference is identical to `create_design_system` above.

---

## `list_design_systems`

Lists all design systems for a project.

```json
{
  "projectId": "4044680601076201931"
}
```

### Response Format

```json
{
  "designSystems": [
    {
      "name": "assets/1c44454e246f4d1bac58fdc03607e759",
      "designSystem": {
        "displayName": "Golden Coast",
        "theme": {
          "colorMode": "LIGHT",
          "font": "PLUS_JAKARTA_SANS",
          "headlineFont": "PLUS_JAKARTA_SANS",
          "bodyFont": "BE_VIETNAM_PRO",
          "labelFont": "BE_VIETNAM_PRO",
          "roundness": "ROUND_EIGHT",
          "customColor": "#E8732A",
          "colorVariant": "FIDELITY",
          "overridePrimaryColor": "#E8732A",
          "overrideSecondaryColor": "#1B6B93",
          "overrideTertiaryColor": "#F2A541",
          "overrideNeutralColor": "#FAF7F2",
          "spacingScale": 3,
          "namedColors": {
            "primary": "#9d4300",
            "primary_container": "#e8732a",
            "secondary": "#0e658c",
            "secondary_container": "#8ed1fe",
            "tertiary": "#865300",
            "tertiary_container": "#cc8522",
            "surface": "#fcf9f4",
            "surface_container": "#f0ede9",
            "surface_container_low": "#f6f3ee",
            "on_surface": "#1c1c19",
            "on_surface_variant": "#574238",
            "outline": "#8a7266",
            "error": "#ba1a1a"
          },
          "designMd": "# Design System Strategy..."
        }
      },
      "version": "1"
    }
  ]
}
```

> [!NOTE]
> The `namedColors` object above is abbreviated. The full response contains 50+
> Material 3 color tokens including all container, fixed, and inverse variants.

---

## `apply_design_system`

Applies a design system to one or more screens in a project.

> [!IMPORTANT]
> `selectedScreenInstances` must contain **only** `id` and `sourceScreen` — do NOT
> include position/dimension fields (`x`, `y`, `width`, `height`) or the request
> will fail with "invalid argument". Get the screen instance IDs from
> `get_project`.

```json
{
  "projectId": "4044680601076201931",
  "assetId": "c277fcdfc1e04baf91b92d975ff4c54a",
  "selectedScreenInstances": [
    {
      "id": "98b50e2ddc9943efb387052637738f61",
      "sourceScreen": "projects/4044680601076201931/screens/98b50e2ddc9943efb387052637738f61"
    },
    {
      "id": "ab12cd34ef56789012345678abcdef01",
      "sourceScreen": "projects/4044680601076201931/screens/ab12cd34ef56789012345678abcdef01"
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