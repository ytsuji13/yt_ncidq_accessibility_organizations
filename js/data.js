// ============================================================
// data.js — All embedded data for the Accessibility Standards Visualization
// ============================================================

window.AppData = {};

// --------------------------------------------------
// Organizations
// --------------------------------------------------
window.AppData.ORGANIZATIONS = [
  {
    id: "access-board",
    name: "U.S. Access Board",
    shortName: "Access Board",
    type: "federal",
    role: "Research & Guidelines",
    founded: 1973,
    description: "Independent federal agency created by the Rehabilitation Act of 1973. Develops the scientific and technical basis for accessibility guidelines through rigorous rulemaking (research, advisory committees, public comment, final rule). Has enforcement authority only under the ABA (federal buildings). Its ADA guidelines are advisory until adopted by the DOJ or DOT.",
    keyOutputs: ["ADAAG", "ABA Guidelines", "2004 ADA/ABA Guidelines", "MGRAD (1982)"],
    jurisdiction: "Federal Buildings (ABA enforcement); Advisory guidelines for ADA",
    color: "#2563EB"
  },
  {
    id: "doj",
    name: "Department of Justice",
    shortName: "DOJ",
    type: "federal",
    role: "Enforcement",
    founded: 1870,
    description: "The enforcement arm for the ADA. Reviews Access Board guidelines and adopts them as enforceable Standards. Enforces primarily after-the-fact through investigation of complaints and civil litigation\u2014unlike building departments that review plans before construction. Can also certify state codes as meeting ADA standards.",
    keyOutputs: ["1991 ADA Standards", "2010 ADA Standards", "2024 Web Accessibility Rule (WCAG 2.1 AA)"],
    jurisdiction: "ADA Title II (State/Local Gov) and Title III (Public Accommodations)",
    color: "#1E40AF"
  },
  {
    id: "icc",
    name: "International Code Council",
    shortName: "ICC",
    type: "private",
    role: "Model Codes",
    founded: 1994,
    description: "Private non-profit that develops the International Building Code (IBC) and other I-Codes. Formed from the merger of BOCA, ICBO, and SBCCI (with CABO). Operates on a 3-year code cycle for the IBC, allowing much faster updates than federal standards. The IBC becomes law only when adopted by a state or local jurisdiction.",
    keyOutputs: ["International Building Code (IBC)", "ICC A117.1 (co-administered with ANSI)"],
    jurisdiction: "State/Local Building Codes (upon adoption by jurisdictions)",
    color: "#059669"
  },
  {
    id: "ansi",
    name: "American National Standards Institute",
    shortName: "ANSI",
    type: "private",
    role: "Consensus Standards",
    founded: 1918,
    description: "Accredits standards developed through an open consensus process. The ASC A117 committee (composed of Regulatory, Builder/Owner, Professional, Producer/Distributor, and Consumer/User categories) produces ICC A117.1, providing the technical 'how-to' specifications referenced by the IBC. Originally published the first accessibility standard in 1961.",
    keyOutputs: ["ANSI A117.1 (1961\u2013present)", "ICC A117.1 (current branding, 5-year cycle)"],
    jurisdiction: "Technical reference; becomes enforceable when referenced by adopted building codes",
    color: "#10B981"
  },
  {
    id: "hud",
    name: "Dept. of Housing & Urban Development",
    shortName: "HUD",
    type: "federal",
    role: "Housing Enforcement",
    founded: 1965,
    description: "Enforces the Fair Housing Act for multi-family housing (4+ unit buildings). Designates 'Safe Harbor' codes\u2014if a building complies with an approved Safe Harbor, HUD will not find an FHA violation. Critical constraint: no cherry-picking between Safe Harbors; must follow one entirely.",
    keyOutputs: ["FHA Design Guidelines", "Safe Harbor Designations (updated 2021)"],
    jurisdiction: "Fair Housing Act (Private Multi-family Housing, 4+ units)",
    color: "#7C3AED"
  },
  {
    id: "cabo",
    name: "Council of American Building Officials",
    shortName: "CABO",
    type: "private",
    role: "Predecessor to ICC",
    founded: 1972,
    dissolved: 1994,
    description: "Received the A117.1 secretariat from the National Easter Seal Society in 1987, marking a philosophical shift: accessibility moved from a 'social service' issue to a 'building code' issue. Restructured the consensus committee to include code officials, builders, and architects alongside disability advocates. Merged into the newly formed ICC in 1994.",
    keyOutputs: ["A117.1 Secretariat (1987\u20131994)"],
    jurisdiction: "Historical \u2014 merged into ICC in 1994",
    color: "#6EE7B7"
  }
];

