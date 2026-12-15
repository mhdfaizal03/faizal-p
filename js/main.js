(function () {
  "use strict";

  const PROJECTS = {
    "hey-style": {
      title: "01. Hey Style",
      category: "Salon & Service Management Application",
      description:
        "A salon management ecosystem with customer and administrative applications, staff and owner role-based authentication, service management, and operational workflows.",
      technologies: ["Flutter", "Node.js", "MongoDB", "REST APIs"],
      note: "Development work & architectural ecosystem focused on multi-role workflows and service operations."
    },
    "behold-aspire": {
      title: "02. Behold Aspire",
      category: "Student Career & Psychology Platform",
      description:
        "A platform designed to connect students with career guidance, aptitude assessment, and psychological counselling services.",
      technologies: ["Flutter", "Node.js", "Express.js", "MongoDB"],
      note: "Built to structure student-facing assessment flows and counselling service connectivity."
    },
    "findyourspec": {
      title: "03. FindYourSpec",
      category: "Technology Intelligence Platform",
      description:
        "A smartphone intelligence platform that helps users explore detailed device specifications, compare smartphones, discover new launches, and understand market information.",
      technologies: ["Flutter", "REST APIs", "Database Integration"],
      note: "Focused on structured specification comparison, API-driven device data, and responsive mobile presentation."
    },
    "deen-companion": {
      title: "04. Deen Companion",
      category: "Digital Community Platform",
      description:
        "A role-based digital platform designed to connect users, educators, and administrators through structured services and features.",
      technologies: ["Flutter", "REST APIs", "Authentication", "Backend Integration"],
      note: "Designed around role-based access and structured community service workflows."
    },
    "quickserve": {
      title: "05. QuickServe",
      category: "QR-Based Restaurant Ordering",
      description:
        "A digital restaurant ordering concept that simplifies customer ordering through QR-based menus and restaurant management features.",
      technologies: ["Flutter", "Firebase", "Firestore"],
      note: "Application concept exploring QR-driven menu discovery and real-time Firestore order workflows."
    },
    "trailmates": {
      title: "06. TrailMates",
      category: "Travel & Community",
      description:
        "A community-focused travel concept for discovering routes, planning trips, and connecting with people who share travel interests.",
      technologies: ["Flutter", "Firebase", "BLoC"],
      note: "Application concept utilizing BLoC state management and Firebase for route discovery and trip planning."
    }
  };

  function initMobileNavAutoClose() {
    const navbarCollapse = document.getElementById("navbarContent");
    if (!navbarCollapse || typeof bootstrap === "undefined") return;

    const navLinks = navbarCollapse.querySelectorAll(".nav-link, .btn");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
          bsCollapse.hide();
        }
      });
    });
  }

  function initSkillFilter() {
    const filterButtons = document.querySelectorAll("[data-skill-filter]");
    const skillItems = document.querySelectorAll(".skill-category-item");
    if (!filterButtons.length || !skillItems.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-skill-filter");

        filterButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        skillItems.forEach((item) => {
          const category = item.getAttribute("data-category");
          const shouldShow = selected === "all" || category === selected;
          item.classList.toggle("d-none", !shouldShow);
        });
      });
    });
  }

  function initProjectModal() {
    const modalEl = document.getElementById("projectModal");
    if (!modalEl) return;

    const titleEl = document.getElementById("projectModalTitle");
    const categoryEl = document.getElementById("projectModalCategory");
    const descEl = document.getElementById("projectModalDesc");
    const techEl = document.getElementById("projectModalTech");
    const noteEl = document.getElementById("projectModalNote");

    modalEl.addEventListener("show.bs.modal", (event) => {
      const trigger = event.relatedTarget;
      const projectId = trigger ? trigger.getAttribute("data-project") : null;
      const project = projectId ? PROJECTS[projectId] : null;
      if (!project) return;

      titleEl.textContent = project.title;
      categoryEl.textContent = project.category;
      descEl.textContent = project.description;
      noteEl.textContent = project.note;

      techEl.innerHTML = "";
      project.technologies.forEach((tech) => {
        const badge = document.createElement("span");
        badge.textContent = tech;
        techEl.appendChild(badge);
      });
    });
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal-up");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function showFormStatus(container, type, message) {
    const alertClass =
      type === "success"
        ? "alert-success"
        : type === "warning"
        ? "alert-warning"
        : "alert-danger";

    container.className = `alert ${alertClass} mt-3 mb-0`;
    container.textContent = message;
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const statusBox = document.getElementById("contactFormStatus");
    const submitBtn = document.getElementById("contactSubmitBtn");
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const config = window.PORTFOLIO_CONFIG || {
      contactEmail: "mhdfaizalofficial@gmail.com",
      contactEndpoint: ""
    };

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(config.contactEmail);
          copyEmailBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Copied!';
          setTimeout(() => {
            copyEmailBtn.innerHTML = '<i class="bi bi-clipboard me-1"></i>Copy Email Address';
          }, 2200);
        } catch (_err) {
          window.location.href = `mailto:${config.contactEmail}`;
        }
      });
    }

    if (!form || !statusBox || !submitBtn) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      form.classList.add("was-validated");

      if (!form.checkValidity()) {
        showFormStatus(statusBox, "danger", "Please fill out all required fields with a valid email address.");
        return;
      }

      const payload = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        subject: document.getElementById("contactSubject").value.trim(),
        message: document.getElementById("contactMessage").value.trim()
      };

      const endpoint = (config.contactEndpoint || "").trim();

      if (!endpoint) {
        const mailtoSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
        const mailtoBody = encodeURIComponent(
          `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
        );
        window.location.href = `mailto:${config.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
        showFormStatus(
          statusBox,
          "warning",
          `No backend endpoint is configured on this static site yet, so your default email client was opened to send directly to ${config.contactEmail}.`
        );
        return;
      }

      submitBtn.disabled = true;
      const originalHtml = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span><span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        form.reset();
        form.classList.remove("was-validated");
        showFormStatus(statusBox, "success", "Thank you! Your message has been sent successfully.");
      } catch (err) {
        showFormStatus(
          statusBox,
          "danger",
          `Unable to send via the configured endpoint right now. Please email ${config.contactEmail} directly.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNavAutoClose();
    initSkillFilter();
    initProjectModal();
    initScrollReveal();
    initContactForm();
  });
})();
