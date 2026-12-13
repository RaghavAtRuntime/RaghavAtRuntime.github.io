/*
  Inline SVG icon markup used by js/site.js. Each icon is a list of child elements;
  colour, stroke and sizing come from the CSS for the container (.fact-icon,
  .contact-list .icon, .skill-card svg), so the markup here stays minimal.
*/
window.siteIcons = {
  fact: {
    location: [
      '<path d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z"/>',
      '<circle cx="12" cy="10" r="2.5"/>',
    ],
    role: [
      '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/>',
      '<path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/>',
      '<path d="M3.5 12.5h17"/>',
    ],
    education: [
      '<path d="M3 8.5 12 4l9 4.5-9 4.5L3 8.5Z"/>',
      '<path d="M7 10.8v3.7c0 1.5 2.2 3 5 3s5-1.5 5-3v-3.7"/>',
    ],
    credential: [
      '<path d="M7 4.5h10a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z"/>',
      '<path d="M9 8.5h6M9 12h6M9 15.5h4"/>',
    ],
  },

  contact: {
    email: [
      '<path d="M3 6h18v12H3z" stroke-linejoin="round" />',
      '<path d="M3 6l9 7 9-7" stroke-linejoin="round" />',
    ],
    linkedin: [
      '<path d="M9 15l6-6M15 15V9H9" stroke-linecap="round" stroke-linejoin="round" />',
      '<rect x="3" y="3" width="18" height="18" rx="2" />',
    ],
    github: [
      '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" />',
      '<path d="M13.2 5.5 10.8 18.5" stroke-linecap="round" />',
    ],
    document: [
      '<path d="M6.5 3.5h7l4 4v13h-11z" stroke-linejoin="round" />',
      '<path d="M13.5 3.5v4h4M9 12.5h6M9 16h6" stroke-linecap="round" stroke-linejoin="round" />',
    ],
  },

  skill: {
    // Decision tree: a root splitting into leaves.
    model: [
      '<circle cx="12" cy="5" r="1.8"></circle>',
      '<circle cx="6" cy="12.5" r="1.8"></circle>',
      '<circle cx="18" cy="12.5" r="1.8"></circle>',
      '<circle cx="3.8" cy="19.5" r="1.4"></circle>',
      '<circle cx="8.2" cy="19.5" r="1.4"></circle>',
      '<path d="M10.8 6.4 7.2 11M13.2 6.4l3.6 4.6M5.3 14.2l-1 3.9M6.7 14.2l1 3.9"></path>',
    ],
    // A cluster of points with one outlier circled.
    anomaly: [
      '<circle cx="6" cy="15" r="1.1"></circle>',
      '<circle cx="9" cy="17" r="1.1"></circle>',
      '<circle cx="8" cy="13" r="1.1"></circle>',
      '<circle cx="11" cy="14.5" r="1.1"></circle>',
      '<circle cx="5.5" cy="18.5" r="1.1"></circle>',
      '<circle cx="17.5" cy="6.5" r="1.1"></circle>',
      '<circle cx="17.5" cy="6.5" r="3.6"></circle>',
    ],
    // Train window, then a later test window.
    validate: [
      '<path d="M3.5 19.5h17"></path>',
      '<rect x="4" y="8" width="9" height="8" rx="1"></rect>',
      '<rect x="15" y="8" width="5" height="8" rx="1"></rect>',
      '<path d="M16 4.5l1.5 1.5 3-3"></path>',
    ],
    // A rising price line with a protective floor.
    finance: [
      '<path d="M3.5 19.5h17"></path>',
      '<path d="M4.5 15.5l4-4 3.5 2.5 6.5-7"></path>',
      '<path d="M15 7h3.5v3.5"></path>',
      '<path d="M4.5 17.5h15" stroke-dasharray="2 2"></path>',
    ],
    // Three stages joined by a flow.
    pipeline: [
      '<rect x="3" y="9" width="5" height="6" rx="1"></rect>',
      '<rect x="9.5" y="9" width="5" height="6" rx="1"></rect>',
      '<rect x="16" y="9" width="5" height="6" rx="1"></rect>',
      '<path d="M8 12h1.5M14.5 12H16"></path>',
      '<path d="M5.5 9V6h13v3"></path>',
    ],
    narrative: [
      '<path d="M6 6.5h12"></path>',
      '<path d="M6 11h12"></path>',
      '<path d="M6 15.5h8"></path>',
      '<path d="M6 18.5h9"></path>',
      '<path d="M17 15.5l2 2 3-4"></path>',
    ],
  },
};