// --------------------------------------------------
// Timeline Events
// --------------------------------------------------
window.AppData.TIMELINE_EVENTS = [
  {
    id: "ansi-1961",
    year: 1961,
    title: "ANSI A117.1-1961",
    subtitle: "First Accessibility Standard",
    category: "standard",
    organizations: ["ansi"],
    track: "private",
    description: "First formalized accessibility standard, titled 'American Standard Specifications for Making Buildings and Facilities Accessible to, and Usable by, the Physically Handicapped.' Developed by the American Standards Association with University of Illinois research funded by the National Easter Seal Society. Entirely voluntary\u2014no legal weight.",
    significance: "Established the foundational technical vocabulary and spatial requirements (based on manual wheelchair anthropometrics) that all subsequent standards would build upon.",
    impact: "voluntary"
  },
  {
    id: "aba-1968",
    year: 1968,
    title: "Architectural Barriers Act",
    subtitle: "First Federal Mandate",
    category: "law",
    organizations: ["access-board"],
    track: "federal",
    description: "First federal law requiring accessibility in the built environment. Mandated that facilities designed, constructed, altered, or leased with federal funds must be accessible. Did not create its own technical standard but relied on the existing ANSI A117.1 knowledge base.",
    significance: "First tether between the voluntary ANSI standard and federal law. Proved that voluntary compliance alone was insufficient.",
    impact: "federal-mandate"
  },
  {
    id: "rehab-1973",
    year: 1973,
    title: "Rehabilitation Act",
    subtitle: "Created the Access Board",
    category: "law",
    organizations: ["access-board"],
    track: "federal",
    description: "Created the Architectural and Transportation Barriers Compliance Board (now the U.S. Access Board) as an independent federal agency. Unique composition: representatives from federal departments plus public members appointed by the President.",
    significance: "Established the institutional infrastructure for accessibility governance that persists today. Separated 'research/guidelines' from 'enforcement.'",
    impact: "federal-mandate"
  },
  {
    id: "mgrad-1982",
    year: 1982,
    title: "MGRAD Published",
    subtitle: "Guidelines vs. Standards Distinction",
    category: "guideline",
    organizations: ["access-board"],
    track: "federal",
    description: "Minimum Guidelines and Requirements for Accessible Design. Published by the Access Board. Established the critical precedent: the Board creates scientific/technical guidelines (based on research), which serve as the baseline for enforceable standards adopted by agencies like GSA, DoD, and USPS.",
    significance: "Defined the two-step governance model (guidelines \u2192 standards) that still defines U.S. accessibility law. Separated advisory science from enforceable regulation.",
    impact: "federal-mandate"
  },
  {
    id: "secretariat-1987",
    year: 1987,
    title: "Secretariat Transfer",
    subtitle: "Accessibility Becomes a Building Code Issue",
    category: "milestone",
    organizations: ["cabo", "ansi"],
    track: "private",
    description: "Administrative stewardship of ANSI A117.1 transferred from the National Easter Seal Society to CABO. The consensus committee (ASC A117) was restructured to include code officials, builders, and architects alongside disability advocates.",
    significance: "Philosophical shift from accessibility as 'social service' to accessibility as 'building code.' Integrated accessibility into standard building inspection workflows rather than specialty litigation-driven enforcement.",
    impact: "private-mandate"
  },
  {
    id: "fhaa-1988",
    year: 1988,
    title: "Fair Housing Amendments Act",
    subtitle: "Private Multi-family Housing",
    category: "law",
    organizations: ["hud"],
    track: "federal",
    description: "Extended civil rights accessibility protections to the private housing market. Covered multi-family dwellings (4+ units) for first occupancy after March 13, 1991. HUD tasked with enforcement. The 1991 FHA Guidelines relied heavily on ANSI A117.1-1986 but adapted for residential context.",
    significance: "Created a distinct regulatory track for housing, separate from commercial and federal sectors. This bifurcation continues to cause confusion today.",
    impact: "federal-mandate"
  },
  {
    id: "ada-1990",
    year: 1990,
    title: "Americans with Disabilities Act",
    subtitle: "The Watershed Moment",
    category: "law",
    organizations: ["doj", "access-board"],
    track: "federal",
    description: "Unified the demand for access with federal civil rights enforcement across the private sector (Title III) and state/local government (Title II). Required DOJ to promulgate enforceable accessibility standards based on Access Board guidelines.",
    significance: "The most significant disability rights legislation in U.S. history. Made accessibility a civil right enforceable against private businesses and state/local governments.",
    impact: "federal-mandate"
  },
  {
    id: "standards-1991",
    year: 1991,
    title: "1991 ADA Standards",
    subtitle: "First Enforceable ADA Standards",
    category: "standard",
    organizations: ["doj", "access-board"],
    track: "federal",
    description: "Access Board published ADAAG; DOJ adopted them as enforceable standards on the same day. Based on ANSI A117.1-1980 technical provisions but with distinct ADA scoping requirements (what needs to be accessible).",
    significance: "First time accessibility had enforceable federal civil rights standards applicable to the private sector. These remained the law for nearly 20 years.",
    impact: "federal-mandate"
  },
  {
    id: "harmonization-1994",
    year: 1994,
    endYear: 2004,
    title: "The Harmonization Project",
    subtitle: "Aligning Federal and Private Codes",
    category: "milestone",
    organizations: ["access-board", "icc", "ansi"],
    track: "both",
    description: "Decade-long effort to align federal ADAAG with the emerging IBC and A117.1. The ADAAG Review Advisory Committee included design industry, disability groups, and code organizations. Addressed the 'liability pincers' where complying with one code could violate another.",
    significance: "Resolved the fragmented 1990s landscape where a single project might face conflicting requirements from local codes (BOCA, UBC, SBCCI), federal ADA, and ABA.",
    impact: "harmonized",
    relatedConcept: "dual-compliance"
  },
  {
    id: "guidelines-2004",
    year: 2004,
    title: "2004 ADA/ABA Guidelines",
    subtitle: "Harmonized with IBC 2003 / ANSI 2003",
    category: "guideline",
    organizations: ["access-board"],
    track: "both",
    description: "Published July 23, 2004. Achieved historic synchronization with IBC 2003 and ICC/ANSI A117.1-2003. Consolidated ADA and ABA guidelines into a single document. Adopted the IBC numbering system (100-1000 series replacing the 4.x format of 1991).",
    significance: "High-water mark of federal-private alignment. But these guidelines had no legal effect until adopted by DOJ\u2014which didn't happen for another 6 years.",
    impact: "harmonized",
    relatedConcept: "adoption-lag"
  },
  {
    id: "standards-2010",
    year: 2010,
    title: "2010 ADA Standards",
    subtitle: "Current Federal Law (6-Year Lag)",
    category: "standard",
    organizations: ["doj"],
    track: "federal",
    description: "Adopted September 15, 2010\u2014six years after the 2004 Guidelines. For those six years, best-practice guidelines and model codes were modern, but enforceable federal law remained the 1991 Standards. This is still the current enforceable federal standard as of 2025.",
    significance: "Demonstrated the systemic 'Adoption Lag' problem. Now itself over 14 years old, the 2010 Standards are increasingly divergent from modern model codes.",
    impact: "federal-mandate",
    relatedConcept: "adoption-lag"
  },
  {
    id: "a117-2017",
    year: 2017,
    title: "ICC A117.1-2017",
    subtitle: "67-Inch Turning Space",
    category: "standard",
    organizations: ["icc", "ansi"],
    track: "private",
    description: "Based on 2010\u20132015 research showing modern powered wheelchairs and scooters are larger than the manual chairs assumed in 1961/1980 standards. Increased the circular turning space requirement from 60 inches to 67 inches. Also added technical criteria for EV charging stations (Section 502.11).",
    significance: "Most visible example of the Compliance Gap. Jurisdictions adopting IBC 2021/2024 now require 67-inch turning spaces, while federal ADA remains at 60 inches. The de facto national standard.",
    impact: "private-mandate",
    relatedConcept: "anthropometric-divergence"
  },
  {
    id: "hud-2021",
    year: 2021,
    title: "HUD Safe Harbor Update",
    subtitle: "IBC 2009\u20132018 Recognized",
    category: "rule",
    organizations: ["hud"],
    track: "federal",
    description: "Final Rule effective March 8, 2021. HUD formally accepted ICC A117.1-2009 and IBC editions 2009, 2012, 2015, and 2018 as Fair Housing Act Safe Harbors. Resolved years of paradox where modern IBC was required for building permits but not recognized by HUD for FHA compliance.",
    significance: "The cherry-picking prohibition remains critical: must follow one Safe Harbor entirely. If a city amends the IBC, the amended code may not qualify as the recognized Safe Harbor.",
    impact: "federal-mandate",
    relatedConcept: "safe-harbor"
  },
  {
    id: "web-rule-2024",
    year: 2024,
    title: "DOJ Web Accessibility Rule",
    subtitle: "WCAG 2.1 AA for Title II",
    category: "rule",
    organizations: ["doj"],
    track: "federal",
    description: "Published April 2024. First time DOJ adopted a technical standard for digital access. Requires state and local government websites and mobile apps to conform to WCAG 2.1 Level AA. Compliance deadlines of 2026 or 2027 based on jurisdiction population size.",
    significance: "Signals DOJ's re-engagement with technical standard-setting after years of silence. Extends accessibility governance from the physical built environment into the digital realm.",
    impact: "federal-mandate",
    relatedConcept: "emerging-gaps"
  }
];

