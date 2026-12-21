const itinerary = {
  updated: "21 Dec 2026",
  days: [
    {
      date: "2027-01-05",
      title: "Hong Kong → Las Vegas",
      intro:
        "Via Los Angeles · 6h 21m connection. Times follow each airport. HKT is 16 hours ahead of Pacific time.",
      events: [
        {
          time: "12:40",
          zone: "HKT",
          title: "CX884 · HKG → LAX",
          note: "Depart Hong Kong 香港. Confirm bag tags and the LAX transfer procedure at check-in.",
        },
        {
          time: "09:20",
          title: "Land in Los Angeles · 入境",
          note: "Clear US immigration, collect checked bags, clear customs and confirm the Alaska baggage handoff. Allow time to go through security again.",
          link: {
            label: "US arrivals",
            url: "https://www.cbp.gov/sites/default/files/documents/WelcomeToTheUS.pdf",
          },
        },
        {
          time: "After bags",
          title: "Santa Monica Pier · 聖莫尼卡碼頭",
          note: "GTA V photo idea. Check live Uber pickup and both drives. Only leave if the round trip, photo and a delay buffer fit before 13:41. Skip the meal first, then the outing if tight.",
          status: "Optional · 視乎時間",
          link: {
            label: "Map",
            map: "Santa Monica Pier California",
          },
        },
        {
          time: "13:41",
          title: "Back at LAX · 返回機場",
          note: "Two-hour planning buffer. Follow any earlier airline instructions. Eat near the gate.",
        },
        {
          time: "15:41",
          title: "AS740 · LAX → LAS",
          note: "Fly to Las Vegas 拉斯維加斯.",
        },
        {
          time: "17:03",
          title: "Land at LAS · Pick up badge",
          note: "Collect your own CES badge at baggage claim. T1 and T3 locations are scheduled until midnight. Have your confirmation and ID ready.",
          link: {
            label: "CES badge pickup",
            url: "https://www.ces.tech/badge",
          },
        },
        {
          time: "Evening",
          title: "Golden Nugget · 酒店入住",
          note: "Golden Nugget Las Vegas Hotel & Casino · 129 E Fremont St. Five nights through Jan 10. Ask about Sunday bag storage and the Carson Tower shuttle stop.",
          link: {
            label: "Hotel map",
            map: "Golden Nugget Las Vegas Hotel & Casino",
          },
        },
      ],
    },
    {
      date: "2027-01-06",
      title: "CES · South Hall 3",
      intro:
        "10:00–18:00 · Perception and automation 感知與自動化. Standard Pass · Booths from CES.LIVE, 7 Dec snapshot. Recheck on site. Visits are suggestions, no appointments booked.",
      events: [
        {
          time: "07:30",
          title: "CES shuttle · 展會穿梭巴士",
          note: "Route 5 at Golden Nugget, Carson Tower entrance. Bring your badge. Outbound service 07:30–10:30, return 16:00–18:30. These are service windows.",
          link: {
            label: "Shuttle guide",
            url: "https://www.ces.tech/media/ujcpm5xz/final-ces-2027-transportation-flyer_1022.pdf?v=639288840999700000",
          },
        },
        {
          time: "10:00",
          title: "40749 · Robbyant",
          note: "Shanghai Ant Robby Technology. Ask for a depth demo on clear glass and reflective objects. What happens when the camera loses a surface?",
          link: {
            label: "Booth guide",
            url: "https://ces.live/guides/embodied-ai",
          },
        },
        {
          time: "Next",
          title: "40714 · Dyna Robotics",
          note: "Look for repeated picking and placement. Ask how often a human has to intervene.",
        },
        {
          time: "Lunch",
          title: "Break · 午餐",
          note: "Save the demo notes and agree on any follow-up questions.",
        },
        {
          time: "Afternoon",
          title: "40779 · Novus Hi-Tech",
          note: "Check how items move between workstations. Ask about handoff accuracy.",
        },
        {
          time: "Flexible",
          title: "LVCC Loop · 地下交通",
          note: "Try a Loop ride between open convention stations. Check the return shuttle stop before boarding.",
          status: "Optional",
          link: {
            label: "CES transport",
            url: "https://www.ces.tech/media/ujcpm5xz/final-ces-2027-transportation-flyer_1022.pdf?v=639288840999700000",
          },
        },
        {
          time: "18:00",
          title: "Exhibits close · 閉館",
          note: "Head to the return shuttle before service ends at 18:30.",
          link: {
            label: "Show hours",
            url: "https://www.ces.tech/plan-your-visit/dates-and-hours/",
          },
        },
      ],
    },
    {
      date: "2027-01-07",
      title: "CES · North Hall",
      intro:
        "09:00–18:00 · Manipulation and integration 機械臂操作與整合. Standard Pass · Booths from CES.LIVE, 7 Dec snapshot. Recheck on site. Visits are suggestions, no appointments booked.",
      events: [
        {
          time: "07:30",
          title: "CES shuttle · 展會穿梭巴士",
          note: "Route 5 at Golden Nugget, Carson Tower entrance. Bring your badge. Outbound service 07:30–10:30, return 16:00–18:30. These are service windows.",
          link: {
            label: "Shuttle guide",
            url: "https://www.ces.tech/media/ujcpm5xz/final-ces-2027-transportation-flyer_1022.pdf?v=639288840999700000",
          },
        },
        {
          time: "09:00",
          title: "10118 · Franka Robotics",
          note: "Ask about force control for delicate objects, repeatability and recovery from a failed grasp.",
          link: {
            label: "Booth guide",
            url: "https://ces.live/guides/embodied-ai",
          },
        },
        {
          time: "Next",
          title: "11522 · NEURA Robotics",
          note: "Compare a complete cell with a configurable research arm. Which interfaces are open?",
        },
        {
          time: "Lunch",
          title: "Break · 午餐",
          note: "Record what you saw working and what still needs testing.",
        },
        {
          time: "Afternoon",
          title: "13131 · MAUM.AI",
          note: "Ask how to adapt a demonstration to a new object and workspace.",
        },
        {
          time: "Next",
          title: "13715 · Zengo Dynamics",
          note: "Confirm which platforms they represent before comparing costs and support.",
        },
        {
          time: "18:00",
          title: "Exhibits close · 閉館",
          note: "Return shuttle until 18:30. For a low-cost evening, explore the casino at the hotel and Fremont Street.",
          link: {
            label: "Hotel map",
            map: "Golden Nugget Las Vegas Hotel & Casino",
          },
        },
      ],
    },
    {
      date: "2027-01-08",
      title: "CES · Robots in motion",
      intro:
        "09:00–18:00 · North Hall 北館. Standard Pass · Booths from CES.LIVE, 7 Dec snapshot. Recheck on site. Visits are suggestions, no appointments booked.",
      events: [
        {
          time: "07:30",
          title: "CES shuttle · 展會穿梭巴士",
          note: "Route 5 at Golden Nugget, Carson Tower entrance. Bring your badge. Outbound service 07:30–10:30, return 16:00–18:30. These are service windows.",
          link: {
            label: "Shuttle guide",
            url: "https://www.ces.tech/media/ujcpm5xz/final-ces-2027-transportation-flyer_1022.pdf?v=639288840999700000",
          },
        },
        {
          time: "09:00",
          title: "13335 · EngineAI",
          note: "Look at balance, handling and recovery during a real task.",
          link: {
            label: "Booth guide",
            url: "https://ces.live/guides/embodied-ai",
          },
        },
        {
          time: "Next",
          title: "13338 · Booster Robotics",
          note: "Compare research tools and how easily a new task can be tested.",
        },
        {
          time: "Next",
          title: "14037 · FieldAI",
          note: "Ask how a robot responds to obstacles in unfamiliar spaces.",
        },
        {
          time: "Afternoon",
          title: "Lunch and follow-ups · 回訪",
          note: "Revisit the strongest demos. Record what failed, integration needs and who will follow up. Finish today as Saturday is a personal day.",
        },
        {
          time: "18:00",
          title: "Monorail → Sphere · 單軌列車",
          note: "Try one ride from the Convention Center to Harrah’s & The LINQ. Photograph Sphere from a public walkway. Arrange your own return downtown if you skip the shuttle.",
          status: "Optional evening",
          link: {
            label: "Monorail tickets",
            url: "https://www.lvmonorail.com/ticket-information/",
          },
        },
      ],
    },
    {
      date: "2027-01-09",
      title: "Antelope Canyon & Horseshoe Bend",
      intro:
        "Choose one day trip · 一日遊. No CES visits planned. Confirm the tour before setting an alarm or arranging transport.",
      events: [
        {
          time: "Before",
          title: "Check pickup · 確認集合點",
          note: "Treasure Island is the default. Ask for Plaza Hotel & Casino near Golden Nugget if available. Confirm the exact stop, pickup time and return time in writing. Pack for Sunday before leaving.",
          link: {
            label: "Plaza map",
            map: "Plaza Hotel and Casino Las Vegas",
          },
        },
        {
          time: "15 hours",
          title: "Antelope Canyon + Horseshoe Bend · 羚羊峽谷及馬蹄灣",
          note: "GetYourGuide 173577. Check Jan 9 availability, the canyon section, total price and lunch choice. Arizona is one hour ahead of Las Vegas in January. Follow the guide’s meeting times.",
          status: "First choice · Unbooked 待確認",
          link: {
            label: "View tour · 繁中",
            url: "https://www.getyourguide.com/zh-tw/las-vegas-l58/las-vegas-antelope-canyon-horseshoe-bend-with-lunch-wifi-t173577/",
          },
        },
        {
          time: "Or",
          title: "Valley of Fire · 火焰谷",
          note: "A guided photo trip among red sandstone formations. The linked tour is an example. Verify the operator, Jan 9 availability, downtown pickup, return time, fees and walking distance.",
          status: "Alternative",
          link: {
            label: "Compare tour",
            url: "https://www.getyourguide.com/las-vegas-l58/las-vegas-small-group-valley-of-fire-state-park-1-day-tour-t700962/",
          },
        },
        {
          time: "Or",
          title: "Red Rock Canyon · 紅岩峽谷",
          note: "Alternative scenic drive. Check that the operator handles January timed entry and admission. Choose one tour.",
          status: "Alternative",
          link: {
            label: "Park information",
            url: "https://www.blm.gov/programs/national-conservation-lands/nevada/red-rock-canyon",
          },
        },
        {
          time: "Evening",
          title: "Prepare for checkout · 整理行李",
          note: "Recheck flight status, bag storage and airport transport for Sunday.",
          link: {
            label: "Hotel map",
            map: "Golden Nugget Las Vegas Hotel & Casino",
          },
        },
      ],
    },
    {
      date: "2027-01-10",
      title: "The Strip → San Francisco",
      intro:
        "Morning in Vegas · SFO connection 5h 02m. Choose dinner at the airport or check whether a quick visit fits.",
      events: [
        {
          time: "Early",
          title: "Check out · 退房",
          note: "Golden Nugget checkout deadline 11:00. Check out before the walk and confirm luggage storage. If unavailable, stay downtown.",
          link: {
            label: "Hotel map",
            map: "Golden Nugget Las Vegas Hotel & Casino",
          },
        },
        {
          time: "Morning",
          title: "Sphere and F1 · 賽道街景",
          note: "If you missed Sphere on Friday, take an exterior photo. See the street circuit around Sands Avenue and Las Vegas Boulevard from public sidewalks. No race or paid entry planned.",
          status: "Optional",
          link: {
            label: "Map",
            map: "Sands Avenue and Las Vegas Boulevard Las Vegas",
          },
        },
        {
          time: "10:30",
          title: "In-N-Out · 早午餐",
          note: "Budget lunch at The LINQ, 3545 S Las Vegas Blvd. Sunday opening 10:30. Skip the queue if long.",
          status: "Optional",
          link: {
            label: "Restaurant",
            url: "https://locations.in-n-out.com/320-Las-Vegas",
          },
        },
        {
          time: "Before LAS",
          title: "Collect bags · 取行李",
          note: "Return downtown for bags. Check both rides in advance and leave extra time for traffic.",
          link: {
            label: "Hotel map",
            map: "Golden Nugget Las Vegas Hotel & Casino",
          },
        },
        {
          time: "14:12",
          title: "Airport target · 抵達機場",
          note: "Two hours before the domestic flight. Follow earlier airline instructions if applicable. Confirm onward bags and boarding pass.",
          link: {
            label: "LAS guidance",
            url: "https://www.harryreidairport.com/security-wait-times",
          },
        },
        {
          time: "16:12",
          title: "AS634 · LAS → SFO",
          note: "Depart Las Vegas for San Francisco 三藩市.",
        },
        {
          time: "17:53",
          title: "SFO · Choose your stop 三藩市轉機",
          note: "Check the actual landing time, onward boarding pass, bag transfer and departure terminal. Aim to be back at SFO by 19:55 or earlier if required. At most 122 minutes including deplaning and both journeys.",
          link: {
            label: "Airport guidance",
            url: "https://www.flysfo.com/passengers/travel-tips",
          },
        },
        {
          time: "Plan A",
          title: "Airport dinner · 留在機場",
          note: "Stay at SFO and eat near the departure gate. Use this plan if delayed, bags need handling or the return journey is uncertain.",
          status: "Recommended · 首選",
          link: {
            label: "SFO dining",
            url: "https://www.flysfo.com/passengers/shop-dine-relax",
          },
        },
        {
          time: "Plan B",
          title: "Waterfront photo · 海旁快拍",
          note: "Check live round-trip times including waits, walking and a delay margin. BART takes about 30 minutes each way to downtown. Consider just the Ferry Building by Embarcadero. Set a turnaround alarm before leaving.",
          status: "Conditional · 時間許可",
          link: {
            label: "BART planner",
            url: "https://www.bart.gov/guide/airport/sfo",
          },
        },
        {
          time: "Or",
          title: "Pier 39 · Fisherman’s Wharf 漁人碼頭",
          note: "Instead of the Ferry Building, check a direct ride to Pier 39 and back. The F streetcar from Embarcadero adds travel time. Skip the Wharf if either ride or a delay would put the return at risk.",
          status: "One stop only",
          link: {
            label: "Pier 39 map",
            map: "Pier 39 San Francisco",
          },
        },
        {
          time: "Or",
          title: "Silicon Valley · 矽谷",
          note: "A separate alternative only if a specific stop and a reliable round trip fit. No destination confirmed. Do not combine with San Francisco.",
          status: "Low priority",
          link: {
            label: "Check route",
            map: "Silicon Valley California",
          },
        },
        {
          time: "19:55",
          title: "Back at SFO · 返回機場",
          note: "Three hours before departure. Allow for security and the walk to the gate. Follow Cathay’s boarding instructions.",
        },
        {
          time: "22:55",
          title: "CX873 · SFO → HKG",
          note: "Overnight to Hong Kong. Arrival is Tuesday 12 Jan local time.",
        },
      ],
    },
    {
      date: "2027-01-11",
      title: "Across the Pacific",
      intro: "In flight · 飛行途中",
      events: [
        {
          time: "In flight",
          title: "CX873 · International date line",
          note: "The flight left San Francisco on Sunday evening. In Hong Kong it was already Monday 11 Jan at 14:55. Arrival is Tuesday morning.",
        },
      ],
    },
    {
      date: "2027-01-12",
      title: "Home in Hong Kong",
      intro: "Tuesday 12 January · 香港時間",
      events: [
        {
          time: "06:20",
          zone: "HKT",
          title: "CX873 · Arrive at HKG",
          note: "Hong Kong International Airport 香港國際機場. Collect checked bags.",
        },
      ],
    },
  ],
};
