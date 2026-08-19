(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky navbar blur on scroll ---------- */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 12) navbar.classList.add("is-scrolled");
    else navbar.classList.remove("is-scrolled");
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primary-nav");

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  function toggleMenu() {
    var isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  }
  toggle.addEventListener("click", toggleMenu);
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Terminal typing animation ---------- */
  var terminalText = document.getElementById("terminalText");
  var terminalCursor = document.getElementById("terminalCursor");

  var lines = [
    { prompt: "$ whoami", output: "Anusha Pilli — Full-Stack Developer (in progress)" },
    { prompt: "$ stack --list", output: "Python · Java · C · React · Node.js · MySQL" },
    { prompt: "$ status", output: "Open to internship opportunities" }
  ];

  function renderStatic() {
    var out = "";
    lines.forEach(function (l) {
      out += l.prompt + "\n" + l.output + "\n\n";
    });
    terminalText.textContent = out.trim();
  }

  function typeTerminal() {
    var full = "";
    lines.forEach(function (l) {
      full += l.prompt + "\n" + l.output + "\n\n";
    });
    full = full.trim();

    var i = 0;
    var speed = 18;

    function step() {
      if (i <= full.length) {
        terminalText.textContent = full.slice(0, i);
        i++;
        setTimeout(step, speed);
      } else if (terminalCursor) {
        terminalCursor.style.opacity = "1";
      }
    }
    step();
  }

  if (terminalText) {
    if (reduceMotion) {
      renderStatic();
    } else {
      var terminalStarted = false;
      var termObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !terminalStarted) {
              terminalStarted = true;
              typeTerminal();
              termObserver.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      termObserver.observe(document.querySelector(".terminal"));
    }
  }

  /* ---------- Download Resume placeholder ---------- */
  var downloadBtn = document.getElementById("downloadResumeBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function (e) {
      e.preventDefault();
      downloadBtn.textContent = "Resume coming soon";
      setTimeout(function () {
        downloadBtn.textContent = "Download Resume";
      }, 2200);
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");

  function setError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + "Error");
    var wrapper = field.closest(".field");
    if (message) {
      wrapper.classList.add("has-error");
      errorEl.textContent = message;
    } else {
      wrapper.classList.remove("has-error");
      errorEl.textContent = "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var message = document.getElementById("message").value.trim();
      var valid = true;

      if (!name) {
        setError("name", "Please enter your name.");
        valid = false;
      } else {
        setError("name", "");
      }

      if (!email) {
        setError("email", "Please enter your email.");
        valid = false;
      } else if (!isValidEmail(email)) {
        setError("email", "Please enter a valid email address.");
        valid = false;
      } else {
        setError("email", "");
      }

      if (!message) {
        setError("message", "Please enter a message.");
        valid = false;
      } else {
        setError("message", "");
      }

      if (!valid) {
        formNote.textContent = "";
        return;
      }

      var subject = encodeURIComponent("Portfolio contact from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
      var mailto = "mailto:meet.anushapilli@gmail.com?subject=" + subject + "&body=" + body;

      window.location.href = mailto;
      formNote.textContent = "Opening your email client to send this message…";
    });
  }
})();