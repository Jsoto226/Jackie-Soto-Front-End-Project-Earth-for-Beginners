// ==================================
// SHARED THEME CONTROLS
// ==================================

// Access the root HTML element
const root = document.documentElement;

// Connect the three theem buttons
const lightButton = document.getElementById("light-mode");
const darkButton = document.getElementById("dark-mode");
const zorpButton = document.getElementById("zorp-mode");

// Apply the selected theme to the website
function applyTheme(theme) {
  // Activate the corresponding CSS color palette
  root.setAttribute("data-theme", theme);

  //   Save the user's preferred theme in the browser
  localStorage.setItem("theme", theme);

  // Update the active button for accessibility
  lightButton.setAttribute("aria-pressed", theme === "light");
  darkButton.setAttribute("aria-pressed", theme === "dark");
  zorpButton.setAttribute("aria-pressed", theme === "zorp");
}

// Activate light mode
lightButton.addEventListener("click", () => {
  applyTheme("light");
});
// Activate dark mode
darkButton.addEventListener("click", () => {
  applyTheme("dark");
});
// Activate zorp mode
zorpButton.addEventListener("click", () => {
  applyTheme("zorp");
});

// Retrieve the user's saved theme or default to dark mode
const savedTheme = localStorage.getItem("theme") || "dark";

// Apply the preferred theme when the page loads
applyTheme(savedTheme);