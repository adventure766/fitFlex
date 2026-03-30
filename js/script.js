// script.js — main page interactions (no ES module exports needed)

document.addEventListener("DOMContentLoaded", () => {

  // ── Mobile menu toggle ───────────────────────────────────
  const menuBars = document.querySelector("#menu-bars");
  const navbar   = document.querySelector(".navbar");

  if (menuBars && navbar) {
    menuBars.addEventListener("click", () => {
      menuBars.classList.toggle("fa-times");
      navbar.classList.toggle("active");
    });
    navbar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBars.classList.remove("fa-times");
        navbar.classList.remove("active");
      });
    });
  }

  // ── Search ───────────────────────────────────────────────
  const searchIcon   = document.querySelector("#search-form");
  const searchInput  = document.querySelector("#search-input");
  const searchResults = document.querySelector("#search-results");
  const formSearch   = document.querySelector(".form-search");

  if (searchIcon && formSearch) {
    searchIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      formSearch.classList.toggle("active");
      if (formSearch.classList.contains("active") && searchInput) searchInput.focus();
    });
  }

  const searchData = [
    "Chest & Abs Workout", "Arm Training", "Leg Day Workout",
    "Shoulder & Back Exercise", "Beginner Classes",
    "Intermediate Training", "Advanced Workout",
  ];

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", (e) => {
      const val = e.target.value.toLowerCase().trim();
      if (!val) { searchResults.style.display = "none"; return; }
      const filtered = searchData.filter((i) => i.toLowerCase().includes(val));
      searchResults.innerHTML = "";
      searchResults.style.display = filtered.length ? "block" : "none";
      filtered.forEach((result) => {
        const div = document.createElement("div");
        div.className = "search-result-item";
        div.textContent = result;
        div.addEventListener("click", () => {
          searchInput.value = result;
          searchResults.style.display = "none";
        });
        searchResults.appendChild(div);
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (formSearch && !formSearch.contains(e.target) && e.target !== searchIcon) {
      if (searchResults) searchResults.style.display = "none";
      if (formSearch) formSearch.classList.remove("active");
    }
    if (navbar && menuBars && !navbar.contains(e.target) && e.target !== menuBars) {
      navbar.classList.remove("active");
      menuBars.classList.remove("fa-times");
    }
  });

  // ── Active nav on scroll ─────────────────────────────────
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute("id");
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
    });
  });

  // ── Booking modal ────────────────────────────────────────
  const bookBtns      = document.querySelectorAll(".book-btn");
  const modalContainer = document.getElementById("modal-container");
  const bookingModal  = document.getElementById("booking-modal");
  const closeModalBtn = document.querySelector(".close-modal");
  const bookingForm   = document.getElementById("booking-form");

  function openModal() {
    if (!modalContainer || !bookingModal) return;
    modalContainer.style.display = "block";
    bookingModal.style.display   = "block";
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    if (!modalContainer || !bookingModal) return;
    modalContainer.style.display = "none";
    bookingModal.style.display   = "none";
    document.body.style.overflow = "";
  }

  bookBtns.forEach((btn) => btn.addEventListener("click", (e) => { e.preventDefault(); openModal(); }));
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalContainer) modalContainer.addEventListener("click", (e) => { if (e.target === modalContainer) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // Booking form — save to localStorage, no API needed
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name  = document.getElementById("booking-name").value.trim();
      const email = document.getElementById("booking-email").value.trim();
      const cls   = document.getElementById("booking-class").value;
      const date  = document.getElementById("booking-date").value;

      const errors = bookingForm.querySelectorAll(".error-message");
      errors.forEach((el) => (el.textContent = ""));
      let valid = true;

      if (!name)  { errors[0].textContent = "Name is required."; valid = false; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors[1].textContent = "Valid email is required."; valid = false;
      }
      if (!cls)  { errors[2].textContent = "Please select a class."; valid = false; }
      if (!date) { errors[3].textContent = "Please select a date."; valid = false; }
      if (!valid) return;

      // Save booking to localStorage
      const bookings = JSON.parse(localStorage.getItem("ff_bookings") || "[]");
      bookings.push({ id: Date.now().toString(36), name, email, class: cls, date, bookedAt: new Date().toISOString() });
      localStorage.setItem("ff_bookings", JSON.stringify(bookings));

      showToast("Class booked successfully!");
      bookingForm.reset();
      closeModal();
    });
  }

  // ── Contact form ─────────────────────────────────────────
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent! We'll get back to you soon.");
      contactForm.reset();
    });
  }
});

// ── Toast (global, no export needed) ────────────────────────
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => { toast.style.display = "none"; }, 3000);
}
