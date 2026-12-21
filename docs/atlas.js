// Offline city guide. Geographic anchors and offset labels in a 400 × 520 view.
const layers = {
  shuttle: ["CES shuttle", "#c45b12", "8 5"],
  rail: ["Monorail", "#2364c8", ""],
  loop: ["Loop", "#00785b", ""],
  walk: ["Walk", "#803a9c", "2 5"],
  car: ["Ride", "#536270", "6 6"],
  f1: ["F1 streets", "#c33638", "3 3"],
};
const areas = {
  vegas: {
    name: "Las Vegas",
    caption: "Downtown → Strip → LAS",
    roads: [
      "M38 520 L46 330 Q50 200 168 80 L213 0",
      "M242 10 L142 214 L99 325 L87 520",
      "M0 316 L116 316 L187 302 L400 302",
      "M0 361 H400",
      "M0 413 H400",
      "M0 224 H400",
      "M0 176 H400",
      "M0 104 H400",
      "M201 332 V520",
      "M236 191 V478",
      "M125 251 L166 268 H400",
      "M155 302 V412",
      "M0 63 L176 64 L290 0",
      "M165 0 L294 123 L329 196",
    ],
    labels: [
      [67, 210, "I-15", -65],
      [105, 303, "THE STRIP", -70],
      [285, 356, "FLAMINGO RD", 0],
      [288, 410, "TROPICANA", 0],
      [314, 129, "DOWNTOWN", 0],
    ],
    paths: [
      ["car", "M201 475 L233 435 L236 193 Q259 128 211 63"],
      ["shuttle", "M211 63 Q136 127 136 225 L150 249 L207 278"],
      [
        "rail",
        "M200 198 L198 226 L171 252 L163 270 L147 290 L139 338 L134 363 L129 386 L116 412",
      ],
      ["loop", "M152 232 L155 251 L180 262 L207 278"],
      ["walk", "M139 338 L122 333 L128 314 L155 305 L175 319"],
      ["f1", "M100 343 L111 317 L155 305 M155 337 L157 389 L95 389 L100 350"],
    ],
    points: [
      [
        211,
        63,
        132,
        40,
        "Golden Nugget",
        "hotel",
        "129 Fremont St · Route 5 at Carson Tower. CES shuttle to West or South Hall.",
        "Golden Nugget Las Vegas",
      ],
      [
        197,
        56,
        72,
        96,
        "Plaza",
        "bus",
        "Request this tour pickup in advance.",
        "Plaza Hotel and Casino Las Vegas",
      ],
      [
        222,
        54,
        317,
        82,
        "Fremont St",
        "city",
        "Evening walk by the hotel.",
        "Fremont Street Experience",
      ],
      [
        155,
        251,
        93,
        174,
        "LVCC West",
        "bus",
        "Shuttle stop · Walk to North Hall.",
        "LVCC West Hall",
      ],
      [
        180,
        251,
        304,
        165,
        "North Hall",
        "robot",
        "Jan 7–8 · Robotics and manipulation.",
        "LVCC North Hall Las Vegas",
      ],
      [
        207,
        278,
        312,
        240,
        "South Hall 3",
        "robot",
        "Jan 6 · Upper level. Route 5 serves South Hall.",
        "LVCC South Hall Las Vegas",
      ],
      [
        102,
        309,
        66,
        260,
        "Treasure Is.",
        "hotel",
        "Default tour pickup · Confirm before Jan 9.",
        "Treasure Island Las Vegas",
      ],
      [
        127,
        308,
        61,
        319,
        "Venetian",
        "hotel",
        "Venetian Expo · CES shuttle area.",
        "Venetian Expo Las Vegas",
      ],
      [
        175,
        319,
        284,
        313,
        "Sphere",
        "sphere",
        "Exterior photo from public walkways.",
        "Sphere Las Vegas",
      ],
      [
        139,
        338,
        60,
        375,
        "The LINQ",
        "food",
        "In-N-Out opens 10:30.",
        "In-N-Out Burger 3545 S Las Vegas Blvd",
      ],
      [
        155,
        368,
        276,
        386,
        "F1 streets",
        "flag",
        "Koval Lane is part of the circuit. Other public sections include Sands and the Strip.",
        "Koval Lane and Flamingo Road Las Vegas",
      ],
      [
        116,
        412,
        86,
        454,
        "MGM Grand",
        "train",
        "Southern monorail terminus.",
        "MGM Grand Monorail Station",
      ],
      [
        201,
        475,
        288,
        472,
        "LAS · T3",
        "flight",
        "T3 Level 0 · AS740 on screens → CES West by United. Garage valet level for Uber.",
        "Harry Reid Airport Terminal 3",
      ],
    ],
  },
  ces: {
    name: "LVCC",
    caption: "Convention centre · Campus overview",
    roads: [
      "M85 0 V520",
      "M0 285 H400",
      "M105 0 L105 254 L200 520",
      "M0 148 H400",
    ],
    labels: [[78, 281, "PARADISE RD", -90]],
    paths: [
      ["rail", "M125 0 V218 L105 257 L90 520"],
      ["loop", "M58 92 L55 203 L215 270 L285 369"],
      ["walk", "M55 203 L164 193 L215 270 L285 369"],
      ["shuttle", "M15 0 V220 L77 289 L255 404"],
    ],
    points: [
      [
        55,
        203,
        73,
        127,
        "West Hall",
        "bus",
        "Route 5 · Transfer to North on foot.",
        "Las Vegas Convention Center West Hall",
      ],
      [
        191,
        194,
        264,
        124,
        "North Hall",
        "robot",
        "Franka 10118 · NEURA 11522 · Zengo 13715.",
        "Las Vegas Convention Center North Hall",
      ],
      [
        105,
        257,
        83,
        329,
        "Monorail",
        "train",
        "Harrah’s / The LINQ station.",
        "Las Vegas Convention Center Monorail Station",
      ],
      [
        215,
        270,
        302,
        245,
        "Central",
        "train",
        "Loop access at Central Plaza.",
        "LVCC Central Plaza",
      ],
      [
        285,
        369,
        283,
        444,
        "South Hall 3",
        "robot",
        "Upper level · Robbyant 40749 · Dyna 40714 · Novus 40779.",
        "Las Vegas Convention Center South Hall",
      ],
    ],
  },
  lax: {
    name: "LAX",
    caption: "Los Angeles · 6h 21m connection",
    coast: "M0 0 L61 0 Q99 160 176 238 L218 520 H0Z",
    roads: [
      "M80 87 L354 51",
      "M80 87 L191 217 L208 289 L247 391 H400",
      "M290 0 L326 178 L316 520",
      "M65 0 L180 163 L207 232",
    ],
    labels: [[120, 339, "PACIFIC", 0]],
    paths: [
      [
        "car",
        "M252 396 Q283 347 264 275 L183 211 L94 97 L105 104 L199 207 L282 270 L302 402",
      ],
    ],
    points: [
      [
        94,
        97,
        171,
        69,
        "Santa Monica",
        "pier",
        "GTA V · Del Perro Pier. Frame the wheel and coaster from the beach. Return Uber by 12:30.",
        "Santa Monica Pier",
      ],
      [
        252,
        396,
        181,
        446,
        "Terminal B",
        "flight",
        "CX884 · Immigration and bags.",
        "LAX Tom Bradley International Terminal",
      ],
      [
        302,
        402,
        323,
        331,
        "Terminal 6",
        "flight",
        "AS740 · Back by 13:41.",
        "LAX Terminal 6",
      ],
    ],
  },
  sfo: {
    name: "SFO",
    caption: "Bay Area · 5h 02m connection",
    coast:
      "M0 0 H400 V520 H339 L224 414 L186 293 L215 152 L185 69 L92 71 L60 213 L61 520 H0Z",
    roads: ["M120 106 L115 325 L203 486", "M180 92 L148 192 L182 326 L232 467"],
    labels: [[298, 217, "SF BAY", 0]],
    paths: [
      ["rail", "M212 395 L138 303 L135 173 L209 110"],
      ["car", "M212 395 L176 218 L208 120 L181 79"],
      ["walk", "M209 110 L214 108"],
    ],
    points: [
      [
        181,
        79,
        104,
        49,
        "Pier 39",
        "pier",
        "Longer layovers only.",
        "Pier 39 San Francisco",
      ],
      [
        214,
        108,
        310,
        134,
        "Ferry Building",
        "city",
        "Embarcadero · Longer layovers only.",
        "Ferry Building San Francisco",
      ],
      [
        212,
        395,
        128,
        367,
        "SFO · T1",
        "flight",
        "Arrive 17:53 · AS634.",
        "SFO Harvey Milk Terminal 1",
      ],
      [
        204,
        387,
        289,
        456,
        "International",
        "flight",
        "CX873 · 18:55 target · Islands 7–11.",
        "SFO International Terminal",
      ],
    ],
  },
};
// Approximate representative locations, independent of the illustrated grid.
// Hall anchors use nearby Loop stops; straight-line distances exclude walking detours.
const anchors = {
  "Golden Nugget": [36.17078, -115.14456],
  Plaza: [36.17189, -115.14694],
  "Fremont St": [36.17072, -115.14393],
  "LVCC West": [36.13307, -115.15977],
  "West Hall": [36.13307, -115.15977],
  "North Hall": [36.13293, -115.15273],
  "South Hall 3": [36.12819, -115.14659],
  "Treasure Is.": [36.12462, -115.17198],
  Venetian: [36.12214, -115.16527],
  Sphere: [36.12111, -115.16194],
  "The LINQ": [36.11881, -115.1685],
  "F1 streets": [36.11514, -115.16414],
  "MGM Grand": [36.10252, -115.16787],
  "LAS · T3": [36.08534, -115.13678],
  Monorail: [36.1295, -115.1544],
  Central: [36.13131, -115.1527],
};
const travelTimes = {
  "Santa Monica": "LAX ↔ Santa Monica",
  "Terminal B": "LAX ↔ Santa Monica",
  "Terminal 6": "LAX ↔ Santa Monica",
  "Pier 39": "From SFO",
  "Ferry Building": "From SFO",
  "SFO · T1": "From SFO",
  International: "From SFO",
};
function directDistance(from, to) {
  const [a, b] = anchors[from],
    [c, d] = anchors[to],
    rad = Math.PI / 180;
  const h =
    Math.sin(((c - a) * rad) / 2) ** 2 +
    Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(((d - b) * rad) / 2) ** 2;
  const m = 12742000 * Math.asin(Math.sqrt(h));
  return m < 1000
    ? Math.round(m / 10) * 10 + " m"
    : (m / 1000).toFixed(1) + " km";
}
// Offline estimates. Keep the selected route separate from network service intervals.
function travelOptions(from, to) {
  const normalize = (s) => (s === "West Hall" ? "LVCC West" : s);
  const a = normalize(from),
    b = normalize(to);
  const pair = [a, b],
    has = (t) => pair.includes(t);
  const i = localRoutes.names.indexOf(a),
    j = localRoutes.names.indexOf(b);
  const campus = [
    "LVCC West",
    "South Hall 3",
    "North Hall",
    "Monorail",
    "Central",
  ];
  const inside = campus.includes(a) && campus.includes(b);
  const modes = [];
  if (!has("LAS · T3")) modes.push(["Walk", localRoutes.walk[i][j]]);
  if (!inside && !(has("Golden Nugget") && has("Fremont St"))) {
    const car =
      a === "LAS · T3" && b === "Golden Nugget" ? 22 : localRoutes.drive[i][j];
    modes.push(["Car", car]);
  }
  const trains = { "The LINQ": 4, "MGM Grand": 9, Monorail: 0 };
  if (a in trains && b in trains)
    modes.push(["Rail", Math.abs(trains[a] - trains[b])]);
  if (inside && has("LVCC West") && has("South Hall 3"))
    modes.push(["Loop", 2]);
  const notes = [];
  if (inside && !modes.some((m) => m[0] === "Loop"))
    notes.push("Loop · West ↔ South ~2 min via Central");
  if (
    has("Golden Nugget") &&
    pair.some((s) => campus.includes(s) || s === "Venetian")
  )
    notes.push("Route 5 · Every 20 min peak / 30 min midday · Ride varies");
  if (has("Venetian") && pair.some((s) => campus.includes(s)))
    notes.push("Tech Express · Every 10 min from Central Plaza");
  if (
    !inside &&
    pair.some((s) => campus.includes(s)) &&
    (has("The LINQ") || has("MGM Grand")) &&
    !has("Monorail")
  )
    notes.push(
      "LVCC station → " +
        (has("The LINQ") ? "LINQ · 4 min" : "MGM · ~9 min") +
        " by rail",
    );
  if (has("MGM Grand") || has("The LINQ") || has("Monorail"))
    notes.push("Monorail · Every 4–8 min");
  return { modes, notes };
}
function travelPanel(from, title) {
  const block = element("div", undefined, "metric");
  const modes = element("div", undefined, "modeList");
  function add(mode, time) {
    const entry = element("span", mode + " ");
    entry.append(element("b", time));
    modes.append(entry);
  }
  if (from) {
    const { modes: times, notes } = travelOptions(from, title);
    block.append(
      element("small", "From " + from + " · Estimates without waits"),
    );
    for (const [label, t] of times) add(label, "~" + t + " min");
    block.append(modes);
    for (const item of notes) block.append(element("p", item));
  } else {
    block.append(element("small", travelTimes[title]));
    if (areas.lax.points.some((p) => p[4] === title)) {
      add("Car out", "~29 min");
      add("Back", "~33 min");
      block.append(
        modes,
        element(
          "p",
          "Santa Monica → Metro Center · 55–60 min rail + free terminal shuttle",
        ),
        element("p", "K ↔ E at Expo/Crenshaw · Shuttle every ~10 min"),
      );
    } else {
      add("Wharf by car", "~38 min");
      add("BART downtown", "~30 min");
      block.append(
        modes,
        element("p", "One way · Stay at SFO for the 18:55 target"),
      );
    }
  }
  return block;
}

