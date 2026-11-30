(() => {
  // Mobile navigation: querySelector + addEventListener DOM interaction.
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#site-navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "Close menu" : "Menu";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "Menu";
      });
    });
  }

  // Contact form validation: errors are shown in the page, never in alert().
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const fields = [
    {
      id: "name",
      label: "Name",
      validate: value => value.trim().length > 0,
      message: "Please enter your name."
    },
    {
      id: "email",
      label: "Email address",
      validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: "Please enter a valid email address."
    },
    {
      id: "message",
      label: "Message",
      validate: value => value.trim().length >= 10,
      message: "Please enter a message that is at least 10 characters long."
    }
  ];

  const summary = document.querySelector("#form-errors");
  const errorList = document.querySelector("#error-list");
  const status = document.querySelector("#form-status");

  function clearError(field) {
    const input = document.querySelector(`#${field.id}`);
    const error = document.querySelector(`#${field.id}-error`);
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  }

  function validateField(field) {
    const input = document.querySelector(`#${field.id}`);
    const error = document.querySelector(`#${field.id}-error`);
    const valid = field.validate(input.value);

    if (valid) {
      clearError(field);
    } else {
      input.setAttribute("aria-invalid", "true");
      error.textContent = field.message;
    }
    return valid;
  }

  function updateErrorSummary(invalidFields) {
    errorList.replaceChildren();
    invalidFields.forEach(field => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${field.id}`;
      link.textContent = `${field.label}: ${field.message}`;
      item.append(link);
      errorList.append(item);
    });
    summary.hidden = invalidFields.length === 0;
  }

  fields.forEach(field => {
    const input = document.querySelector(`#${field.id}`);
    input.addEventListener("input", () => {
      if (input.hasAttribute("aria-invalid")) validateField(field);
      if (!summary.hidden) {
        const remainingErrors = fields.filter(item => !item.validate(document.querySelector(`#${item.id}`).value));
        updateErrorSummary(remainingErrors);
      }
      status.textContent = "";
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";

    const invalidFields = fields.filter(field => !validateField(field));
    updateErrorSummary(invalidFields);
    if (invalidFields.length > 0) {
      summary.focus();
      return;
    }

    status.textContent = "Your entries are valid. This demo does not send or store the message.";
  });
})();
