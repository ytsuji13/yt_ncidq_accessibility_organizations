// ============================================================
// app.js — Page initialization, navigation, scroll animations
// ============================================================

(function () {
  "use strict";

  // --------------------------------------------------
  // Sticky nav scroll shadow
  // --------------------------------------------------
  var nav = document.getElementById("main-nav");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 10) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // --------------------------------------------------
  // Active nav link based on scroll position
  // --------------------------------------------------
  var navLinks = document.querySelectorAll(".nav-links a");
  var sections = document.querySelectorAll(".section");

  function updateActiveNav() {
    var scrollPos = window.scrollY + 200;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.id;
      navLinks.forEach(function (link) {
        if (link.getAttribute("data-section") === id) {
          if (scrollPos >= top && scrollPos < bottom) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        }
      });
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();

  // --------------------------------------------------
  // Scroll-triggered animations (Intersection Observer)
  // --------------------------------------------------
  var animateElements = document.querySelectorAll(".animate-in");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    animateElements.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // --------------------------------------------------
  // Detail panel close buttons
  // --------------------------------------------------
  document.querySelectorAll(".detail-panel-close").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.closest(".detail-panel").classList.remove("open");
    });
  });

  // Close detail panels on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".detail-panel.open").forEach(function (panel) {
        panel.classList.remove("open");
      });
    }
  });

  // --------------------------------------------------
  // Shared tooltip utility
  // --------------------------------------------------
  var tooltipEl = document.getElementById("shared-tooltip");

  window.AppTooltip = {
    show: function (x, y, data) {
      tooltipEl.querySelector(".tooltip-title").textContent = data.title || "";
      tooltipEl.querySelector(".tooltip-year").textContent = data.year || "";
      tooltipEl.querySelector(".tooltip-desc").textContent = data.desc || "";

      tooltipEl.style.left = x + "px";
      tooltipEl.style.top = y + "px";
      tooltipEl.classList.add("visible");
    },
    hide: function () {
      tooltipEl.classList.remove("visible");
    },
    position: function (x, y) {
      // Keep tooltip within viewport
      var rect = tooltipEl.getBoundingClientRect();
      var maxX = window.innerWidth - rect.width - 16;
      var maxY = window.innerHeight - rect.height - 16;
      tooltipEl.style.left = Math.min(x, maxX) + "px";
      tooltipEl.style.top = Math.min(y, maxY) + "px";
    }
  };

  // --------------------------------------------------
  // Global utility: get org color by id
  // --------------------------------------------------
  window.AppUtils = {
    getOrgColor: function (orgId) {
      var org = window.AppData.ORGANIZATIONS.find(function (o) { return o.id === orgId; });
      if (org) return org.color;
      var vn = window.AppData.VIRTUAL_NODES.find(function (o) { return o.id === orgId; });
      if (vn) return vn.color;
      return "#6B7280";
    },
    getOrgName: function (orgId) {
      var org = window.AppData.ORGANIZATIONS.find(function (o) { return o.id === orgId; });
      if (org) return org.shortName;
      var vn = window.AppData.VIRTUAL_NODES.find(function (o) { return o.id === orgId; });
      if (vn) return vn.shortName;
      return orgId;
    },
    getCategoryColor: function (category) {
      var cat = window.AppData.CATEGORIES[category];
      return cat ? cat.color : "#6B7280";
    },
    getCategoryLabel: function (category) {
      var cat = window.AppData.CATEGORIES[category];
      return cat ? cat.label : category;
    },
    scrollToEvent: function (eventId) {
      // Scroll to timeline and highlight an event
      var section = document.getElementById("timeline");
      section.scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        if (window.TimelineViz && window.TimelineViz.highlightEvent) {
          window.TimelineViz.highlightEvent(eventId);
        }
      }, 600);
    },
    scrollToConcept: function (conceptId) {
      // Scroll to concepts section and expand a card
      var section = document.getElementById("concepts");
      section.scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        if (window.ConceptsViz && window.ConceptsViz.expandConcept) {
          window.ConceptsViz.expandConcept(conceptId);
        }
      }, 600);
    }
  };

  // --------------------------------------------------
  // Initialize all visualizations
  // --------------------------------------------------
  function initAll() {
    if (window.TimelineViz && window.TimelineViz.init) {
      window.TimelineViz.init();
    }
    if (window.OrgDiagram && window.OrgDiagram.init) {
      window.OrgDiagram.init();
    }
    if (window.DocumentFlow && window.DocumentFlow.init) {
      window.DocumentFlow.init();
    }
    if (window.ConceptsViz && window.ConceptsViz.init) {
      window.ConceptsViz.init();
    }
  }

  // Scripts are at bottom of <body>, so DOM is ready.
  // Use DOMContentLoaded as safety net, or run immediately if already loaded.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

})();
