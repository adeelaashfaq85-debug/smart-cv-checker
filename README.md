# Smart AI CV Checker & Interview Coach

This Vercel-ready app uses a static HTML/CSS/JavaScript interface and a standalone
FastAPI function. It extracts selectable text from PDF CVs with `pdfplumber` and
asks Gemini 2.5 Flash-Lite for a bilingual or single-language analysis report.

## Run locally

1. Install Python dependencies with `python -m pip install -r requirements.txt`.
2. Install the Vercel CLI with `npm install --global vercel`.
3. Run `vercel dev` from the project root.
4. Open the local URL printed by Vercel, enter a Gemini API key, select a PDF,
   and paste the job description.

## Deploy to Vercel

Import this project in Vercel with the repository root as the Root Directory.
The FastAPI app serves `/` from `index.html`, serves the frontend assets
directly, and processes analysis requests through its API route.

Users can enter a Gemini API key for each analysis, or you can set
`GEMINI_API_KEY` in Vercel Environment Variables as a server-side fallback.
The app does not store the submitted key. The CV and job description are sent
to Gemini for analysis.
