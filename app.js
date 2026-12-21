const guide='https://ces.live/guides/embodied-ai', hours='https://www.ces.tech/plan-your-visit/dates-and-hours/', hotel='Golden Nugget Las Vegas Hotel & Casino', shuttle='https://www.ces.tech/media/ujcpm5xz/final-ces-2027-transportation-flyer_1022.pdf?v=639288840999700000'
const floor='Standard Pass · Booths from CES.LIVE, 7 Dec snapshot. Recheck on site. Visits are suggestions, no appointments booked.'
const bus=['07:30','CES shuttle · 展會穿梭巴士','Route 5 at Golden Nugget, Carson Tower entrance. Bring your badge. Outbound service 07:30–10:30, return 16:00–18:30. These are service windows.','Shuttle guide',shuttle]
const days=[
['Hong Kong → Las Vegas','Via Los Angeles · 6h 21m connection. Times follow each airport. HKT is 16 hours ahead of Pacific time.',[
['12:40H','CX884 · HKG → LAX','Depart Hong Kong 香港. Confirm bag tags and the LAX transfer procedure at check-in.'],
['09:20','Land in Los Angeles · 入境','Clear US immigration, collect checked bags, clear customs and confirm the Alaska baggage handoff. Allow time to go through security again.','US arrivals','https://www.cbp.gov/sites/default/files/documents/WelcomeToTheUS.pdf'],
['After bags','Santa Monica Pier · 聖莫尼卡碼頭','GTA V photo idea. Check live Uber pickup and both drives. Only leave if the round trip, photo and a delay buffer fit before 13:41. Skip the meal first, then the outing if tight.','Map','Santa Monica Pier California','Optional · 視乎時間'],
['13:41','Back at LAX · 返回機場','Two-hour planning buffer. Follow any earlier airline instructions. Eat near the gate.'],
['15:41','AS740 · LAX → LAS','Fly to Las Vegas 拉斯維加斯.'],
['17:03','Land at LAS · Pick up badge','Collect your own CES badge at baggage claim. T1 and T3 locations are scheduled until midnight. Have your confirmation and ID ready.','CES badge pickup','https://www.ces.tech/badge'],
['Evening','Golden Nugget · 酒店入住','Golden Nugget Las Vegas Hotel & Casino · 129 E Fremont St. Five nights through Jan 10. Ask about Sunday bag storage and the Carson Tower shuttle stop.','Hotel map',hotel]]],
['CES · South Hall 3','10:00–18:00 · Perception and automation 感知與自動化. '+floor,[
bus,['10:00','40749 · Robbyant','Shanghai Ant Robby Technology. Ask for a depth demo on clear glass and reflective objects. What happens when the camera loses a surface?','Booth guide',guide],
['Next','40714 · Dyna Robotics','Look for repeated picking and placement. Ask how often a human has to intervene.'],
['Lunch','Break · 午餐','Save the demo notes and agree on any follow-up questions.'],
['Afternoon','40779 · Novus Hi-Tech','Check how items move between workstations. Ask about handoff accuracy.'],
['Flexible','LVCC Loop · 地下交通','Try a Loop ride between open convention stations. Check the return shuttle stop before boarding.','CES transport',shuttle,'Optional'],
['18:00','Exhibits close · 閉館','Head to the return shuttle before service ends at 18:30.','Show hours',hours]]],
['CES · North Hall','09:00–18:00 · Manipulation and integration 機械臂操作與整合. '+floor,[
bus,['09:00','10118 · Franka Robotics','Ask about force control for delicate objects, repeatability and recovery from a failed grasp.','Booth guide',guide],
['Next','11522 · NEURA Robotics','Compare a complete cell with a configurable research arm. Which interfaces are open?'],
['Lunch','Break · 午餐','Record what you saw working and what still needs testing.'],
['Afternoon','13131 · MAUM.AI','Ask how to adapt a demonstration to a new object and workspace.'],
['Next','13715 · Zengo Dynamics','Confirm which platforms they represent before comparing costs and support.'],
['18:00','Exhibits close · 閉館','Return shuttle until 18:30. For a low-cost evening, explore the casino at the hotel and Fremont Street.','Hotel map',hotel]]],
['CES · Robots in motion','09:00–18:00 · North Hall 北館. '+floor,[
bus,['09:00','13335 · EngineAI','Look at balance, handling and recovery during a real task.','Booth guide',guide],
['Next','13338 · Booster Robotics','Compare research tools and how easily a new task can be tested.'],
['Next','14037 · FieldAI','Ask how a robot responds to obstacles in unfamiliar spaces.'],
['Afternoon','Lunch and follow-ups · 回訪','Revisit the strongest demos. Record what failed, integration needs and who will follow up. Finish today as Saturday is a personal day.'],
['18:00','Monorail → Sphere · 單軌列車','Try one ride from the Convention Center to Harrah’s & The LINQ. Photograph Sphere from a public walkway. Arrange your own return downtown if you skip the shuttle.','Monorail tickets','https://www.lvmonorail.com/ticket-information/','Optional evening'] ]],
['Desert day · 郊遊','Full personal day away from CES. The show floor remains open 09:00–16:00.',[
['Full day','Valley of Fire · 火焰谷','A guided photo trip among red sandstone formations. The linked tour is an example. Verify the operator, Jan 9 availability, downtown pickup, return time, fees and walking distance.','Compare tour','https://www.getyourguide.com/las-vegas-l58/las-vegas-small-group-valley-of-fire-state-park-1-day-tour-t700962/','Unbooked · 待確認'],
['Or','Red Rock Canyon · 紅岩峽谷','Alternative scenic drive. Check that the operator handles January timed entry and admission. Choose one tour.','Park information','https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon','Alternative'],
['Evening','Prepare for checkout · 整理行李','Confirm storage and airport transport, then pack for Sunday.','Hotel map',hotel]]],
['The Strip → San Francisco','Morning walk only. Protect the airport transfer and skip any stop if time runs short.',[
['Early','Check out · 退房','Golden Nugget checkout deadline 11:00. Check out before the walk and confirm luggage storage. If unavailable, stay downtown.','Hotel map',hotel],
['Morning','Sphere and F1 · 賽道街景','If you missed Sphere on Friday, take an exterior photo. See the street circuit around Sands Avenue and Las Vegas Boulevard from public sidewalks. No race or paid entry planned.','Map','Sands Avenue and Las Vegas Boulevard Las Vegas','Optional'],
['10:30','In-N-Out · 早午餐','Budget lunch at The LINQ, 3545 S Las Vegas Blvd. Sunday opening 10:30. Skip the queue if long.','Restaurant','https://locations.in-n-out.com/320-Las-Vegas','Optional'],
['Before LAS','Collect bags · 取行李','Return downtown for bags. Check both rides in advance and leave extra time for traffic.','Hotel map',hotel],
['14:12','Airport target · 抵達機場','Two hours before the domestic flight. Follow earlier airline instructions if applicable. Confirm onward bags and boarding pass.','LAS guidance','https://www.harryreidairport.com/security-wait-times'],
['16:12','AS634 · LAS → SFO','Depart Las Vegas for San Francisco 三藩市.'],
['17:53','SFO · Airport dinner','5h 02m connection. Stay at SFO. A three-hour international buffer starts at 19:55, leaving only 122 minutes including deplaning and all ground travel. Skip the piers and Silicon Valley.','SFO guidance','https://www.flysfo.com/node/13147'],
['22:55','CX873 · SFO → HKG','Overnight to Hong Kong. Arrival is Tuesday 12 Jan local time.']]],
['Across the Pacific','In flight · 飛行途中',[
['In flight','CX873 · International date line','The flight left San Francisco on Sunday evening. In Hong Kong it was already Monday 11 Jan at 14:55. Arrival is Tuesday morning.']]],
['Home in Hong Kong','Tuesday 12 January · 香港時間',[
['06:20H','CX873 · Arrive at HKG','Hong Kong International Airport 香港國際機場. Collect checked bags.']]]]

