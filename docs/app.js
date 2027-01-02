const get = (s) => document.querySelector(s);
const pac = "America/Los_Angeles",
  asia = "Asia/Hong_Kong";
function localParts(d, zone) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const fields = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  return {
    date: fields.day + " " + fields.month,
    time: fields.hour + ":" + fields.minute,
  };
}
function local(d, zone) {
  const { date, time } = localParts(d, zone);
  return date + ", " + time;
}
function tick() {
  get("#pt").textContent = local(new Date(), pac) + " PT";
  get("#hk").textContent = local(new Date(), asia) + " HKT";
}
tick();
setInterval(tick, 15000);

const { days, updated } = itinerary;
get("#updated").textContent = updated;
const number = (day) => Number(day.date.slice(-2));
const weekday = (day) =>
  new Date(day.date).toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
const todayIn = (zone) =>
  new Date().toLocaleDateString("sv-SE", { timeZone: zone });

function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
const all = days.flatMap((day) =>
  day.events.map((e) => ({ ...e, date: day.date })),
);
const flights = all.filter((e) => e.flight);
const campus =
  "https://www.ces.tech/explore-ces/maps-and-locations/lvcc-campus/";
const booths = "https://ces.live/guides/embodied-ai";
const hotel = "Golden Nugget Las Vegas";
const storageKey = "ces-2027-trip:v1";
let state = { stars: [], rides: {}, enrolled: [] },
  saved = true;