function buildAtlas(root) {
  const box = element("div", undefined, "atlas"),
    switcher = element("div", undefined, "areaSwitch"),
    canvas = element("div", undefined, "canvas"),
    legend = element("div", undefined, "legend"),
    panel = element("div", undefined, "place");
  root.append(box);
  box.append(switcher, canvas, legend, panel);
  const credit = link(
    "Routes © OpenStreetMap contributors · OSRM",
    "https://www.openstreetmap.org/copyright",
  );
  credit.className = "credit";
  box.append(credit);
  const ns = "http://www.w3.org/2000/svg";
  function svg(tag, props = {}, parent) {
    const node = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
    parent.append(node);
    return node;
  }
  function button(label, handler, parent) {
    const b = element("button", label);
    b.onclick = handler;
    parent.append(b);
    return b;
  }
  const drawing = svg(
    "svg",
    {
      viewBox: "0 0 400 520",
      role: "group",
      "aria-label": "Interactive landmark guide",
    },
    canvas,
  );
  let origin;
  let x = 200,
    y = 260,
    z = 1,
    area,
    points = [];
  function render() {
    x = Math.max(200 / z, Math.min(400 - 200 / z, x));
    y = Math.max(260 / z, Math.min(520 - 260 / z, y));
    drawing.setAttribute(
      "viewBox",
      [x - 200 / z, y - 260 / z, 400 / z, 520 / z].join(" "),
    );
  }
  function zoom(f, px = 0, py = 0) {
    const before = z;
    z = Math.min(5, Math.max(1, z * f));
    x += px * (1 / before - 1 / z);
    y += py * (1 / before - 1 / z);
    render();
  }
  function reset() {
    x = 200;
    y = 260;
    z = 1;
    render();
    points.forEach((el, i) => {
      el.classList.remove("selected");
      el.classList.toggle("origin", area.points[i][4] === origin);
    });
    panel.replaceChildren(
      element("b", area.caption),
      element(
        "p",
        origin
          ? "Tap a pin for travel times from " + origin + ". Schematic routes."
          : "Tap a pin for travel times · Schematic routes",
      ),
    );
  }
  const controls = element("div", undefined, "controls");
  canvas.append(controls);
  button("+", () => zoom(1.35), controls).ariaLabel = "Zoom in";
  button("−", () => zoom(1 / 1.35), controls).ariaLabel = "Zoom out";
  button("Fit", reset, controls);
  const full = button(
    "Expand",
    () => {
      full.textContent = box.classList.toggle("expanded") ? "Close" : "Expand";
    },
    controls,
  );
  box.onkeydown = (e) => {
    if (e.key === "Escape" && box.classList.contains("expanded")) full.click();
  };
  function select(i) {
    const [px, py, lx, ly, title, , note, place] = area.points[i];
    points.forEach((el, j) => el.classList.toggle("selected", i === j));
    z = 1.65;
    x = (px + lx) / 2;
    y = (py + ly) / 2;
    render();
    panel.replaceChildren(
      element("b", title),
      link(
        "Directions ↗",
        "https://www.google.com/maps/dir/?api=1&destination=" +
          encodeURIComponent(place),
      ),
    );
    const route = panel.querySelector("a");
    let planned;
    if (origin) {
      const from =
        origin === title
          ? area === areas.ces
            ? title === "Central"
              ? "West Hall"
              : "Central"
            : title === "Golden Nugget"
              ? "LAS · T3"
              : "Golden Nugget"
          : origin;
      route.before(travelPanel(from, title));
      const source = area.points.find((p) => p[4] === from);
      planned = link(
        "Route ↗",
        route.href + "&origin=" + encodeURIComponent(source[7]),
      );
      route.textContent = "From me ↗";
      if (title !== origin)
        button(
          "Start here",
          () => {
            origin = title;
            reset();
          },
          panel,
        );
    }
    if (!origin) route.before(travelPanel(null, title));
    route.before(element("p", note));
    if (planned) route.before(planned);
    const offline = element("a", "Offline guide");
    const guide =
      area === areas.lax
        ? "LAX"
        : area === areas.sfo
          ? "SFO"
          : title === "LAS · T3"
            ? "LAS"
            : area === areas.ces ||
                title.includes("Hall") ||
                title.startsWith("LVCC") ||
                title === "Golden Nugget"
              ? "CES"
              : ["Treasure Is.", "Plaza"].includes(title)
                ? "9"
                : "Strip";
    offline.href = "#info-" + guide;
    panel.append(offline);
    if (area === areas.ces || title.includes("Hall"))
      panel.append(link("Floor plans ↗", campus));
    const overlap =
      panel.getBoundingClientRect().bottom -
      document.querySelector(".tabs").getBoundingClientRect().top +
      8;
    if (!box.classList.contains("expanded") && overlap > 0)
      window.scrollBy(0, overlap);
  }
  function loadArea(key) {
    area = areas[key];
    origin =
      area === areas.vegas
        ? "Golden Nugget"
        : area === areas.ces
          ? "Central"
          : null;
    points = [];
    for (const b of switcher.children)
      b.setAttribute("aria-pressed", b.dataset.key === key);
    drawing.replaceChildren();
    legend.replaceChildren();
    const defs = svg("defs", {}, drawing);
    const pattern = svg(
      "pattern",
      { id: "blocks", width: 45, height: 33, patternUnits: "userSpaceOnUse" },
      defs,
    );
    svg("rect", { width: 42, height: 30, rx: 4, fill: "#f2e5c9" }, pattern);
    svg("rect", { width: 400, height: 520, fill: "url(#blocks)" }, drawing);
    if (area.coast) svg("path", { d: area.coast, fill: "#b2dedf" }, drawing);
    else {
      for (const [cx, cy, r] of [
        [352, 45, 54],
        [32, 164, 21],
        [357, 480, 60],
        [321, 305, 19],
        [16, 394, 33],
      ])
        svg(
          "ellipse",
          { cx, cy, rx: r, ry: r * 0.68, fill: "#cbdcb8" },
          drawing,
        );
      for (const [cx, cy] of [
        [25, 54],
        [339, 31],
        [348, 449],
        [28, 207],
      ])
        svg(
          "path",
          {
            d: "M-18 7L-6 -11L1 0L9 -7L20 7Z",
            fill: "#d6b78d",
            transform: "translate(" + cx + " " + cy + ")",
          },
          drawing,
        );
    }
    for (const d of area.roads)
      svg(
        "path",
        { d, fill: "none", stroke: "#fffdf5", "stroke-width": 6 },
        drawing,
      );
    for (const [x, y, t, a] of area.labels)
      svg(
        "text",
        {
          x,
          y,
          transform: "rotate(" + a + " " + x + " " + y + ")",
          class: "street",
        },
        drawing,
      ).textContent = t;
    svg("text", { x: 15, y: 23, class: "street" }, drawing).textContent = "↑ N";
    for (const [kind, d] of area.paths) {
      const [label, color, dash] = layers[kind];
      const g = svg("g", {}, drawing);
      svg(
        "path",
        {
          d,
          fill: "none",
          stroke: color,
          "stroke-width": 3.4,
          "stroke-linecap": "round",
          "stroke-dasharray": dash,
        },
        g,
      );
      if (key === "vegas" && kind === "rail")
        for (const [cx, cy] of [
          [200, 198],
          [198, 226],
          [163, 270],
          [139, 338],
          [134, 363],
          [129, 386],
          [116, 412],
        ])
          svg(
            "circle",
            { cx, cy, r: 3.6, fill: "#fff", stroke: color, "stroke-width": 2 },
            g,
          );
      const b = button(
        key === "sfo" && kind === "rail" ? "BART" : label,
        () => {
          const on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", on);
          g.style.display = on ? "" : "none";
        },
        legend,
      );
      b.style.setProperty("--line", color);
      b.setAttribute("aria-pressed", "true");
    }
    for (const [x, y, lx, ly] of area.points) {
      svg(
        "line",
        {
          x1: x,
          y1: y,
          x2: lx,
          y2: ly,
          stroke: "#536576",
          "stroke-width": 1.3,
        },
        drawing,
      );
      svg(
        "circle",
        {
          cx: x,
          cy: y,
          r: 4,
          fill: "#193448",
          stroke: "white",
          "stroke-width": 1.5,
        },
        drawing,
      );
    }
    area.points.forEach(([px, py, x, y, title, type], i) => {
      const g = svg(
        "g",
        {
          role: "button",
          tabindex: 0,
          "aria-label": title,
          class: "pin",
          transform: "translate(" + x + " " + y + ")",
        },
        drawing,
      );
      points.push(g);
      const width = Math.max(58, title.length * 7.2 + 14);
      svg(
        "rect",
        { x: -width / 2, y: -29, width, height: 58, fill: "transparent" },
        g,
      );
      svg(
        "circle",
        {
          cy: -8,
          r: 21,
          fill: "#fffaf0",
          stroke: "#ffffff",
          "stroke-width": 2,
        },
        g,
      );
      const icon = stamp(type);
      icon.setAttribute("x", -19);
      icon.setAttribute("y", -27);
      icon.setAttribute("width", 38);
      icon.setAttribute("height", 38);
      g.append(icon);
      svg(
        "rect",
        { x: -width / 2, y: 10, width, height: 21, rx: 7, class: "plate" },
        g,
      );
      svg("text", { y: 25, "text-anchor": "middle" }, g).textContent = title;
      g.onclick = () => select(i);
      g.onkeydown = (e) => {
        if (["Enter", " "].includes(e.key)) {
          e.preventDefault();
          select(i);
        }
      };
    });
    reset();
  }
  for (const [key, item] of Object.entries(areas))
    button(item.name, () => loadArea(key), switcher).dataset.key = key;
  loadArea("vegas");
  const touches = new Map();
  let previous, drag;
  function measure() {
    const [a, b] = [...touches.values()];
    return {
      x: b ? (a.x + b.x) / 2 : a.x,
      y: b ? (a.y + b.y) / 2 : a.y,
      d: b ? Math.hypot(a.x - b.x, a.y - b.y) : 0,
    };
  }
  function offset(p) {
    const r = drawing.getBoundingClientRect();
    const scale = Math.min(r.width / 400, r.height / 520);
    return [
      (p.x - r.left - r.width / 2) / scale,
      (p.y - r.top - r.height / 2) / scale,
    ];
  }
  drawing.onwheel = (e) => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * 0.0018), ...offset(e));
  };
  drawing.onpointerdown = (e) => {
    if (!touches.size) drag = false;
    touches.set(e.pointerId, e);
    previous = measure();
    e.target.setPointerCapture(e.pointerId);
  };
  drawing.onpointermove = (e) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, e);
    const m = measure(),
      [a, b] = offset(m),
      [c, d] = offset(previous);
    if (!drag && !m.d && Math.hypot(c - a, d - b) < 4) return;
    drag = true;
    x += (c - a) / z;
    y += (d - b) / z;
    zoom(previous.d && m.d ? m.d / previous.d : 1, a, b);
    previous = m;
  };
  drawing.onpointercancel = drawing.onpointerup = (e) => {
    touches.delete(e.pointerId);
    if (touches.size) previous = measure();
  };
  drawing.addEventListener(
    "click",
    (e) => {
      if (drag && e.detail) e.stopPropagation();
    },
    true,
  );
}
