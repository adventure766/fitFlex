// login.js — localStorage-first, API optional
document.addEventListener("DOMContentLoaded", () => {
  const loginForm     = document.getElementById("loginForm");
  const loginEmail    = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const loginError    = document.getElementById("loginError");
  const loginSubmit   = document.getElementById("loginSubmit");

  if (!loginForm) return;

  // Pre-fill remembered email
  const remembered = localStorage.getItem("rememberedEmail");
  if (remembered) loginEmail.value = remembered;

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    loginSubmit.disabled = true;
    loginSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';

    const email    = loginEmail.value.trim();
    const password = loginPassword.value;

    try {
      // Try API first
      const res = await fetch(
        `http://localhost:3000/users?email=${encodeURIComponent(email)}`
      );
      if (!res.ok) throw new Error("api_error");
      const users = await res.json();
      if (!users.length) throw new Error("No account found with this email.");
      const user = users[0];
      if (user.password !== password) throw new Error("Incorrect password.");
      saveAndRedirect(user);

    } catch (err) {
      if (err.message === "api_error" || err.name === "TypeError") {
        // API offline — fall back to localStorage
        loginLocalStorage(email, password);
      } else {
        loginError.textContent = err.message;
        loginSubmit.disabled = false;
        loginSubmit.textContent = "Sign In";
      }
    }
  });

  function loginLocalStorage(email, password) {
    const users = JSON.parse(localStorage.getItem("ff_users") || "[]");
    const user  = users.find((u) => u.email === email);

    if (!user) {
      loginError.textContent = "No account found with this email.";
    } else if (user.password !== password) {
      loginError.textContent = "Incorrect password.";
    } else {
      saveAndRedirect(user);
      return;
    }
    loginSubmit.disabled = false;
    loginSubmit.textContent = "Sign In";
  }

  function saveAndRedirect(user) {
    localStorage.setItem("currentUser", JSON.stringify({
      id:        user.id,
      name:      user.name,
      email:     user.email,
      lastLogin: new Date().toISOString(),
    }));
    localStorage.setItem("rememberedEmail", user.email);
    window.location.href = "dashboard.html";
  }
});
