// dashboard.js — fully localStorage-based, no API calls
document.addEventListener("DOMContentLoaded", () => {

  // ── Auth guard ───────────────────────────────────────────
  const userData = localStorage.getItem("currentUser");
  if (!userData) { window.location.href = "login.html"; return; }
  const user = JSON.parse(userData);

  // ── Greeting ─────────────────────────────────────────────
  const greetingEl = document.getElementById("user-greeting");
  if (greetingEl) greetingEl.textContent = `Hello, ${user.name}`;

  // ── Visit counter ─────────────────────────────────────────
  const visits = parseInt(localStorage.getItem("dashboardVisits") || "0") + 1;
  localStorage.setItem("dashboardVisits", visits);

  // ── Sidebar panel navigation ──────────────────────────────
  const menuItems = document.querySelectorAll(".menu li");
  const panels    = document.querySelectorAll(".panel");
  const pageTitle = document.querySelector(".page-title");

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      const targetId = item.getAttribute("data-panel");

      menuItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      panels.forEach((p) => p.classList.remove("active"));
      const target = document.getElementById(targetId);
      if (target) target.classList.add("active");

      if (pageTitle) pageTitle.textContent = item.querySelector("span").textContent;

      // Close sidebar on mobile
      if (window.innerWidth <= 768) closeSidebar();
    });
  });

  // ── Mobile sidebar toggle ─────────────────────────────────
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const sidebar       = document.getElementById("sidebar");
  const overlay       = document.getElementById("sidebar-overlay");

  function openSidebar()  {
    sidebar.classList.add("open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (sidebarToggle) sidebarToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.contains("open") ? closeSidebar() : openSidebar();
  });
  if (overlay) overlay.addEventListener("click", closeSidebar);

  // ── Logout ────────────────────────────────────────────────
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  }

  // ── Dark mode toggle (dashboard uses a <button> not a div) ─
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    // Set initial icon based on current state
    const icon = themeBtn.querySelector("i");
    if (document.body.classList.contains("dark-mode") && icon) {
      icon.className = "fa-solid fa-sun";
    }
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
      document.cookie = `darkMode=${isDark}; path=/; max-age=31536000`;
      localStorage.setItem("darkMode", isDark);
      // Sync settings toggle if visible
      const settingsDarkTog = document.getElementById("settings-dark-toggle");
      if (settingsDarkTog) settingsDarkTog.checked = isDark;
    });
  }

  // ── Load stats ────────────────────────────────────────────
  const allUsers    = JSON.parse(localStorage.getItem("ff_users") || "[]");
  const allBookings = JSON.parse(localStorage.getItem("ff_bookings") || "[]");

  const el = (id) => document.getElementById(id);
  if (el("stat-members"))  el("stat-members").textContent  = allUsers.length;
  if (el("stat-bookings")) el("stat-bookings").textContent = allBookings.length;
  if (el("stat-visits"))   el("stat-visits").textContent   = visits;

  // ── Class name map ────────────────────────────────────────
  const classNames = {
    chest: "Chest & Abs", arm: "Arm Workout",
    leg: "Leg Day", shoulder: "Shoulder & Back",
  };

  // ── Recent bookings table (Overview panel) ────────────────
  const activitiesBody = document.getElementById("activities-body");
  if (activitiesBody && allBookings.length > 0) {
    activitiesBody.innerHTML = "";
    allBookings.slice(-8).reverse().forEach((b) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${classNames[b.class] || b.class}</td>
        <td>${b.name}</td>
        <td>${b.date}</td>
        <td><span class="badge badge--green">Confirmed</span></td>
      `;
      activitiesBody.appendChild(tr);
    });
  }

  // ── My Bookings panel ─────────────────────────────────────
  const myBookingsBody = document.getElementById("my-bookings-body");
  if (myBookingsBody && allBookings.length > 0) {
    myBookingsBody.innerHTML = "";
    allBookings.slice().reverse().forEach((b, idx) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${classNames[b.class] || b.class}</td>
        <td>${b.name}</td>
        <td>${b.email}</td>
        <td>${b.date}</td>
        <td><button class="cancel-btn" data-id="${b.id}">Cancel</button></td>
      `;
      myBookingsBody.appendChild(tr);
    });

    // Cancel booking
    myBookingsBody.addEventListener("click", (e) => {
      if (!e.target.classList.contains("cancel-btn")) return;
      const id = e.target.getAttribute("data-id");
      const updated = allBookings.filter((b) => b.id !== id);
      localStorage.setItem("ff_bookings", JSON.stringify(updated));
      location.reload();
    });
  }

  // ── Account info (Settings panel) ────────────────────────
  if (el("info-name"))     el("info-name").textContent     = user.name;
  if (el("info-email"))    el("info-email").textContent    = user.email;
  if (el("info-joined"))   el("info-joined").textContent   = user.lastLogin
    ? new Date(user.lastLogin).toLocaleDateString() : "—";
  if (el("info-bookings")) el("info-bookings").textContent = allBookings.length;

  // ── Settings form ─────────────────────────────────────────
  const settingsForm     = document.getElementById("settings-form");
  const settingsName     = document.getElementById("settings-name");
  const settingsEmail    = document.getElementById("settings-email");
  const settingsPassword = document.getElementById("settings-password");
  const settingsDarkTog  = document.getElementById("settings-dark-toggle");

  if (settingsName)  settingsName.value  = user.name  || "";
  if (settingsEmail) settingsEmail.value = user.email || "";
  if (settingsDarkTog) {
    settingsDarkTog.checked = document.body.classList.contains("dark-mode");
    settingsDarkTog.addEventListener("change", () => {
      if (themeBtn) themeBtn.click();
    });
  }

  if (settingsForm) {
    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const updatedName  = settingsName.value.trim()  || user.name;
      const updatedEmail = settingsEmail.value.trim() || user.email;
      const newPassword  = settingsPassword ? settingsPassword.value : "";

      const updated = { ...user, name: updatedName, email: updatedEmail };
      localStorage.setItem("currentUser", JSON.stringify(updated));

      const users = JSON.parse(localStorage.getItem("ff_users") || "[]");
      const idx   = users.findIndex((u) => u.id === user.id);
      if (idx !== -1) {
        users[idx].name  = updatedName;
        users[idx].email = updatedEmail;
        if (newPassword && newPassword.length >= 6) users[idx].password = newPassword;
        localStorage.setItem("ff_users", JSON.stringify(users));
      }

      if (greetingEl) greetingEl.textContent = `Hello, ${updatedName}`;
      if (el("info-name"))  el("info-name").textContent  = updatedName;
      if (el("info-email")) el("info-email").textContent = updatedEmail;
      if (settingsPassword) settingsPassword.value = "";

      showDashToast("Settings saved successfully!");
    });
  }

  // ── Toast ─────────────────────────────────────────────────
  function showDashToast(msg) {
    let toast = document.getElementById("dash-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "dash-toast";
      Object.assign(toast.style, {
        position: "fixed", bottom: "2rem", right: "2rem",
        background: "#ff9c6a", color: "#fff",
        padding: "0.8rem 1.6rem", borderRadius: "8px",
        fontFamily: "Poppins, sans-serif", fontSize: "0.95rem",
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        zIndex: "9999", display: "none",
      });
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.display = "block";
    setTimeout(() => { toast.style.display = "none"; }, 3000);
  }
});