// --------------------------------------------------
// Relationships (edges for diagrams)
// --------------------------------------------------
window.AppData.RELATIONSHIPS = [
  {
    source: "access-board",
    target: "doj",
    type: "produces-for",
    label: "Guidelines",
    description: "Access Board develops scientific/technical guidelines; DOJ adopts them as legally enforceable Standards."
  },
  {
    source: "doj",
    target: "public",
    type: "enforces",
    label: "ADA Standards (Law)",
    description: "DOJ enforces ADA via complaints and civil litigation after construction."
  },
  {
    source: "ansi",
    target: "icc",
    type: "referenced-by",
    label: "A117.1 Technical Specs",
    description: "IBC references A117.1 for technical 'how-to' specifications (slopes, clearances, reach ranges)."
  },
  {
    source: "icc",
    target: "local-govt",
    type: "adopted-by",
    label: "IBC \u2192 Local Code",
    description: "IBC becomes enforceable law when adopted by state/local jurisdictions."
  },
  {
    source: "local-govt",
    target: "public",
    type: "enforces",
    label: "Building Permits",
    description: "Local building departments enforce via plan review, permitting, and inspection before/during construction."
  },
  {
    source: "hud",
    target: "icc",
    type: "validates",
    label: "Safe Harbor",
    description: "HUD designates specific IBC editions as Safe Harbors for FHA compliance."
  },
  {
    source: "cabo",
    target: "icc",
    type: "merged-into",
    label: "Merged 1994",
    description: "CABO merged into the newly formed International Code Council in 1994."
  },
  {
    source: "cabo",
    target: "ansi",
    type: "secretariat",
    label: "Secretariat 1987",
    description: "CABO received the A117.1 secretariat from Easter Seal Society in 1987."
  },
  {
    source: "access-board",
    target: "icc",
    type: "harmonized",
    label: "Harmonization",
    description: "Decade-long alignment project (1994\u20132004) synchronized ADAAG with IBC/A117.1."
  }
];

