# Meet Pokal — Personal Portfolio Website

A fast, accessible, responsive, zero-dependency personal portfolio built for **entry-level Data Engineering, Analytics Engineering, and Data/BI Analyst internships and roles**, with an explicit, honest learning roadmap toward **Cloud Data Engineering and Data Platforms**.

Built with **plain HTML5, CSS3, and vanilla JavaScript** — zero frameworks, zero build tools, and 100% compatible with **GitHub Pages**.

---

## 📁 Repository & Directory Layout

```text
portfolio/
├── index.html                                    # Semantic, accessible HTML5 structure
├── PROJECT_EVIDENCE_STANDARD.md                  # Truthfulness & evidence standards for project claims
├── README.md                                     # Documentation & deployment guide
├── css/
│   ├── variables.css                             # Design tokens, color system, dark/light themes
│   ├── base.css                                  # Typography, reset, accessibility landmarks
│   ├── components.css                            # Hero, projects, skill matrix, roadmap, navigation
│   └── responsive.css                            # Mobile, tablet, desktop, and print styles
├── js/
│   ├── config.js                                 # ⚙️ SINGLE SOURCE OF TRUTH (Profile, toggles, URLs)
│   ├── theme.js                                  # Light/Dark mode logic & system sync
│   └── main.js                                   # Mobile menu, scrollspy, disclosures, modal viewer
└── assets/
    └── docs/
        └── Meet_Pokal_Data_Analyst_BI_Resume.pdf # Resume PDF loaded in modal & download links
```

---

## ⚙️ Updating Your Details (Single Source of Truth)

All personal links, project URLs, and visibility flags are centralized in **[`js/config.js`](js/config.js)**. You do not need to touch the HTML to change links or hide elements.

### Adding your LinkedIn Profile
Open `js/config.js` and set:
```javascript
linkedinUrl: "https://www.linkedin.com/in/your-profile-name"
```
*Note: If left empty `""`, the LinkedIn button and links automatically stay completely hidden on the website.*

### Adding your Public Email
Open `js/config.js` and set:
```javascript
email: "your.name@example.com"
```
*Note: If left empty `""`, mailto buttons remain hidden to prevent broken handlers.*

### Adding LeetCode & HackerRank Profiles
Open `js/config.js` and set:
```javascript
leetcodeUrl: "https://leetcode.com/your-username",
hackerrankUrl: "https://hackerrank.com/your-username"
```
*Note: If left empty `""`, the corresponding badges and links stay hidden automatically.*

### Adding your Résumé PDF
1. Save your résumé PDF inside `assets/docs/` and match `resumeUrl` in `js/config.js` (currently `assets/docs/Meet_Pokal_Data_Analyst_BI_Resume.pdf`).
2. In `js/config.js`, set:
```javascript
resumeAvailable: true
```
*The website will automatically switch the button from "Available on Request" to an interactive resume modal + download link.*

### Flagship Data Engineering & Analytics Case Studies

The portfolio presents three inspected end-to-end projects, ordered by data engineering depth, accompanied by a three-tier **Skill Matrix** (`Applied in Existing Projects`, `Currently Developing`, `Long-Term Interests`) and a **Currently Expanding Into Data Engineering & Cloud** roadmap:

#### 1. InsightFlow — Retail Data Engineering, Data Quality & Decision Intelligence Platform
- Source repository: [meetpokal1/InsightFlow](https://github.com/meetpokal1/InsightFlow)
- Genuine runtime captures: [Streamlit screenshots](https://github.com/meetpokal1/InsightFlow/tree/main/screenshots/runtime)
- Genuine Power BI captures: [Power BI screenshots](https://github.com/meetpokal1/InsightFlow/tree/main/screenshots/powerbi)
- Project-specific proof links open the [ETL pipeline](https://github.com/meetpokal1/InsightFlow/blob/main/src/pipeline.py), [PostgreSQL views](https://github.com/meetpokal1/InsightFlow/blob/main/sql/schema/04_views.sql), [GitHub Actions CI workflow](https://github.com/meetpokal1/InsightFlow/blob/main/.github/workflows/tests.yml), [data-preparation/QA notes](https://github.com/meetpokal1/InsightFlow/blob/main/documentation/data_quality.md), [DAX Measure Catalog](https://github.com/meetpokal1/InsightFlow/blob/main/powerbi/dax_measures.md), and [Power Query scripts](https://github.com/meetpokal1/InsightFlow/blob/main/powerbi/power_query.md).
- Applied stack: Python/Pandas ingestion & validation (`49,975 -> 47,814` valid rows, quarantine log), PostgreSQL 16 (8 core tables + `etl_quality_log` + `dim_date`, 10 B-tree indexes, 7 SQL views, 17 analytics queries), FastAPI (`/health` + 6 analytical endpoints), Docker Compose (`db`, `seed-demo`, `api`), Power BI PBIP/TMDL (4 pages, 27 active DAX measures / 29 formulas in TMDL), Streamlit, Excel/`openpyxl` workpaper, `240` automated tests (`168` unit/contract + `72` PostgreSQL integration) verified on GitHub Actions CI.
- Public interactive application: [Open InsightFlow live demo](https://insightflow-ikhorynlmhqxu9hyjitjvt.streamlit.app/) (Streamlit). Runs locally or on Streamlit Community Cloud using the bundled synthetic benchmark (not a production cloud deployment).

#### 2. MarketPulse India — Large-Scale Data Processing, ETL & Analytical Data Quality Platform
- Source repository: [meetpokal1/MarketPulseIndia](https://github.com/meetpokal1/MarketPulseIndia)
- Live interactive dashboards: [Tableau Public Multi-Dashboard Suite](https://public.tableau.com/app/profile/meet.pokal/viz/MarketPulseIndiaEssentialCommodityPriceIntelligence_/Dashboard1-MarketPulse)
- Verified implementation evidence:
  - [Reproducible Data Cleaning & Transformation Pipeline](https://github.com/meetpokal1/MarketPulseIndia/blob/main/src/cleaning/pipeline.py)
  - [Parquet & DuckDB Ingestion Loader](https://github.com/meetpokal1/MarketPulseIndia/blob/main/src/ingestion/loader.py)
  - [Tableau Data Contract & QA Rules](https://github.com/meetpokal1/MarketPulseIndia/blob/main/documentation/TABLEAU_DATA_CONTRACT.md)
  - [Regression Tests (26 local pytest checks)](https://github.com/meetpokal1/MarketPulseIndia/tree/main/tests)
  - [Econometric Panel Methodology (Statsmodels TWFE)](https://github.com/meetpokal1/MarketPulseIndia/blob/main/documentation/METHODOLOGY.md)
- Applied stack: DuckDB zero-copy SQL, Polars & Pandas ETL, Parquet (`8.19 MB` local file across `1,481,324` AGMARKNET rows; `1,481,250` valid), Python 3.11+, Statsmodels TWFE, Tableau Public, Streamlit scenario lab, and `26` passing local `pytest` regression tests (historical batch file processing, no GitHub Actions CI).

#### 3. Mumbai AirWatch — Environmental Data Systems, Data Quality Engineering & Cloud-Hosted Application
- Source repository: [meetpokal1/MumbaiAirWatch](https://github.com/meetpokal1/MumbaiAirWatch)
- Live static web application: [mumbai-airwatch.meetpokal.workers.dev](https://mumbai-airwatch.meetpokal.workers.dev)
- Verified implementation evidence:
  - [Static JSON Export Pipeline](https://github.com/meetpokal1/MumbaiAirWatch/blob/main/tools/export_static_json.py)
  - [Data Contract & Quality Rules](https://github.com/meetpokal1/MumbaiAirWatch/blob/main/research/DATA_CONTRACT.md)
  - [Episode Findings & Methodology](https://github.com/meetpokal1/MumbaiAirWatch/blob/main/research/PHASE_E_PORTFOLIO_CASE_STUDY.md)
  - [Release QA & Deployment Report](https://github.com/meetpokal1/MumbaiAirWatch/blob/main/research/PHASE_C_RELEASE_QA_REPORT.md)
- Applied stack: DuckDB, Polars, Apache Arrow, Hive Parquet, Python 3.11+ (verified on 3.14.8), schema-versioned static JSON exports (`202` files), React 18, TypeScript, Vite, Tailwind CSS, Apache ECharts, Leaflet, Cloudflare Workers Static Assets (web app static hosting — separate from managed cloud data warehouses/ETL), and `122` documented verification checks (`72` pytest, `16` Vitest, `19` Playwright preview, `15` live edge QA).

The reusable [Project Evidence Standard](PROJECT_EVIDENCE_STANDARD.md) defines how projects show a truthful, functional technology stack and verified evidence links.

---

## 🖼️ Project Evidence Screenshots

The portfolio uses the genuine screenshots maintained in the [InsightFlow repository](https://github.com/meetpokal1/InsightFlow), rather than old UI mockups. The source of truth stays with the project so the page reflects the latest verified captures.

- [Power BI report pages and semantic-model architecture](https://github.com/meetpokal1/InsightFlow/tree/main/screenshots/powerbi)
- [Local Streamlit runtime screenshots and QA results](https://github.com/meetpokal1/InsightFlow/tree/main/screenshots/runtime)

The executive screenshot appears in the flagship card, with four supporting Power BI captures in a compact gallery. The architecture schematic is collapsed by default. All screenshots open at full size in a separate tab; the separately linked hosted demo provides interactive access to the bundled synthetic benchmark.

## 🚀 Local Preview & Testing

You can preview the portfolio using any standard local web server (e.g., Python's built-in HTTP server or VS Code Live Server):

```bash
# From within the portfolio directory:
python -m http.server 8000
```
Then navigate to: `http://localhost:8000`

---

## 🌐 Deploying to GitHub Pages

1. **Option A: User Site (`meetpokal1.github.io`)**
   - Create a repository named `meetpokal1.github.io` on GitHub.
   - Push the contents of the `portfolio/` folder to the `main` branch.
   - Your site will immediately be live at `https://meetpokal1.github.io/`.

2. **Option B: Project Site (`meetpokal1.github.io/portfolio`)**
   - Push the code to a repository named `portfolio`.
   - Go to **Settings > Pages** in your GitHub repository.
   - Under **Build and deployment > Source**, select `Deploy from a branch` and choose `main` / `root`.
