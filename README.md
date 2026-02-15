# The Architecture of Inclusion

An interactive web application that visualizes the history, governance structure, and interrelationships of U.S. accessibility design standards. Built for architecture and interior design students to understand where accessibility criteria and requirements come from.

![Screenshot placeholder - add your own screenshot]

## 🌐 Live Demo

**GitHub Pages:** `https://yourusername.github.io/repository-name/`

## 📚 What This App Shows

This educational tool explores six decades (1961-2024) of accessibility standards development through:

- **Interactive Timeline**: 14 key events across Federal and Private code tracks with filtering and detailed information
- **Organization Diagram**: How 6 organizations (Access Board, DOJ, ICC, ANSI, HUD, CABO) connect and influence each other
- **Document Flow**: Visualizes how requirements flow from research → guidelines → standards → enforceable law
- **Key Concepts**: 7 essential ideas including the Compliance Gap, Adoption Lag, Safe Harbor doctrine, and more

### The Core Story

The app reveals a fundamental tension in U.S. accessibility governance:

- **Federal Civil Rights** (Access Board, DOJ, HUD) — Static system, updates every decade, enforced via litigation
- **Private Model Codes** (ICC, ANSI) — Dynamic system, updates every 3-5 years, enforced via local building permits

This "**Compliance Gap**" means modern buildings often exceed federal minimums, creating complex dual-compliance scenarios for architects and builders.

## 🚀 Deployment

### GitHub Pages (Easiest)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Accessibility standards visualization"
   git remote add origin https://github.com/yourusername/repository-name.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository **Settings**
   - Navigate to **Pages** (left sidebar)
   - Under **Source**, select branch `main` and folder `/ (root)`
   - Click **Save**

3. **Access your site:**
   - URL: `https://yourusername.github.io/repository-name/`
   - Usually live within 1-2 minutes

### Alternative Hosting

This is a **zero-dependency static site** — works on any static host:

| Service | Setup |
|---------|-------|
| **Netlify** | Drag & drop the project folder |
| **Vercel** | `vercel` command or GitHub integration |
| **Cloudflare Pages** | Connect GitHub repository |
| **GitLab Pages** | Similar to GitHub Pages |

## 💻 Local Development

No build process needed. Just open the file:

```bash
# Clone the repository
git clone https://github.com/yourusername/repository-name.git
cd repository-name

# Open in browser (any of these methods work)
open index.html                    # macOS
start index.html                   # Windows
xdg-open index.html               # Linux

# Or use a simple local server (optional)
python -m http.server 8000        # Python 3
# Then visit http://localhost:8000
```

## 🏗️ Technical Architecture

### Tech Stack
- **Vanilla JavaScript** (ES5) — no frameworks, no dependencies
- **D3.js v7** (local copy) — data visualization
- **CSS3** — responsive layout, animations
- **HTML5** — semantic structure

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

### File Structure
```
.
├── index.html              # Single-page application
├── css/
│   ├── style.css           # Global styles, color system, layout
│   ├── timeline.css        # Timeline-specific styles
│   └── diagram.css         # Diagrams and concept cards
├── js/
│   ├── data.js             # All content (30KB of structured data)
│   ├── app.js              # Navigation, scroll animations, utilities
│   ├── timeline.js         # D3 interactive timeline (18KB)
│   ├── orgDiagram.js       # D3 organization diagram (13KB)
│   ├── documentFlow.js     # D3 document flow visualization (11KB)
│   └── concepts.js         # Expandable concept cards (5KB)
├── lib/
│   └── d3.v7.min.js        # D3.js library (280KB, local copy)
└── report/                 # Source research documents
    ├── accessibility_standards_context.md
    └── US Accessibility Standards_ History and Governance.md
```

### Why No Build Process?

This app prioritizes:
- **Accessibility**: Works offline, no external dependencies
- **Portability**: Copy folder → works anywhere
- **Education**: Students can view source and learn
- **Longevity**: No framework churn or build tool obsolescence

## 📊 Data Sources

All content is derived from comprehensive research documents analyzing:
- The Architectural Barriers Act (1968)
- The Americans with Disabilities Act (1990)
- ICC International Building Code evolution
- ANSI A117.1 standard history (1961-2017)
- Federal-private sector harmonization efforts (1994-2004)

Source documents are included in the `report/` directory.

## 🎨 Features

### Interactive Timeline
- **Dual swim lanes**: Federal vs. Private tracks
- **Filter by organization** or event category
- **Hover tooltips** with event previews
- **Detail panels** with full descriptions and significance
- **Connection lines** showing relationships (e.g., "6-year Adoption Lag")

### Organization Diagram
- **Node-link visualization** of 6 organizations + 2 virtual endpoints
- **Hover highlighting**: See all connections for an organization
- **Color-coded** by system (Federal blue, Private green)
- **Historical entities** (CABO) shown with dashed borders

### Document Flow
- **Three parallel tracks**: Federal, Private, Housing
- **Scroll-triggered animation**: Steps reveal sequentially
- **Cross-track connections**: Shows harmonization and validation
- **Hover highlighting**: Entire chain lights up

### Concept Cards
- **7 key concepts** with expandable details
- **Examples and implications** for each
- **Cross-links to timeline**: Click to jump to related events
- **Color-coded** borders matching concept themes

## 🎓 Educational Use

### Target Audience
- Architecture students learning accessibility codes
- Interior design students studying ADA compliance
- Code officials understanding federal-state relationships
- Accessibility consultants explaining compliance requirements

### Learning Outcomes
Students will understand:
- Why buildings must comply with both ADA and local codes
- The "Compliance Gap" between federal law and modern standards
- How a requirement flows from research to enforceable code
- The role of different organizations (Access Board, DOJ, ICC, ANSI)
- Key concepts like Safe Harbor, Adoption Lag, and Dual Compliance

## 📝 License

[Choose your license: MIT, GPL, CC-BY, etc.]

## 🙏 Acknowledgments

Built with research from comprehensive analysis of U.S. accessibility standards governance, covering the period 1961-2024.

## 🐛 Known Issues

None currently. Report issues at: [your-repo]/issues

## 🤝 Contributing

Contributions welcome! Areas for enhancement:
- Additional timeline events (state-level codes, international standards)
- More detailed organization histories
- Additional concept cards (Digital accessibility, Universal Design principles)
- Mobile UX improvements
- Accessibility improvements (WCAG AAA compliance)

---

**Built with care for the next generation of inclusive designers.**
