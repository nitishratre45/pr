# PR Number Lab

A static HTML/CSS/JavaScript dashboard and browser-local prediction practice tracker powered by data/records.json.

## Features
- Loads the full dataset directly from the repository JSON.
- Shows number distribution, recent Big/Small mix, conditional historical counts, and game history.
- Practice predictions are saved in this browser's localStorage and graded when the matching issue is added to the JSON.
- Python standard-library analysis validates records and rebuilds analysis/summary.json and analysis/pattern-analysis.md.
- GitHub Actions runs analysis and deploys the site after relevant pushes.

## Enable GitHub Pages once
Open repository Settings → Pages → Build and deployment → Source, then select GitHub Actions. Thereafter, each update to data/records.json triggers the workflow and redeploys the dashboard.

The website reads the committed JSON directly. Practice predictions stay in the browser where they were entered and are not uploaded.

## Local run
Run python -m http.server 8000 from the repository root and open http://localhost:8000. Run python analysis/analyze.py to rebuild analytics locally.

## Important
This project is for data exploration and practice only. Historical counts are not guaranteed predictions and are not betting advice.
