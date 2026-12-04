/**
 * Portfolio Configuration & Content Registry
 * Single Source of Truth for contact links, availability, and project states.
 * Update values here without editing HTML markup.
 */
const SITE_CONFIG = {
  profile: {
    name: "Meet Pokal",
    title: "Entry-Level Data Engineering & Analytics Candidate",
    focus: "Python & SQL Pipelines • Data Quality • Relational Modelling • BI Delivery",
    githubUrl: "https://github.com/meetpokal1",
    linkedinUrl: "https://www.linkedin.com/in/meetpokal",
    email: "meetpokalwork@gmail.com",
    phone: "+91 7304263532",
    leetcodeUrl: "https://leetcode.com/u/Meetpokal/",
    hackerrankUrl: "https://www.hackerrank.com/profile/meetpokalwork",
    resumeUrl: "assets/docs/Meet_Pokal_Data_Analyst_BI_Resume.pdf",
    resumeAvailable: true,
    tableauPublicUrl: "https://public.tableau.com/app/profile/meet.pokal/viz/MarketPulseIndiaEssentialCommodityPriceIntelligence_/Dashboard1-MarketPulse",
    powerBiUrl: ""
  },

  credentials: {
    // Deloitte Australia Data Analytics Job Simulation (Forage)
    deloitteForageUrl: ""
  },

  locationPreferences: {
    currentLocation: "Navi Mumbai / Mumbai, Maharashtra, India",
    preferredHubs: "Airoli, Ghansoli, Rabale, Mahape, Vashi, Greater Mumbai (MMR) & Remote India",
    workModes: "On-site • Hybrid • Remote",
    targetRoles: [
      "Data Engineer Intern",
      "Junior Data Engineer",
      "Associate Data Engineer",
      "ETL Developer",
      "Data Operations Engineer",
      "Analytics Engineer",
      "Junior Data Platform Engineer",
      "Data Analyst Intern",
      "BI Analyst Intern",
      "Reporting Analyst",
      "BI Developer",
      "Data Quality Analyst"
    ],
    availabilityStatus: "Open to internships and entry-level roles",
    longTermFocus: "Data Analytics → Data Engineering → Cloud Data Engineering → Cloud Data Platforms / Solutions Architecture"
  },

  projects: [
    {
      id: "insightflow",
      title: "InsightFlow — Retail Data Engineering, Data Quality & Decision Intelligence Platform",
      category: "data-engineering-analytics",
      featured: true,
      status: "GitHub Actions CI · 240 tests passed · Docker Compose",
      statusType: "operational",
      repoUrl: "https://github.com/meetpokal1/InsightFlow",
      demoUrl: "https://insightflow-ikhorynlmhqxu9hyjitjvt.streamlit.app/",
      videoUrl: "",
      tags: ["Python ETL", "Pandas", "PostgreSQL", "Star Schema", "SQL", "FastAPI", "Docker Compose", "GitHub Actions CI", "pytest", "Power BI (PBIP)", "Streamlit"],
      summary: "End-to-end retail data engineering and BI platform converting raw CSV/Excel exports through Python ingestion, deterministic cleaning, quarantine logging, and PostgreSQL dimensional modelling into SQL analytics, FastAPI endpoints, Power BI reports, and a Streamlit dashboard.",
      problem: "Inconsistent multi-source CSV/Excel exports, malformed fields, duplicate customer identities, swapped prices, and missing stock thresholds distort commercial reporting unless caught and reconciled before loading.",
      approach: "Read raw exports as text, profile anomalies, clean and validate business rules, quarantine invalid records, load a normalized PostgreSQL 16 star schema in one transaction, and serve shared analytical views to 17 SQL queries, FastAPI, Power BI (27 active DAX measures), and Streamlit. Verified by 240 pytest tests (168 unit/contract + 72 PostgreSQL integration) and Ruff checks in GitHub Actions CI.",
      note: "All retail transactions and financial figures are synthetic. Docker Compose runs the local PostgreSQL + FastAPI stack; the hosted Streamlit app explores the bundled synthetic benchmark and is not a production cloud deployment."
    },
    {
      id: "marketpulse",
      title: "MarketPulse India — Large-Scale Data Processing, ETL & Analytical Data Quality Platform",
      category: "data-engineering-analytics",
      featured: true,
      status: "26 pytest tests passed · Published on Tableau Public",
      statusType: "operational",
      repoUrl: "https://github.com/meetpokal1/MarketPulseIndia",
      demoUrl: "https://public.tableau.com/app/profile/meet.pokal/viz/MarketPulseIndiaEssentialCommodityPriceIntelligence_/Dashboard1-MarketPulse",
      videoUrl: "",
      tags: ["Python", "DuckDB", "Polars", "Pandas", "Apache Arrow", "Parquet", "SQL", "Statsmodels", "pytest", "Tableau Public", "Streamlit"],
      summary: "Historical agricultural market ETL and analytical quality platform processing 1.48M+ Agmarknet Parquet records via DuckDB zero-copy queries and Polars transformations into contract-governed datasets for Tableau Public and Streamlit.",
      problem: "Comparing raw mandi prices across 1.48M+ records is misled by scale errors, zero-arrival entries, stale frozen quotes, and inconsistent crop variety labels.",
      approach: "Query compressed Parquet locally with DuckDB and Polars, standardize market and variety fields, quarantine 74 rule-violating rows (retaining 1,481,250 valid rows / 99.995%), export 6 typed CSV contracts, and validate conservation and econometrics with 26 pytest regression tests.",
      note: "Processes a static historical Parquet snapshot locally (Aug 2024 – Sep 2026); it is not a continuously running production cloud pipeline. Freight assumptions and observational panel estimates are explicitly bounded."
    },
    {
      id: "mumbai-airwatch",
      title: "Mumbai AirWatch — Environmental Data Systems, Data Quality Engineering & Cloud-Hosted Application",
      category: "data-engineering-analytics",
      featured: true,
      status: "72 pytest + 16 Vitest + 34 Playwright · Cloudflare Workers",
      statusType: "operational",
      repoUrl: "https://github.com/meetpokal1/MumbaiAirWatch",
      demoUrl: "https://mumbai-airwatch.meetpokal.workers.dev",
      videoUrl: "",
      tags: ["Python", "DuckDB", "Polars", "Apache Arrow", "Parquet", "JSON Contracts", "React", "TypeScript", "Cloudflare Workers Static Assets", "pytest", "Vitest", "Playwright"],
      summary: "Multi-source environmental data-quality pipeline pairing 210,528 nominal 15-minute CAAQMS ground telemetry slots with Copernicus ERA5 meteorology in DuckDB/Polars to export 202 schema-versioned JSON assets hosted on Cloudflare Workers Static Assets.",
      problem: "Unscreened air-quality dashboards hide missing telemetry, sensor saturation ceilings, and regional atmospheric context.",
      approach: "Enforce a zero-imputation contract and 75% daily completeness gate (quarantining 442 station-days), compare baseline vs quality-filtered episodes across 198 candidate cases, export schema-versioned JSON via Python, and serve a React/TypeScript SPA statically on Cloudflare Workers.",
      note: "Historical 2024–2025 dataset processed locally into static JSON artifacts. Cloudflare Workers Static Assets hosts the compiled frontend and pre-computed JSON files; it is static edge application delivery, not a managed cloud data warehouse or cloud ETL service."
    }
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_CONFIG;
}
