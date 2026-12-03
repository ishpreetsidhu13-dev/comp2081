const progressTrack = document.querySelector(".progress-track");
const progressBar = document.querySelector(".progress-bar");
const progressValue = document.querySelector(".progress-value");
const progressStatus = document.querySelector(".progress-status");
let progress = 45;

function updateProgress(value) {
  if (value > 100) {
    value = 100;
  }

  if (value < 0) {
    value = 0;
  }

  progress = value;
  progressBar.style.width = progress + "%";
  progressTrack.setAttribute("aria-valuenow", progress);
  progressTrack.setAttribute("aria-valuetext", progress + "% complete");
  progressValue.textContent = progress + "%";

  if (progress === 100) {
    progressStatus.textContent = "Upload complete.";
  } else {
    progressStatus.textContent = "Upload in progress.";
  }
}

document.querySelector(".advance-button").addEventListener("click", function() {
  updateProgress(progress + 10);
});

document.querySelector(".complete-button").addEventListener("click", function() {
  updateProgress(100);
});

document.querySelector(".reset-button").addEventListener("click", function() {
  updateProgress(0);
  progressStatus.textContent = "Upload ready.";
});
