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
function renderEvent(date, event) {
  const { time, title, note, link, status, zone = "PT" } = event;
  const row = element("article"),
    stamp = element("aside"),
    section = element("section");
  stamp.append(element("b", time));
  if (/^\d\d:\d\d$/.test(time)) {
    const hk = zone === "HKT";
    const instant = new Date(
      date + "T" + time + ":00" + (hk ? "+08:00" : "-08:00"),
    );
    const [otherDate, otherTime] = local(instant, hk ? pac : asia).split(", ");
    stamp.append(
      zone,
      element("br"),
      otherDate,
      element("br"),
      otherTime + (hk ? " PT" : " HKT"),
    );
  }
  section.append(element("h3", title));
  if (status) {
    section.className = "opt";
    section.append(element("em", status));
  }
  section.append(element("p", note));
  if (link) {
    const a = element("a", link.label + " ↗");
    a.href = link.map
      ? "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(link.map)
      : link.url;
    if (a.protocol === "https:") {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      section.append(a);
    }
  }
  row.append(stamp, section);
  return row;
}
function display() {
  const home = todayIn(asia),
    away = todayIn(pac);
  const day =
    days.find((d) => "#" + number(d) === location.hash) ||
    days.find((d) => d.date === (home === days.at(-1).date ? home : away)) ||
    days[0];
  const next = days[(days.indexOf(day) + 1) % days.length];
  get("nav").replaceChildren(
    ...days.map((d) => {
      const button = element("button", weekday(d));
      button.dataset.day = number(d);
      button.append(element("b", number(d)));
      if (d === day) button.setAttribute("aria-current", "date");
      return button;
    }),
  );
  const button = element(
    "button",
    (next === days[0] ? "Back to " : "Next · ") + number(next) + " Jan →",
    "next",
  );
  button.dataset.day = number(next);
  get("main").replaceChildren(
    element(
      "small",
      weekday(day).toUpperCase() + " · " + number(day) + " JAN 2027",
    ),
    element("h2", day.title),
    element("p", day.intro, "intro"),
    ...day.events.map((e) => renderEvent(day.date, e)),
    button,
  );
  window.scrollTo(0, 0);
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (button) location.hash = button.dataset.day;
});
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
    location.href.split("#")[0] + "#" + get("[aria-current]").dataset.day;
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
    navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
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
