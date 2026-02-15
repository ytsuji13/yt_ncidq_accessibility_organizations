// ============================================================
// documentFlow.js — D3 Document Flow Diagram
// ============================================================

window.DocumentFlow = (function () {
  "use strict";

  var data = window.AppData;
  var svg, g;
  var totalWidth = 1200;
  var totalHeight = 480;
  var margin = { top: 20, right: 20, bottom: 20, left: 20 };
  var revealed = false;

  // Track layout configuration
  var trackConfig = {
    federal:  { y: 0,   height: 130, label: "Federal Civil Rights Track", bg: "#EFF6FF" },
    private:  { y: 150, height: 130, label: "Private Model Code Track",   bg: "#ECFDF5" },
    housing:  { y: 300, height: 120, label: "Housing Track",              bg: "#F5F3FF" }
  };

  // Step dimensions
  var stepW = 140;
  var stepH = 52;
  var stepGap = 30;

  function init() {
    var container = document.getElementById("flow-diagram-container");
    if (!container) return;

    buildSVG(container);
    renderLanes();
    renderSteps();
    renderArrows();
    renderCrossTrackConnections();
    setupScrollReveal(container);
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
      .attr("aria-label", "Document flow diagram showing how accessibility requirements become law through three parallel tracks");

    // Arrowhead
    var defs = svg.append("defs");
    defs.append("marker")
      .attr("id", "flow-arrowhead")
      .attr("viewBox", "0 0 10 10")
      .attr("refX", 10)
      .attr("refY", 5)
      .attr("markerWidth", 7)
      .attr("markerHeight", 7)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,0 L10,5 L0,10 Z")
      .attr("fill", "#9CA3AF");

    defs.append("marker")
      .attr("id", "flow-arrowhead-highlight")
      .attr("viewBox", "0 0 10 10")
      .attr("refX", 10)
      .attr("refY", 5)
      .attr("markerWidth", 7)
      .attr("markerHeight", 7)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,0 L10,5 L0,10 Z")
      .attr("fill", "#1F2937");

    g = svg.append("g")
      .attr("transform", "translate(" + margin.left + "," + margin.top + ")");
  }

  // --------------------------------------------------
  // Lane Backgrounds
  // --------------------------------------------------
  function renderLanes() {
    var innerW = totalWidth - margin.left - margin.right;

    Object.keys(trackConfig).forEach(function (key) {
      var tc = trackConfig[key];

      g.append("rect")
        .attr("class", "flow-lane")
        .attr("x", 0)
        .attr("y", tc.y)
        .attr("width", innerW)
        .attr("height", tc.height)
        .attr("rx", 10)
        .attr("fill", tc.bg);

      g.append("text")
        .attr("class", "flow-lane-label")
        .attr("x", 10)
        .attr("y", tc.y + 16)
        .attr("fill", key === "federal" ? "#2563EB" : (key === "private" ? "#059669" : "#7C3AED"))
        .text(tc.label);
    });
  }

  // --------------------------------------------------
  // Render Steps
  // --------------------------------------------------
  var stepPositions = {};

  function renderSteps() {
    var tracks = data.DOCUMENT_FLOWS;

    Object.keys(tracks).forEach(function (trackKey) {
      var track = tracks[trackKey];
      var tc = trackConfig[track.id];
      if (!tc) return;

      var steps = track.steps;
      var startX = 60;
      var centerY = tc.y + tc.height / 2;

      steps.forEach(function (step, i) {
        var x = startX + i * (stepW + stepGap);
        var y = centerY - stepH / 2;

        stepPositions[track.id + ":" + step.id] = { x: x, y: y, cx: x + stepW / 2, cy: centerY };

        var orgColor = window.AppUtils.getOrgColor(step.org);

        var stepGroup = g.append("g")
          .attr("class", "flow-step type-" + step.type)
          .attr("data-track", track.id)
          .attr("data-step", step.id)
          .attr("transform", "translate(" + x + "," + y + ")")
          .on("mouseenter", function () { highlightTrack(track.id); })
          .on("mouseleave", function () { resetHighlights(); });

        // Step rectangle
        stepGroup.append("rect")
          .attr("class", "flow-step-rect")
          .attr("width", stepW)
          .attr("height", stepH)
          .attr("rx", 8)
          .attr("fill", "#fff")
          .attr("stroke", orgColor)
          .attr("stroke-width", 1.5);

        // Org color indicator bar
        stepGroup.append("rect")
          .attr("width", stepW)
          .attr("height", 4)
          .attr("rx", 2)
          .attr("fill", orgColor);

        // Step label (multi-line)
        var lines = step.label.split("\n");
        lines.forEach(function (line, li) {
          stepGroup.append("text")
            .attr("class", "flow-step-label")
            .attr("x", stepW / 2)
            .attr("y", 20 + li * 13)
            .attr("text-anchor", "middle")
            .text(line);
        });

        // Org badge
        stepGroup.append("rect")
          .attr("x", stepW / 2 - 24)
          .attr("y", stepH - 12)
          .attr("width", 48)
          .attr("height", 14)
          .attr("rx", 7)
          .attr("fill", orgColor);

        stepGroup.append("text")
          .attr("class", "flow-step-org")
          .attr("x", stepW / 2)
          .attr("y", stepH - 2)
          .attr("text-anchor", "middle")
          .text(window.AppUtils.getOrgName(step.org));
      });
    });
  }

  // --------------------------------------------------
  // Render Arrows Between Steps
  // --------------------------------------------------
  function renderArrows() {
    var tracks = data.DOCUMENT_FLOWS;

    Object.keys(tracks).forEach(function (trackKey) {
      var track = tracks[trackKey];
      var steps = track.steps;

      for (var i = 0; i < steps.length - 1; i++) {
        var fromKey = track.id + ":" + steps[i].id;
        var toKey = track.id + ":" + steps[i + 1].id;
        var from = stepPositions[fromKey];
        var to = stepPositions[toKey];
        if (!from || !to) continue;

        g.append("line")
          .attr("class", "flow-arrow")
          .attr("data-track", track.id)
          .attr("x1", from.x + stepW)
          .attr("y1", from.cy)
          .attr("x2", to.x - 4)
          .attr("y2", to.cy)
          .attr("marker-end", "url(#flow-arrowhead)");
      }
    });
  }

  // --------------------------------------------------
  // Cross-Track Connections
  // --------------------------------------------------
  function renderCrossTrackConnections() {
    data.CROSS_TRACK_CONNECTIONS.forEach(function (conn) {
      var fromKey = conn.fromTrack + ":" + conn.fromStep;
      var toKey = conn.toTrack + ":" + conn.toStep;
      var from = stepPositions[fromKey];
      var to = stepPositions[toKey];
      if (!from || !to) return;

      var x1 = from.cx;
      var y1 = from.cy + stepH / 2 + 4;
      var x2 = to.cx;
      var y2 = to.cy - stepH / 2 - 4;

      // If going from housing up to private, adjust
      if (conn.fromTrack === "housing") {
        y1 = from.cy - stepH / 2 - 4;
      }

      var midY = (y1 + y2) / 2;

      g.append("path")
        .attr("class", "cross-track-line")
        .attr("d", "M" + x1 + "," + y1 + " C" + x1 + "," + midY + " " + x2 + "," + midY + " " + x2 + "," + y2)
        .attr("marker-end", "url(#flow-arrowhead)");

      // Label
      var labelLines = conn.label.split("\n");
      labelLines.forEach(function (line, li) {
        g.append("text")
          .attr("class", "cross-track-label")
          .attr("x", (x1 + x2) / 2 + 10)
          .attr("y", midY - 4 + li * 11)
          .attr("text-anchor", "start")
          .text(line);
      });
    });
  }

  // --------------------------------------------------
  // Hover: Highlight entire track
  // --------------------------------------------------
  function highlightTrack(trackId) {
    // Dim all steps not in this track
    g.selectAll(".flow-step").each(function () {
      var el = d3.select(this);
      el.classed("dimmed", el.attr("data-track") !== trackId);
    });

    // Highlight arrows in this track
    g.selectAll(".flow-arrow").each(function () {
      var el = d3.select(this);
      if (el.attr("data-track") === trackId) {
        el.classed("highlighted", true)
          .attr("marker-end", "url(#flow-arrowhead-highlight)");
      } else {
        el.style("opacity", 0.15);
      }
    });
  }

  function resetHighlights() {
    g.selectAll(".flow-step").classed("dimmed", false);
    g.selectAll(".flow-arrow")
      .classed("highlighted", false)
      .style("opacity", null)
      .attr("marker-end", "url(#flow-arrowhead)");
  }

  // --------------------------------------------------
  // Scroll-triggered Reveal Animation
  // --------------------------------------------------
  function setupScrollReveal(container) {
    if (!("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !revealed) {
          revealed = true;
          revealSequentially();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(container);
  }

  function revealSequentially() {
    var delay = 0;
    var trackOrder = ["federal", "private", "housing"];

    trackOrder.forEach(function (trackId, trackIdx) {
      var trackDelay = trackIdx * 600;

      // Reveal steps in order
      g.selectAll('.flow-step[data-track="' + trackId + '"]').each(function (d, i) {
        var el = d3.select(this);
        setTimeout(function () {
          el.classed("revealed", true);
        }, trackDelay + i * 150);
      });

      // Reveal arrows
      g.selectAll('.flow-arrow[data-track="' + trackId + '"]').each(function (d, i) {
        var el = d3.select(this);
        setTimeout(function () {
          el.classed("revealed", true);
        }, trackDelay + 100 + i * 150);
      });
    });

    // Cross-track connections last
    setTimeout(function () {
      g.selectAll(".cross-track-line").classed("revealed", true);
      g.selectAll(".cross-track-label").classed("revealed", true);
    }, 2200);
  }

  function revealAll() {
    g.selectAll(".flow-step, .flow-arrow, .cross-track-line, .cross-track-label").classed("revealed", true);
  }

  return {
    init: init
  };
})();
