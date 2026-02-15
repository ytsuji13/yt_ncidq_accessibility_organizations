// ============================================================
// orgDiagram.js — D3 Organization Relationship Diagram
// ============================================================

window.OrgDiagram = (function () {
  "use strict";

  var data = window.AppData;
  var svg, g;
  var totalWidth = 1200;
  var totalHeight = 560;
  var nodePositions = {};

  function init() {
    var container = document.getElementById("org-diagram-container");
    if (!container) return;

    buildSVG(container);
    computeNodePositions();
    renderSystemRegions();
    renderEdges();
    renderNodes();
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
      .attr("aria-label", "Organization relationship diagram showing how U.S. accessibility standards governance works");

    // Arrowhead marker
    var defs = svg.append("defs");
    defs.append("marker")
      .attr("id", "org-arrow")
      .attr("viewBox", "0 0 10 10")
      .attr("refX", 10)
      .attr("refY", 5)
      .attr("markerWidth", 8)
      .attr("markerHeight", 8)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,0 L10,5 L0,10 Z")
      .attr("class", "edge-arrowhead");

    // Harmonization marker (bidirectional)
    defs.append("marker")
      .attr("id", "org-arrow-harmonize")
      .attr("viewBox", "0 0 10 10")
      .attr("refX", 10)
      .attr("refY", 5)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,0 L10,5 L0,10 Z")
      .attr("fill", "#8B5CF6");

    g = svg.append("g");
  }

  // --------------------------------------------------
  // Node Positions (manually computed grid)
  // --------------------------------------------------
  function computeNodePositions() {
    var nodeW = 160;
    var nodeH = 72;

    // Layout: three columns, with federal on top and private on bottom
    // Col 1 (left): research/input orgs
    // Col 2 (center): processing orgs
    // Col 3 (right): output/enforcement

    nodePositions = {
      "access-board": { x: 80,  y: 100, w: nodeW, h: nodeH },
      "doj":          { x: 400, y: 80,  w: nodeW, h: nodeH },
      "hud":          { x: 400, y: 210, w: nodeW, h: nodeH },
      "ansi":         { x: 80,  y: 350, w: nodeW, h: nodeH },
      "cabo":         { x: 80,  y: 460, w: nodeW, h: nodeH },
      "icc":          { x: 400, y: 370, w: nodeW, h: nodeH },
      "local-govt":   { x: 720, y: 370, w: nodeW, h: nodeH },
      "public":       { x: 1000, y: 240, w: 140, h: nodeH }
    };
  }

  // --------------------------------------------------
  // System Background Regions
  // --------------------------------------------------
  function renderSystemRegions() {
    // Federal region
    g.append("rect")
      .attr("class", "system-region")
      .attr("x", 40)
      .attr("y", 50)
      .attr("width", 700)
      .attr("height", 220)
      .attr("rx", 16)
      .attr("fill", "#EFF6FF");

    g.append("text")
      .attr("class", "system-region-label")
      .attr("x", 56)
      .attr("y", 74)
      .attr("fill", "#2563EB")
      .text("FEDERAL CIVIL RIGHTS SYSTEM");

    // Private region
    g.append("rect")
      .attr("class", "system-region")
      .attr("x", 40)
      .attr("y", 300)
      .attr("width", 700)
      .attr("height", 250)
      .attr("rx", 16)
      .attr("fill", "#ECFDF5");

    g.append("text")
      .attr("class", "system-region-label")
      .attr("x", 56)
      .attr("y", 324)
      .attr("fill", "#059669")
      .text("PRIVATE MODEL CODE SYSTEM");
  }

  // --------------------------------------------------
  // Edges
  // --------------------------------------------------
  function renderEdges() {
    data.RELATIONSHIPS.forEach(function (rel) {
      var srcPos = nodePositions[rel.source];
      var tgtPos = nodePositions[rel.target];
      if (!srcPos || !tgtPos) return;

      var x1 = srcPos.x + srcPos.w;
      var y1 = srcPos.y + srcPos.h / 2;
      var x2 = tgtPos.x;
      var y2 = tgtPos.y + tgtPos.h / 2;

      // Adjust connection points based on relative positions
      if (rel.type === "merged-into" || rel.type === "secretariat") {
        // CABO connections: go up
        x1 = srcPos.x + srcPos.w / 2;
        y1 = srcPos.y;
        if (rel.target === "ansi") {
          x2 = tgtPos.x + tgtPos.w / 2;
          y2 = tgtPos.y + tgtPos.h;
        } else {
          x2 = tgtPos.x;
          y2 = tgtPos.y + tgtPos.h;
        }
      }

      if (rel.type === "validates") {
        // HUD to ICC: go down
        x1 = srcPos.x + srcPos.w / 2;
        y1 = srcPos.y + srcPos.h;
        x2 = tgtPos.x + tgtPos.w / 2;
        y2 = tgtPos.y;
      }

      if (rel.type === "harmonized") {
        // Access Board to ICC: diagonal
        x1 = srcPos.x + srcPos.w / 2;
        y1 = srcPos.y + srcPos.h;
        x2 = tgtPos.x;
        y2 = tgtPos.y + tgtPos.h / 4;
      }

      var edgeColor = "#9CA3AF";
      var strokeDash = "none";
      var markerEnd = "url(#org-arrow)";

      if (rel.type === "harmonized") {
        edgeColor = "#8B5CF6";
        strokeDash = "6 3";
        markerEnd = "url(#org-arrow-harmonize)";
      } else if (rel.type === "merged-into") {
        edgeColor = "#6EE7B7";
        strokeDash = "4 3";
      } else if (rel.type === "secretariat") {
        edgeColor = "#6EE7B7";
        strokeDash = "4 3";
      } else if (rel.type === "validates") {
        edgeColor = "#7C3AED";
        strokeDash = "6 3";
      }

      // Draw curved path
      var midX = (x1 + x2) / 2;
      var midY = (y1 + y2) / 2;

      var path = g.append("path")
        .attr("class", "org-edge")
        .attr("data-source", rel.source)
        .attr("data-target", rel.target)
        .attr("d", "M" + x1 + "," + y1 + " Q" + midX + "," + y1 + " " + x2 + "," + y2)
        .attr("stroke", edgeColor)
        .attr("stroke-dasharray", strokeDash)
        .attr("marker-end", markerEnd);

      // Edge label
      var labelX = midX;
      var labelY = (y1 + midY) / 2 - 6;

      g.append("text")
        .attr("class", "org-edge-label")
        .attr("data-source", rel.source)
        .attr("data-target", rel.target)
        .attr("x", labelX)
        .attr("y", labelY)
        .attr("text-anchor", "middle")
        .text(rel.label);
    });
  }

  // --------------------------------------------------
  // Nodes
  // --------------------------------------------------
  function renderNodes() {
    var allNodes = data.ORGANIZATIONS.concat(data.VIRTUAL_NODES);

    allNodes.forEach(function (org) {
      var pos = nodePositions[org.id];
      if (!pos) return;

      var isHistorical = org.dissolved ? true : false;
      var isVirtual = data.VIRTUAL_NODES.some(function (v) { return v.id === org.id; });

      var nodeGroup = g.append("g")
        .attr("class", "org-node" + (isHistorical ? " historical" : ""))
        .attr("data-org-id", org.id)
        .attr("transform", "translate(" + pos.x + "," + pos.y + ")")
        .attr("tabindex", "0")
        .attr("role", "button")
        .attr("aria-label", org.name + ": " + org.role)
        .on("click", function () { showOrgDetail(org); })
        .on("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showOrgDetail(org);
          }
        })
        .on("mouseenter", function () { highlightConnected(org.id); })
        .on("mouseleave", function () { resetHighlights(); });

      // Node rectangle
      nodeGroup.append("rect")
        .attr("class", "org-node-rect")
        .attr("width", pos.w)
        .attr("height", pos.h)
        .attr("rx", 10)
        .attr("fill", "#fff")
        .attr("stroke", org.color)
        .attr("stroke-width", 2);

      // Type badge (colored bar at top)
      nodeGroup.append("rect")
        .attr("width", pos.w)
        .attr("height", 18)
        .attr("rx", 10)
        .attr("fill", org.color);

      // Bottom half of badge (square corners)
      nodeGroup.append("rect")
        .attr("y", 9)
        .attr("width", pos.w)
        .attr("height", 9)
        .attr("fill", org.color);

      // Type label
      var typeLabel = org.type === "federal" ? "FEDERAL" : (org.type === "private" ? "PRIVATE" : (org.type === "local" ? "LOCAL" : ""));
      if (isVirtual) typeLabel = org.type === "endpoint" ? "" : "LOCAL";
      if (isHistorical) typeLabel = "HISTORICAL";

      nodeGroup.append("text")
        .attr("class", "org-node-type-badge")
        .attr("x", pos.w / 2)
        .attr("y", 12)
        .attr("text-anchor", "middle")
        .attr("fill", "#fff")
        .text(typeLabel);

      // Org name
      nodeGroup.append("text")
        .attr("class", "org-node-name")
        .attr("x", pos.w / 2)
        .attr("y", 38)
        .attr("text-anchor", "middle")
        .text(org.shortName || org.name);

      // Role
      nodeGroup.append("text")
        .attr("class", "org-node-role")
        .attr("x", pos.w / 2)
        .attr("y", 54)
        .attr("text-anchor", "middle")
        .text(org.role);
    });
  }

  // --------------------------------------------------
  // Hover: Highlight connected edges, dim others
  // --------------------------------------------------
  function highlightConnected(orgId) {
    // Dim all nodes
    g.selectAll(".org-node").classed("dimmed", true);
    g.selectAll(".org-edge").classed("dimmed", true);
    g.selectAll(".org-edge-label").style("opacity", 0.08);

    // Highlight this node
    g.select('.org-node[data-org-id="' + orgId + '"]').classed("dimmed", false);

    // Find connected edges and their endpoints
    var connectedOrgs = [orgId];

    g.selectAll(".org-edge").each(function () {
      var el = d3.select(this);
      var src = el.attr("data-source");
      var tgt = el.attr("data-target");

      if (src === orgId || tgt === orgId) {
        el.classed("dimmed", false).classed("highlighted", true);
        if (src !== orgId) connectedOrgs.push(src);
        if (tgt !== orgId) connectedOrgs.push(tgt);
      }
    });

    // Highlight edge labels
    g.selectAll(".org-edge-label").each(function () {
      var el = d3.select(this);
      var src = el.attr("data-source");
      var tgt = el.attr("data-target");
      if (src === orgId || tgt === orgId) {
        el.style("opacity", 1).classed("highlighted", true);
      }
    });

    // Highlight connected nodes
    connectedOrgs.forEach(function (id) {
      g.select('.org-node[data-org-id="' + id + '"]').classed("dimmed", false);
    });
  }

  function resetHighlights() {
    g.selectAll(".org-node").classed("dimmed", false);
    g.selectAll(".org-edge").classed("dimmed", false).classed("highlighted", false);
    g.selectAll(".org-edge-label").style("opacity", 1).classed("highlighted", false);
  }

  // --------------------------------------------------
  // Detail Panel
  // --------------------------------------------------
  function showOrgDetail(org) {
    var panel = document.getElementById("org-detail-panel");
    var content = panel.querySelector(".detail-panel-content");

    var html = '';

    // Header
    html += '<div class="org-detail-header">';
    html += '<div class="org-color-swatch" style="background:' + org.color + '"></div>';
    html += '<div>';
    html += '<h3 style="margin-bottom:0.15rem">' + org.name + '</h3>';
    html += '<span class="category-badge" style="background:' + org.color + '">' + org.role + '</span>';
    html += '</div>';
    html += '</div>';

    // Type
    var typeLabel = org.type === "federal" ? "Federal Agency" : (org.type === "private" ? "Private NGO" : "Local Agency");
    if (org.dissolved) typeLabel += " (Dissolved " + org.dissolved + ")";
    html += '<p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:1rem">' + typeLabel;
    if (org.founded) html += ' &middot; Est. ' + org.founded;
    html += '</p>';

    // Description
    html += '<div class="detail-description">' + org.description + '</div>';

    // Key outputs
    if (org.keyOutputs && org.keyOutputs.length > 0) {
      html += '<div class="org-detail-outputs">';
      html += '<h4>Key Documents / Outputs</h4>';
      html += '<ul class="output-list">';
      org.keyOutputs.forEach(function (output) {
        html += '<li>' + output + '</li>';
      });
      html += '</ul>';
      html += '</div>';
    }

    // Jurisdiction
    if (org.jurisdiction) {
      html += '<div class="org-detail-jurisdiction">';
      html += '<strong>Jurisdiction</strong>';
      html += org.jurisdiction;
      html += '</div>';
    }

    content.innerHTML = html;
    panel.classList.add("open");
  }

  return {
    init: init
  };
})();
