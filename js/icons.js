/*
  Inline SVG icons used by js/site.js. Each icon is a list of child elements;
  stroke, colour and size come from CSS, so the markup stays minimal.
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
    email: ['<path d="M3 6h18v12H3z"/>', '<path d="M3 6l9 7 9-7"/>'],
    linkedin: [
      '<rect x="3" y="3" width="18" height="18" rx="3"/>',
      '<path d="M8 10.5V16M8 7.6v.1M12 16v-5.5M12 13c0-1.6 1-2.6 2.3-2.6S16.5 11.2 16.5 13v3"/>',
    ],
    github: [
      '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4"/>',
      '<path d="M13.2 5.5 10.8 18.5"/>',
    ],
    document: [
      '<path d="M6.5 3.5h7l4 4v13h-11z"/>',
      '<path d="M13.5 3.5v4h4M9 12.5h6M9 16h6"/>',
    ],
    copy: [
      '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/>',
      '<path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    ],
    check: ['<path d="m5 12.5 4.5 4.5L19 7.5"/>'],
    arrow: ['<path d="M7 17 17 7M9 7h8v8"/>'],
  },

  hobby: {
    guitar: [
      '<path d="M14.5 9.5 20 4"/>',
      '<path d="m18.5 3 2.5 2.5"/>',
      '<path d="M10.8 9.3a3.2 3.2 0 0 0-4.5.6l-.4.5a3 3 0 0 1-1.6 1A2.6 2.6 0 0 0 2.4 15c.4 2.4 3.3 5.3 5.7 5.6a2.6 2.6 0 0 0 3.6-1.9 3 3 0 0 1 1-1.6l.5-.4a3.2 3.2 0 0 0 .6-4.5Z"/>',
      '<circle cx="9" cy="15" r="1.4"/>',
    ],
    paw: [
      '<path d="M12 20c-3 0-5.5-1.5-5.5-3.8 0-2.6 2.6-4.7 5.5-4.7s5.5 2.1 5.5 4.7C17.5 18.5 15 20 12 20Z"/>',
      '<ellipse cx="5.2" cy="10.2" rx="1.7" ry="2.2"/>',
      '<ellipse cx="9.2" cy="6.2" rx="1.7" ry="2.3"/>',
      '<ellipse cx="14.8" cy="6.2" rx="1.7" ry="2.3"/>',
      '<ellipse cx="18.8" cy="10.2" rx="1.7" ry="2.2"/>',
    ],
    climb: [
      '<path d="M3 20 9.5 8l4 6 2.5-3.5L21 20Z"/>',
      '<path d="m7.8 11.2 1.7 1.3 1.6-1.2"/>',
      '<circle cx="17.5" cy="5" r="1.6"/>',
    ],
    squash: [
      '<ellipse cx="9.5" cy="8.5" rx="5" ry="6" transform="rotate(-35 9.5 8.5)"/>',
      '<path d="m13 13 7 7"/>',
      '<circle cx="19" cy="5" r="1.6"/>',
    ],
    gaming: [
      '<path d="M7 7.5h10a4 4 0 0 1 3.9 4.8l-.9 4.4a2 2 0 0 1-3.4 1L14.5 15.5h-5L7.4 17.7a2 2 0 0 1-3.4-1l-.9-4.4A4 4 0 0 1 7 7.5Z"/>',
      '<path d="M7.5 10.5v3M6 12h3"/>',
      '<circle cx="15.5" cy="11" r=".6"/>',
      '<circle cx="17" cy="13" r=".6"/>',
    ],
  },
};
