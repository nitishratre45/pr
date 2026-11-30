# PR Number Lab

A static HTML/CSS/JavaScript dashboard and browser-local prediction practice tracker powered by the combined dataset at `data/all.json`.

## Data flow

- Keep each day's original data as a separate JSON file inside `data/records/` (for example, `data/records/30-11-2026.json`).
- Do not manually edit `data/all.json`; it is generated automatically from every date-wise JSON file.
- When a new date-wise JSON file is pushed to `main`, GitHub Actions validates and merges all daily records into `data/all.json`, rebuilds analytics, and deploys the dashboard.
- The combined file preserves the original records and sorts them by issue number. Duplicate issue numbers or invalid number/colour/Big-Small values fail validation.

## Features

- Loads the combined dataset from `data/all.json`.
- Shows number distribution, recent Big/Small mix, conditional historical counts, and game history.
- Practice predictions are saved in this browser's localStorage and graded when the matching issue is added to the combined JSON.
- Python standard-library analysis validates all date-wise files and rebuilds `data/all.json`, `analysis/summary.json`, and `analysis/pattern-analysis.md`.
- GitHub Actions runs validation, analysis, and GitHub Pages deployment after relevant pushes.

## Enable GitHub Pages once

Open repository Settings → Pages → Build and deployment → Source, then select **GitHub Actions**. The workflow will publish the dashboard after each date-wise data update.

The website reads the committed combined JSON directly. Practice predictions stay in the browser where they were entered and are not uploaded.

## Local run

Run `python -m http.server 8000` from the repository root and open `http://localhost:8000`. Run `python analysis/analyze.py` to regenerate the combined dataset and analytics locally.

## Important

This project is for data exploration and practice only. Historical counts are not guaranteed predictions and are not betting advice.
