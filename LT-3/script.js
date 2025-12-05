let isDarkMode = false; // store current mode

const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  isDarkMode = !isDarkMode;

  document.body.classList.toggle("dark-mode", isDarkMode);

  // toggle button text
  if (isDarkMode) {
    toggleBtn.textContent = "Switch to Light Mode";
  } else {
    toggleBtn.textContent = "Switch to Dark Mode";
  }
});
