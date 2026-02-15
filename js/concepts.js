// ============================================================
// concepts.js — Expandable Concept Cards
// ============================================================

window.ConceptsViz = (function () {
  "use strict";

  var data = window.AppData;
  var expandedId = null;

  function init() {
    var grid = document.getElementById("concepts-grid");
    if (!grid) return;

    data.KEY_CONCEPTS.forEach(function (concept) {
      var card = createCard(concept);
      grid.appendChild(card);
    });

    // Trigger visibility for dynamically created cards
    // Use a small delay to ensure DOM is updated
    setTimeout(function () {
      var cards = grid.querySelectorAll(".concept-card");
      cards.forEach(function (card, i) {
        setTimeout(function () {
          card.classList.add("visible");
        }, i * 100);
      });
    }, 50);
  }

  function createCard(concept) {
    var card = document.createElement("div");
    card.className = "concept-card animate-in";
    card.setAttribute("data-concept-id", concept.id);
    card.style.borderLeftColor = concept.color;

    // Header (always visible)
    var header = document.createElement("div");
    header.className = "concept-card-header";
    header.setAttribute("tabindex", "0");
    header.setAttribute("role", "button");
    header.setAttribute("aria-expanded", "false");
    header.setAttribute("aria-label", "Expand: " + concept.title);

    var title = document.createElement("h3");
    title.textContent = concept.title;

    var shortDesc = document.createElement("p");
    shortDesc.className = "concept-short";
    shortDesc.textContent = concept.shortDescription;

    header.appendChild(title);
    header.appendChild(shortDesc);

    // Body (expandable)
    var body = document.createElement("div");
    body.className = "concept-card-body";

    var fullDesc = document.createElement("p");
    fullDesc.className = "concept-full-desc";
    fullDesc.textContent = concept.fullDescription;
    body.appendChild(fullDesc);

    // Examples
    if (concept.examples && concept.examples.length > 0) {
      var exList = document.createElement("ul");
      exList.className = "concept-examples";
      concept.examples.forEach(function (ex) {
        var li = document.createElement("li");
        li.textContent = ex;
        li.style.borderLeftColor = concept.color;
        exList.appendChild(li);
      });
      body.appendChild(exList);
    }

    // Related events
    if (concept.relatedEvents && concept.relatedEvents.length > 0) {
      var relatedDiv = document.createElement("div");
      relatedDiv.className = "concept-related";

      var relLabel = document.createElement("span");
      relLabel.style.cssText = "font-size:0.7rem;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-muted);margin-right:0.5rem;align-self:center;";
      relLabel.textContent = "See on timeline:";
      relatedDiv.appendChild(relLabel);

      concept.relatedEvents.forEach(function (eventId) {
        var evt = data.TIMELINE_EVENTS.find(function (e) { return e.id === eventId; });
        if (!evt) return;

        var btn = document.createElement("button");
        btn.className = "concept-related-link";
        btn.textContent = evt.title + " (" + evt.year + ")";
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          window.AppUtils.scrollToEvent(eventId);
        });
        relatedDiv.appendChild(btn);
      });

      body.appendChild(relatedDiv);
    }

    card.appendChild(header);
    card.appendChild(body);

    // Click to expand/collapse
    header.addEventListener("click", function () {
      toggleCard(card, concept.id);
    });
    header.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard(card, concept.id);
      }
    });

    return card;
  }

  function toggleCard(card, conceptId) {
    var isExpanded = card.classList.contains("expanded");

    // Collapse any currently expanded card
    var currentExpanded = document.querySelector(".concept-card.expanded");
    if (currentExpanded) {
      currentExpanded.classList.remove("expanded");
      currentExpanded.querySelector(".concept-card-header").setAttribute("aria-expanded", "false");
    }

    if (!isExpanded) {
      card.classList.add("expanded");
      card.querySelector(".concept-card-header").setAttribute("aria-expanded", "true");
      expandedId = conceptId;
    } else {
      expandedId = null;
    }
  }

  // External: expand a specific concept (from timeline cross-link)
  function expandConcept(conceptId) {
    var card = document.querySelector('.concept-card[data-concept-id="' + conceptId + '"]');
    if (card && !card.classList.contains("expanded")) {
      toggleCard(card, conceptId);
      // Scroll card into view within its section
      setTimeout(function () {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }

  return {
    init: init,
    expandConcept: expandConcept
  };
})();
