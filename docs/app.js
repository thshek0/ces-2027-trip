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
let state = { stars: [], rides: {} },
  saved = true;
try {
  const previous = JSON.parse(localStorage.getItem(storageKey));
  if (previous?.rides && Array.isArray(previous.stars)) state = previous;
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
  block.replaceChildren(element("h3", "Favourites · 收藏"));
  if (!stars.length)
    block.append(
      element("p", "Tap ☆ in Schedule to save a stop on this device."),
    );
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
  for (const e of all.filter((e) => e.icon === "robot"))
    list.append(element("p", e.date.slice(-2) + " Jan · " + e.title));
  venue.append(
    details("10 planned booths · 7 Dec snapshot", list),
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
  const essentials = section("help", "Essentials");
  facts(essentials, [
    ["Emergency", "USA 911 · Police / fire / ambulance"],
    ["Time", "HK = Pacific +16h in January"],
    ["Offline", "Saved guides + maps · Live status and directions need data"],
  ]);
  section("saved", "");
  drawSaved();
}
let lastDay;
function display() {
  const key = location.hash.slice(1);
  const view =
    ["map", "explore"].includes(key) || key.startsWith("map-")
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
      ["map", "Explore"],
      ["info", "Info"],
    ].map(([id, label]) => {
      const a = element("a", label);
      a.prepend(symbol(id));
      a.href = "#" + (id === "schedule" ? lastDay || number(day) : id);
      if (view === id) a.setAttribute("aria-current", "page");
      return a;
    }),
  );
  if (view === "map") buildAtlas(root);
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
      const plan = element("p", "Planned · 未確認", "context");
      plan.append(link("CES.LIVE · Embodied AI booths ↗", booths));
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
                : /Route 5|rail/.test(e.leg)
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
get("#share").onclick = async () => {
  if (
    location.protocol === "file:" ||
    ["localhost", "127.0.0.1"].includes(location.hostname)
  ) {
    alert(
      "Local preview only. Publish the trip folder over HTTPS to share a day link.",
    );
    return;
  }
  const url =
    location.href.split("#")[0] +
    "#" +
    (location.hash.slice(1) || String(lastDay));
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else {
      await navigator.clipboard.writeText(url);
      get("#share").textContent = "Copied ✓";
      setTimeout(() => (get("#share").textContent = "Share day ↗"), 1800);
    }
  } catch (e) {
    if (e.name !== "AbortError") prompt("Copy this day link", url);
  }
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
          "Itinerary saved offline · 已儲存離線行程"),
    )
    .catch(() => (get("#offline").textContent = "Offline save unavailable"));
}
