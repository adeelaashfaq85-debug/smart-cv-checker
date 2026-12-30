# Smart AI CV Checker & Interview Coach

This Vercel-ready app uses a static HTML/CSS/JavaScript interface and a FastAPI
backend. It extracts selectable text from PDF CVs with `pdfplumber` and asks
Gemini 3.5 Flash-Lite for a bilingual or single-language analysis report.

## Run locally

1. Create and activate a Python virtual environment.
2. Install dependencies with `pip install -r requirements.txt`.
3. Start the app with `uvicorn api.index:app --reload`.
4. Open `http://127.0.0.1:8000`, enter a Gemini API key, upload a PDF, and paste
   the job description.

## Deploy to Vercel

Import this project in Vercel with the repository root as the Root Directory.
The Vercel entrypoint is configured as `api.index:app`; the FastAPI app serves
the frontend files and `/api/analyze`.

The API key is supplied with each analysis request and is not saved by this app.
The CV and job description are sent to Gemini for analysis.
