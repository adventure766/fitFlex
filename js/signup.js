// signup.js — localStorage-first, API optional
document.addEventListener("DOMContentLoaded", () => {
  const signupForm    = document.getElementById("signupForm");
  const signupSubmit  = document.getElementById("signupSubmit");

  if (!signupForm) return;

  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Clear errors
    ["nameError","emailError","passwordError","confirmPasswordError"]
      .forEach((id) => { document.getElementById(id).textContent = ""; });

    const name            = document.getElementById("signupName").value.trim();
    const email           = document.getElementById("signupEmail").value.trim();
    const password        = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("signupConfirmPassword").value;

    let valid = true;
    if (!name) {
      document.getElementById("nameError").textContent = "Name is required.";
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("emailError").textContent = "Valid email is required.";
      valid = false;
    }
    if (!password || password.length < 6) {
      document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
      valid = false;
    }
    if (password !== confirmPassword) {
      document.getElementById("confirmPasswordError").textContent = "Passwords do not match.";
      valid = false;
    }
    if (!valid) return;

    // Check duplicate email in localStorage
    const existingUsers = JSON.parse(localStorage.getItem("ff_users") || "[]");
    if (existingUsers.find((u) => u.email === email)) {
      document.getElementById("emailError").textContent = "An account with this email already exists.";
      return;
    }

    signupSubmit.disabled = true;
    signupSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';

    const newUser = {
      id:       Date.now().toString(36),
      name,
      email,
      password,
    };

    // Save to localStorage immediately (works offline)
    existingUsers.push(newUser);
    localStorage.setItem("ff_users", JSON.stringify(existingUsers));

    // Also try to sync to API (optional)
    try {
      await fetch("http://localhost:3000/users", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(newUser),
      });
    } catch {
      // API offline — localStorage save is enough
    }

    localStorage.setItem("currentUser", JSON.stringify({
      id:        newUser.id,
      name:      newUser.name,
      email:     newUser.email,
      isNewUser: true,
    }));

    const count = parseInt(localStorage.getItem("totalSignups") || "0");
    localStorage.setItem("totalSignups", count + 1);

    window.location.href = "dashboard.html";
  });
});
