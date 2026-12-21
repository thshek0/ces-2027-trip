const get = (s) => document.querySelector(s);
const pac = "America/Los_Angeles",
  asia = "Asia/Hong_Kong";
function local(d, zone) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(d);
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
const hour = (d) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: pac,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(d);
const minutes = (n) =>
  Math.floor(n / 60) + "h " + String(n % 60).padStart(2, "0") + "m";
function timer(d) {
  const n = Math.ceil((d - Date.now()) / 60000);
  return n < 0
    ? "Time passed"
    : n === 0
      ? "Now"
      : n > 1440
        ? Math.floor(n / 1440) + "d " + Math.floor((n % 1440) / 60) + "h left"
        : minutes(n) + " left";
}
function countdown(d) {
  const node = element("span", timer(d), "count");
  node.dataset.deadline = d.toISOString();
  return node;
}
setInterval(
  () =>
    document
      .querySelectorAll("[data-deadline]")
      .forEach((el) => (el.textContent = timer(new Date(el.dataset.deadline)))),
  10000,
);
function ridePanel(e) {
  const { target, code, place } = e.ride;
  const panel = element("div", undefined, "ride");
  const details = element("details");
  const summary = element(
    "summary",
    "Uber → " + code + " · Arrive by " + target + " PT",
  );
  const output = element("div", undefined, "result");
  const grid = element("div", undefined, "inputs");
  const inputs = ["Pickup", "Drive", "Extra"].map((name, i) => {
    const label = element("label", name + " (min)");
    const input = element("input");
    Object.assign(input, {
      type: "number",
      min: i === 1 ? 1 : 0,
      max: 720,
      step: 1,
      inputMode: "numeric",
      placeholder: "—",
      required: true,
      value: state.rides[e.id]?.[i] ?? "",
    });
    label.append(input);
    grid.append(label);
    return input;
  });
  function update(write) {
    const nums = inputs.map((x) => x.valueAsNumber);
    if (write) {
      state.rides[e.id] = inputs.map((x) => x.value);
      save();
    }
    output.replaceChildren();
    if (inputs.some((x) => !x.validity.valid)) {
      output.append(element("span", "Enter pickup, drive and extra minutes ▾"));
      return;
    }
    const [pickup, drive, extra] = nums;
    const arrive = at(e.date, target);
    const depart = new Date(arrive - (drive + extra) * 60000);
    const request = new Date(depart - pickup * 60000);
    const dateLabel = (d) =>
      d.toLocaleDateString("sv-SE", { timeZone: pac }) === e.date
        ? hour(d)
        : local(d, pac);
    output.append(
      element("strong", "Request by " + dateLabel(request) + " PT"),
      countdown(request),
      element(
        "div",
        "In car by " +
          dateLabel(depart) +
          " · " +
          minutes(pickup + drive + extra) +
          " total",
      ),
    );
  }
  inputs.forEach((input) => (input.oninput = () => update(true)));
  update(false);
  const routes =
    "https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=" +
    encodeURIComponent(e.map) +
    "&destination=" +
    encodeURIComponent(place);
  details.append(
    summary,
    grid,
    element(
      "p",
      "Manual estimate · Include traffic delays in Extra. Saved on this device.",
    ),
    link("Check route ↗", routes),
    link("Uber to " + code + " ↗", uber(place)),
  );
  summary.append(output);
  panel.append(details);
  return panel;
}
function card(day, e) {
  const { time, title, action, note, status, zone = "PT", flight: f } = e;
  const row = element("article", undefined, e.icon);
  const details = element("details"),
    summary = element("summary"),
    copy = element("div", undefined, "copy");
  const timed = /^\d\d:\d\d$/.test(time);
  const when = element("div", time + (timed ? " " + zone : ""), "when");
  if (timed) {
    const instant = at(day, time, zone);
    when.append(
      element(
        "span",
        local(instant, zone === "HKT" ? pac : asia) +
          (zone === "HKT" ? " PT" : " HKT"),
      ),
    );
  }
  if (f) {
    copy.append(
      element("strong", f.code + " · " + action),
      element(
        "div",
        f.duration + " · " + (f.end === day ? "Same day" : "Arrives 12 Jan"),
        "sub",
      ),
    );
    const route = element("div", undefined, "route");
    for (const [airport, t, date] of [
      [f.from, time, day],
      [f.to, f.arrival, f.end],
    ]) {
      const hk = airport === "HKG";
      const side = element("div");
      side.append(
        element("b", airport + " " + t),
        element("span", date.slice(-2) + " Jan " + (hk ? "HKT" : "PT")),
      );
      if (!hk) side.append(element("span", local(at(date, t), asia) + " HKT"));
      if (route.childElementCount) route.append(element("span", "→"));
      route.append(side);
    }
    summary.append(stamp(e.icon), copy, route);
  } else {
    copy.append(when, element("strong", title), element("div", action, "sub"));
    if (status) copy.append(element("em", status));
    summary.append(stamp(e.icon), copy);
  }
  const more = element("div", undefined, "more");
  const list = element("ul");
  for (const part of note.split(/\. (?=[A-Z])/))
    list.append(element("li", part.replace(/\.$/, "")));
  more.append(list);
  if (e.link) more.append(link(e.link.label + " ↗", e.link.url));
  if (e.icon === "robot") more.append(link("CES floor plans ↗", campus));
  if (f)
    more.append(
      link(
        "Flight status ↗",
        f.code.startsWith("CX")
          ? "https://www.cathaypacific.com/cx/en_HK/prepare-trip/flight-status.html"
          : "https://www.alaskaair.com/schedule",
      ),
    );
  details.append(summary, more);
  const star = element("button", undefined, "star");
  function mark() {
    const on = state.stars.includes(e.id);
    star.textContent = on ? "★" : "☆";
    star.setAttribute("aria-pressed", String(on));
    star.setAttribute("aria-label", "Favourite " + title);
  }
  mark();
  star.onclick = () => {
    state.stars = state.stars.includes(e.id)
      ? state.stars.filter((id) => id !== e.id)
      : [...state.stars, e.id];
    save();
    mark();
    if (location.hash === "#quick") display(false);
  };
  const bar = element("div", undefined, "links");
  bar.append(link(f ? f.from + " map ↗" : "Map ↗", map(e.map)));
  if (f) bar.append(link(f.to + " map ↗", map(f.destination)));
  if (e.uber) bar.append(link("Uber ↗", uber(e.map)));
  if (e.icon === "robot") bar.append(link("Booths ↗", booths));
  const toggle = element("button", "Details ⌄");
  toggle.onclick = () => (details.open = !details.open);
  details.ontoggle = () =>
    (toggle.textContent = details.open ? "Close ⌃" : "Details ⌄");
  bar.append(toggle);
  row.append(details, star);
  if (e.ride) row.append(ridePanel({ ...e, date: day }));
  row.append(bar);
  return row;
}
const tabs = [
  ["today", "Today", "◷"],
  ["days", "Itinerary", "☷"],
  ["map", "Map", "⌖"],
  ["quick", "Quick access", "☆"],
];
let lastDay;
function display(scroll = true) {
  const key = location.hash.slice(1);
  const home = todayIn(asia),
    away = todayIn(pac);
  const active = days.find(
    (d) =>
      d.date ===
      (home === days.at(-1).date || home === days[0].date ? home : away),
  );
  const chosen = days.find((d) => String(number(d)) === key);
  const day = chosen || active || days[0];
  const view = chosen ? "days" : tabs.some((t) => t[0] === key) ? key : "today";
  if (chosen) lastDay = number(day);
  get(".tabs").replaceChildren(
    ...tabs.map(([id, label, icon]) => {
      const a = element("a", label);
      a.prepend(element("b", icon));
      a.href = "#" + (id === "days" ? lastDay || number(day) : id);
      if (view === id) a.setAttribute("aria-current", "page");
      return a;
    }),
  );
  const nav = get("nav");
  nav.hidden = view !== "days";
  nav.replaceChildren(
    ...days.map((d) => {
      const btn = element("button", weekday(d));
      btn.dataset.day = number(d);
      btn.append(element("b", number(d)));
      if (d === day) btn.setAttribute("aria-current", "date");
      return btn;
    }),
  );
  const main = get("main");
  main.replaceChildren();
  const heading = (t) => main.append(element("h2", t));
  const group = (t) => main.append(element("h3", t));
  if (view === "quick") {
    heading("Quick access · 常用資料");
    const links = element("div", undefined, "resources");
    for (const [label, url] of [
      ["CES floor plans", campus],
      ["CES.LIVE booths", booths],
      ["Shuttle guide", all.find((e) => e.icon === "bus").link.url],
      ["Badge pickup", "https://www.ces.tech/badge"],
      ["Golden Nugget", map(hotel)],
      ["Tour details", all.find((e) => e.id === "stop-28").link.url],
      ["LAS airport", map("Harry Reid International Airport")],
      ["SFO airport", map("San Francisco International Airport")],
    ])
      links.append(link(label + " ↗", url));
    main.append(links);
    const jump = element("button", "All flights · 航班 ↓", "next");
    jump.onclick = () => get("#flights").scrollIntoView();
    main.append(jump);
    group("Favourites · 收藏");
    const stars = all.filter((e) => state.stars.includes(e.id));
    if (!stars.length)
      main.append(element("p", "Tap ☆ on a stop to save it here."));
    for (const e of stars) {
      main.append(element("small", e.date.slice(-2) + " JAN"), card(e.date, e));
    }
    main.append(
      element(
        "p",
        "Stars and ride estimates stay in this browser. Clearing site data removes them.",
      ),
    );
    group("Flights · 航班");
    main.lastChild.id = "flights";
    flights.forEach((e) => main.append(card(e.date, e)));
  } else if (view === "map") {
    heading("Maps · 地圖");
    main.append(
      element("p", "Choose a stop for Google Maps or open the indoor plans."),
    );
    main.append(link("CES indoor maps ↗", campus));
    for (const d of days) {
      const places = [
        ...new Set(
          d.events
            .flatMap((e) => [e.map, e.flight?.destination])
            .filter(Boolean),
        ),
      ];
      group(weekday(d) + " · " + number(d) + " Jan");
      const block = element("div", undefined, "resources");
      for (const place of places) block.append(link(place + " ↗", map(place)));
      main.append(block);
    }
  } else {
    if (view === "today") {
      const before = home < days[0].date;
      const pending = all
        .filter(
          (e) =>
            /^\d\d:\d\d$/.test(e.time) &&
            at(e.date, e.time, e.zone) > new Date(),
        )
        .sort(
          (a, b) => at(a.date, a.time, a.zone) - at(b.date, b.time, b.zone),
        )[0];
      const banner = element("div", undefined, "today");
      banner.dataset.date = away + "/" + home;
      banner.append(
        element(
          "small",
          before
            ? "TRIP COUNTDOWN"
            : pending
              ? "NEXT SCHEDULED TIME"
              : "TRIP COMPLETE",
        ),
      );
      if (pending)
        banner.append(
          element("b", pending.title),
          element(
            "span",
            local(
              at(pending.date, pending.time, pending.zone),
              pending.zone === "HKT" ? asia : pac,
            ) +
              " " +
              (pending.zone || "PT"),
          ),
          countdown(at(pending.date, pending.time, pending.zone)),
        );
      main.append(banner);
      if (home > days.at(-1).date) {
        main.append(element("a", "Review itinerary →"));
        main.lastChild.href = "#5";
        return;
      }
    }
    main.append(
      element(
        "small",
        weekday(day).toUpperCase() + " · " + number(day) + " JAN 2027",
      ),
    );
    heading(day.title);
    main.append(element("p", day.intro, "intro"));
    if ([6, 7, 8].includes(number(day)))
      main.append(
        link("Standard Pass · CES.LIVE booth list, 7 Dec ↗", booths),
      );
    day.events.forEach((e) => main.append(card(day.date, e)));
    const next = days[(days.indexOf(day) + 1) % days.length];
    const btn = element(
      "button",
      (next === days[0] ? "Back to " : "Next · ") + number(next) + " Jan →",
      "next",
    );
    btn.dataset.day = number(next);
    main.append(btn);
  }
  if (scroll) window.scrollTo(0, 0);
}
document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-day]");
  if (btn) location.hash = btn.dataset.day;
});
window.onhashchange = () => {
  display();
  get("main").focus({ preventScroll: true });
};
get("main").before(
  element("div", saved ? "" : "Storage unavailable · Session only"),
);
get("main").previousElementSibling.id = "saveStatus";
display();
function refreshToday() {
  if (
    get(".today") &&
    !get("input:focus") &&
    (get(".today [data-deadline]")?.dataset.deadline <
      new Date().toISOString() ||
      get(".today")?.dataset.date !== todayIn(pac) + "/" + todayIn(asia))
  )
    display(false);
}
setInterval(refreshToday, 15000);
window.addEventListener("pageshow", refreshToday);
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
    location.href.split("#")[0] + "#" + (location.hash.slice(1) || "today");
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
