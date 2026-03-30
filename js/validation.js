import { showToast } from "./script.js";

// Form validation utility functions
export const validation = {
  // Validate email format
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate password strength
  isValidPassword: (password) => {
    return password.length >= 8;
  },

  // Show error message
  showError: (input, message) => {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector(".error-message");
    errorDisplay.textContent = message;
    input.classList.add("error");
  },

  // Clear error message
  clearError: (input) => {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector(".error-message");
    errorDisplay.textContent = "";
    input.classList.remove("error");
  },

  // Validate form inputs
  validateForm: (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll("input, select, textarea");

    inputs.forEach((input) => {
      validation.clearError(input);

      if (input.hasAttribute("required") && !input.value.trim()) {
        validation.showError(input, "This field is required");
        isValid = false;
      }

      if (
        input.type === "email" &&
        input.value &&
        !validation.isValidEmail(input.value)
      ) {
        validation.showError(input, "Please enter a valid email");
        isValid = false;
      }

      if (
        input.type === "password" &&
        input.value &&
        !validation.isValidPassword(input.value)
      ) {
        validation.showError(input, "Password must be at least 8 characters");
        isValid = false;
      }

      if (input.id === "signup-confirm-password") {
        const password = document.getElementById("signup-password").value;
        if (input.value !== password) {
          validation.showError(input, "Passwords do not match");
          isValid = false;
        }
      }
    });

    return isValid;
  },
};

// Initialize form validation
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (validation.validateForm(form)) {
        showToast("Form submitted successfully!");
        form.reset();
      }
    });
  });
});
