---
name: code-to-design
description: >-
  Convert frontend code (Vite, React, etc.) to a Stitch Design by chaining
  static HTML extraction and file upload.
---

# Code to Design

Transform your existing frontend code into a Stitch Design so you can iterate and improve it using Stitch.

This skill orchestrates two other skills in sequence:
1. `extract-static-html`: Extract a single self-contained HTML file from your build output.
2. `upload-to-stitch`: Upload that HTML file to your Stitch project.

## Workflow

Follow these steps to convert your existing code.

### Prerequisites

- A built web application directory containing `index.html` and assets.
- Target Stitch `projectId` (use `list_projects` if unknown).

### Steps

#### 1. Extract Self-Contained HTML

Delegate to the `extract-static-html` skill to generate a standalone HTML file.
Read [skills/extract-static-html/SKILL.md](../extract-static-html/SKILL.md) for detailed instructions and script usage.

Expected output: A single file like `/path/to/extracted/standalone.html`.

#### 2. Verify HTML

Before uploading, you must verify the fidelity of the generated HTML file.
1. **Render in Browser**: Use a browser tool to open the HTML file, or provide the path to the user to open it manually.
2. **Check Quality**: Verify that the layout is correct, styles are applied, and no content is missing or broken (e.g., raw JSX tags).
3. **Handle Failures**: If the render is broken or incomplete:
   - Attempt to fix it (e.g., by resolving missing assets or handling conditional rendering).
   - If unable to fix, report the issue to the user and ask for guidance before proceeding.
4. **Proceed**: Only proceed to Step 3 if the HTML is verified and high-fidelity.

#### 3. Upload to Stitch

Delegate to the `upload-to-stitch` skill to upload the extracted HTML file.
Read [skills/upload-to-stitch/SKILL.md](../upload-to-stitch/SKILL.md) for detailed instructions and script usage.

You will need:
- The path to the standalone HTML file generated in Step 1.
- Your Stitch API Key (see `upload-to-stitch` instructions for location).
- The target `projectId`.

Expected output: The design is uploaded and visible in the Stitch UI project.
