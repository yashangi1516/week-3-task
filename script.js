/* WANDERLY | Plain JavaScript interactions */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation: toggle menu and keep accessibility state in sync.
  const menuButton = document.getElementById("menuButton");
  const mainNav = document.getElementById("mainNav");

  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // 2. Destination filters: show only cards matching the selected category.
  const filterButtons = document.querySelectorAll(".filter-button");
  const destinationCards = document.querySelectorAll(".destination-card");
  const resultsCount = document.getElementById("resultsCount");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      destinationCards.forEach((card) => {
        const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      resultsCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "destination" : "destinations"}`;
    });
  });

  // 3. Favorite buttons: toggle saved state and update the live summary.
  const favoriteButtons = document.querySelectorAll(".favorite-button");
  const favoritesSummary = document.getElementById("favoritesSummary");

  function updateFavorites() {
    const savedCount = document.querySelectorAll('.favorite-button[aria-pressed="true"]').length;
    favoritesSummary.textContent = `You have ${savedCount} saved ${savedCount === 1 ? "destination" : "destinations"}.`;
  }

  favoriteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isSaved = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!isSaved));
      button.textContent = isSaved ? "♡" : "♥";
      button.setAttribute("aria-label", `${isSaved ? "Add" : "Remove"} ${button.closest(".destination-card").querySelector("h3").textContent} ${isSaved ? "to" : "from"} favorites`);
      updateFavorites();
    });
  });

  // 4. Contact form: client-side validation with a clear success message.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const nameInput = document.getElementById("visitorName");
  const emailInput = document.getElementById("visitorEmail");
  const messageInput = document.getElementById("visitorMessage");

  const fields = [
    { input: nameInput, error: document.getElementById("nameError"), message: "Please enter at least 2 characters.", valid: value => value.trim().length >= 2 },
    { input: emailInput, error: document.getElementById("emailError"), message: "Please enter a valid email address.", valid: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) },
    { input: messageInput, error: document.getElementById("messageError"), message: "Please enter at least 10 characters.", valid: value => value.trim().length >= 10 }
  ];

  function validateField(field) {
    const isValid = field.valid(field.input.value);
    field.error.textContent = isValid ? "" : field.message;
    field.input.closest(".form-row").classList.toggle("invalid", !isValid);
    field.input.setAttribute("aria-invalid", String(!isValid));
    return isValid;
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => validateField(field));
    field.input.addEventListener("blur", () => validateField(field));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formIsValid = fields.map(validateField).every(Boolean);

    if (!formIsValid) {
      formStatus.textContent = "Please correct the highlighted fields.";
      const firstInvalid = fields.find(field => !field.valid(field.input.value));
      firstInvalid.input.focus();
      return;
    }

    const visitorName = nameInput.value.trim();
    formStatus.textContent = `Thank you, ${visitorName}! Your enquiry has been checked successfully.`;
    contactForm.reset();
    fields.forEach((field) => {
      field.error.textContent = "";
      field.input.closest(".form-row").classList.remove("invalid");
      field.input.setAttribute("aria-invalid", "false");
    });
  });

  // 5. Reveal sections as they enter the viewport (with a fallback).
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // 6. Keep the footer year current.
  document.getElementById("currentYear").textContent = new Date().getFullYear();
});
