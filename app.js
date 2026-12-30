import { icons } from "/public/icons/index.js";

const form = document.querySelector("#analysis-form");
const fileInput = document.querySelector("#cv-file");
const fileName = document.querySelector("#file-name");
const analyzeButton = document.querySelector("#analyze-button");
const statusMessage = document.querySelector("#status-message");
const results = document.querySelector("#results");
const reportContent = document.querySelector("#report-content");
const downloadButton = document.querySelector("#download-button");

document.querySelector("#brand-icon").src = icons.briefcase;

fileInput.addEventListener("change", () => {
  fileName.textContent = fileInput.files[0]?.name || "PDF file";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  results.hidden = true;
  statusMessage.textContent = "Analyzing your CV and job description...";
  statusMessage.classList.remove("is-error");
  analyzeButton.disabled = true;

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      body: new FormData(form),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "The analysis could not be completed.");
    }

    reportContent.textContent = data.report;
    results.hidden = false;
    statusMessage.textContent = "";
  } catch (error) {
    statusMessage.textContent =
      error instanceof Error ? error.message : "The analysis could not be completed.";
    statusMessage.classList.add("is-error");
  } finally {
    analyzeButton.disabled = false;
  }
});

downloadButton.addEventListener("click", () => {
  const report = reportContent.textContent;
  const reportFile = new Blob([report], { type: "text/markdown;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(reportFile);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = "cv-match-report.md";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
});