const get=s=>document.querySelector(s)
const pac='America/Los_Angeles',asia='Asia/Hong_Kong'
function local(d,zone){
 return new Intl.DateTimeFormat('en-GB',{timeZone:zone,day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d)
}
function tick(){
 get('#pt').textContent=local(new Date(),pac)+' PT'
 get('#hk').textContent=local(new Date(),asia)+' HKT'
}
tick()
setInterval(tick,15000)
const labels='Tue Wed Thu Fri Sat Sun Mon Tue'.split(' ')
function display(){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:pac})
 const home=new Date().toLocaleDateString('sv-SE',{timeZone:asia})
 const defaultDay=home==='2027-01-12'?12:today>='2027-01-05'&&today<='2027-01-11'?Number(today.slice(-2)):5
 const day=/^#(5|6|7|8|9|10|11|12)$/.test(location.hash)?Number(location.hash.slice(1)):defaultDay
 const [title,info,events]=days[day-5]
 get('nav').innerHTML=labels.map((l,i)=>'<button data-day="'+(i+5)+'" '+(day===i+5?'aria-current="date"':'')+'>'+l+'<b>'+(i+5)+'</b></button>').join('')
 const timeline=events.map(([t,name,note,label,url,flag])=>{
 const h=t.endsWith('H'), time=h?t.slice(0,-1):t
 let stamp='<b>'+time+'</b>'
 if(/^\d\d:\d\d$/.test(time)){
 const d=new Date('2027-01-'+String(day).padStart(2,'0')+'T'+time+':00'+(h?'+08:00':'-08:00'))
 stamp+= (h?'HKT':'PT')+'<br>'+local(d,h?pac:asia).replace(', ','<br>')+(h?' PT':' HKT')
 }
 const href=url&&!url.startsWith('https:')?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(url):url
 return '<article><aside>'+stamp+'</aside><section class="'+(flag?'opt':'')+'"><h3>'+name+'</h3>'+(flag?'<em>'+flag+'</em>':'')+'<p>'+note+'</p>'+(href?'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+label+' ↗</a>':'')+'</section></article>'
 }).join('')
 get('main').innerHTML='<small>'+labels[day-5].toUpperCase()+' · '+day+' JAN 2027</small><h2>'+title+'</h2><p class="intro">'+info+'</p>'+timeline+'<button class="next" data-day="'+(day===12?5:day+1)+'">'+(day===12?'Back to 5 Jan':'Next · '+(day+1)+' Jan')+' →</button>'
 window.scrollTo(0,0)
}
document.onclick=e=>{const btn=e.target.closest('[data-day]');if(btn)location.hash=btn.dataset.day}
window.onhashchange=display
display()
get('#share').onclick=async()=>{
 if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){alert('Local preview only. Publish the trip folder over HTTPS to share a day link.');return}
 const url=location.href.split('#')[0]+'#'+get('[aria-current]').dataset.day
 try{if(navigator.share)await navigator.share({title:document.title,url})
 else{await navigator.clipboard.writeText(url);get('#share').textContent='Copied ✓';setTimeout(()=>get('#share').textContent='Share day ↗',1800)}}
 catch(e){if(e.name!=='AbortError')prompt('Copy this day link',url)}
}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>get('#offline').textContent='Itinerary saved offline · 已儲存離線行程').catch(()=>get('#offline').textContent='Offline save unavailable')
}
