/* Northfield College — interactions: mobile menu, programme filter, reveal, form validation. */
(function () {
  "use strict";

  /* Mobile menu */
  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* Programme data (demo content) */
  var programmes = [
    { name: "Computer Science", faculty: "science", meta: "BSc · 3 years · September entry" },
    { name: "Civil Engineering", faculty: "science", meta: "BEng · 3 years · accredited" },
    { name: "Biochemistry", faculty: "science", meta: "BSc · 3 years · lab placement year" },
    { name: "English Literature", faculty: "arts", meta: "BA · 3 years · seminar-based" },
    { name: "History", faculty: "arts", meta: "BA · 3 years · archive access" },
    { name: "Fine Art", faculty: "arts", meta: "BA · 3 years · portfolio review" },
    { name: "Philosophy", faculty: "arts", meta: "BA · 3 years · joint honours available" },
    { name: "Business Administration", faculty: "business", meta: "BBA · 3 years · placement year" },
    { name: "Accounting & Finance", faculty: "business", meta: "BSc · 3 years · exempt exams" },
    { name: "Nursing", faculty: "health", meta: "BSc · 3 years · hospital placements" },
    { name: "Public Health", faculty: "health", meta: "BSc · 3 years · field research" }
  ];

  var grid = document.getElementById("programme-grid");
  var emptyNote = document.getElementById("programme-empty");

  function renderProgrammes(filter) {
    var html = "";
    programmes.forEach(function (p) {
      if (filter !== "all" && p.faculty !== filter) return;
      html +=
        '<li class="programme-card">' +
        "<h3>" + p.name + "</h3>" +
        '<p class="programme-faculty">' + facultyLabel(p.faculty) + "</p>" +
        '<p class="programme-meta">' + p.meta + "</p>" +
        '<a class="programme-link" href="#contact">Enquire about this programme</a>' +
        "</li>";
    });
    grid.innerHTML = html;
    emptyNote.hidden = html !== "";
  }

  function facultyLabel(key) {
    var labels = {
      arts: "Arts & Humanities",
      science: "Science & Engineering",
      business: "Business",
      health: "Health"
    };
    return labels[key] || key;
  }

  var chips = document.querySelectorAll(".filter-chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      renderProgrammes(chip.dataset.filter);
    });
  });
  renderProgrammes("all");

  /* Scroll reveal */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Contact form: validation + localStorage demo save */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  function showError(name, show) {
    var input = form.elements[name];
    var err = form.querySelector('[data-for="' + name + '"]');
    input.setAttribute("aria-invalid", String(show));
    err.hidden = !show;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    var valid = true;

    if (!name) { showError("name", true); valid = false; } else showError("name", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("email", true); valid = false; } else showError("email", false);
    if (!message) { showError("message", true); valid = false; } else showError("message", false);

    if (!valid) {
      status.textContent = "Please fix the highlighted fields.";
      status.className = "form-status err";
      return;
    }

    try {
      var enquiries = JSON.parse(localStorage.getItem("nc_enquiries") || "[]");
      enquiries.push({ name: name, email: email, message: message, date: new Date().toISOString() });
      localStorage.setItem("nc_enquiries", JSON.stringify(enquiries));
      status.textContent = "Thank you, " + name + ". Your enquiry has been recorded (demo).";
      status.className = "form-status ok";
      form.reset();
    } catch (err) {
      status.textContent = "Sorry, something went wrong. Please try again.";
      status.className = "form-status err";
    }
  });
})();