---
name: eval-stitch-skills
description: Run automated evaluations or continuous integration tasks for Stitch skills. This skill MUST be used when the user says "Eval All apps" or "Eval xxx app". It handles cleaning up old artifacts, extracting static HTML based on file configurations, creating new Stitch projects with naming convention {app_name}_{date}, and uploading the extracted HTML files to the project.
---

# Eval Stitch Skills

This skill allows you to run automated evaluations and upload app assets to Stitch.

## Trigger Phrases
- "Eval All apps"
- "Eval xxx app" (where xxx is the app ID or name)

## Workflow

When triggered, follow these sequential steps to evaluate an app:

### 1. Cleanup
Run the cleanup script to remove all `.stitch` directories and generated mock files across the workspace.
```bash
python3 .agents/skills/eval-stitch-skills/scripts/cleanup_evals.py
```

### 2. Extract HTMLs
Read `evals.json` to find the configuration for the specified app(s). Use the `extract-static-html` skill to extract the required static HTML files. Follow the workflow in that skill to create mock files (if needed) and run the extraction and post-processing scripts.
- If "Eval All apps" is requested, iterate through all apps in `evals.json`.
- If "Eval xxx app" is requested, find the app with `id` or `name` matching "xxx".

### 3. Quality Evaluation
**This step is mandatory.** Evaluate the quality of the extracted HTML vs. the original design using visual regression testing.
Follow these best practices:
- **Full-Page Captures**: Always capture full-page screenshots (e.g., using Puppeteer's full-page option) rather than just the visible viewport, to ensure the entire content is tested.
- **Standardized Viewport**: Set a consistent width (e.g., `1280px`) for all captures to avoid responsive layout differences.
- **Handling Height Discrepancies**: Extracted pages may render with different heights than the original. Before running a pixel-diff, if dimensions differ, pad the shorter image (e.g., with a white background using ImageMagick's `convert -extent`) to match the larger dimensions. This ensures a valid pixel-by-pixel comparison.
- **Tools**: 
  - Use Puppeteer to automate browser navigation and screenshot capture.
  - Use ImageMagick (e.g., `compare -metric RMSE`) to compute the difference score and generate a diff image.
  - **Save Results**: Generate a file named `EVAL_SUMMARY.md` in the app's `.stitch` directory containing the scores and conclusions.

### 4. Create Project and Upload to Stitch (Optional)
**Ask for user confirmation before proceeding with project creation and upload.** 
For each app processed:
1. Create a new Stitch project.
   - **Project Name Format**: `{app_name}_{date}` (e.g., `portfolio_2026-04-09`). Replace `{app_name}` with the app's identifier and `{date}` with the current date in YYYY-MM-DD format.
2. Upload the extracted HTML files to the newly created Stitch project using the `upload-to-stitch` skill.

