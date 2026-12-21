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
  if(event.ride)assert(day.events.some(x=>x.time===event.ride.target));
  if(!event.flight)continue;
  const {from,to,arrival,end,duration}=event.flight;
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
assert(days[5].events.some(e=>e.time==="19:55"));
const worker=read("sw.js");
const files=JSON.parse(worker.match(/const files = (\[[^;]+\])/)[1].replace(/,\s*\]/,"]"));
assert.deepEqual(readdirSync("docs").sort(),[...files,"sw.js"].sort());
const hash=createHash("sha256");
for(const file of files)hash.update(file).update(file.endsWith(".png")?readFileSync("docs/"+file):read(file));
const updated=worker.replace(/const revision = "[^"]+";/,'const revision = "'+hash.digest("hex").slice(0,16)+'";');
if(process.argv.includes("--update"))writeFileSync("docs/sw.js",updated);
else assert.equal(worker===updated,true,"Run node check.mjs --update");
console.log("Checked itinerary, links, file list and offline revision.");
