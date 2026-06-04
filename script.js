(function () {
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const toggleTheme = document.getElementById("toggleTheme");

  if (toggleTheme) {
    toggleTheme.addEventListener("click", () => {
      const isDeep = document.body.classList.toggle("theme-deep");
      document.body.classList.toggle("theme-pastel", !isDeep);
      toggleTheme.setAttribute("aria-pressed", String(isDeep));

      if (isDeep) {
        toggleTheme.textContent = "Light";
      } else {
        toggleTheme.textContent = "Theme";
      }
    });
  }

  const togglePreview = document.getElementById("togglePreview");
  const beforeView = document.getElementById("beforeView");
  const afterView = document.getElementById("afterView");

  if (togglePreview && beforeView && afterView) {
    togglePreview.addEventListener("click", () => {
      const afterVisible = !afterView.hidden;

      afterView.hidden = afterVisible;
      beforeView.hidden = !afterVisible;

      togglePreview.setAttribute("aria-pressed", String(!afterVisible));
      togglePreview.textContent = afterVisible ? "Switch view" : "Show basic view";
    });
  }

  const modal = document.getElementById("modal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const closeModalBtn = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  function openModal(title, body) {
    if (!modal || !modalBackdrop || !modalTitle || !modalBody) return;

    modalTitle.textContent = title || "Details";
    modalBody.textContent = body || "No description available.";

    modal.hidden = false;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    if (!modal || !modalBackdrop) return;

    modal.hidden = true;
    modalBackdrop.hidden = true;
  }

  document.querySelectorAll("[data-modal-title]").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.modalTitle, button.dataset.modalBody);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  const form = document.getElementById("form");

  if (!form) return;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");

  const nameErr = document.getElementById("nameErr");
  const emailErr = document.getElementById("emailErr");
  const msgErr = document.getElementById("msgErr");
  const formStatus = document.getElementById("formStatus");

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
  }

  function setError(element, message) {
    if (element) element.textContent = message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    setError(nameErr, "");
    setError(emailErr, "");
    setError(msgErr, "");

    if (formStatus) formStatus.textContent = "";

    let valid = true;

    if (!name.value || name.value.trim().length < 2) {
      setError(nameErr, "Please enter your name with at least 2 characters.");
      valid = false;
    }

    if (!validEmail(email.value)) {
      setError(emailErr, "Please enter a valid email address.");
      valid = false;
    }

    if (!msg.value || msg.value.trim().length < 25) {
      setError(msgErr, "Please write a message of at least 25 characters.");
      valid = false;
    }

    if (!valid) return;

    if (formStatus) {
      formStatus.textContent = "Validated successfully. This form is for coursework demonstration only.";
    }

    form.reset();
  });
})();