// --------------------------------------------------
// Key Concepts
// --------------------------------------------------
window.AppData.KEY_CONCEPTS = [
  {
    id: "compliance-gap",
    title: "The Compliance Gap",
    shortDescription: "Federal standards are static and update on decadal timelines. Private model codes are dynamic and update every 3\u20135 years. The gap between them widens over time.",
    fullDescription: "The U.S. accessibility framework is defined by two parallel governance systems operating at different speeds. The private sector model codes (ICC A117.1 and IBC) are the engines of modernization, updating every 3\u20135 years to reflect new anthropometrics, new technologies, and new social needs. Federal enforcement machinery (DOJ and HUD) operates on a decadal timeline, leaving enforceable civil rights standards frozen in the past. This creates a bifurcated reality: the 'Code Reality' (ICC, local inspectors, modern precision) vs. the 'Civil Rights Reality' (DOJ/courts, litigation, older standards).",
    examples: [
      "67-inch turning space required by local code (2017) vs. 60-inch in ADA (2010)",
      "EV charging station specs in ICC A117.1-2017; absent from ADA Standards",
      "Adult changing tables required by IBC 2024; absent from ADA Standards",
      "The 2010 ADA Standards are now over 14 years old with no update scheduled"
    ],
    relatedEvents: ["a117-2017", "standards-2010", "web-rule-2024"],
    color: "#EF4444"
  },
  {
    id: "adoption-lag",
    title: "Adoption Lag",
    shortDescription: "Guidelines are published years\u2014sometimes a full decade\u2014before they become enforceable law.",
    fullDescription: "The Access Board publishes updated guidelines through a rigorous rulemaking process, but these have no legal effect until adopted by enforcement agencies (DOJ, DOT). The most striking example: the 2004 ADA/ABA Guidelines were not adopted by DOJ until September 2010\u2014a six-year gap. During this period, the 'best practice' guidelines and model codes were modern and harmonized, but the enforceable federal law remained the obsolete 1991 Standards. This lag solidified the industry's reliance on ICC products as the practical day-to-day reference.",
    examples: [
      "2004 Guidelines published \u2192 2010 Standards adopted (6-year lag)",
      "During 2004\u20132010, industry operated in flux between old law and new best practice",
      "The 2010 Standards themselves are now over 14 years old with no successor"
    ],
    relatedEvents: ["guidelines-2004", "standards-2010"],
    color: "#F59E0B"
  },
  {
    id: "safe-harbor",
    title: "Safe Harbor Doctrine",
    shortDescription: "HUD-approved codes that guarantee FHA compliance for housing\u2014but no cherry-picking between them is allowed.",
    fullDescription: "The Fair Housing Act does not mandate a specific building code. Instead, HUD designates 'Safe Harbor' documents. If a building is designed and constructed in accordance with a Safe Harbor, HUD will not find an FHA violation. Current Safe Harbors include ICC A117.1-2009 and IBC editions 2009, 2012, 2015, and 2018. The critical constraint: no cherry-picking. A designer must select one Safe Harbor and follow it entirely. If a city amends the IBC, the code may no longer qualify as the recognized Safe Harbor unless the amendments provide equivalent or greater access.",
    examples: [
      "Cannot mix bathroom dimensions from IBC 2018 with reach heights from FHA Design Manual",
      "For over a decade (2000\u20132015), HUD only recognized older standards as Safe Harbors",
      "Designing to the modern IBC (required for permit) did not guarantee FHA compliance until the 2021 update",
      "Local IBC amendments may void Safe Harbor protection"
    ],
    relatedEvents: ["hud-2021", "fhaa-1988"],
    color: "#8B5CF6"
  },
  {
    id: "dual-compliance",
    title: "Dual Compliance",
    shortDescription: "Many projects must satisfy both federal civil rights law (ADA) and local building codes (IBC) simultaneously\u2014and the requirements may differ.",
    fullDescription: "A single project may be subject to: the local building code (based on IBC, enforced by building dept), federal ADA Standards (enforced by DOJ via litigation), ABA standards (if federal funds are involved), FHA requirements (if multi-family housing), and potentially state-specific codes (California Title 24, Texas TAS). These codes can contain conflicting technical specifications. The practical result: designers must meet the 'most stringent' requirement from all applicable codes. The Harmonization Project (1994\u20132004) reduced but did not eliminate these conflicts.",
    examples: [
      "California: must comply with both ADA (federal civil rights liability) and Title 24 (state construction law)",
      "Texas TAS: DOJ-certified as meeting ADA, providing stronger legal defense than most states",
      "1990s 'liability pincers': complying with BOCA/UBC could violate ADA, or vice versa",
      "A building can be code-compliant but still face ADA 'barrier removal' lawsuits"
    ],
    relatedEvents: ["ada-1990", "harmonization-1994"],
    color: "#06B6D4"
  },
  {
    id: "scoping-vs-technical",
    title: "Scoping vs. Technical",
    shortDescription: "Scoping requirements define WHAT must be accessible. Technical requirements define HOW to make it accessible.",
    fullDescription: "The IBC and A117.1 separate these functions into two books: IBC Chapters 10, 11, and 34 determine what must be accessible (scoping)\u2014for example, 'at least 50% of public entrances.' A117.1 provides how to construct each element (technical)\u2014for example, 'ramp slope shall not exceed 1:12.' In the ADA Standards, both scoping (Chapters 1\u20132) and technical specs (Chapters 3\u201310) are contained in a single document. Understanding this separation is essential for navigating the compliance landscape.",
    examples: [
      "Scoping: 'At least 50% of public entrances shall be accessible' (IBC Ch 11)",
      "Technical: 'Water closet centerline shall be 16\u201318 inches from side wall' (A117.1)",
      "Scoping: 'Accessible route to all functional areas' (IBC Ch 11)",
      "Technical: 'Ramp slope shall not exceed 1:12' (A117.1)"
    ],
    relatedEvents: ["guidelines-2004", "a117-2017"],
    color: "#10B981"
  },
  {
    id: "anthropometric-divergence",
    title: "60\u2033 vs. 67\u2033 Turning Space",
    shortDescription: "Modern powered wheelchairs outgrew the 1980s data. Model codes updated the turning space; federal law has not.",
    fullDescription: "The 2010 ADA Standards require a 60-inch diameter circular turning space, based on manual wheelchair data from 1980. Research conducted between 2010 and 2015 showed that powered wheelchairs and scooters\u2014now the majority of mobility devices\u2014are longer and require a larger turning radius. ICC A117.1-2017 increased the requirement to 67 inches. Architects in jurisdictions that have adopted IBC 2021 or 2024 (which reference A117.1-2017) must design to 67 inches. While complying with 67 inches satisfies the ADA (it provides greater access), it increases restroom and corridor footprint, impacting construction costs\u2014a 'compliance tax.'",
    examples: [
      "60-inch turning space: ADA 2010, based on 1980 manual wheelchair data",
      "67-inch turning space: ICC A117.1-2017, based on modern powered wheelchair data",
      "7-inch difference significantly impacts restroom layouts and leasable square footage",
      "Federal 60\u2033 standard is obsolete in practice but remains the legal civil rights minimum"
    ],
    relatedEvents: ["a117-2017", "standards-2010", "ansi-1961"],
    color: "#EC4899"
  },
  {
    id: "emerging-gaps",
    title: "Emerging Frontiers",
    shortDescription: "Digital accessibility, adult changing tables, and EV charging\u2014the ICC is leading where federal standards are silent.",
    fullDescription: "Three areas demonstrate the governance framework straining under technological and demographic change: (1) Digital accessibility\u2014the ADA doesn't mention websites, leading to years of conflicting court rulings until the 2024 DOJ rule mandated WCAG 2.1 AA for state/local government digital services; (2) Adult Changing Tables\u2014required by IBC 2024 in large assembly and mercantile occupancies, but absent from ADA Standards; (3) EV Charging\u2014the Access Board has only issued non-enforceable 'Technical Assistance' documents, while ICC A117.1-2017 Section 502.11 includes detailed, enforceable technical criteria. The private model code system is now leading the federal government in defining inclusivity.",
    examples: [
      "2024 DOJ rule: WCAG 2.1 AA for state/local websites (compliance by 2026/2027)",
      "IBC 2024: Adult Changing Stations required in airports, malls, stadiums",
      "ICC A117.1-2017 Section 502.11: EV charging station accessibility specs",
      "Access Board EV guidance is advisory only\u2014not enforceable"
    ],
    relatedEvents: ["web-rule-2024", "a117-2017"],
    color: "#F97316"
  }
];

