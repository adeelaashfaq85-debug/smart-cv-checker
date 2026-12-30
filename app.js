import { icons } from "/public/icons/index.js";

const form = document.querySelector("#analysis-form");
const fileInput = document.querySelector("#cv-file");
const uploadZone = document.querySelector("#upload-zone");
const fileName = document.querySelector("#file-name");
const analyzeButton = document.querySelector("#analyze-button");
const statusMessage = document.querySelector("#status-message");
const results = document.querySelector("#results");
const reportContent = document.querySelector("#report-content");
const downloadButton = document.querySelector("#download-button");

let selectedCv = null;

document.querySelector("#brand-icon").src = icons.briefcase;

function selectCv(file) {
  if (!file) {
    return;
  }

  if (!file.name.toLowerCase().endsWith(".pdf")) {
    selectedCv = null;
    fileInput.value = "";
    fileName.textContent = "PDF file";
    statusMessage.textContent = "Please choose a PDF file.";
    statusMessage.classList.add("is-error");
    return;
  }

  selectedCv = file;
  fileName.textContent = file.name;
  statusMessage.textContent = "";
  statusMessage.classList.remove("is-error");
}

fileInput.addEventListener("change", () => {
  selectCv(fileInput.files[0]);
});

uploadZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  uploadZone.classList.add("is-dragging");
});

uploadZone.addEventListener("dragleave", () => {
  uploadZone.classList.remove("is-dragging");
});

uploadZone.addEventListener("drop", (event) => {
  event.preventDefault();
  uploadZone.classList.remove("is-dragging");
  selectCv(event.dataTransfer.files[0]);
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!selectedCv) {
    statusMessage.textContent = "Choose a PDF CV before starting the analysis.";
    statusMessage.classList.add("is-error");
    return;
  }

  if (!form.reportValidity()) {
    return;
  }

  results.hidden = true;
  statusMessage.textContent = "Analyzing your CV and job description...";
  statusMessage.classList.remove("is-error");
  analyzeButton.disabled = true;

  try {
    const formData = new FormData(form);
    formData.set("cv", selectedCv, selectedCv.name);
    const response = await fetch("/api/analyze", {
      method: "POST",
      body: formData,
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