try {
  const previous = JSON.parse(localStorage.getItem(storageKey));
  if (previous?.rides && Array.isArray(previous.stars)) {
    state = {
      ...previous,
      enrolled: Array.isArray(previous.enrolled) ? previous.enrolled : [],
    };
  }
} catch {
  saved = false;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    saved = true;
  } catch {
    saved = false;
  }
  get("#saveStatus").textContent = saved
    ? ""
    : "Storage unavailable · Changes last for this session only";
}
function link(label, url) {
  const a = element("a", label);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
const map = (place) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(place);
const uber = (place) =>
  "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=" +
  encodeURIComponent(place) +
  "&dropoff[nickname]=" +
  encodeURIComponent(place);
const at = (date, t, zone = "PT") =>
  new Date(date + "T" + t + ":00" + (zone === "HKT" ? "+08:00" : "-08:00"));
function details(title, body) {
  const node = element("details");
  node.append(element("summary", title), body);
  return node;
}
const statusUrl = (f) =>
  f.code.startsWith("CX")
    ? "https://www.cathaypacific.com/cx/en_HK/prepare-trip/flight-status.html"
    : "https://www.alaskaair.com/schedule";
function terminal(t) {
  return t === "I" ? "International" : "T" + t;
}
function scheduleRow(e) {
  const f = e.flight;
  const row = element(
    "article",
    undefined,
    "stop " + (e.icon === "clock" || e.id === "stop-35" ? "important" : ""),
  );
  const time = element("aside");
  const timed = /^\d\d:\d\d$/.test(e.time);
  time.append(element("b", e.time, timed ? "" : "soft"));
  if (timed) {
    const hk = e.zone === "HKT";
    time.append(element("span", hk ? "HKT" : "PT"));
    const { date, time: t } = localParts(
      at(e.date, e.time, e.zone),
      hk ? pac : asia,
    );
    time.append(
      element("small", t + (hk ? " PT" : " HK")),
      element("small", date),
    );
  }
  const body = element("div", undefined, "body"),
    detail = element("details"),
    head = element("summary");
  const name = element("div", undefined, "name");
  const shortTitle = e.title.split(" · ")[0];
  name.append(
    element(
      "strong",
      f ? f.from + " → " + f.to : e.icon === "robot" ? e.title : shortTitle,
    ),
  );
  if (e.status) name.append(element("small", e.status.split(" · ")[0], "tag"));
  const titleLine = element("div", undefined, "titleLine");
  titleLine.append(name, stamp(e.icon));
  head.append(titleLine);
  const lines = [...e.points];
  if (f)
    lines.unshift(
      f.code +
        " · " +
        terminal(f.fromTerminal) +
        " → " +
        terminal(f.toTerminal) +
        " · " +
        f.arrival +
        (f.to === "HKG" ? " HKT · 12 Jan" : " PT"),
    );
  const bullets = element("ul", undefined, "action");
  for (const text of lines) bullets.append(element("li", text));
  head.append(bullets);
  const more = element("div", undefined, "more");
  if (!f && shortTitle !== e.title && e.icon !== "robot")
    more.append(element("b", e.title.slice(shortTitle.length + 3)));
  if (e.status?.includes(" · ")) more.append(element("div", e.status));
  if (e.photoTips) {
    more.append(element("b", "GTA V · Del Perro Pier"));
    const sequence = element("ol");
    for (const tip of e.photoTips) sequence.append(element("li", tip));
    more.append(sequence);
  }
  if (f)
    more.append(
      element(
        "b",
        e.action + " · " + f.bags + " checked bag" + (f.bags === 1 ? "" : "s"),
      ),
      link("Check flight ↗", statusUrl(f)),
    );
  if (!lines.includes(e.note)) {
    const actions = e.note.split(/(?<=\.) (?=[A-Z])/);
    if (actions.length > 1) {
      const list = element("ul");
      actions.forEach((action) => list.append(element("li", action)));
      more.append(list);
    } else more.append(element("p", e.note));
  }
  if (e.link) more.append(link(e.link.label + " ↗", e.link.url));
  if (e.icon === "robot" && e.link?.url !== booths)
    more.append(link("Booth guide ↗", booths));
  const guideKey =
    {
      "hkg-checkin": "HKG",
      "stop-0": "HKG",
      "stop-1": "LAX",
      "stop-2": "LAX",
      "stop-3": "LAX",
      "stop-4": "LAX",
      "stop-5": "LAS",
      "stop-6": "LAS",
      "stop-26": "Strip",
      "stop-33": "Strip",
      "stop-34": "Strip",
      "stop-46": "HKG",
    }[e.id] ||
    (["06", "07", "08"].includes(e.date.slice(-2))
      ? "CES"
      : e.date.endsWith("09")
        ? "9"
        : e.id === "stop-37" || e.id === "stop-36" || e.id === "stop-35"
          ? "LAS"
          : e.date.endsWith("10")
            ? "SFO"
            : "");
  if (e.campusMap) {
    const map = element("a", areas[e.campusMap].name + " map →");
    map.href = "#map-" + e.campusMap;
    more.append(map);
  }
  if (guideKey) {
    const shortcut = element("a", "Offline guide →");
    shortcut.href = "#info-" + guideKey;
    more.append(shortcut);
  }
  detail.append(head, more);
  const bar = element("div", undefined, "bar");
  const rooms = e.icon === "robot";
  const pin = link("", rooms ? campus : map(e.map));
  pin.title = rooms ? "Floor plan" : "Map";
  pin.setAttribute("aria-label", pin.title + " · " + e.title);
  pin.append(symbol(rooms ? "map" : "pin"));
  bar.append(pin);
  if (e.uber)
    bar.append(
      link(
        "Uber ↗",
        uber(e.id === "stop-35" ? "Harry Reid Airport Terminal 3" : e.map),
      ),
    );
  if ([2, 40, 41].includes(Number(e.id.slice(5))))
    bar.append(
      link(
        "Return ↗",
        uber(
          e.id === "stop-2"
            ? "LAX Terminal 6"
            : "San Francisco International Terminal",
        ),
      ),
    );
  const star = element("button", undefined, "star");
  function mark() {
    const on = state.stars.includes(e.id);
    star.textContent = on ? "★" : "☆";
    star.setAttribute("aria-pressed", String(on));
    star.setAttribute("aria-label", "Favourite " + e.title);
  }
  mark();
  star.onclick = () => {
    state.stars = state.stars.includes(e.id)
      ? state.stars.filter((id) => id !== e.id)
      : [...state.stars, e.id];
    save();
    mark();
    if (get("#saved")) drawSaved();
  };
  bar.append(star);
  body.append(detail, bar);
  row.append(time, body);
  return row;
}
function drawSaved() {
  const block = get("#saved");
  const stars = all.filter((e) => state.stars.includes(e.id));
  const pickStars = [
    ...cesPicks.timeSensitive.map((i) => ({
      id: i.id,
      label: i.dayLabel + " · " + i.time + " — " + i.title,
      sub: i.where,
    })),
    ...[
      ...(cesPicks.topPriority || []),
      ...cesPicks.mustSee,
      ...(cesPicks.worthALook || []),
      ...(cesPicks.directory || []),
    ].map((b) => ({
      id: b.id,
      label:
        (/^\d/.test(b.booth) ? "#" + b.booth : b.booth) + " · " + b.name,
      sub: "T" + (b.tier ?? 1) + " · " + b.dayLabel + " · " + b.zone,
    })),
  ].filter((p) => state.stars.includes(p.id));
  block.replaceChildren(element("h3", "Favourites · 收藏"));
  if (!stars.length && !pickStars.length)
    block.append(
      element("p", "Tap ☆ in Schedule or CES Picks to save stops on this device."),
    );
  for (const p of pickStars) {
    const line = element("div", undefined, "fact");
    const a = element("a", p.label + " →");
    a.href = "#ces";
    line.append(element("span", p.sub), a);
    block.append(line);
  }
  for (const e of stars)
    block.append(element("small", e.date.slice(-2) + " JAN"), scheduleRow(e));
}
function info(root) {
  root.append(element("h2", "Trip info · 資訊"));
  const tabs = element("div", undefined, "shortcuts");
  for (const [id, label] of [
    ["flights", "Flights"],
    ["hotel", "Hotel"],
    ["venue", "CES"],
    ["transport", "Travel"],
    ["saved", "Stars"],
  ]) {
    const b = element("button", label);
    b.onclick = () => get("#" + id).scrollIntoView();
    tabs.append(b);
  }
  root.append(tabs);
  function section(id, title) {
    const block = element("section", undefined, "info");
    block.id = id;
    block.append(element("h3", title));
    root.append(block);
    return block;
  }
  function facts(block, entries) {
    for (const [name, text] of entries) {
      const line = element("div", undefined, "fact");
      line.append(element("span", name), element("b", text));
      block.append(line);
    }
  }
  const air = section("flights", "Flights · 航班");
  air.append(
    element("p", "Local times · Checked bags · Tap for airport steps"),
  );
  const steps = {
    CX884: [
      ["HKG · T1", "Arrive 09:40 · Gate by 12:10 or earlier on boarding pass"],
      ["Economy", "Aisle A or C · Counters close 11:40"],
      ["Bags", "Check tag for LAS · Collect at LAX"],
      ["LAX · TB", "Immigration → bags → customs → connecting bag drop"],
      ["Next", "AS740 · T6 security by 13:41"],
    ],
    AS740: [
      ["LAX · T6", "15:41 departure · Check gate screens"],
      ["LAS · T3", "Baggage claim · Level 0 · Find AS740 on screens"],
      ["D gates", "Red tram → T3 if arriving at D"],
      [
        "CES badge",
        "T3 West (United) or International baggage claim · Until midnight",
      ],
      ["Pickup", "Garage valet level · Taxi at door 52, Level 0"],
    ],
    AS634: [
      ["LAS · T3", "Arrive 14:12 · Alaska departures"],
      ["Bags", "Confirm HKG tag + CX873 boarding pass"],
      ["SFO · T1", "Follow international signs · A gates via airside walkway"],
      ["If tagged SFO", "Claim at T1 → Cathay bag drop"],
    ],
    CX873: [
      ["SFO · Intl", "18:55 arrival target · 4h before departure"],
      ["Check-in", "Islands 7–11 if needed · Check gate screens"],
      ["HKG · T1", "12 Jan 06:20 · Immigration → bags → customs"],
    ],
  };
  for (const e of flights) {
    const f = e.flight;
    const ticket = element("summary");
    ticket.append(
      element("b", e.date.slice(-2) + " Jan · " + f.code + " · " + e.action),
      element("span", f.duration + " ⌄"),
    );
    const strip = element("div", undefined, "strip");
    for (const [code, t, term, date] of [
      [f.from, e.time, f.fromTerminal, e.date],
      [f.to, f.arrival, f.toTerminal, f.end],
    ]) {
      const side = element("div");
      side.append(
        element("strong", code + " " + t),
        element("small", terminal(term) + (date !== e.date ? " · 12 Jan" : "")),
      );
      if (strip.children.length) strip.append(symbol("flight"));
      strip.append(side);
    }
    ticket.append(strip);
    const pieces = element(
      "div",
      f.bags + " checked bag" + (f.bags === 1 ? "" : "s") + " · Economy",
      "pieces",
    );
    const target = {
      CX884: "HKG by 09:40",
      AS740: "LAX by 13:41",
      AS634: "LAS by 14:12",
      CX873: "SFO by 18:55",
    };
    pieces.append(element("b", target[f.code]));
    ticket.append(pieces);
    const pass = element("details", undefined, "pass");
    pass.append(ticket);
    const hkTimes = [
      [f.from, e.date, e.time],
      [f.to, f.end, f.arrival],
    ]
      .filter(([code]) => code !== "HKG")
      .map(([code, d, t]) => code + " · " + local(at(d, t), asia))
      .join(" / ");
    facts(pass, [...steps[f.code], ["HK time", hkTimes]]);
    pass.append(
      link(f.from + " map ↗", map(e.map)),
      link(f.to + " map ↗", map(f.destination)),
      link("Status ↗", statusUrl(f)),
    );
    air.append(pass);
    if (["LAX", "SFO"].includes(f.to))
      air.append(
        element(
          "div",
          f.to === "LAX"
            ? "LAX · 6h 21m · TB → T6"
            : "SFO · 5h 02m · T1 → Intl",
          "transfer",
        ),
      );
  }
  const stay = section("hotel", "Golden Nugget · 酒店");
  stay.append(element("p", "129 Fremont St, Las Vegas, NV 89101"));
  facts(stay, [
    ["5–10 Jan", "5 nights · Check-in 16:00"],
    ["Check-out", "Sun by 11:00 · Ask bell desk about bags"],
    ["Route 5", "Carson Tower entrance"],
    ["Nearby", "Fremont Street · Plaza"],
  ]);
  stay.append(
    link("+1 702 385 7111", "tel:+17023857111"),
    link("Map ↗", map(hotel)),
    link("Hotel ↗", "https://www.goldennugget.com/las-vegas/contact-us/"),
  );
  const venue = section("venue", "CES · Standard Pass");
  venue.append(
    element("b", "Las Vegas Convention Center"),
    element("p", "3150 Paradise Road"),
  );
  facts(venue, [
    ["Badge", "LAS T3 West · 5 Jan until midnight"],
    ["Bring", "Photo ID + registration confirmation"],
    ["Backup", "6 Jan · Westgate Ballroom Foyer 07:30–18:00"],
    ["6 Jan", "10:00–18:00 · South Hall 3 upstairs"],
    ["7–8 Jan", "09:00–18:00 · LVCC North Hall"],
    ["8 Jan PM", "Venetian · Eureka Park after follow-ups"],
    ["Optional", "C Space · Media & advertising"],
    ["9 Jan", "09:00–16:00 · Tour day"],
  ]);
  const list = element("div");
  const robotStops = all.filter((e) => e.icon === "robot");
  for (const e of robotStops)
    list.append(element("p", e.date.slice(-2) + " Jan · " + e.title));
  const picksLink = element("a", "Visual CES Picks →");
  picksLink.href = "#ces";
  venue.append(
    details(robotStops.length + " planned booth stops", list),
    picksLink,
    ...["ces", "venetian", "cspace"].map((key) => {
      const a = element("a", areas[key].name + " map");
      a.href = "#map-" + key;
      return a;
    }),
    link("Floor plans ↗", campus),
    link("CES.LIVE · Embodied AI booths ↗", booths),
    link("Badge ↗", "https://www.ces.tech/badge"),
    link("Hours ↗", "https://www.ces.tech/plan-your-visit/dates-and-hours/"),
  );
  const transit = section("transport", "Travel · 離線指南");
  function guide(label, rows, urls) {
    const block = element("div");
    facts(block, rows);
    for (const [name, url] of urls) block.append(link(name + " ↗", url));
    const item = details(label, block);
    item.id = "guide-" + label.split(" ")[0];
    transit.append(item);
  }
  guide(
    "HKG · Airport Express",
    [
      ["5 Jan", "T1 by 09:40 · CX884 at 12:40"],
      ["Economy", "A or C · Counter closes 11:40"],
      ["Boarding", "Gate by 12:10 · Follow earlier boarding time"],
      ["Train", "Hong Kong 24 min · Kowloon 22 min"],
      ["12 Jan", "T1 → Airport Express · City trains"],
    ],
    [
      [
        "MTR",
        "https://www.mtr.com.hk/en/customer/services/timetable_index.html",
      ],
      [
        "Cathay",
        "https://www.cathaypacific.com/cx/en_HK/destinations/airports/hong-kong-international-airport.html",
      ],
    ],
  );
  guide(
    "LAX · GTA V photos & transport",
    [
      ["Before flying", "Save a Del Perro Pier screenshot to match the angle."],
      [
        "At LAX",
        "Los Santos International · Look for the Theme Building on your way out.",
      ],
      [
        "Pier access",
        "Temporary footbridge from Ocean Ave · Entrance sign under restoration.",
      ],
      [
        "Photo 1",
        "From the beach, frame the wheel, coaster and shoreline together.",
      ],
      [
        "Photo 2",
        "On the pier, line up the West Coaster track with the Pacific Wheel.",
      ],
      [
        "One stop",
        "Head back to the pickup point before 12:30. Eat at T6 if short on time.",
      ],
      ["Car", "~29 min out / ~33 min back · Green LAX-it shuttle"],
      ["Return", "Uber by 12:30 · T6 by 13:41"],
      ["To rail", "Arrivals · Pink Metro Connector → LAX/Metro Transit Center"],
      [
        "To pier",
        "K north → Expo/Crenshaw → E west → Downtown Santa Monica → walk",
      ],
      [
        "Return rail",
        "E east → Expo/Crenshaw → K south → Metro Center · 55–60 min",
      ],
      ["To T6", "Bays 1–2 · Free shuttle every ~10 min"],
      [
        "Extra time",
        "Pier walk + transfers + terminal shuttle · Uber cutoff only applies by car",
      ],
      [
        "Another day",
        "Venice Beach → Vespucci Beach · Skatepark and Muscle Beach.",
      ],
      [
        "More LA",
        "Griffith → Galileo Observatory · Hollywood Sign → Vinewood Sign. Save for a longer visit.",
      ],
    ],
    [
      [
        "GTA V photos",
        "https://pacpark.com/from-los-santos-to-santa-monica-recreating-gta-5-at-pacific-park/",
      ],
      [
        "洛聖都朝聖行",
        "https://www.off60.com/2014/06/gta5-los-santos-los-angeles.html",
      ],
      [
        "Pier access",
        "https://pacpark.com/santa-monica-pier-open-during-bridge-construction/",
      ],
      ["LA Metro", "https://www.metro.net/destinations/lax/"],
      [
        "Rail guide",
        "https://thesource.metro.net/how-to-use-the-lax-metro-transit-center-with-new-bus-and-rail-connections/",
      ],
    ],
  );
  guide("LAS · Bags, badge & hotel", steps.AS740.slice(1), [
    ["LAS", "https://www.harryreidairport.com/taxi-and-ride-share"],
    ["CES badge", "https://www.ces.tech/badge"],
  ]);
  guide(
    "CES · Shuttle & Loop",
    [
      ["6–8 Jan", "Route 5 · Badge · Carson Tower"],
      ["To show", "07:30–10:30 · Every 20 min"],
      ["Midday", "10:30–16:00 · Every 30 min"],
      ["Return", "16:00–18:30 · Every 20 min"],
      ["Bus stops", "LVCC South / West · West for North Hall"],
      ["Loop", "West ↔ Central ↔ South · ~2 min across campus + queue"],
      ["Tech Express", "Central Plaza ↔ Venetian Expo · Every 10 min"],
      ["10 Jan", "No CES shuttle"],
    ],
    [
      ["Shuttle", all.find((e) => e.id === "stop-7").link.url],
      [
        "Loop",
        "https://www.boringcompany.com/projects/las-vegas-convention-center-loop",
      ],
    ],
  );
  guide(
    "Strip · Monorail & food",
    [
      ["Southbound", "LVCC → Harrah’s / LINQ · 4 min"],
      ["Next", "Flamingo → Horseshoe → MGM Grand · ~5 min from LINQ"],
      ["Wait", "4–8 min · $5.75 online / $6.25 full"],
      ["Lunch", "In-N-Out · 3545 S Las Vegas Blvd · Sun 10:30"],
      ["10 Jan", "Collect bags downtown before 13:00 ride"],
    ],
    [
      ["Rail map", "https://www.lvmonorail.com/route-map/"],
      ["Fares", "https://www.lvmonorail.com/ticket-information/"],
    ],
  );
  guide(
    "9 Jan · Tour pending",
    [
      ["15h option", "Antelope Canyon + Horseshoe Bend"],
      ["Pickup", "Treasure Island default · Ask for Plaza"],
      ["Prior night", "Save voucher, pickup time and meeting point · Pack"],
      ["Arizona", "Vegas +1h · Follow tour meeting times"],
    ],
    [["Tour", all.find((e) => e.id === "stop-28").link.url]],
  );
  guide(
    "SFO · Transfer to Cathay",
    [
      ["17:53", "T1 → International · Check boarding pass"],
      ["18:55", "Cathay 4h target · 62 min after landing"],
      ["Bags to HKG", "Stay airside with boarding pass · Follow gate signs"],
      ["Recheck", "T1 baggage claim → Intl islands 7–11"],
      ["Dinner", "Near departure gate · CX873 22:55"],
      ["Longer stay", "BART ~30 min downtown / car ~38 min to Wharf · One way"],
    ],
    [
      ["Cathay", all.find((e) => e.id === "stop-43").link.url],
      ["SFO", "https://www.flysfo.com/flight-info/international"],
      ["BART", "https://www.bart.gov/guide/airport/sfo"],
    ],
  );
  guide(
    "Food · Vegas & CES lunch",
    cesPicks.foodSpots,
    [
      ["Carson Kitchen", "https://carsonkitchen.com/las/"],
      ["AREA15", "https://area15.com/"],
    ],
  );
  const essentials = section("help", "Essentials");
  facts(essentials, [
    ["Emergency", "USA 911 · Police / fire / ambulance"],
    ["Time", "HK = Pacific +16h in January"],
    ["Offline", "Saved guides + maps + photos · Live links need data"],
  ]);
  section("saved", "");
  drawSaved();
}
let picksSubTab = "booths",
  picksTier = 1,
  picksFilter = "All",
  picksQuery = "",
  tsDayFilter = "All",
  floorHall = "LVCC North Hall",
  floorFilter = "All",
  selectedFloorBoothId = "pick-franka",
  vpDom = "ALL",
  vpHall = "ALL",
  vpOnly = "ALL",
  vpQuery = "";
const triageStorageKey = "ces-2027-triage:v1";
function defaultTriageState() {
  const s = {};
  for (const it of typeof triageCatalog !== "undefined" ? triageCatalog.items : []) {
    if (it.def) s[it.id] = it.def;
  }
  return s;
}
let triagePicks = defaultTriageState();
try {
  const prevTriage = localStorage.getItem(triageStorageKey);
  if (prevTriage) triagePicks = JSON.parse(prevTriage);
} catch {}
function saveTriage() {
  try {
    localStorage.setItem(triageStorageKey, JSON.stringify(triagePicks));
  } catch {}
}
function boothFloorInfo(b) {
  const meta = cesPicks.hallMeta?.[b.zone] || {};
  const ov = cesPicks.boothFloorOverrides?.[b.id] || {};
  const num = /^\d+$/.test(b.booth) ? Number(b.booth) : NaN;
  const isHallG = b.zone === "Venetian Expo" && num >= 60000;
  const isSouth2 =
    b.zone === "LVCC South Hall 3" && num >= 30000 && num < 40000;
  const isNorthL2 = b.zone === "LVCC North Hall" && /^N\d/i.test(b.booth);
  const hallID =
    ov.hallID ||
    (isHallG ? "M" : isSouth2 ? "D" : isNorthL2 ? "E" : meta.hallID || "");
  const level =
    ov.level ||
    (isHallG || isSouth2 ? "1" : isNorthL2 ? "2" : meta.level || "1");
  const boothId =
    ov.boothId !== undefined
      ? ov.boothId
      : /^(?:\d|N\d|W\d|CP\d)/i.test(b.booth)
        ? b.booth
        : "";
  const floor =
    ov.floor ||
    (isHallG
      ? "Hall G · Level 1"
      : isSouth2
        ? "South Hall 2 · L1"
        : isNorthL2
          ? "North Hall · L2"
          : meta.floor || "");
  return {
    hallID,
    level,
    boothId,
    floor,
    short: meta.short || b.zone,
    isHallG,
    isSouth2,
    isNorthL2,
  };
}
function hallFloorUrl(zone) {
  const meta = cesPicks.hallMeta?.[zone];
  if (!meta?.hallID)
    return "https://exhibitors.ces.tech/8_0/floorplan/index.cfm";
  return (
    "https://exhibitors.ces.tech/8_0/floorplan/?hallID=" +
    encodeURIComponent(meta.hallID) +
    "&level=" +
    encodeURIComponent(meta.level || "1")
  );
}
function boothFloorUrl(b) {
  const info = boothFloorInfo(b);
  if (!info.hallID)
    return "https://exhibitors.ces.tech/8_0/floorplan/index.cfm";
  const params = ["hallID=" + encodeURIComponent(info.hallID)];
  if (info.boothId)
    params.push("selectedBooth=booth~" + encodeURIComponent(info.boothId));
  if (info.level) params.push("level=" + encodeURIComponent(info.level));
  return "https://exhibitors.ces.tech/8_0/floorplan/?" + params.join("&");
}
function boothLocText(b) {
  const info = boothFloorInfo(b);
  const tag = /^\d/.test(b.booth) ? "#" + b.booth : b.booth;
  if (b.id === "pick-amd") return "Central Plaza · " + tag;
  if (b.id === "pick-eureka") return "Venetian Expo · L1 Hall G";
  if (info.isSouth2) return "South Hall 2 · L1 · " + tag;
  if (info.isNorthL2) return "North Hall · L2 · " + tag;
  if (info.isHallG) return "Venetian Hall G · L1 · " + tag;
  return info.short + " · L" + info.level + " · " + tag;
}
function shortBoothName(name) {
  return name.split(" · ")[0].replace(/\s*\(\+.*\)$/, "");
}
function shareUrlFor(hash) {
  const clean = hash ? "#" + hash : "";
  if (
    location.protocol === "file:" ||
    ["localhost", "127.0.0.1"].includes(location.hostname)
  )
    return "https://thshek0.github.io/ces-2027-trip/" + clean;
  return location.href.split("#")[0] + clean;
}
async function shareLink(btn, url, title) {
  const original = btn.textContent;
  try {
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      await navigator.share({ title, url });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      btn.textContent = "Copied ✓";
      setTimeout(() => (btn.textContent = original), 1800);
    } else {
      prompt("Copy link", url);
    }
  } catch (e) {
    if (e.name !== "AbortError") prompt("Copy link", url);
  }
}
function renderPicks(root) {
  function rerender() {
    root.replaceChildren();
    renderPicks(root);
  }
  const tier0 = cesPicks.topPriority || [];
  const tier1 = cesPicks.mustSee || [];
  const tier2 = cesPicks.worthALook || [];
  const tier3 = cesPicks.directory || [];
  const allBooths = [...tier0, ...tier1, ...tier2, ...tier3];
  const boothTag = (b) => (/^\d/.test(b.booth) ? "#" + b.booth : b.booth);
  function openIndoorBooth(b) {
    picksSubTab = "floor";
    floorHall = b.zone;
    floorFilter = "All";
    selectedFloorBoothId = b.id;
    rerender();
    get(".subTabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function starredSummary() {
    const boothsHit = allBooths.filter((b) => state.stars.includes(b.id));
    const eventsHit = cesPicks.timeSensitive.filter((t) =>
      state.stars.includes(t.id),
    );
    const lines = ["CES 2027 Shortlist (HKQAI / Hestia):"];
    if (boothsHit.length) {
      lines.push("", "⭐ Booths:");
      for (const b of boothsHit) {
        lines.push(
          "- [T" +
            (b.tier ?? 1) +
            "] " +
            boothTag(b) +
            " " +
            b.name +
            " (" +
            b.zone +
            " · " +
            b.dayLabel +
            ") — " +
            b.zh +
            (b.url ? " " + b.url : ""),
        );
      }
    }
    if (eventsHit.length) {
      lines.push("", "⏰ Time-Sensitive Events:");
      for (const t of eventsHit) {
        lines.push(
          "- " +
            t.dayLabel +
            " " +
            t.time +
            " · " +
            t.title +
            " (" +
            t.where +
            ")",
        );
      }
    }
    return { count: boothsHit.length + eventsHit.length, text: lines.join("\n") };
  }
  let copyStarBtn;
  function updateCopyBtn() {
    if (!copyStarBtn) return;
    const { count } = starredSummary();
    copyStarBtn.textContent =
      count > 0 ? "Copy Starred (" + count + ")" : "Copy Starred";
  }
  function makeStar(id, label, onToggle) {
    const star = element("button", undefined, "star");
    const sync = () => {
      const on = state.stars.includes(id);
      star.textContent = on ? "★" : "☆";
      star.setAttribute("aria-pressed", String(on));
      star.setAttribute("aria-label", "Star " + label);
    };
    sync();
    star.onclick = () => {
      state.stars = state.stars.includes(id)
        ? state.stars.filter((s) => s !== id)
        : [...state.stars, id];
      save();
      sync();
      updateCopyBtn();
      if (onToggle) onToggle();
    };
    return star;
  }

  const hero = element("section", undefined, "picksHero");
  const headRow = element("div", undefined, "picksHead");
  const titleBox = element("div");
  titleBox.append(
    element("b", "HKQAI / Hestia · Shareable Highlights", "picksEyebrow"),
    element("h2", "CES 2027 · Picks & Mixers"),
    element(
      "p",
      "Tap ☆ on any booths or events you're interested in, then click Copy Starred to send your shortlist back.",
      "context",
    ),
  );
  const actionsBox = element("div", undefined, "picksActions");
  copyStarBtn = element("button", "Copy Starred", "copyStarred");
  updateCopyBtn();
  copyStarBtn.onclick = async () => {
    const { count, text } = starredSummary();
    if (!count) {
      const prev = copyStarBtn.textContent;
      copyStarBtn.textContent = "Tap ☆ on cards first";
      setTimeout(() => (copyStarBtn.textContent = prev), 1800);
      return;
    }
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        copyStarBtn.textContent = "Copied " + count + " ✓";
        setTimeout(updateCopyBtn, 1800);
      } else {
        prompt("Copy starred shortlist", text);
      }
    } catch {
      prompt("Copy starred shortlist", text);
    }
  };
  const studyPdfBtn = element("a", "📘 Study PDF ↗", "studyPdfBtn");
  studyPdfBtn.href = "study-guide.pdf";
  studyPdfBtn.target = "_blank";
  studyPdfBtn.rel = "noopener";
  const sharePicksBtn = element("button", "Share Link ↗", "sharePicks");
  sharePicksBtn.onclick = () =>
    shareLink(
      sharePicksBtn,
      shareUrlFor("ces"),
      "CES 2027 · Visual Must-See Guide (HKQAI / Hestia)",
    );
  actionsBox.append(studyPdfBtn, copyStarBtn, sharePicksBtn);
  headRow.append(titleBox, actionsBox);
  hero.append(headRow);
  root.append(hero);

  // Clean 6-tab segmented switcher (Booths remains default landing view)
  const enrollTotal = (cesPicks.enroll || []).reduce(
    (n, g) => n + g.items.length,
    0,
  );
  const enrollDone = (cesPicks.enroll || []).reduce(
    (n, g) => n + g.items.filter((i) => state.enrolled.includes(i.id)).length,
    0,
  );
  const subTabs = element("div", undefined, "subTabs");
  const vpCount =
    typeof triageCatalog !== "undefined" ? triageCatalog.items.length : 0;
  for (const [key, label, count] of [
    ["picker", "🏷️ Picker", String(vpCount)],
    ["booths", "⭐ Booths", String(allBooths.length)],
    ["floor", "🗺️ Floor", String((cesPicks.halls || []).length)],
    ["calendar", "📅 Calendar", "3d"],
    ["time", "⏰ Events", String(cesPicks.timeSensitive.length)],
    ["enroll", "✅ Enroll", enrollDone + "/" + enrollTotal],
    ["prep", "🏗️ 2028", null],
  ]) {
    const b = element("button", label);
    if (count !== null) b.append(element("span", count, "subCount"));
    b.setAttribute("aria-pressed", String(picksSubTab === key));
    b.onclick = () => {
      picksSubTab = key;
      rerender();
    };
    subTabs.append(b);
  }
  root.append(subTabs);

  if (picksSubTab === "picker" && typeof triageCatalog !== "undefined") {
    const { items, domains, halls, tileW, tileH, cols, rows } = triageCatalog;
    const hallIdx = Object.fromEntries(halls.map((h, i) => [h.id, i]));
    const boothNum = (b) => {
      const m = String(b).match(/\d+/);
      return m ? Number(m[0]) : 999999;
    };
    const sec = element("section", undefined, "picksSection");

    let mustCnt = 0,
      niceCnt = 0;
    for (const it of items) {
      if (triagePicks[it.id] === "must") mustCnt++;
      else if (triagePicks[it.id] === "nice") niceCnt++;
    }

    const topBar = element("div", undefined, "vpBar");
    const stats = element("div", undefined, "vpStats");
    const bMust = element("button", "🔴 Must-See (" + mustCnt + ")", "vpPill must");
    bMust.setAttribute("aria-pressed", String(vpOnly === "must"));
    bMust.onclick = () => {
      vpOnly = vpOnly === "must" ? "ALL" : "must";
      rerender();
    };
    const bNice = element("button", "🔵 Nice (" + niceCnt + ")", "vpPill nice");
    bNice.setAttribute("aria-pressed", String(vpOnly === "nice"));
    bNice.onclick = () => {
      vpOnly = vpOnly === "nice" ? "ALL" : "nice";
      rerender();
    };
    const bCopy = element("button", "📋 Copy My Picks", "vpPill copy");
    bCopy.onclick = async () => {
      const sortFn = (a, b) =>
        (hallIdx[a.hall] - hallIdx[b.hall]) ||
        (boothNum(a.booth) - boothNum(b.booth));
      const must = items.filter((x) => triagePicks[x.id] === "must").sort(sortFn);
      const nice = items.filter((x) => triagePicks[x.id] === "nice").sort(sortFn);
      const fmt = (arr) =>
        arr
          .map(
            (x) =>
              "- [" +
              x.hall +
              " " +
              (/^\d/.test(x.booth) ? "#" + x.booth : x.booth) +
              "] " +
              x.name,
          )
          .join("\n");
      const out = [
        "CES 2027 Selected Booths (" +
          must.length +
          " Must-See, " +
          nice.length +
          " Nice-to-Have):",
        "",
        "🔴 MUST-SEE (" + must.length + "):",
        must.length ? fmt(must) : "(none)",
        "",
        "🔵 NICE-TO-HAVE (" + nice.length + "):",
        nice.length ? fmt(nice) : "(none)",
      ].join("\n");
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(out);
          bCopy.textContent = "Copied " + (must.length + nice.length) + " ✓";
          setTimeout(() => (bCopy.textContent = "📋 Copy My Picks"), 1800);
        } else {
          prompt("Copy your selected list:", out);
        }
      } catch {
        prompt("Copy your selected list:", out);
      }
    };
    const bReset = element("button", "Reset", "vpPill ghost");
    bReset.onclick = () => {
      if (!confirm("Reset picks back to your original highlighted marks?")) return;
      triagePicks = defaultTriageState();
      saveTriage();
      rerender();
    };
    stats.append(bMust, bNice, bCopy, bReset);
    topBar.append(stats);
    sec.append(topBar);

    const hint = element(
      "p",
      "Tap any logo card to cycle: Unmarked → 🔴 Must-See → 🔵 Nice → Clear. Click Copy My Picks when ready to lock the walking path.",
      "tierNote",
    );
    sec.append(hint);

    // Domain chips
    const domBar = element("div", undefined, "chipBar");
    domBar.style.marginBottom = "8px";
    for (const [id, lbl] of [
      ["ALL", "All (" + items.length + ")"],
      ...domains.map((d) => [
        d.id,
        d.id +
          " " +
          d.short +
          " (" +
          items.filter((x) => x.dom === d.id).length +
          ")",
      ]),
    ]) {
      const chip = element("button", lbl, "chip");
      chip.setAttribute("aria-pressed", String(vpDom === id));
      chip.onclick = () => {
        vpDom = id;
        rerender();
      };
      domBar.append(chip);
    }
    sec.append(domBar);

    // Hall select + search
    const fRow = element("div", undefined, "vpFilterRow");
    const hSel = element("select", undefined, "vpHallSel");
    hSel.setAttribute("aria-label", "Filter by Hall");
    const allOpt = element("option", "All Halls");
    allOpt.value = "ALL";
    hSel.append(allOpt);
    for (const h of halls) {
      const o = element("option", h.zh + " · " + h.id);
      o.value = h.id;
      hSel.append(o);
    }
    hSel.value = vpHall;
    hSel.onchange = () => {
      vpHall = hSel.value;
      rerender();
    };
    const qIn = element("input", undefined, "vpSearch");
    qIn.type = "search";
    qIn.placeholder = "Search company, Chinese name, or booth #…";
    qIn.value = vpQuery;
    qIn.oninput = () => {
      vpQuery = qIn.value;
      drawGrid();
    };
    fRow.append(hSel, qIn);
    sec.append(fRow);

    const gridHost = element("div");
    sec.append(gridHost);
    root.append(sec);

    function drawGrid() {
      gridHost.replaceChildren();
      const q = vpQuery.trim().toLowerCase();
      const doms = vpDom === "ALL" ? domains : domains.filter((d) => d.id === vpDom);
      let shown = 0;
      for (const dom of doms) {
        const list = items.filter((it) => {
          if (it.dom !== dom.id) return false;
          if (vpHall !== "ALL" && it.hall !== vpHall) return false;
          if (vpOnly === "must" && triagePicks[it.id] !== "must") return false;
          if (vpOnly === "nice" && triagePicks[it.id] !== "nice") return false;
          if (q) {
            const hay = (
              it.name +
              " " +
              it.desc +
              " " +
              it.booth +
              " " +
              it.hall +
              " " +
              (it.sub || "")
            ).toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        if (!list.length) continue;
        shown += list.length;

        const dSec = element("div", undefined, "vpDomSec");
        const dHead = element("div", undefined, "vpDomHead");
        dHead.style.background = dom.color;
        dHead.append(
          element("h3", dom.title),
          element("span", list.length + " exhibitors"),
        );
        dSec.append(dHead);

        const grid = element("div", undefined, "vpGrid");
        for (const hall of halls) {
          const hItems = list
            .filter((x) => x.hall === hall.id)
            .sort(
              (a, b) =>
                boothNum(a.booth) - boothNum(b.booth) ||
                a.name.localeCompare(b.name),
            );
          if (!hItems.length) continue;

          const ht = element("div", undefined, "vpHallTile");
          ht.style.background = hall.color;
          const hTop = element("div");
          hTop.append(
            element("div", hall.zh, "zh"),
            element("div", hall.id, "en"),
          );
          ht.append(hTop, element("div", hItems.length + " 家", "cnt"));
          grid.append(ht);

          for (const it of hItems) {
            const st = triagePicks[it.id] || "";
            const card = element("article", undefined, "vpCard" + (st ? " " + st : ""));
            card.onclick = (e) => {
              if (e.target.closest("a")) return;
              const next = st === "" ? "must" : st === "must" ? "nice" : "";
              if (next) triagePicks[it.id] = next;
              else delete triagePicks[it.id];
              saveTriage();
              rerender();
            };

            const logoBox = element("div", undefined, "vpLogoBox");
            if (it.sp) {
              const sp = element("div", undefined, "vpSprite");
              sp.style.backgroundSize = cols * tileW + "px " + rows * tileH + "px";
              sp.style.backgroundPosition =
                -it.sp[0] * tileW + "px " + -it.sp[1] * tileH + "px";
              logoBox.append(sp);
            } else {
              const wm = element("div", it.name.split(" (")[0], "vpWordmark");
              const cn = (it.name.match(/\(([^)]+)\)/) || [])[1] || "";
              if (cn) wm.append(element("small", cn));
              logoBox.append(wm);
            }

            const foot = element("div", undefined, "vpFoot");
            const bText = /^\d/.test(it.booth) ? "#" + it.booth : it.booth;
            if (it.url) {
              const a = link(bText + " ↗", it.url);
              a.className = "vpBooth";
              a.title = "Open official CES floorplan";
              foot.append(a);
            } else {
              foot.append(element("span", bText, "vpBooth"));
            }
            if (st === "must") foot.append(element("span", "🔴 Must", "vpBadge must"));
            else if (st === "nice")
              foot.append(element("span", "🔵 Nice", "vpBadge nice"));
            else if (it.t1) foot.append(element("span", "⭐ T1", "vpBadge t1"));

            card.append(
              logoBox,
              element("div", it.name, "vpName"),
              element("div", it.desc, "vpDesc"),
              foot,
            );
            grid.append(card);
          }
        }
        dSec.append(grid);
        gridHost.append(dSec);
      }
      if (!shown) {
        gridHost.append(element("p", "No matching exhibitors.", "tierNote"));
      }
    }
    drawGrid();
    return;
  }

  if (picksSubTab === "floor") {
    const floorSec = element("section", undefined, "picksSection");
    const byId = Object.fromEntries(allBooths.map((b) => [b.id, b]));
    const halls = cesPicks.halls || Object.keys(cesPicks.hallMeta || {});
    if (!halls.includes(floorHall)) floorHall = halls[0];

    const hallBar = element("div", undefined, "chipBar floorHallBar");
    for (const h of halls) {
      const hm = cesPicks.hallMeta?.[h] || {};
      const count = allBooths.filter((b) => b.zone === h).length;
      const b = element("button", (hm.short || h) + " (" + count + ")", "chip");
      b.setAttribute("aria-pressed", String(floorHall === h));
      b.onclick = () => {
        floorHall = h;
        const first = allBooths.find((x) => x.zone === h);
        if (first) selectedFloorBoothId = first.id;
        rerender();
      };
      hallBar.append(b);
    }
    floorSec.append(hallBar);

    const meta = cesPicks.hallMeta?.[floorHall] || {};
    const hallBooths = allBooths.filter((b) => b.zone === floorHall);
    const matchesFilter = (b) => {
      if (floorFilter === "All") return true;
      if (floorFilter === "T02") return (b.tier ?? 3) <= 2;
      if (floorFilter === "Starred") return state.stars.includes(b.id);
      return true;
    };

    const topRow = element("div", undefined, "floorTopRow");
    const filterBar = element("div", undefined, "chipBar");
    for (const [k, lbl] of [
      ["All", "All (" + hallBooths.length + ")"],
      ["T02", "T0–T2 Priority"],
      ["Starred", "★ Starred"],
    ]) {
      const b = element("button", lbl, "chip");
      b.setAttribute("aria-pressed", String(floorFilter === k));
      b.onclick = () => {
        floorFilter = k;
        rerender();
      };
      filterBar.append(b);
    }
    const officialHall = link("Official CES Floorplan ↗", hallFloorUrl(floorHall));
    officialHall.className = "floorExtBtn";
    topRow.append(filterBar, officialHall);
    floorSec.append(topRow);

    if (meta.walkTip) {
      const tip = element("p", meta.walkTip, "floorTip");
      floorSec.append(tip);
    }

    const legend = element("div", undefined, "floorLegend");
    for (const [cls, text] of [
      ["t0", "🔥 T0 Top Priority"],
      ["t1", "Tier 1 Must-See"],
      ["t2", "Tier 2 Worth a Look"],
      ["t3", "Tier 3 Directory"],
    ]) {
      const item = element("span", text, "floorLeg " + cls);
      legend.append(item);
    }
    floorSec.append(legend);

    const frame = element("div", undefined, "floorFrame");
    if (meta.edges?.top)
      frame.append(element("div", meta.edges.top, "floorEdge top"));

    const canvas = element(
      "div",
      undefined,
      "floorCanvas " + (meta.orientation === "cols" ? "isCols" : "isRows"),
    );
    const activeSet = new Set(hallBooths.filter(matchesFilter).map((b) => b.id));
    if (
      !selectedFloorBoothId ||
      byId[selectedFloorBoothId]?.zone !== floorHall
    ) {
      selectedFloorBoothId = hallBooths[0]?.id || "";
    }

    for (const aisle of meta.aisles || []) {
      const group = element("div", undefined, "aisleCol");
      group.append(element("div", aisle.label, "aisleLabel"));
      const tiles = element("div", undefined, "aisleTiles");
      for (const bid of aisle.ids) {
        const b = byId[bid];
        if (!b) continue;
        const t = b.tier ?? 3;
        const dimmed = !activeSet.has(b.id);
        const sel = selectedFloorBoothId === b.id;
        const starred = state.stars.includes(b.id);
        const btn = element(
          "button",
          undefined,
          "floorTile t" +
            t +
            (sel ? " isSelected" : "") +
            (dimmed ? " isDimmed" : ""),
        );
        btn.setAttribute("aria-pressed", String(sel));
        const head = element("div", undefined, "tileTop");
        head.append(
          element("span", boothTag(b), "tileId"),
          element("span", (starred ? "★ " : "") + (t === 0 ? "🔥T0" : "T" + t), "tileTier"),
        );
        btn.append(head, element("span", shortBoothName(b.name), "tileName"));
        btn.onclick = () => {
          selectedFloorBoothId = b.id;
          rerender();
        };
        tiles.append(btn);
      }
      group.append(tiles);
      canvas.append(group);
    }
    frame.append(canvas);
    if (meta.edges?.bottom)
      frame.append(element("div", meta.edges.bottom, "floorEdge bottom"));
    floorSec.append(frame);

    const picked = byId[selectedFloorBoothId];
    if (picked) {
      const drawer = element("article", undefined, "floorDetail");
      const dTop = element("div", undefined, "floorDetailTop");
      const titleWrap = element("div");
      titleWrap.append(
        element("span", "📍 " + boothLocText(picked), "locBadge"),
        element("h4", picked.name),
      );
      dTop.append(
        titleWrap,
        makeStar(picked.id, picked.name, () => rerender()),
      );
      const pills = element("div", undefined, "tagRow");
      const pt = picked.tier ?? 3;
      pills.append(
        element(
          "span",
          pt === 0 ? "🔥 T0 Top Priority" : "Tier " + pt,
          "pill" + (pt === 0 ? " pillT0" : ""),
        ),
      );
      if (picked.stack)
        pills.append(element("span", picked.stack, "pill pillStack"));
      pills.append(element("span", picked.dayLabel, "pill"));
      for (const t of picked.tags) pills.append(element("span", t, "pill"));
      const zh = element("div", picked.zh, "zhTakeaway");
      const dLinks = element("div", undefined, "boothLinks");
      const exactMap = link("Official CES Floor Map ↗", boothFloorUrl(picked));
      exactMap.className = "floorPrimaryLink";
      dLinks.append(exactMap);
      if (picked.url) dLinks.append(link("Official Site ↗", picked.url));
      const dayLink = element("a", picked.dayLabel + " →");
      dayLink.href = "#" + picked.day;
      dLinks.append(dayLink);
      drawer.append(dTop, pills, zh, dLinks);
      floorSec.append(drawer);
    }
    root.append(floorSec);
    return;
  }

  if (picksSubTab === "calendar") {
    const calSec = element("section", undefined, "picksSection");
    const legend = element("div", undefined, "calLegend");
    for (const [kind, label] of [
      ["hall", "Booths (T1 ~30m · T2 ~15m · T3 ~5m)"],
      ["talk", "Fixed Talk"],
      ["transit", "Transit Buffer"],
      ["meal", "Lunch"],
      ["event", "Evening (1 Primary/slot)"],
    ]) {
      const chip = element("span", label, "calLegItem kind-" + kind);
      legend.append(chip);
    }
    calSec.append(legend);

    const toMins = (hhmm) => {
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    };
    const fmtDur = (a, b) => {
      const d = toMins(b) - toMins(a);
      if (d < 60) return d + "m";
      const h = Math.floor(d / 60),
        m = d % 60;
      return m ? h + "h " + m + "m" : h + "h";
    };

    const grid = element("div", undefined, "calGrid");
    for (const dayCol of cesPicks.calendar || []) {
      const col = element("div", undefined, "calCol");
      const head = element("div", undefined, "calHead");
      const titleWrap = element("div");
      titleWrap.append(
        element("strong", dayCol.label),
        element("small", dayCol.focus),
      );
      const jump = element("a", "Day " + dayCol.day + " →");
      jump.href = "#" + dayCol.day;
      head.append(titleWrap, jump);
      col.append(head);

      const list = element("div", undefined, "calBlocks");
      for (const blk of dayCol.blocks) {
        const card = element("div", undefined, "calBlock kind-" + blk.kind);
        const top = element("div", undefined, "calTimeRow");
        top.append(
          element("span", blk.start + "–" + blk.end, "calTime"),
          element("span", fmtDur(blk.start, blk.end), "calDur"),
        );
        card.append(
          top,
          element("strong", blk.title, "calTitle"),
          element("div", blk.sub, "calSub"),
        );
        list.append(card);
      }
      col.append(list);
      grid.append(col);
    }
    calSec.append(grid);
    root.append(calSec);
    return;
  }

  if (picksSubTab === "enroll") {
    const enrSec = element("section", undefined, "picksSection");
    enrSec.append(
      element(
        "p",
        "Check off RSVPs & prep steps as you finish them (" +
          enrollDone +
          " of " +
          enrollTotal +
          " done · saved on this device). Apply to Primary + Backups for approval insurance.",
        "tierNote",
      ),
    );
    for (const grp of cesPicks.enroll || []) {
      const box = element("section", undefined, "info enrollGroup");
      box.append(element("h3", grp.group));
      for (const item of grp.items) {
        const done = state.enrolled.includes(item.id);
        const row = element("label", undefined, "enrollRow" + (done ? " isDone" : ""));
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = done;
        cb.onchange = () => {
          state.enrolled = cb.checked
            ? [...new Set([...state.enrolled, item.id])]
            : state.enrolled.filter((x) => x !== item.id);
          save();
          rerender();
        };
        const text = element("div", undefined, "enrollText");
        text.append(element("strong", item.title), element("small", item.note));
        row.append(cb, text);
        if (item.url) {
          const a = link("Open ↗", item.url);
          a.className = "enrollLink";
          a.onclick = (ev) => ev.stopPropagation();
          row.append(a);
        }
        box.append(row);
      }
      enrSec.append(box);
    }
    root.append(enrSec);
    return;
  }

  if (picksSubTab === "time") {
    const tsSec = element("section", undefined, "picksSection");
    const tsTop = element("div", undefined, "sectionTop");
    const tsFilters = element("div", undefined, "chipBar");
    for (const [key, label] of [
      ["All", "All (" + cesPicks.timeSensitive.length + ")"],
      ["Primary", "Primary"],
      ["6", "Wed 6"],
      ["7", "Thu 7"],
      ["8", "Fri 8"],
      ["Starred", "★ Starred"],
    ]) {
      const b = element("button", label, "chip");
      b.setAttribute("aria-pressed", String(tsDayFilter === key));
      b.onclick = () => {
        tsDayFilter = key;
        rerender();
      };
      tsFilters.append(b);
    }
    tsTop.append(tsFilters);
    tsSec.append(tsTop);

    const tsGrid = element("div", undefined, "tsGrid");
    const tsItems = cesPicks.timeSensitive.filter((item) => {
      if (tsDayFilter === "All") return true;
      if (tsDayFilter === "Primary") return item.role !== "Backup";
      if (tsDayFilter === "Starred") return state.stars.includes(item.id);
      return item.day === tsDayFilter;
    });
    if (!tsItems.length) {
      tsGrid.append(
        element(
          "p",
          "No starred time-sensitive events yet. Tap ☆ on any card to build your shortlist.",
          "context",
        ),
      );
    }
    for (const item of tsItems) {
      const card = element(
        "article",
        undefined,
        "tsCard" + (item.role === "Backup" ? " isBackup" : ""),
      );
      const logo = brandBadge(item.logo);
      const main = element("div", undefined, "tsMain");

      const meta = element("div", undefined, "tsMeta");
      meta.append(
        element("span", item.dayLabel + " · " + item.time, "tsTime"),
        element(
          "span",
          item.role === "Backup" ? "Backup" : "Primary",
          "pill " + (item.role === "Backup" ? "pillBackup" : "pillPrimary"),
        ),
        element(
          "span",
          item.badge,
          "pill " + (item.badge.includes("RSVP") ? "pillWarn" : "pillFree"),
        ),
        makeStar(item.id, item.title, () => {
          if (tsDayFilter === "Starred") rerender();
        }),
      );

      const title = element("strong", item.title, "tsTitle");
      const where = element("div", item.where, "tsWhere");
      const zh = element("div", item.zh, "zhTakeaway");
      const act = element("div", item.action, "tsAction");

      const foot = element("div", undefined, "tsFoot");
      if (item.url) {
        foot.append(
          link(
            item.badge.includes("RSVP") ? "Apply / RSVP ↗" : "Details ↗",
            item.url,
          ),
        );
      }
      const dayJump = element("a", "Day " + item.day + " →");
      dayJump.href = "#" + item.day;
      foot.append(dayJump);

      main.append(meta, title, where, zh, act, foot);
      card.append(logo, main);
      tsGrid.append(card);
    }
    tsSec.append(tsGrid);
    root.append(tsSec);
    return;
  }

  if (picksSubTab === "booths") {
    const boothSec = element("section", undefined, "picksSection");

    // Clean 4-Tier switcher (T0, Tier 1, Tier 2, Tier 3)
    const tierBar = element("div", undefined, "tierBar");
    for (const [tierId, label, count, cls] of [
      [0, "🔥 T0 · Must-Hit", tier0.length, "t0"],
      [1, "Tier 1 · Must-See", tier1.length, "t1"],
      [2, "Tier 2 · Worth a Look", tier2.length, "t2"],
      [3, "Tier 3 · Directory", tier3.length, "t3"],
    ]) {
      const tb = element("button", label, "tierBtn " + cls);
      tb.append(element("span", String(count), "tierNum"));
      tb.setAttribute("aria-pressed", String(picksTier === tierId));
      tb.onclick = () => {
        picksTier = tierId;
        picksQuery = "";
        if (picksFilter === "Starred") picksFilter = "All";
        rerender();
      };
      tierBar.append(tb);
    }
    boothSec.append(tierBar);

    const tierHints = {
      0: "Sole Team T0 Must-Hit (" + tier0.length + ") — non-negotiable stop: #40708 WIRobotics full tendon-driven ALLEX-02.",
      1: "T0 pinned on top + Tier 1 Core (" + tier1.length + " · ~25–35m each) — Sharpa & PaXini purchase evals + HKQAI lab & Hestia kitchen anchors.",
      2: "Strong backups (" + tier2.length + " · ~10–15m each) — PNDbotics, Daimon (HKUST), XELA, Linkerbot, AgileX, RobotEra, Dexmal, LimX & more.",
      3: "Complete robotics & exo sweep (" + tier3.length + " · ~5m walk-by) — every verified humanoid, dexterous hand, cobot, actuator & exoskeleton booth.",
    };
    const noteEl = element("p", "", "tierNote");
    boothSec.append(noteEl);

    const controls = element("div", undefined, "boothControls");
    const searchWrap = element("div", undefined, "searchWrap");
    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.className = "boothSearch";
    searchInput.placeholder =
      "Search #booth, brand, 中文名, or tech across all " +
      allBooths.length +
      " booths (e.g. exo, 10526, tactile, hand)...";
    searchInput.value = picksQuery;
    searchInput.setAttribute("aria-label", "Search all CES 2027 booths");
    const clearBtn = element("button", "✕", "searchClear");
    clearBtn.type = "button";
    clearBtn.setAttribute("aria-label", "Clear search");
    clearBtn.hidden = !picksQuery;
    searchWrap.append(searchInput, clearBtn);

    const filterBar = element("div", undefined, "chipBar");
    for (const [key, label] of [
      ["All", "All"],
      ["6", "Wed 6"],
      ["7", "Thu 7"],
      ["8", "Fri 8"],
      ["Lab", "Lab"],
      ["Kitchen", "Kitchen"],
      ["Exo", "Exo"],
      ["2028 Booth", "2028"],
      ["Starred", "★ Starred"],
    ]) {
      const b = element("button", label, "chip");
      b.setAttribute("aria-pressed", String(picksFilter === key));
      b.onclick = () => {
        picksFilter = key;
        rerender();
      };
      filterBar.append(b);
    }
    const stackList = cesPicks.stacks || [];
    const stackBar = element("div", undefined, "chipBar stackBar");
    stackBar.append(element("span", "Stack:", "chipLabel"));
    for (const st of stackList) {
      const b = element("button", st, "chip chipStack");
      b.setAttribute("aria-pressed", String(picksFilter === st));
      b.onclick = () => {
        picksFilter = picksFilter === st ? "All" : st;
        rerender();
      };
      stackBar.append(b);
    }
    controls.append(searchWrap, filterBar, stackBar);
    boothSec.append(controls);

    const resultsBox = element("div", undefined, "boothResults");
    boothSec.append(resultsBox);

    const renderCompactRow = (b) => {
      const row = element("article", undefined, "dirRow");
      const top = element("div", undefined, "dirTop");
      top.append(
        element("span", boothTag(b), "dirBooth"),
        element("strong", b.name, "dirName"),
        makeStar(b.id, b.name, () => {
          if (picksFilter === "Starred") rerender();
        }),
      );
      const loc = element("div", "📍 " + boothLocText(b), "boothLoc");
      const zh = element("div", b.zh, "dirZh");
      const meta = element("div", undefined, "dirMeta");
      const t = b.tier ?? 3;
      if (picksFilter === "Starred" || picksQuery.trim())
        meta.append(
          element(
            "span",
            t === 0 ? "🔥 T0" : "T" + t,
            "pill" + (t === 0 ? " pillT0" : ""),
          ),
        );
      if (b.stack) meta.append(element("span", b.stack, "pill pillStack"));
      meta.append(element("span", b.dayLabel, "pill"));
      for (const tg of b.tags) meta.append(element("span", tg, "pill"));
      meta.append(link("Floor Map ↗", boothFloorUrl(b)));
      const inBtn = element("button", "Indoor →", "inlineJump");
      inBtn.onclick = () => openIndoorBooth(b);
      meta.append(inBtn);
      if (b.url) meta.append(link("Official ↗", b.url));
      const dayLink = element("a", b.dayLabel + " →");
      dayLink.href = "#" + b.day;
      meta.append(dayLink);
      row.append(top, loc, zh, meta);
      return row;
    };

    const renderPhotoCard = (b) => {
      const isT0 = b.tier === 0;
      const isT2 = b.tier === 2;
      const card = element(
        "article",
        undefined,
        "boothCard" + (isT0 ? " isTier0" : isT2 ? " isTier2" : ""),
      );
      const media = element("div", undefined, "boothMedia");
      const img = document.createElement("img");
      img.src = b.img;
      img.alt = b.name;
      img.loading = "lazy";
      media.append(
        img,
        element("span", boothTag(b), "boothNum"),
        element(
          "span",
          b.dayLabel +
            (isT0 ? " · 🔥 T0 Must-Hit" : isT2 ? " · Tier 2" : " · Tier 1 Must-See"),
          "boothZone" + (isT0 ? " tier0" : isT2 ? " tier2" : ""),
        ),
      );

      const content = element("div", undefined, "boothBody");
      const titleRow = element("div", undefined, "boothTitleRow");
      titleRow.append(
        element("h4", b.name),
        makeStar(b.id, b.name, () => {
          if (picksFilter === "Starred") rerender();
        }),
      );

      const locLine = element("div", "📍 " + boothLocText(b), "boothLoc");

      const tagsRow = element("div", undefined, "tagRow");
      if (b.stack) tagsRow.append(element("span", b.stack, "pill pillStack"));
      for (const t of b.tags) tagsRow.append(element("span", t, "pill"));

      const zh = element("div", b.zh, "zhTakeaway");

      const ul = element("ul", undefined, "boothBullets");
      for (const pt of b.bullets) {
        const li = element("li");
        const m = pt.match(/^(See|Diff|Ask):\s*(.*)$/);
        if (m) li.append(element("b", m[1] + ": "), document.createTextNode(m[2]));
        else li.textContent = pt;
        ul.append(li);
      }

      content.append(titleRow, locLine, tagsRow, zh, ul);

      if (b.nearby?.length) {
        const nearbyWrap = element("div", undefined, "nearbyList");
        for (const n of b.nearby)
          nearbyWrap.append(element("span", n, "nearChip"));
        const nearbyDet = details(
          "Nearby in aisle (" + b.nearby.length + ")",
          nearbyWrap,
        );
        nearbyDet.className = "nearbyDet";
        content.append(nearbyDet);
      }

      const linksRow = element("div", undefined, "boothLinks");
      linksRow.append(link("Floor Map ↗", boothFloorUrl(b)));
      const inBtn = element("button", "Indoor →", "inlineJump");
      inBtn.onclick = () => openIndoorBooth(b);
      linksRow.append(inBtn);
      const dayLink = element("a", b.dayLabel + " →");
      dayLink.href = "#" + b.day;
      linksRow.append(dayLink);
      if (b.url) linksRow.append(link("Official ↗", b.url));
      content.append(linksRow);

      card.append(media, content);
      return card;
    };

    function drawResults() {
      resultsBox.replaceChildren();
      const q = picksQuery.trim().toLowerCase();
      clearBtn.hidden = !q;

      const crossTier =
        Boolean(q) ||
        picksFilter === "Starred" ||
        picksFilter === "Exo" ||
        picksFilter === "Exoskeleton";

      const pool = crossTier
        ? allBooths
        : picksTier === 0
          ? tier0
          : picksTier === 1
            ? tier1
            : picksTier === 2
              ? tier2
              : tier3;

      const filtered = pool.filter((b) => {
        if (q) {
          const hay = (
            b.booth +
            " " +
            b.name +
            " " +
            b.zone +
            " " +
            b.zh +
            " " +
            (b.stack || "") +
            " " +
            (b.tags || []).join(" ") +
            " " +
            (b.bullets || []).join(" ")
          ).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (picksFilter === "All") return true;
        if (picksFilter === "Starred") return state.stars.includes(b.id);
        if (["6", "7", "8"].includes(picksFilter)) return b.day === picksFilter;
        if (stackList.includes(picksFilter)) return b.stack === picksFilter;
        return b.tags.includes(picksFilter);
      });

      noteEl.textContent = q
        ? "Search across all " +
          allBooths.length +
          " booths (T0–T3): " +
          filtered.length +
          " match" +
          (filtered.length === 1 ? "" : "es") +
          "."
        : picksFilter === "Starred"
          ? "Showing all starred booths across T0–T3 (" + filtered.length + ")."
          : picksFilter === "Exo" || picksFilter === "Exoskeleton"
            ? "Showing all exoskeleton & wearable robotics booths across T0–T3 (" +
              filtered.length +
              ")."
            : tierHints[picksTier];

      // Pin T0 Must-Hit right at the top of default Tier 1 landing view
      if (!q && picksTier === 1 && picksFilter === "All" && tier0.length) {
        const pinSec = element("div", undefined, "t0Pinned");
        const pHead = element("div", undefined, "hallHeader");
        const pTitle = element("div", undefined, "hallTitleWrap");
        pTitle.append(
          element("h3", "🔥 T0 · Team Top Priority"),
          element(
            "small",
            "Pinned above Tier 1 · Non-negotiable team picks",
            "hallFloorSub",
          ),
        );
        pHead.append(
          pTitle,
          element("span", tier0.length + " booths", "hallCount t0Count"),
        );
        pinSec.append(pHead);
        const pGrid = element("div", undefined, "boothGrid");
        for (const b of tier0) pGrid.append(renderPhotoCard(b));
        pinSec.append(pGrid);
        resultsBox.append(pinSec);
      }

      if (!filtered.length) {
        resultsBox.append(
          element(
            "p",
            q
              ? "No booths matched '" + picksQuery.trim() + "'."
              : picksFilter === "Starred"
                ? "No starred booths yet. Tap ☆ on any booth across T0–T3."
                : "No booths match '" +
                    picksFilter +
                    "' in T" +
                    picksTier +
                    ". Switch tier above or use the search box to check all " +
                    allBooths.length +
                    " booths.",
            "context",
          ),
        );
        return;
      }

      const hallOrder = cesPicks.halls || [
        ...new Set(filtered.map((b) => b.zone)),
      ];
      for (const hall of hallOrder) {
        const items = filtered.filter((b) => b.zone === hall);
        if (!items.length) continue;

        const group = element("div", undefined, "hallGroup");
        const header = element("div", undefined, "hallHeader");
        const hallMeta = cesPicks.hallMeta?.[hall];
        const titleBox = element("div", undefined, "hallTitleWrap");
        titleBox.append(element("h3", hall));
        if (hallMeta?.floor)
          titleBox.append(element("small", hallMeta.floor, "hallFloorSub"));
        const rightBox = element("div", undefined, "hallRight");
        const floorBtn = element("button", "🗺️ Indoor", "hallMapBtn");
        floorBtn.onclick = () => openIndoorBooth(items[0]);
        rightBox.append(
          floorBtn,
          element(
            "span",
            items.length + (items.length === 1 ? " booth" : " booths"),
            "hallCount",
          ),
        );
        header.append(titleBox, rightBox);
        group.append(header);

        const photoItems = items.filter((b) => b.img);
        const dirItems = items.filter((b) => !b.img);
        if (photoItems.length) {
          const grid = element("div", undefined, "boothGrid");
          for (const b of photoItems) grid.append(renderPhotoCard(b));
          group.append(grid);
        }
        if (dirItems.length) {
          const list = element("div", undefined, "dirList");
          if (photoItems.length) list.style.marginTop = "10px";
          for (const b of dirItems) list.append(renderCompactRow(b));
          group.append(list);
        }
        resultsBox.append(group);
      }
    }

    searchInput.oninput = () => {
      picksQuery = searchInput.value;
      drawResults();
    };
    clearBtn.onclick = () => {
      picksQuery = "";
      searchInput.value = "";
      drawResults();
      searchInput.focus();
    };
    drawResults();
    root.append(boothSec);
    return;
  }

  // Sub-tab 3: CES 2028 Prep & Non-Booth Stops (Food stays in Info -> Food)
  const extraGrid = element("div", undefined, "extraGrid");
  function infoCard(title, rows) {
    const sec = element("section", undefined, "info");
    sec.append(element("h3", title));
    for (const [k, v] of rows) {
      const line = element("div", undefined, "fact");
      line.append(element("span", k), element("b", v));
      sec.append(line);
    }
    return sec;
  }
  extraGrid.append(
    infoCard("🏗️ CES 2028 Solo Booth Checklist", cesPicks.scouting2028),
    infoCard("🗺️ Extra Non-Booth Stops", cesPicks.backups),
  );
  root.append(extraGrid);
}
let lastDay;
function display() {
  const key = location.hash.slice(1);
  if (key === "ces-picker") {
    picksSubTab = "picker";
  } else if (key === "ces-floor" || key.startsWith("ces-floor-")) {
    picksSubTab = "floor";
    const hk = key.slice("ces-floor-".length);
    const match = Object.entries(cesPicks.hallMeta || {}).find(
      ([, m]) => m.key === hk,
    );
    if (match) {
      floorHall = match[0];
      const allB = [
        ...(cesPicks.topPriority || []),
        ...(cesPicks.mustSee || []),
        ...(cesPicks.worthALook || []),
        ...(cesPicks.directory || []),
      ];
      const first = allB.find((b) => b.zone === floorHall);
      if (first) selectedFloorBoothId = first.id;
    }
  }
  const view =
    key === "ces" ||
    key === "picks" ||
    key === "ces-picker" ||
    key === "ces-floor" ||
    key.startsWith("ces-floor-")
      ? "ces"
      : ["map", "explore"].includes(key) || key.startsWith("map-")
        ? "map"
        : ["info", "quick"].includes(key) || key.startsWith("info-")
          ? "info"
          : "schedule";
  const home = todayIn(asia),
    away = todayIn(pac);
  const day =
    days.find((d) => String(number(d)) === key) ||
    days.find(
      (d) =>
        d.date ===
        ([days[0].date, days.at(-1).date].includes(home) ? home : away),
    ) ||
    days[0];
  if (view === "schedule") lastDay = number(day);
  document.body.dataset.view = view;
  const nav = get("nav"),
    root = get("main");
  root.replaceChildren();
  nav.replaceChildren();
  nav.hidden = view !== "schedule";
  get(".tabs").replaceChildren(
    ...[
      ["schedule", "Schedule"],
      ["ces", "CES Picks"],
      ["map", "Explore"],
      ["info", "Info"],
    ].map(([id, label]) => {
      const a = element("a", label);
      a.prepend(symbol(id === "ces" ? "picks" : id));
      a.href = "#" + (id === "schedule" ? lastDay || number(day) : id);
      if (view === id) a.setAttribute("aria-current", "page");
      return a;
    }),
  );
  if (view === "ces") renderPicks(root);
  else if (view === "map") buildAtlas(root);
  else if (view === "info") info(root);
  else {
    for (const item of days) {
      const b = element("button", weekday(item));
      b.append(element("b", number(item)));
      b.onclick = () => (location.hash = number(item));
      if (day === item) b.setAttribute("aria-current", "date");
      nav.append(b);
    }
    const title = element("div", undefined, "dayTitle");
    title.append(
      element("b", weekday(day) + " " + number(day) + " Jan"),
      element("h2", day.title),
    );
    root.append(title, element("p", day.intro, "intro"));
    if ([6, 7, 8].includes(number(day))) {
      const plan = element("p", undefined, "context dayTools");
      const toPicks = element("a", "⭐ Visual Must-See & Mixers →");
      toPicks.href = "#ces";
      plan.append(toPicks, link("CES.LIVE booths ↗", booths));
      root.append(plan);
    }
    if ([5, 10].includes(number(day)))
      root.append(element("p", "Estimated rides · Check traffic", "context"));
    const rows = all.filter((e) => e.date === day.date);
    for (const e of rows) {
      if (e.id === "stop-40") {
        const alternatives = element("div");
        for (const option of rows.filter((r) =>
          ["stop-40", "stop-41", "stop-42"].includes(r.id),
        ))
          alternatives.append(scheduleRow(option));
        root.append(
          details("Longer layover · 3 sightseeing options", alternatives),
        );
        continue;
      }
      if (["stop-41", "stop-42"].includes(e.id)) continue;
      root.append(scheduleRow(e));
      if (e.leg || e.flight) {
        const leg = element("div", e.leg || e.flight.duration, "leg");
        leg.prepend(
          symbol(
            e.flight
              ? "flight"
              : /Uber|LAS|Santa Monica|T6|Hotel|Downtown/.test(e.leg)
                ? "car"
                : /Route 5|rail|Tech Express|Venetian/.test(e.leg)
                  ? "bus"
                  : "clock",
          ),
        );
        root.append(leg);
      }
    }
    const next = days[(days.indexOf(day) + 1) % days.length];
    const b = element(
      "button",
      (next === days[0] ? "Back to " : "Next · ") + number(next) + " Jan →",
      "next",
    );
    b.onclick = () => (location.hash = number(next));
    root.append(b);
  }
  window.scrollTo(0, 0);
  if (key.startsWith("info-")) {
    const item = document.getElementById("guide-" + key.slice(5));
    if (item) {
      item.open = true;
      item.scrollIntoView();
    }
  }
}
get("main").before(
  element("div", saved ? "" : "Storage unavailable · Session only"),
);
get("main").previousElementSibling.id = "saveStatus";
window.onhashchange = () => {
  display();
  get("main").focus({ preventScroll: true });
};
display();
get("#share").onclick = () => {
  const hash = location.hash.slice(1) || String(lastDay || 6);
  shareLink(get("#share"), shareUrlFor(hash), document.title);
};
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => location.reload(),
      { once: true },
    );
  }
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(
      () =>
        (get("#offline").textContent =
          "Itinerary & photos saved offline · 已儲存離線行程"),
    )
    .catch(() => (get("#offline").textContent = "Offline save unavailable"));
}
