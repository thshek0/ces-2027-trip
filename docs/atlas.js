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
        197,
        358,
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
        113,
        475,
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
      [
        75,
        392,
        41,
        428,
        "C Space",
        "hotel",
        "ARIA · Bus 7 to the Tour Bus Area. Follow convention signs for ARIA East or West.",
        "ARIA Convention Center Las Vegas",
      ],
    ],
    outlines: [
      "M136 231H171V238H215V265H228V293H186V275H136Z",
      "M108 298H148V327H108Z",
      "M53 363H89V408H48V384H53Z",
    ],
    targets: {
      "C Space": "cspace",
      Venetian: "venetian",
      "LVCC West": "ces",
      "North Hall": "ces",
      "South Hall 3": "ces",
    },
    extras: { "C Space": "CES · Media & advertising" },
  },
  lax: {
    name: "LAX",
    caption: "LAX · Santa Monica photo stop",
    coast: "M0 166Q77 204 102 290L148 520H0Z",
    roads: [
      "M45 196L312 238H400",
      "M100 287L333 234",
      "M122 392L326 238L235 132L220 0",
      "M156 0L147 238L198 414H400",
      "M61 0L181 134H386",
    ],
    labels: [
      [42, 357, "PACIFIC", 0],
      [253, 486, "LAX · LSIA", 0],
    ],
    paths: [
      ["car", "M140 415L157 351L126 266L62 214L82 219L160 265L191 345L232 427"],
    ],
    points: [
      [
        62,
        214,
        69,
        161,
        "Santa Monica",
        "pier",
        "GTA V · Del Perro Pier. Frame the wheel and coaster from the beach. Return Uber by 12:30.",
        "Santa Monica Pier",
      ],
      [
        140,
        415,
        83,
        451,
        "Terminal B",
        "flight",
        "CX884 · Immigration and bags.",
        "LAX Tom Bradley International Terminal",
      ],
      [
        232,
        427,
        319,
        422,
        "Terminal 6",
        "flight",
        "AS740 · Back by 13:41.",
        "LAX Terminal 6",
      ],
      [
        102,
        290,
        66,
        276,
        "Venice Beach",
        "waves",
        "Vespucci Beach · Photograph the outdoor gym and boardwalk at Muscle Beach.",
        "Muscle Beach Venice California",
      ],
      [
        218,
        79,
        146,
        51,
        "Hollywood Sign",
        "vista",
        "Vinewood Sign · Frame the hillside letters from Lake Hollywood Park.",
        "Lake Hollywood Park Los Angeles",
      ],
      [
        288,
        99,
        329,
        88,
        "Griffith",
        "dome",
        "Galileo Observatory · Frame the domes with the LA skyline behind them.",
        "Griffith Observatory Los Angeles",
      ],
      [
        211,
        137,
        186,
        159,
        "TCL Chinese",
        "city",
        "The Oriental · Match the theatre façade and handprints on Hollywood Boulevard.",
        "TCL Chinese Theatre Hollywood",
      ],
      [
        235,
        141,
        304,
        182,
        "Walk of Fame",
        "star",
        "Vinewood · Photograph the pavement stars along Hollywood Boulevard.",
        "Hollywood Walk of Fame",
      ],
      [
        326,
        238,
        320,
        284,
        "Downtown LA",
        "city",
        "Downtown Los Santos · Look up at the towers around the US Bank Tower.",
        "US Bank Tower Los Angeles",
      ],
      [
        187,
        409,
        209,
        357,
        "Theme Building",
        "dome",
        "Los Santos International · Look for the white arches from the terminal area.",
        "LAX Theme Building",
      ],
    ],
    hint: "Request Uber by 12:30 PT · Other GTA V pins are for a longer visit.",
    extras: {
      "Venice Beach": "GTA V · Longer visit only",
      "Hollywood Sign": "GTA V · Longer visit only",
      Griffith: "GTA V · Longer visit only",
      "TCL Chinese": "GTA V · Longer visit only",
      "Walk of Fame": "GTA V · Longer visit only",
      "Downtown LA": "GTA V · Longer visit only",
      "Theme Building": "LAX · Airport landmark",
    },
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
  ces: {
    name: "LVCC",
    caption: "LVCC · Robotics demos · 6–8 Jan",
    roads: [
      "M85 0 V520",
      "M0 285 H400",
      "M105 0 L105 254 L200 520",
      "M0 148 H400",
    ],
    labels: [
      [78, 281, "PARADISE RD", -90],
      [306, 288, "CENTRAL HALL", 0],
      [204, 66, "LVCC CAMPUS", 0],
    ],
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
        "L1: Qualcomm 4901 · Kia/Atlas 5319 · Ameca 6401. L2: W232 talks & Mobis W317–W321.",
        "Las Vegas Convention Center West Hall",
      ],
      [
        191,
        194,
        264,
        124,
        "North Hall",
        "robot",
        "L1 · 21 robotics booths: Enter N1 (10118 Franka) and sweep west to 133xx & 14037.",
        "Las Vegas Convention Center North Hall",
      ],
      [
        105,
        257,
        83,
        329,
        "Monorail",
        "train",
        "LVCC Station · Ride south to Harrah’s / The LINQ.",
        "Las Vegas Convention Center Monorail Station",
      ],
      [
        215,
        270,
        302,
        245,
        "Central",
        "train",
        "Central Hall L1 (LG 21108 · Bosch 22307 · Roborock 24108 · Qwen 24635) + Plaza CP719 AMD.",
        "LVCC Central Plaza",
      ],
      [
        285,
        369,
        283,
        444,
        "South Hall 3",
        "robot",
        "Upper Level (L2) · 11 booths: YIMU 40036 · MORPHI 41008 · Astribot 41252 · Robbyant 40749.",
        "Las Vegas Convention Center South Hall",
      ],
    ],
    outlines: [
      "M9 78H81V148H137V112H298V166H388V312H376V412H223V323H130V245H9Z",
    ],
    blocks: [
      "M17 88H74V232H17Z",
      "M149 125H285V205H149Z",
      "M231 213H378V300H231Z",
      "M233 332H366V400H233Z",
    ],
  },
  venetian: {
    name: "Venetian",
    caption: "Venetian · Kitchen AI & Eureka Park · 8 Jan",
    hint: "Expo floors shown side by side · Tap a hall for exact booths.",
    diagram: true,
    official: "https://www.ces.tech/media/nc4b3iqn/venetian-map-ces2027.pdf",
    outlines: ["M14 91H386V468H14Z"],
    blocks: [
      "M26 113H190V266H26Z",
      "M210 113H374V266H210Z",
      "M26 311H374V453H26Z",
    ],
    roads: ["M0 70H400"],
    labels: [
      [49, 61, "SANDS AVE", 0],
      [108, 141, "EXPO · LEVEL 1", 0],
      [292, 141, "EXPO · LEVEL 2", 0],
      [200, 340, "VENETIAN RESORT", 0],
    ],
    paths: [["walk", "M106 242V288H294V242M198 288V355"]],
    points: [
      [
        106,
        242,
        106,
        191,
        "Eureka Park",
        "robot",
        "Hall G (L1) · 134 robotics startups (#60215 O-ID, #61047 NovaX), Startup Stage & CTA 2028 Sales.",
        "Venetian Expo Las Vegas",
      ],
      [
        294,
        242,
        294,
        191,
        "Halls A–D",
        "badge",
        "Level 2 · wan AIChef 51929 · SwitchBot 52755 · AutoLife 50732 · QUORRA 53432.",
        "Venetian Expo Las Vegas",
      ],
      [
        198,
        355,
        198,
        400,
        "Venetian",
        "hotel",
        "Follow Expo signs from the casino. Take the escalators for Hall G or Halls A–D.",
        "The Venetian Resort Las Vegas",
      ],
      [
        211,
        71,
        154,
        41,
        "Tech Express",
        "bus",
        "Sands Ave curbside → LVCC Central Plaza. For Golden Nugget, use Route 5 underground.",
        "Venetian Expo Sands Avenue Las Vegas",
      ],
    ],
    extras: {
      "Eureka Park": "Level 1 · Startup Zone",
      "Halls A–D": "Level 2 · Exhibit Halls",
      Venetian: "Resort → Expo",
      "Tech Express": "6–8 Jan · 07:30–18:30 · Every 10 min",
    },
  },
  cspace: {
    name: "C Space",
    caption: "C Space · Optional · Media & advertising",
    hint: "Tap a venue for connections · Schematic walking links.",
    official: "https://www.ces.tech/media/brxhbspe/c-space-map-ces2027.pdf",
    roads: ["M370 0V520", "M0 154H370", "M165 276H370"],
    labels: [
      [360, 314, "THE STRIP", -90],
      [63, 260, "SKY BRIDGE", 0],
    ],
    outlines: ["M100 44H340V367H310V482H76V376H14V165H100Z"],
    blocks: [
      "M110 53H328V140H110Z",
      "M32 175H148V243H32Z",
      "M198 175H329V254H198Z",
      "M26 284H329V357H26Z",
      "M89 389H298V471H89Z",
    ],
    paths: [["walk", "M170 322L148 213L188 144M148 213H204M170 322H129"]],
    points: [
      [
        188,
        138,
        197,
        97,
        "Bellagio",
        "hotel",
        "Use the signed indoor connection via Vdara for ARIA.",
        "Bellagio Las Vegas",
      ],
      [
        148,
        213,
        86,
        201,
        "Vdara",
        "hotel",
        "Follow Sky Bridge signs for Bellagio or Cosmopolitan. Return via Vdara for ARIA East.",
        "Vdara Hotel Las Vegas",
      ],
      [
        204,
        213,
        267,
        207,
        "Cosmopolitan",
        "city",
        "Follow signs for the pedestrian bridge to Vdara and Bellagio.",
        "The Cosmopolitan of Las Vegas",
      ],
      [
        129,
        322,
        82,
        313,
        "ARIA West",
        "badge",
        "Check the room name and level before crossing to the East wing.",
        "ARIA Convention Center Las Vegas",
      ],
      [
        170,
        322,
        247,
        313,
        "ARIA East",
        "badge",
        "From the Tour Bus Area follow convention signs. Continue via Vdara for the Sky Bridge.",
        "ARIA Convention Center Las Vegas",
      ],
      [
        189,
        390,
        188,
        431,
        "Park MGM",
        "hotel",
        "South of ARIA. Check your meeting invitation for the exact room.",
        "Park MGM Las Vegas",
      ],
    ],
    extras: {
      Bellagio: "Sky Bridge · Indoor walkway",
      Vdara: "Sky Bridge · Indoor walkway",
      Cosmopolitan: "Sky Bridge · Indoor walkway",
      "ARIA West": "West · Levels 1–3",
      "ARIA East": "Bus 7 · ARIA Tour Bus Area",
      "Park MGM": "C Space · South",
    },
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
        area.hint ??
          (origin
            ? "Tap a pin for travel times from " +
              origin +
              ". Schematic routes."
            : "Tap a pin for travel times · Schematic routes"),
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
    const extra = area.extras?.[title],
      target = area.targets?.[title];
    if (origin && !extra) {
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
    if (extra) route.before(element("div", extra, "metric"));
    else if (!origin) route.before(travelPanel(null, title));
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
            : target ||
                area.official ||
                area === areas.ces ||
                title.includes("Hall") ||
                title.startsWith("LVCC") ||
                title === "Golden Nugget"
              ? "CES"
              : ["Treasure Is.", "Plaza"].includes(title)
                ? "9"
                : "Strip";
    offline.href = "#info-" + guide;
    panel.append(offline);
    if (target) {
      const open = element("a", areas[target].name + " map →");
      open.href = "#map-" + target;
      panel.append(open);
    }
    if (typeof cesPicks !== "undefined" && cesPicks.hallMeta) {
      const pinToZone = {
        "South Hall 3": "LVCC South Hall 3",
        Central: "LVCC Central Hall",
        "North Hall": "LVCC North Hall",
        "West Hall": "LVCC West Hall",
        "LVCC West": "LVCC West Hall",
        "Halls A–D": "Venetian Expo",
        "Eureka Park": "Venetian Expo",
        Venetian: "Venetian Expo",
      };
      const zone = pinToZone[title];
      const hm = zone && cesPicks.hallMeta[zone];
      if (hm) {
        const allB = [
          ...(cesPicks.topPriority || []),
          ...(cesPicks.mustSee || []),
          ...(cesPicks.worthALook || []),
          ...(cesPicks.directory || []),
        ].filter((b) => b.zone === zone);
        if (allB.length) {
          const indoor = element("a", "Indoor booth map →");
          indoor.href = "#ces-floor-" + hm.key;
          panel.append(indoor);
          const roster = element("div", undefined, "atlasRoster");
          for (const b of allB) {
            const clean = b.name
              .split(" · ")[0]
              .replace(/\s*\([^)]*[^\x00-\x7f][^)]*\)/g, "");
            const tag = /^\d/.test(b.booth) ? "#" + b.booth : b.booth;
            const tierNum = b.tier ?? 3;
            const chip = link(
              tag + " · " + clean + " (T" + tierNum + ") ↗",
              typeof boothFloorUrl === "function"
                ? boothFloorUrl(b)
                : campus,
            );
            chip.className = "atlasBooth t" + tierNum;
            roster.append(chip);
          }
          const wrap = details(
            allB.length + " target booths in " + hm.short,
            roster,
          );
          wrap.className = "atlasRosterDet";
          wrap.open = area === areas.ces || area === areas.venetian;
          panel.append(wrap);
        }
      }
    }
    if (area.official || area === areas.ces || target)
      panel.append(
        link(
          "Floor plans ↗",
          area.official || areas[target]?.official || campus,
        ),
      );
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
    else if (key === "vegas") {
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
    for (const d of area.outlines ?? [])
      svg(
        "path",
        {
          d,
          fill: "#61c7ba",
          "fill-opacity": 0.24,
          stroke: "#12625c",
          "stroke-width": 2.5,
          "stroke-dasharray": "6 3",
          "stroke-linejoin": "round",
        },
        drawing,
      );
    for (const d of area.blocks ?? [])
      svg(
        "path",
        { d, fill: "#a4d5ca", stroke: "#388880", "stroke-width": 1.4 },
        drawing,
      );
    if (key === "lax")
      legend.append(element("strong", "Santa Monica · Uber back by 12:30 PT"));
    if (area.outlines)
      legend.append(element("span", "Campus · Schematic boundary", "boundary"));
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
    if (!area.diagram)
      svg("text", { x: 15, y: 23, class: "street" }, drawing).textContent =
        "↑ N";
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
    button(
      item.name,
      () => {
        history.replaceState(
          null,
          "",
          key === "vegas" ? "#map" : "#map-" + key,
        );
        loadArea(key);
      },
      switcher,
    ).dataset.key = key;
  const start = location.hash.slice(5);
  loadArea(Object.hasOwn(areas, start) ? start : "vegas");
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
