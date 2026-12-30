# Smart AI CV Checker & Interview Coach

This Vercel-ready app uses a static HTML/CSS/JavaScript interface and a standalone
FastAPI function. It extracts selectable text from PDF CVs with `pdfplumber` and
asks Gemini 3.5 Flash-Lite for a bilingual or single-language analysis report.

## Run locally

1. Create and activate a Python virtual environment.
2. Install dependencies with `pip install -r requirements.txt`.
3. Install the Vercel CLI.
4. Run `vercel dev` from the project root.
5. Set `GEMINI_API_KEY` in the environment, then open the local URL printed by
   Vercel, upload a PDF, and paste the job description.

## Deploy to Vercel

Import this project in Vercel with the repository root as the Root Directory.
The FastAPI app serves `/` from `index.html`, serves the frontend assets
directly, and processes analysis requests through its API route.

Set `GEMINI_API_KEY` in the Vercel project Environment Variables. The key stays
on the server and is not included in frontend requests. The CV and job description
are sent to Gemini for analysis.
