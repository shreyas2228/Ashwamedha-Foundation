(() => {
  const forms = document.querySelectorAll("form[data-form]");
  if (!forms.length) {
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (field) => {
    const value = field.value.trim();
    const error = field.parentElement?.querySelector(".field-error");
    let message = "";

    if (field.hasAttribute("required") && !value) {
      message = "This field is required.";
    } else if (field.type === "email" && value && !emailPattern.test(value)) {
      message = "Enter a valid email address.";
    } else if (field.name === "phone" && value && value.replace(/\D/g, "").length < 10) {
      message = "Enter a valid phone number.";
    }

    if (error) {
      error.textContent = message;
    }

    field.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };

  const serializeForm = (form) => {
    const data = {};
    new FormData(form).forEach((value, key) => {
      data[key] = value;
    });
    return data;
  };

  forms.forEach((form) => {
    const fields = form.querySelectorAll("input, textarea, select");
    const status = form.querySelector(".form-status");

    fields.forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      let isValid = true;
      fields.forEach((field) => {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (!isValid) {
        if (status) {
          status.textContent = "Please fix the highlighted fields.";
        }
        return;
      }

      if (status) {
        status.textContent = "Sending your message...";
      }

      form.classList.add("is-sending");

      try {
        const serviceId = form.dataset.emailService;
        const templateId = form.dataset.emailTemplate;
        const publicKey = form.dataset.emailKey;
        const payload = serializeForm(form);

        if (window.emailjs && serviceId && templateId && publicKey) {
          window.emailjs.init(publicKey);
          await window.emailjs.send(serviceId, templateId, payload);
        }

        if (status) {
          status.textContent = "Thank you. We will reach out within 24 hours.";
        }
        form.reset();
      } catch (error) {
        if (status) {
          status.textContent = "Something went wrong. Please try again.";
        }
      } finally {
        form.classList.remove("is-sending");
      }
    });
  });
})();
