(() => {
  const widget = document.querySelector(".chatbot");
  if (!widget) {
    return;
  }

  const toggle = widget.querySelector(".chatbot-toggle");
  const panel = widget.querySelector(".chatbot-panel");
  const closeBtn = widget.querySelector(".chatbot-close");
  const messagesEl = widget.querySelector(".chatbot-messages");
  const form = widget.querySelector(".chatbot-form");
  const input = widget.querySelector(".chatbot-input");
  const quickButtons = widget.querySelectorAll("[data-quick]");

  const faqs = [
    {
      keys: ["donate", "donation", "upi", "qr", "sponsor", "sponsorship"],
      response:
        "You can donate via UPI (ashreyafoundation@upi), QR scan, or sponsor a child. Visit the Donate page for options.",
    },
    {
      keys: ["volunteer", "volunteering", "join", "help", "mentor"],
      response:
        "We would love your help. Share your skills and availability on the Volunteer page and we will reach out within 24 hours.",
    },
    {
      keys: ["contact", "phone", "email", "address", "location"],
      response:
        "You can reach us at +91 98765 43210 or hello@ashwamedhaashreya.org. Our center is in Koramangala, Bengaluru.",
    },
    {
      keys: ["program", "services", "support", "shelter", "child", "disability"],
      response:
        "Our programs include child welfare, disability support, shelter services, education assistance, food distribution, and healthcare support.",
    },
    {
      keys: ["education", "school", "training", "skills"],
      response:
        "We support school enrollment, tutoring, and skill training for children and adults to build independence.",
    },
    {
      keys: ["health", "medical", "camp", "wellness"],
      response:
        "We host mobile medical camps, health screenings, and mental wellness support across communities.",
    },
  ];

  const addMessage = (text, type) => {
    if (!messagesEl) {
      return;
    }
    const bubble = document.createElement("div");
    bubble.className = `chatbot-message ${type}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const greetOnce = () => {
    if (messagesEl && messagesEl.childElementCount === 0) {
      addMessage(
        "Hi! I am Ashreya Assist. Ask me about donations, volunteering, or programs.",
        "bot"
      );
    }
  };

  const openPanel = () => {
    panel?.classList.add("is-open");
    panel?.setAttribute("aria-hidden", "false");
    toggle?.setAttribute("aria-expanded", "true");
    greetOnce();
    if (input) {
      input.focus();
    }
  };

  const closePanel = () => {
    panel?.classList.remove("is-open");
    panel?.setAttribute("aria-hidden", "true");
    toggle?.setAttribute("aria-expanded", "false");
  };

  toggle?.addEventListener("click", () => {
    if (panel?.classList.contains("is-open")) {
      closePanel();
    } else {
      openPanel();
    }
  });

  closeBtn?.addEventListener("click", closePanel);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel?.classList.contains("is-open")) {
      closePanel();
    }
  });

  const getResponse = (message) => {
    const lower = message.toLowerCase();
    const match = faqs.find((item) => item.keys.some((key) => lower.includes(key)));
    if (match) {
      return match.response;
    }
    return "Thanks for reaching out. Please share your phone or email, and our team will contact you soon.";
  };

  const handleUserMessage = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    addMessage(trimmed, "user");

    window.setTimeout(() => {
      addMessage(getResponse(trimmed), "bot");
    }, 500);
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!input) {
      return;
    }
    handleUserMessage(input.value);
    input.value = "";
  });

  quickButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.dataset.quick || button.textContent || "";
      handleUserMessage(message);
    });
  });
})();
