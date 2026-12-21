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
  const line = f
    ? f.code +
      " · " +
      terminal(f.fromTerminal) +
      " → " +
      terminal(f.toTerminal) +
      " · " +
      f.arrival +
      (f.to === "HKG" ? " HKT · 12 Jan" : " PT")
    : (e.brief ?? e.action);
  if (line) head.append(element("div", line, "action"));
  const more = element("div", undefined, "more");
  if (!f && shortTitle !== e.title && e.icon !== "robot")
    more.append(element("b", e.title.slice(shortTitle.length + 3)));
  if (e.status?.includes(" · ")) more.append(element("div", e.status));
  if (!f && line !== e.action) more.append(element("div", e.action));
  if (f)
    more.append(
      element(
        "b",
        e.action + " · " + f.bags + " checked bag" + (f.bags === 1 ? "" : "s"),
      ),
      link("Check flight ↗", statusUrl(f)),
    );
  if (e.note !== e.action) {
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
  air.append(element("p", "Local times · Tap for terminals and bags"));
  flights.forEach((e) => {
    const f = e.flight;
    const pass = element("details", undefined, "pass");
    const ticket = element("summary");
    ticket.append(
      element("b", e.date.slice(-2) + " Jan · " + f.code),
      element("span", f.duration + " ⌄"),
    );
    const strip = element("div", undefined, "strip");
    strip.append(
      element("strong", f.from + " " + e.time),
      symbol("flight"),
      element(
        "strong",
        f.to + " " + f.arrival + (e.date !== f.end ? " +2" : ""),
      ),
    );
    ticket.append(strip);
    pass.append(ticket, element("b", e.action));
    const route = element("div", undefined, "route");
    for (const [code, term, time, date, place] of [
      [f.from, f.fromTerminal, e.time, e.date, e.map],
      [f.to, f.toTerminal, f.arrival, f.end, f.destination],
    ]) {
      const side = element("div");
      side.append(
        element("strong", code + " " + time),
        element("div", date.slice(-2) + " Jan · " + terminal(term)),
      );
      if (code !== "HKG")
        side.append(element("small", local(at(date, time), asia) + " HK"));
      side.append(link("Map ↗", map(place)));
      if (route.children.length) route.append(element("span", "→"));
      route.append(side);
    }
    pass.append(
      route,
      element("span", f.bags + " checked bag" + (f.bags === 1 ? "" : "s")),
      link("Status ↗", statusUrl(f)),
    );
    air.append(pass);
    if (f.to === "LAX" || f.to === "SFO")
      air.append(
        element(
          "div",
          f.to === "LAX"
            ? "6h 21m · LAX · TB → T6"
            : "5h 02m · SFO · T1 → International",
          "transfer",
        ),
      );
  });
  const stay = section("hotel", "Golden Nugget · 酒店");
  stay.append(element("p", "129 Fremont Street, Las Vegas, NV 89101"));
  facts(stay, [
    ["Stay", "5–10 Jan · 5 nights"],
    ["Check-in", "5 Jan from 16:00"],
    ["Check-out", "10 Jan by 11:00"],
    ["Shuttle", "Route 5 · Carson Tower entrance"],
    ["Luggage", "Ask the bell desk about Sunday storage"],
    ["Nearby", "Fremont Street · Plaza Hotel"],
  ]);
  stay.append(
    link("Call +1 702 385 7111", "tel:+17023857111"),
    link("Map ↗", map(hotel)),
    link("Hotel ↗", "https://www.goldennugget.com/las-vegas/contact-us/"),
  );
  const venue = section("venue", "CES · 展會");
  venue.append(
    element("b", "Las Vegas Convention Center"),
    element("p", "3150 Paradise Road · Standard Pass"),
  );
  facts(venue, [
    [
      "Badge",
      "5 Jan · LAS T3 baggage claim until midnight · Bring ID and confirmation",
    ],
    ["6 Jan", "10:00–18:00 · South Hall 3, upper level"],
    ["7–8 Jan", "09:00–18:00 · North Hall"],
    ["9 Jan", "09:00–16:00 · Personal tour day"],
  ]);
  venue.append(
    link("Floor plans ↗", campus),
    link("CES.LIVE ↗", booths),
    link("Badge ↗", "https://www.ces.tech/badge"),
    link(
      "Show hours ↗",
      "https://www.ces.tech/plan-your-visit/dates-and-hours/",
    ),
  );
  const list = element("div");
  for (const e of all.filter((e) => e.icon === "robot"))
    list.append(element("p", e.date.slice(-2) + " Jan · " + e.title));
  venue.append(details("10 booths · 7 Dec snapshot", list));
  const transit = section("transport", "Getting around · 交通");
  facts(transit, [
    [
      "CES shuttle",
      "Route 5 · Show badge · 6–8 Jan outbound 07:30–10:30, return 16:00–18:30",
    ],
    ["LVCC", "South and West Hall bus areas · Loop between halls"],
    ["Monorail", "LVCC to Harrah’s / The LINQ · 4 min · Trains every 4–8 min"],
    ["Single ride", "US$5.75 online · $6.25 full fare"],
    ["Tour", "9 Jan · Pickup pending · Arizona is 1h ahead of Vegas"],
    ["SFO", "BART to downtown · ~30 min each way"],
  ]);
  transit.append(
    link("Shuttle guide ↗", all[7].link.url),
    link("Rail map ↗", "https://www.lvmonorail.com/route-map/"),
    link("Fares ↗", "https://www.lvmonorail.com/ticket-information/"),
    link("Tour ↗", all.find((e) => e.id === "stop-28").link.url),
    link("BART ↗", "https://www.bart.gov/guide/airport/sfo"),
  );
  const essentials = section("help", "Essentials · 實用資料");
  facts(essentials, [
    ["US emergency", "911 · Police, fire, ambulance"],
    ["Time", "Hong Kong is 16h ahead of Las Vegas, LAX and SFO in January"],
    [
      "Offline",
      "Schedules and illustrated maps stay on this phone. Live directions need internet.",
    ],
  ]);
  section("saved", "");
  drawSaved();
}
let lastDay;
function display() {
  const key = location.hash.slice(1);
  const view = ["map", "explore"].includes(key)
    ? "map"
    : ["info", "quick"].includes(key)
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
    if ([6, 7, 8].includes(number(day)))
      root.append(
        element(
          "p",
          "Suggested visits · Booths from CES.LIVE, 7 Dec",
          "context",
        ),
      );
    if ([5, 10].includes(number(day)))
      root.append(element("p", "Estimated rides · Check traffic", "context"));
    const rows = all.filter((e) => e.date === day.date);
    for (const e of rows) {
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
