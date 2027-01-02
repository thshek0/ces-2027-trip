import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
process.chdir(new URL(".",import.meta.url).pathname.replace(/^\/(\w:)/,"$1").replaceAll("%20"," "));
const read = file => readFileSync("docs/"+file,"utf8").replace(/^\uFEFF/,"").replaceAll("\r\n","\n");
const {days} = runInNewContext(read("itinerary.js")+"\nitinerary");
assert.equal(days.length,8);
const events=days.flatMap(day=>day.events);
assert.equal(new Set(events.map(e=>e.id)).size,events.length);
for(const e of events)assert(e.id&&e.icon&&e.map&&e.action);
for(const day of days)for(const event of day.events){
  assert.equal(event.points.length,event.flight?1:2,event.id);
  assert(event.points.every(text=>text.trim().length>0),event.id);
  assert(!event.ride);
  if(!event.flight)continue;
  const {from,to,arrival,end,duration}=event.flight;
  assert(event.flight.fromTerminal&&event.flight.toTerminal&&event.flight.bags>0);
  const instant=(date,t,airport)=>Date.parse(date+'T'+t+':00'+(airport==='HKG'?'+08:00':'-08:00'));
  const mins=(instant(end,arrival,to)-instant(day.date,event.time,from))/60000;
  assert.equal(duration,Math.floor(mins/60)+'h '+mins%60+'m');
}
for (const [i,d] of days.entries()) {
  assert.equal(d.date, new Date(Date.UTC(2027,0,i+5)).toISOString().slice(0,10));
  assert(d.title && d.intro && d.events.length);
  for(const e of d.events){
    assert(e.time && e.title && e.note);
    if(e.time.includes(":")) assert(/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time));
    if(e.zone) assert(["PT","HKT"].includes(e.zone));
    if(e.link) assert(e.link.label && (e.link.map || new URL(e.link.url).protocol==="https:"));
  }
}
assert(days[4].events.some(e=>e.link?.url?.includes("t173577")));
assert.equal(days[0].events[0].time,"09:40");
assert(days[5].events.some(e=>e.time==="18:55"));
assert(!JSON.stringify(days).match(/19:55|18:45/));
const {localRoutes,travelOptions}=runInNewContext(read("times.js")+"\n"+read("atlas.js")+"\n;({localRoutes,travelOptions})");
for(const a of localRoutes.names)for(const b of localRoutes.names){
  if(a===b)continue;
  const {modes}=travelOptions(a,b);
  assert(modes.length>0 && modes.every(([,min])=>min>0),a+' → '+b);
}
const {areas,layers}=runInNewContext(read("atlas.js")+"\n;({areas,layers})");
const {anchors,travelTimes,directDistance}=runInNewContext(read("atlas.js")+"\n;({anchors,travelTimes,directDistance})");
for(const area of [areas.vegas,areas.ces]){
  for(const [,,,,name] of area.points)assert(anchors[name]?.every(Number.isFinite)||area.extras?.[name],name);
}
for(const area of [areas.lax,areas.sfo,areas.venetian,areas.cspace]){
  for(const [,,,,name] of area.points)assert(travelTimes[name]||area.extras?.[name],name);
}
for(const key of ["ces","venetian","cspace"])assert(areas[key].outlines.length && areas[key].blocks.length);
assert.equal(directDistance("Golden Nugget","Sphere"),"5.7 km");
const clockSource=read("app.js").split("function tick()")[0];
const {localParts}=runInNewContext(clockSource+"\n;({localParts})");
const hk=localParts(new Date('2027-01-05T09:20:00-08:00'),'Asia/Hong_Kong');
assert.equal(hk.time,'01:20');
assert.equal(hk.date,'6 Jan');
for(const area of Object.values(areas)){
  for(const [kind,path] of area.paths)assert(layers[kind]&&path.startsWith("M"));
  for(const [x,y,lx,ly,title,icon,description,destination] of area.points){
    assert(x>=0&&x<=400&&y>=0&&y<=520&&lx>=0&&lx<=400&&ly>=0&&ly<=520);
    assert(title&&icon&&description&&destination);
  }
}
const worker=read("sw.js");
const files=JSON.parse(worker.match(/const files = (\[[^;]+\])/)[1].replace(/,\s*\]/,"]"));
const walk = (dir, base = "") => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? walk(dir + "/" + entry.name, base + entry.name + "/") : [base + entry.name]);
assert.deepEqual(walk("docs").sort(),[...files,"sw.js"].sort());
const picksObj = runInNewContext(read("picks.js")+"\ncesPicks");
assert(picksObj.timeSensitive.length > 0 && picksObj.topPriority.length === 1 && picksObj.mustSee.length === 13 && picksObj.worthALook.length === 19 && picksObj.directory.length === 141);
const validStacks = ["Humanoid", "Arm / Cell", "Hand / Tactile", "Exoskeleton", "Model / Data", "Compute / Sensor", "Appliance / AMR"];
const validDomains = ["Lab", "Kitchen", "Exo", "2028 Booth"];
assert.deepEqual([...picksObj.stacks], validStacks);
const allPickBooths = [...picksObj.topPriority, ...picksObj.mustSee, ...picksObj.worthALook, ...picksObj.directory];
assert.equal(new Set(allPickBooths.map((b) => b.id)).size, allPickBooths.length, "Duplicate booth id across tiers");
for (const b of allPickBooths) {
  assert(validStacks.includes(b.stack), "Invalid stack on " + b.id + ": " + b.stack);
  assert(Array.isArray(b.tags) && b.tags.length > 0 && b.tags.every((t) => validDomains.includes(t)), "Invalid domain tags on " + b.id);
}
for (const b of [...picksObj.topPriority, ...picksObj.mustSee, ...picksObj.worthALook]) {
  assert(files.includes(b.img), "Missing image in sw.js: " + b.img);
  assert(b.zh && Array.isArray(b.bullets) && b.bullets.length === 3, "Invalid booth card: " + b.id);
  assert(b.bullets[0].startsWith("See: ") && b.bullets[1].startsWith("Diff: ") && b.bullets[2].startsWith("Ask: "), "Bullets must be See/Diff/Ask: " + b.id);
  assert(b.url && b.url.startsWith("https://"), "Missing official URL: " + b.id);
}
for (const d of picksObj.directory) {
  assert(d.zh && d.zone && d.url && d.url.startsWith("https://"), "Invalid directory booth: " + d.id);
}
const boothById = Object.fromEntries(allPickBooths.map((b) => [b.id, b]));
const mappedIds = [];
for (const hall of picksObj.halls) {
  const hm = picksObj.hallMeta?.[hall];
  assert(hm && hm.key && hm.hallID && hm.floor && ["rows", "cols"].includes(hm.orientation), "Missing hallMeta: " + hall);
  assert(Array.isArray(hm.aisles) && hm.aisles.length > 0, "Missing aisles: " + hall);
  for (const a of hm.aisles) {
    assert(a.label && Array.isArray(a.ids) && a.ids.length > 0, "Empty aisle in " + hall);
    for (const bid of a.ids) {
      assert(boothById[bid], "Unknown booth id in floor map: " + bid);
      assert.equal(boothById[bid].zone, hall, "Booth zone mismatch in floor map: " + bid);
      mappedIds.push(bid);
    }
  }
}
assert.equal(mappedIds.length, allPickBooths.length, "Floor map must include every booth exactly once");
assert.equal(new Set(mappedIds).size, allPickBooths.length, "Duplicate booth id in floor map");
for (const t of picksObj.timeSensitive) {
  assert(t.logo && t.zh && t.action && ["Primary", "Backup"].includes(t.role), "Invalid timeSensitive item: " + t.id);
  assert(t.url && t.url.startsWith("https://"), "Missing URL on timeSensitive: " + t.id);
}
assert.equal(picksObj.calendar.length, 3, "Calendar must cover Wed 6, Thu 7, Fri 8");
const toMins = (hhmm) => {
  assert(/^([01]\d|2[0-3]):[0-5]\d$/.test(hhmm), "Bad calendar time: " + hhmm);
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
for (const col of picksObj.calendar) {
  let prevEnd = 0;
  for (const b of col.blocks) {
    assert(["hall", "talk", "transit", "meal", "event"].includes(b.kind), "Bad calendar kind: " + b.kind);
    const s = toMins(b.start), e = toMins(b.end);
    assert(s < e, `Invalid calendar block duration on day ${col.day}: ${b.title}`);
    assert(s >= prevEnd, `Overlapping calendar block on day ${col.day}: ${b.title}`);
    prevEnd = e;
  }
}
const enrollItems = picksObj.enroll.flatMap((g) => g.items);
assert(enrollItems.length >= 10 && new Set(enrollItems.map((i) => i.id)).size === enrollItems.length, "Duplicate or missing enroll items");
for (const i of enrollItems) {
  assert(i.id && i.title && i.note, "Invalid enroll item: " + i.id);
  if (i.url) assert(i.url.startsWith("https://"), "Invalid enroll URL: " + i.id);
}
assert(!read("itinerary.js").includes("South Hall 3 · ~12 min"), "Stale 12-min Fontainebleau transit note");
assert(readFileSync("SPEC.md", "utf8").length > 200, "Missing SPEC.md");
assert(!/[\u4e00-\u9fff]/.test(read("atlas.js")), "Unexpected CJK in atlas.js");
const hash=createHash("sha256");
for(const file of files)hash.update(file).update(/\.(png|jpe?g|webp|pdf)$/i.test(file)?readFileSync("docs/"+file):read(file));
const updated=worker.replace(/const revision = "[^"]+";/,'const revision = "'+hash.digest("hex").slice(0,16)+'";');
if(process.argv.includes("--update"))writeFileSync("docs/sw.js",updated);
else assert.equal(worker===updated,true,"Run node check.mjs --update");
console.log("Checked itinerary, picks, calendar, enroll, links, file list and offline revision.");
