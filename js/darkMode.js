// darkMode.js — works on all pages
function initDarkMode() {
  // Restore saved preference (check localStorage first, then cookie)
  const savedLS = localStorage.getItem("darkMode");
  const savedCookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("darkMode="));

  const isDark = savedLS === "true" ||
    (!savedLS && savedCookie && savedCookie.split("=")[1] === "true");

  if (isDark) document.body.classList.add("dark-mode");

  const themeToggle = document.querySelector("#theme-toggle");
  if (!themeToggle) return;

  // Set initial icon state
  updateIcon(themeToggle, isDark);

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const nowDark = document.body.classList.contains("dark-mode");

    updateIcon(themeToggle, nowDark);
    localStorage.setItem("darkMode", nowDark);
    document.cookie = `darkMode=${nowDark}; path=/; max-age=31536000`;
  });
}

function updateIcon(toggle, isDark) {
  // Case 1: dashboard — <button id="theme-toggle"><i class="fa-solid fa-moon"></i></button>
  const icon = toggle.querySelector("i");
  if (icon) {
    icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    return;
  }
  // Case 2: main site — <div id="theme-toggle" class="fas fa-moon"></div>
  if (isDark) {
    toggle.classList.remove("fa-moon");
    toggle.classList.add("fa-sun");
  } else {
    toggle.classList.remove("fa-sun");
    toggle.classList.add("fa-moon");
  }
}

document.addEventListener("DOMContentLoaded", initDarkMode);
