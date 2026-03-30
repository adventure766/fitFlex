// modals.js — only the booking modal exists in index.html
// login/signup buttons navigate to their own pages (no modal needed)

export const modals = {
  init() {
    const bookingBtns = document.querySelectorAll(".book-btn");
    const modalContainer = document.getElementById("modal-container");
    const closeButtons = document.querySelectorAll(".close-modal");

    if (!modalContainer) return;

    bookingBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.openModal("booking-modal");
      });
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener("click", () => this.closeModal());
    });

    modalContainer.addEventListener("click", (e) => {
      if (e.target === modalContainer) this.closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeModal();
    });
  },

  openModal(modalId) {
    const modalContainer = document.getElementById("modal-container");
    const modal = document.getElementById(modalId);
    if (!modal || !modalContainer) return;
    modalContainer.style.display = "block";
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  },

  closeModal() {
    const modalContainer = document.getElementById("modal-container");
    if (!modalContainer) return;
    modalContainer.style.display = "none";
    document.querySelectorAll(".modal").forEach((m) => (m.style.display = "none"));
    document.body.style.overflow = "";
  },
};

document.addEventListener("DOMContentLoaded", () => modals.init());