// --------------------------------------------------
// Document Flow Chains (for the flow diagram)
// --------------------------------------------------
window.AppData.DOCUMENT_FLOWS = {
  federalTrack: {
    id: "federal",
    label: "Federal Civil Rights Track",
    color: "#EFF6FF",
    steps: [
      { id: "research", label: "Research &\nAnthropometrics", org: "access-board", type: "input" },
      { id: "guidelines", label: "Guidelines\n(ADAAG)", org: "access-board", type: "process" },
      { id: "standards", label: "Standards\n(2010 ADA)", org: "doj", type: "process" },
      { id: "federal-law", label: "Federal Law\n(Civil Rights)", org: "doj", type: "output" },
      { id: "litigation", label: "Enforcement via\nLitigation/Complaints", org: "doj", type: "enforcement" }
    ]
  },
  privateTrack: {
    id: "private",
    label: "Private Model Code Track",
    color: "#ECFDF5",
    steps: [
      { id: "consensus", label: "Consensus\nCommittee (ASC A117)", org: "ansi", type: "input" },
      { id: "a117", label: "ICC A117.1\n(Technical Standard)", org: "ansi", type: "process" },
      { id: "ibc", label: "IBC References\nA117.1", org: "icc", type: "process" },
      { id: "adoption", label: "State/Local\nAdoption", org: "local-govt", type: "process" },
      { id: "local-law", label: "Local Building\nCode (Law)", org: "local-govt", type: "output" },
      { id: "inspection", label: "Enforcement via\nPermitting & Inspection", org: "local-govt", type: "enforcement" }
    ]
  },
  housingTrack: {
    id: "housing",
    label: "Housing Track",
    color: "#F5F3FF",
    steps: [
      { id: "fha-law", label: "Fair Housing\nAct (1988)", org: "hud", type: "input" },
      { id: "fha-guidelines", label: "FHA Design\nGuidelines", org: "hud", type: "process" },
      { id: "safe-harbor-step", label: "Safe Harbor\nDesignation", org: "hud", type: "process" },
      { id: "validated-code", label: "Approved IBC\nEditions", org: "icc", type: "output" }
    ]
  }
};

