document.addEventListener("DOMContentLoaded", () => {
  const progressFill = document.querySelector(".progress-fill");
  const percentageText = document.querySelector(".percentage");
  const loadingScreen = document.getElementById("loading-screen");
  const mainContent = document.getElementById("main-content");

  let progress = 0;
  const interval = setInterval(() => {
    progress += 1;
    progressFill.style.width = progress + "%";
    percentageText.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loadingScreen.style.display = "none";
        mainContent.classList.remove("hidden");
        mainContent.style.opacity = 1;
      }, 300);
    }
  }, 30);
});
