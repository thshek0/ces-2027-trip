// Shared outline symbols for navigation and connections.
function symbol(name) {
  const drawings = {
    schedule:
      '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 15l2.5 2.5L15 13"/>',
    map: '<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/>',
    info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.5"/>',
    picks:
      '<path d="m12 3 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8-4.2-4.1 5.8-.8Z"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
    flight:
      '<path d="m3 13 7 1 9-10q4-2 2 2L12 16l1 6-2-1-3-5-5-1zM14 9 4 6l2-2 11 2"/>',
    car: '<path d="M3 17v-6l3-6h12l3 6v6H3Zm0-6h18M6 14h2m8 0h2M5 17v2m14-2v2"/>',
    bus: '<rect x="5" y="3" width="14" height="16" rx="3"/><path d="M5 12h14M8 16h1m6 0h1M8 19v2m8-2v2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    range:
      '<circle cx="4" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M6 12h12"/>',
  };
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  for (const [k, v] of Object.entries({
    viewBox: "0 0 24 24",
    width: 20,
    height: 20,
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 1.8,
    "stroke-linejoin": "round",
    "stroke-linecap": "round",
    "aria-hidden": "true",
  }))
    s.setAttribute(k, v);
  s.innerHTML = drawings[name];
  return s;
}
// Local illustrated stamps, rendered without network requests.
function stamp(type) {
  const shapes = {
    star: '<path fill="#efaf61" d="M32 5L40 23L60 25L45 39L49 58L32 48L15 58L19 39L4 25L24 23Z"/>',
    dome: '<path fill="#94ccc7" d="M12 39A20 20 0 0 1 52 39Z"/><path fill="#fff" d="M8 39H56V54H8Z"/><path d="M23 39Q23 23 32 19V9L46 5M17 46H47"/>',
    vista:
      '<path fill="#98c49c" d="M4 54L25 13L36 31L45 21L60 54Z"/><path stroke="white" stroke-width="5" d="M22 35V44M29 35V44M36 35V44M43 35V44"/>',
    waves:
      '<circle fill="#ffc34d" cx="32" cy="21" r="13"/><path fill="#56bcc9" d="M4 37Q11 29 18 37T32 37T46 37T60 37V52H4Z"/>',
    flag: '<path d="M15 55V8"/><path fill="white" d="M16 10H54V38H16Z"/><path fill="#193448" d="M16 10h12v14H16ZM28 24h13v14H28ZM41 10h13v14H41Z"/>',
    train:
      '<rect x="11" y="7" width="42" height="40" rx="9" fill="#689ad7"/><rect x="16" y="13" width="32" height="20" rx="6" fill="white"/><path d="M21 40h2m18 0h2M20 47l-7 10m31-10 7 10M15 54h34"/>',
    city: '<path fill="#d28760" d="M8 55V17h17v12h8V7h16v30h8v18Z"/><path d="M14 23h5m-5 7h5m-5 7h5m18-23h7m-7 8h7m-7 8h7"/>',
    flight:
      '<path fill="#fff" d="m6 33 20-7 5-19q3-5 6 0l3 19 19 7v5l-20-2-1 12 6 5v3l-11-2-11 2v-3l6-5-1-12-21 2Z" transform="rotate(35 32 32)"/>',
    bags: '<path d="M26 19V9h12v10M21 50v6m22-6v6"/><rect x="12" y="18" width="40" height="33" rx="6" fill="#ffc569"/><path d="M21 19v31m22-31v31"/>',
    pier: '<circle cx="29" cy="27" r="20" fill="#fff3d1"/><path d="M9 27h40M29 7v40M15 13l28 28m0-28L15 41m4 10 10-24 10 24M4 51h56"/><path stroke="#dc583c" stroke-width="6" d="M9 27h1m38 0h1M29 7h1M15 13h1m27 0h1"/>',
    robot:
      '<path d="M32 8v9M7 27v12m50-12v12"/><rect x="11" y="16" width="42" height="34" rx="9" fill="white"/><rect x="17" y="23" width="30" height="16" rx="6" fill="#183c53"/><path stroke="#83f6ca" d="M25 29v4m14-4v4"/><path d="M27 44h10"/><circle fill="#ff8565" cx="32" cy="8" r="4"/>',
    sphere:
      '<circle cx="32" cy="32" r="24" fill="#ffca61"/><ellipse cx="32" cy="32" rx="11" ry="24"/><path d="M8 32h48M13 17q19 9 38 0M13 47q19-9 38 0"/>',
    canyon:
      '<circle fill="#ffd476" stroke="none" cx="40" cy="19" r="13"/><path fill="#f68c61" d="M0 22h16l5 12h9l6 14 8-17h13l7-13v46H0Z"/><path fill="#bd5337" d="m0 35 12 2 5 12h9l10 15H0Zm64 1-10 5-9 23h19Z"/><path stroke="#acedea" d="m33 49 10 5-9 4 8 6"/>',
    clock:
      '<circle fill="#fff" cx="32" cy="32" r="24"/><path d="M32 15v17l13 7"/><circle cx="32" cy="32" r="3" fill="#fb795f"/>',
    hotel:
      '<path fill="#ffce71" d="M13 55V16h12V8h14v8h12v39Z"/><path d="M8 55h48M22 24h3m6 0h3m6 0h3m-21 9h3m6 0h3m6 0h3M27 55V43h10v12"/>',
    bus: '<rect x="12" y="10" width="40" height="40" rx="8" fill="#87dfc4"/><rect x="17" y="17" width="30" height="18" rx="4" fill="white"/><path d="M20 42h3m18 0h3M19 50v5m26-5v5M32 17v18"/>',
    badge:
      '<path d="m18 2 14 21L46 2"/><rect x="14" y="18" width="36" height="39" rx="4" fill="white"/><path d="M24 26h16"/><circle fill="#81d8d7" cx="32" cy="37" r="6"/><path d="M23 49h18"/>',
    food: '<path fill="#ffcc77" d="M9 28q2-18 23-18t23 18Zm0 14h46q0 11-11 11H20Q9 53 9 42Z"/><rect x="8" y="31" width="48" height="9" rx="4" fill="#d37755"/><path stroke="#4b9661" d="m9 30 13 4 12-5 13 5 8-4"/>',
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 64 64");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "stamp " + type);
  svg.innerHTML =
    '<g stroke="#18384c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none">' +
    (shapes[type] || shapes[type === "train" ? "bus" : "hotel"]) +
    "</g>";
  return svg;
}
// Crisp offline brand/event logo badges for Time-Sensitive cards.
function brandBadge(key) {
  const specs = {
    agility: {
      bg: "#111827",
      fg: "#34d399",
      inner:
        '<path d="M13 33 L21 12 L27 12 L35 33 M17 25 H31" stroke="#34d399" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="24" y="42" text-anchor="middle" font-size="7.5" font-weight="800" fill="#e5e7eb" font-family="system-ui,sans-serif">DIGIT 5</text>',
    },
    nvidia: {
      bg: "#76b900",
      fg: "#ffffff",
      inner:
        '<path d="M10 23 C14 14 28 12 37 19 C33 27 21 29 14 24 C17 19 26 18 31 21 C28 24 22 25 18 23" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/><text x="24" y="41" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">NVIDIA</text>',
    },
    wanaichef: {
      bg: "#c2410c",
      fg: "#ffffff",
      inner:
        '<path d="M16 25 V29 H32 V25 M15 24 C12 24 12 17 17 17 C18 12 30 12 31 17 C36 17 36 24 33 24 Z" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" fill="none"/><text x="24" y="41" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">AIChef</text>',
    },
    ces: {
      bg: "#0f2a44",
      fg: "#2dd4bf",
      inner:
        '<rect x="7" y="9" width="34" height="22" rx="5" fill="#173c5e"/><text x="24" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#2dd4bf" font-family="system-ui,sans-serif">CES</text><text x="24" y="41" text-anchor="middle" font-size="7.5" font-weight="700" fill="#cbd5e1" font-family="system-ui,sans-serif">2027</text>',
    },
    "ces-home": {
      bg: "#0f766e",
      fg: "#ffffff",
      inner:
        '<path d="M12 23 L24 12 L36 23 M16 21 V31 H32 V21" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="24" y="41" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ccfbf1" font-family="system-ui,sans-serif">HOME</text>',
    },
    "ces-science": {
      bg: "#312e81",
      fg: "#a5b4fc",
      inner:
        '<path d="M20 12 H28 M22 12 V19 L14 30 H34 L26 19 V12" stroke="#c7d2fe" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="24" y="41" text-anchor="middle" font-size="7.5" font-weight="800" fill="#e0e7ff" font-family="system-ui,sans-serif">LAB AI</text>',
    },
    yimu: {
      bg: "#4c1d95",
      fg: "#67e8f9",
      inner:
        '<circle cx="24" cy="20" r="9" stroke="#67e8f9" stroke-width="2.4" fill="none"/><circle cx="24" cy="20" r="3.5" fill="#67e8f9"/><text x="24" y="41" text-anchor="middle" font-size="7.8" font-weight="800" fill="#f5f3ff" font-family="system-ui,sans-serif">YIMU</text>',
    },
    startup: {
      bg: "#1e293b",
      fg: "#fbbf24",
      inner:
        '<path d="M13 28 L21 20 L26 24 L35 13 M29 13 H35 V19" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="24" y="41" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fef3c7" font-family="system-ui,sans-serif">VC 27</text>',
    },
    epic: {
      bg: "#be123c",
      fg: "#ffffff",
      inner:
        '<text x="24" y="25" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">EPIC</text><text x="24" y="39" text-anchor="middle" font-size="7" font-weight="700" fill="#ffe4e6" font-family="system-ui,sans-serif">DEMO</text>',
    },
  };
  const spec = specs[key] || specs.ces;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 48 48");
  svg.setAttribute("width", "48");
  svg.setAttribute("height", "48");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "tsLogo");
  svg.innerHTML =
    '<rect width="48" height="48" rx="12" fill="' +
    spec.bg +
    '"/>' +
    spec.inner;
  return svg;
}

