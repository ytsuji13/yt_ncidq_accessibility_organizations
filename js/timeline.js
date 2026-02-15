// ============================================================
// timeline.js — D3 Interactive Timeline Visualization
// ============================================================

window.TimelineViz = (function () {
  "use strict";

  var data = window.AppData;
  var svg, g, xScale, width, height;
  var margin = { top: 60, right: 40, bottom: 50, left: 40 };
  var laneHeight, federalY, privateY;
  var activeFilters = { orgs: [], categories: [] };
  var selectedEventId = null;

  // Dimensions
  var totalWidth = 1200;
  var totalHeight = 520;

  function init() {
    var container = document.getElementById("timeline-svg-container");
    if (!container) return;

    width = totalWidth - margin.left - margin.right;
    height = totalHeight - margin.top - margin.bottom;
    laneHeight = height / 2;
    federalY = 0;
    privateY = laneHeight;

    buildFilterControls();
    buildSVG(container);
    buildScales();
    renderLanes();
    renderAxis();
    renderConnections();
    renderEvents();
    renderLegend(container);
  }

  // --------------------------------------------------
  // Filter Controls
  // --------------------------------------------------
  function buildFilterControls() {
    var controlsEl = document.getElementById("timeline-controls");
    if (!controlsEl) return;

    var html = '<span class="filter-group-label">Organizations</span>';

    data.ORGANIZATIONS.forEach(function (org) {
      html += '<button class="filter-btn active" data-filter-type="org" data-filter-value="' + org.id + '">';
      html += '<span class="dot" style="background:' + org.color + '"></span>';
      html += org.shortName;
      html += '</button>';
    });

    html += '<span class="filter-group-label" style="margin-left: 0.5rem">Categories</span>';

    Object.keys(data.CATEGORIES).forEach(function (key) {
      var cat = data.CATEGORIES[key];
      html += '<button class="filter-btn active" data-filter-type="category" data-filter-value="' + key + '">';
      html += '<span class="dot" style="background:' + cat.color + '"></span>';
      html += cat.label;
      html += '</button>';
    });

    controlsEl.innerHTML = html;

    // Event listeners
    controlsEl.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        btn.classList.toggle("active");
        applyFilters();
      });
    });
  }

  function applyFilters() {
    var controlsEl = document.getElementById("timeline-controls");
    var activeOrgBtns = controlsEl.querySelectorAll('.filter-btn.active[data-filter-type="org"]');
    var activeCatBtns = controlsEl.querySelectorAll('.filter-btn.active[data-filter-type="category"]');

    activeFilters.orgs = Array.from(activeOrgBtns).map(function (b) { return b.getAttribute("data-filter-value"); });
    activeFilters.categories = Array.from(activeCatBtns).map(function (b) { return b.getAttribute("data-filter-value"); });

    // Apply filter to markers
    g.selectAll(".event-marker").each(function () {
      var el = d3.select(this);
      var eventData = el.datum();
      var visible = isEventVisible(eventData);
      el.classed("filtered-out", !visible);
    });

    g.selectAll(".duration-bar").each(function () {
      var el = d3.select(this);
      var eventData = el.datum();
      var visible = isEventVisible(eventData);
      el.classed("filtered-out", !visible);
    });

    g.selectAll(".event-label, .event-year-label").each(function () {
      var el = d3.select(this);
      var eventId = el.attr("data-event-id");
      var eventData = data.TIMELINE_EVENTS.find(function (e) { return e.id === eventId; });
      var visible = eventData ? isEventVisible(eventData) : true;
      el.classed("filtered-out", !visible);
    });
  }

  function isEventVisible(eventData) {
    var orgMatch = eventData.organizations.some(function (orgId) {
      return activeFilters.orgs.indexOf(orgId) !== -1;
    });
    var catMatch = activeFilters.categories.indexOf(eventData.category) !== -1;
    return orgMatch && catMatch;
  }

  // --------------------------------------------------
  // SVG Setup
  // --------------------------------------------------
  function buildSVG(container) {
    svg = d3.select(container)
      .append("svg")
      .attr("viewBox", "0 0 " + totalWidth + " " + totalHeight)
      .attr("preserveAspectRatio", "xMidYMid meet")
      .attr("role", "img")
      .attr("aria-label", "Interactive timeline of U.S. accessibility standards history from 1961 to 2024");

    // Defs for arrowheads
    var defs = svg.append("defs");
    defs.append("marker")
      .attr("id", "timeline-arrow")
      .attr("viewBox", "0 0 10 10")
      .attr("refX", 10)
      .attr("refY", 5)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,0 L10,5 L0,10 Z")
      .attr("fill", "#9CA3AF");

    g = svg.append("g")
      .attr("transform", "translate(" + margin.left + "," + margin.top + ")");
  }

  // --------------------------------------------------
  // Scales
  // --------------------------------------------------
  function buildScales() {
    xScale = d3.scaleLinear()
      .domain([1958, 2027])
      .range([0, width]);
  }

  // --------------------------------------------------
  // Swim Lanes
  // --------------------------------------------------
  function renderLanes() {
    // Federal lane
    g.append("rect")
      .attr("class", "swim-lane")
      .attr("x", 0)
      .attr("y", federalY)
      .attr("width", width)
      .attr("height", laneHeight)
      .attr("fill", "#EFF6FF")
      .attr("rx", 8);

    g.append("text")
      .attr("class", "swim-lane-label")
      .attr("x", 8)
      .attr("y", federalY + 16)
      .text("FEDERAL CIVIL RIGHTS TRACK");

    // Private lane
    g.append("rect")
      .attr("class", "swim-lane")
      .attr("x", 0)
      .attr("y", privateY)
      .attr("width", width)
      .attr("height", laneHeight)
      .attr("fill", "#ECFDF5")
      .attr("rx", 8);

    g.append("text")
      .attr("class", "swim-lane-label")
      .attr("x", 8)
      .attr("y", privateY + 16)
      .text("PRIVATE MODEL CODE TRACK");

    // Divider line
    g.append("line")
      .attr("x1", 0)
      .attr("x2", width)
      .attr("y1", laneHeight)
      .attr("y2", laneHeight)
      .attr("stroke", "#E5E7EB")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4 4");
  }

  // --------------------------------------------------
  // Axis
  // --------------------------------------------------
  function renderAxis() {
    var decades = [1960, 1970, 1980, 1990, 2000, 2010, 2020];
    var axis = d3.axisBottom(xScale)
      .tickValues(decades)
      .tickFormat(function (d) { return d; })
      .tickSize(-height);

    g.append("g")
      .attr("class", "timeline-axis")
      .attr("transform", "translate(0," + height + ")")
      .call(axis)
      .selectAll(".tick line")
      .attr("stroke", "#E5E7EB")
      .attr("stroke-dasharray", "2 2")
      .attr("opacity", 0.5);

    g.select(".timeline-axis .domain").attr("stroke", "#E5E7EB");
  }

  // --------------------------------------------------
  // Connection Lines (related events)
  // --------------------------------------------------
  function renderConnections() {
    var connections = [
      { from: "guidelines-2004", to: "standards-2010", label: "6-year Adoption Lag" },
      { from: "standards-1991", to: "guidelines-2004", label: "Harmonization basis" },
      { from: "ansi-1961", to: "aba-1968", label: "First federal tether" }
    ];

    connections.forEach(function (conn) {
      var fromEvent = data.TIMELINE_EVENTS.find(function (e) { return e.id === conn.from; });
      var toEvent = data.TIMELINE_EVENTS.find(function (e) { return e.id === conn.to; });
      if (!fromEvent || !toEvent) return;

      var x1 = xScale(fromEvent.endYear || fromEvent.year);
      var x2 = xScale(toEvent.year);
      var y1 = getEventY(fromEvent);
      var y2 = getEventY(toEvent);

      // Draw curved connection
      var midX = (x1 + x2) / 2;
      var curveY = Math.min(y1, y2) - 20;

      g.append("path")
        .attr("class", "connection-line")
        .attr("d", "M" + x1 + "," + y1 + " Q" + midX + "," + curveY + " " + x2 + "," + y2)
        .attr("marker-end", "url(#timeline-arrow)");

      // Label
      g.append("text")
        .attr("class", "connection-label")
        .attr("x", midX)
        .attr("y", curveY - 4)
        .attr("text-anchor", "middle")
        .text(conn.label);
    });
  }

  // --------------------------------------------------
  // Event Positions
  // --------------------------------------------------
  // Assign vertical offsets to avoid overlap within each lane
  var eventPositions = {};

  function computePositions() {
    var federalEvents = data.TIMELINE_EVENTS.filter(function (e) { return e.track === "federal" || e.track === "both"; });
    var privateEvents = data.TIMELINE_EVENTS.filter(function (e) { return e.track === "private" || e.track === "both"; });

    assignPositions(federalEvents, federalY, laneHeight, false);
    assignPositions(privateEvents, privateY, laneHeight, true);
  }

  function assignPositions(events, laneTop, laneH, isBottom) {
    // Sort by year
    events.sort(function (a, b) { return a.year - b.year; });

    var rows = [];
    var rowHeight = 35;
    var startOffset = 30;

    events.forEach(function (evt) {
      var x = xScale(evt.year);
      var placed = false;

      for (var r = 0; r < rows.length; r++) {
        var conflict = rows[r].some(function (placed) {
          return Math.abs(xScale(placed.year) - x) < 65;
        });
        if (!conflict) {
          rows[r].push(evt);
          var y;
          if (isBottom) {
            y = laneTop + startOffset + r * rowHeight;
          } else {
            y = laneTop + laneH - startOffset - r * rowHeight;
          }
          eventPositions[evt.id] = { x: x, y: y };
          placed = true;
          break;
        }
      }

      if (!placed) {
        rows.push([evt]);
        var y;
        if (isBottom) {
          y = laneTop + startOffset + (rows.length - 1) * rowHeight;
        } else {
          y = laneTop + laneH - startOffset - (rows.length - 1) * rowHeight;
        }
        eventPositions[evt.id] = { x: x, y: y };
      }
    });
  }

  function getEventY(evt) {
    if (eventPositions[evt.id]) return eventPositions[evt.id].y;
    if (evt.track === "private") return privateY + laneHeight / 2;
    return federalY + laneHeight / 2;
  }

  // --------------------------------------------------
  // Render Events
  // --------------------------------------------------
  function renderEvents() {
    computePositions();

    data.TIMELINE_EVENTS.forEach(function (evt) {
      var pos = eventPositions[evt.id];
      if (!pos) return;

      var primaryOrg = data.ORGANIZATIONS.find(function (o) { return o.id === evt.organizations[0]; });
      var fillColor = primaryOrg ? primaryOrg.color : "#6B7280";
      var catColor = data.CATEGORIES[evt.category] ? data.CATEGORIES[evt.category].color : "#6B7280";

      // Duration bar for spanning events
      if (evt.endYear) {
        var x1 = xScale(evt.year);
        var x2 = xScale(evt.endYear);
        g.append("rect")
          .datum(evt)
          .attr("class", "duration-bar")
          .attr("x", x1)
          .attr("y", pos.y - 8)
          .attr("width", x2 - x1)
          .attr("height", 16)
          .attr("rx", 8)
          .attr("fill", fillColor)
          .on("click", function () { showEventDetail(evt); })
          .on("mouseenter", function (event) { showTooltip(event, evt); })
          .on("mouseleave", function () { window.AppTooltip.hide(); });
      }

      // Marker group
      var marker = g.append("g")
        .datum(evt)
        .attr("class", "event-marker")
        .attr("data-event-id", evt.id)
        .attr("transform", "translate(" + pos.x + "," + pos.y + ")")
        .attr("tabindex", "0")
        .attr("role", "button")
        .attr("aria-label", evt.year + ": " + evt.title)
        .on("click", function () { showEventDetail(evt); })
        .on("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showEventDetail(evt);
          }
        })
        .on("mouseenter", function (event) { showTooltip(event, evt); })
        .on("mouseleave", function () { window.AppTooltip.hide(); });

      // Outer ring (category color)
      marker.append("circle")
        .attr("class", "marker-circle")
        .attr("r", 8)
        .attr("fill", fillColor)
        .attr("stroke", catColor)
        .attr("stroke-width", 2.5);

      // Inner indicator for laws
      if (evt.category === "law") {
        marker.append("circle")
          .attr("r", 3)
          .attr("fill", "#fff")
          .attr("pointer-events", "none");
      }

      // Label (event title)
      var labelY = evt.track === "private" || (evt.track === "both" && pos.y > laneHeight) ? 20 : -16;
      g.append("text")
        .attr("class", "event-label")
        .attr("data-event-id", evt.id)
        .attr("x", pos.x)
        .attr("y", pos.y + labelY)
        .attr("text-anchor", "middle")
        .text(truncate(evt.title, 22));

      // Year label
      g.append("text")
        .attr("class", "event-year-label")
        .attr("data-event-id", evt.id)
        .attr("x", pos.x)
        .attr("y", pos.y + labelY + 11)
        .attr("text-anchor", "middle")
        .text(evt.endYear ? evt.year + "\u2013" + evt.endYear : evt.year);
    });
  }

  function truncate(str, max) {
    return str.length > max ? str.substring(0, max - 1) + "\u2026" : str;
  }

  // --------------------------------------------------
  // Tooltip
  // --------------------------------------------------
  function showTooltip(event, evt) {
    var rect = document.getElementById("timeline-svg-container").getBoundingClientRect();
    var x = event.clientX - rect.left + 16;
    var y = event.clientY - rect.top - 10;

    window.AppTooltip.show(
      event.clientX + 12,
      event.clientY - 10,
      {
        title: evt.title,
        year: evt.endYear ? evt.year + "\u2013" + evt.endYear : String(evt.year),
        desc: evt.subtitle
      }
    );
  }

  // --------------------------------------------------
  // Detail Panel
  // --------------------------------------------------
  function showEventDetail(evt) {
    selectedEventId = evt.id;
    var panel = document.getElementById("timeline-detail-panel");
    var content = panel.querySelector(".detail-panel-content");

    var catColor = window.AppUtils.getCategoryColor(evt.category);

    var html = '';
    html += '<div class="detail-year" style="color:' + catColor + '">' + (evt.endYear ? evt.year + '\u2013' + evt.endYear : evt.year) + '</div>';
    html += '<h3>' + evt.title + '</h3>';
    html += '<div class="detail-subtitle">' + evt.subtitle + '</div>';

    // Meta: category + organizations
    html += '<div class="detail-meta">';
    html += '<span class="category-badge" style="background:' + catColor + '">' + window.AppUtils.getCategoryLabel(evt.category) + '</span>';
    html += '</div>';

    html += '<div class="detail-orgs">';
    evt.organizations.forEach(function (orgId) {
      html += '<span class="org-badge" style="background:' + window.AppUtils.getOrgColor(orgId) + '">' + window.AppUtils.getOrgName(orgId) + '</span>';
    });
    html += '</div>';

    html += '<div class="detail-description">' + evt.description + '</div>';

    if (evt.significance) {
      html += '<div class="detail-significance">';
      html += '<strong>Why It Matters</strong>';
      html += evt.significance;
      html += '</div>';
    }

    // Related concept link
    if (evt.relatedConcept) {
      var concept = data.KEY_CONCEPTS.find(function (c) { return c.id === evt.relatedConcept; });
      if (concept) {
        html += '<div class="detail-related">';
        html += '<div class="detail-related-title">Related Concept</div>';
        html += '<a class="related-link" onclick="window.AppUtils.scrollToConcept(\'' + concept.id + '\')">';
        html += '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:' + concept.color + '"></span> ';
        html += concept.title;
        html += '</a>';
        html += '</div>';
      }
    }

    content.innerHTML = html;
    panel.classList.add("open");
  }

  // --------------------------------------------------
  // Highlight event from external navigation
  // --------------------------------------------------
  function highlightEvent(eventId) {
    var marker = g.select('.event-marker[data-event-id="' + eventId + '"]');
    if (!marker.empty()) {
      // Pulse animation
      marker.select(".marker-circle")
        .classed("highlight-pulse", false);

      // Force reflow for re-triggering animation
      setTimeout(function () {
        marker.select(".marker-circle").classed("highlight-pulse", true);
      }, 10);

      // Also show its detail
      var evt = data.TIMELINE_EVENTS.find(function (e) { return e.id === eventId; });
      if (evt) showEventDetail(evt);
    }
  }

  // --------------------------------------------------
  // Legend
  // --------------------------------------------------
  function renderLegend(container) {
    var legend = document.createElement("div");
    legend.className = "timeline-legend";

    var items = [
      { color: "#EFF6FF", border: "#2563EB", label: "Federal Track" },
      { color: "#ECFDF5", border: "#059669", label: "Private Track" }
    ];

    var html = '';
    items.forEach(function (item) {
      html += '<span class="legend-item">';
      html += '<span class="legend-circle" style="background:' + item.color + ';border-color:' + item.border + '"></span>';
      html += item.label;
      html += '</span>';
    });

    // Category legend
    Object.keys(data.CATEGORIES).forEach(function (key) {
      var cat = data.CATEGORIES[key];
      html += '<span class="legend-item">';
      html += '<span class="legend-circle" style="background:' + cat.color + ';border-color:' + cat.color + '"></span>';
      html += cat.label;
      html += '</span>';
    });

    html += '<span class="legend-item">';
    html += '<span style="width:20px;border-top:2px dashed #9CA3AF;"></span>';
    html += 'Connection / Influence';
    html += '</span>';

    legend.innerHTML = html;
    container.appendChild(legend);
  }

  return {
    init: init,
    highlightEvent: highlightEvent
  };
})();