// --------------------------------------------------
// Cross-track connections (for the flow diagram)
// --------------------------------------------------
window.AppData.CROSS_TRACK_CONNECTIONS = [
  {
    fromTrack: "federal",
    fromStep: "guidelines",
    toTrack: "private",
    toStep: "a117",
    label: "Harmonization\n(1994\u20132004)",
    style: "dashed"
  },
  {
    fromTrack: "housing",
    fromStep: "safe-harbor-step",
    toTrack: "private",
    toStep: "ibc",
    label: "Validates IBC\neditions",
    style: "dashed"
  }
];

// --------------------------------------------------
// Category metadata (for legend/styling)
// --------------------------------------------------
window.AppData.CATEGORIES = {
  law:       { label: "Law / Legislation",   color: "#DC2626", stroke: "solid" },
  standard:  { label: "Enforceable Standard", color: "#2563EB", stroke: "dashed" },
  guideline: { label: "Advisory Guideline",  color: "#F59E0B", stroke: "dotted" },
  milestone: { label: "Structural Milestone", color: "#8B5CF6", stroke: "solid" },
  rule:      { label: "Administrative Rule",  color: "#EC4899", stroke: "solid" }
};

// --------------------------------------------------
// Virtual nodes (endpoints in the org diagram)
// --------------------------------------------------
window.AppData.VIRTUAL_NODES = [
  {
    id: "local-govt",
    name: "Local Government",
    shortName: "Local Govt",
    type: "local",
    role: "Adoption & Enforcement",
    description: "State and local jurisdictions that adopt the IBC as their building code. Local building departments enforce through plan review, permitting, and inspection.",
    color: "#6B7280"
  },
  {
    id: "public",
    name: "Built Environment",
    shortName: "Buildings",
    type: "endpoint",
    role: "The Result",
    description: "The physical built environment\u2014buildings, facilities, and spaces\u2014where accessibility requirements are ultimately realized through both federal civil rights law and local building codes.",
    color: "#374151"
  }
];
