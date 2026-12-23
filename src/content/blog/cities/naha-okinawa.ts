import type { CityGuideDefinition } from "../types";

export const nahaOkinawaGuide = {
  slug: "naha-okinawa",
  countryCode: "JP",
  regionId: "okinawa",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Okinawa",
    "zh-CN": "冲绳县",
  },
  city: {
    en: "Naha / Okinawa",
    "zh-CN": "冲绳·那霸",
  },
  displayOrder: 10,
  title: {
    en: "Okinawa New Year Trip: Naha Base, Churaumi & North Coast",
    "zh-CN": "冲绳元旦游：那霸腹地、美丽海水族馆与北部海岸",
  },
  summary: {
    en: "Use Naha as your hub for a mild winter escape—combine Shuri Castle history, Kokusai Street food, and a north-island day for Churaumi Aquarium, Cape Manzamo, and Kouri Bridge views over emerald water.",
    "zh-CN":
      "冬季冲绳温暖宜人，建议以那霸为据点：首里城历史、国际通美食，再北上美丽海水族馆、万座毛与古宇利大桥，串联海岛风光。",
  },
  metaDescription: {
    en: "2027 Okinawa New Year guide: Shuri Castle, Churaumi Aquarium, Cape Manzamo, Kouri Island, hatsumode tips, booking windows, and a 3-day Naha-based itinerary.",
    "zh-CN":
      "2027 冲绳元旦攻略：首里城、美丽海水族馆、万座毛、古宇利岛、初诣提示、预约时间与那霸 3 日行程。",
  },
  highlights: [
    {
      en: "Okinawa Churaumi Aquarium (Kuroshio Sea)",
      "zh-CN": "冲绳美丽海水族馆（黑潮之海）",
    },
    {
      en: "Shuri Castle & Shurijo Castle Park",
      "zh-CN": "首里城与首里城公园",
    },
    {
      en: "Cape Manzamo & Kouri Island Bridge",
      "zh-CN": "万座毛与古宇利岛大桥",
    },
  ],
  bestSeason: {
    en: "October–April is comfortable for sightseeing; January averages around 17–20°C with occasional rain—lighter crowds than Golden Week.",
    "zh-CN":
      "10 月至次年 4 月体感舒适；1 月约 17–20°C，偶阵雨，人流通常少于黄金周。",
  },
  bookingWindow: {
    en: "Book Churaumi timed tickets and north-coast rental cars 3–6 weeks ahead for Dec 28–Jan 3. Reserve Naha airport-area hotels by early December; ryokan near Onna are popular year-round.",
    "zh-CN":
      "12 月底至 1 月初请提前 3–6 周预约美丽海时段票与北部租车；那霸机场周边酒店建议 12 月上旬订妥；恩纳一带度假住宿全年紧俏。",
  },
  tripDuration: {
    en: "3 days (Naha + one north-coast day) fits New Year without rushed drives.",
    "zh-CN": "建议 3 天（那霸 2 日 + 北部 1 日），元旦档期开车不过于仓促。",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "New Year on Okinawa",
        "zh-CN": "冲绳过元旦",
      },
      body: {
        en: "Okinawa keeps a relaxed holiday rhythm: many shops reopen on Jan 2–3, while shrines welcome hatsumode visitors on Jan 1. Weather is mild but windy on capes—pack a light jacket and rain shell.",
        "zh-CN":
          "冲绳元旦节奏较从容：不少店铺 1 月 2–3 日恢复营业，神社 1 月 1 日迎接初诣。海边风大，备薄外套与雨具即可应对温和冬气。",
      },
      bullets: [
        {
          en: "Visit Naminoue Shrine near Naha Port for seaside hatsumode early on Jan 1 to avoid parking jams.",
          "zh-CN": "1 月 1 日可早访波上宫（那霸港旁）初诣，避开午后停车高峰。",
        },
        {
          en: "Convenience stores and many family restaurants stay open Dec 31–Jan 1; confirm museum/aquarium hours online the week before.",
          "zh-CN":
            "便利店与连锁餐厅元旦多营业；博物馆与水族馆请出发前一周查官网年末年始公告。",
        },
        {
          en: "Sunrise on the east coast (e.g. near Cape Hedo on a longer trip) is spectacular if you extend north— not required for this short itinerary.",
          "zh-CN": "若时间充裕，东部海岸日出极美；本短途行程不强制北上边古。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "What to book early",
        "zh-CN": "尽早预约",
      },
      body: {
        en: "Rental cars for the Motobu–Nago corridor sell out around New Year. Churaumi may use timed entry; airport limousine bus seats are easier than fighting Naha parking.",
        "zh-CN":
          "元旦期间本部–名护走廊租车紧张；美丽海可能分时段入场；机场利木津巴士比那霸自驾停车更省心。",
      },
      bullets: [
        {
          en: "Timed aquarium tickets + parking slot (or bus tour) for your north day.",
          "zh-CN": "北部行程：水族馆时段票 + 停车位（或参加巴士一日团）。",
        },
        {
          en: "Naha hotel with late Dec 31 check-in and luggage storage for day trips.",
          "zh-CN": "那霸酒店确认 12 月 31 日可晚入住，并询问行李寄存以便日游。",
        },
        {
          en: "Optional: guided snorkeling or SUP on calm days—operators pause in high wind.",
          "zh-CN": "可选：风平浪静日预约浮潜或 SUP；大风天业者常停航。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Getting around",
        "zh-CN": "交通要点",
      },
      body: {
        en: "Yui Rail links airport to Shuri; a rental car is best for the north. Tolls are low on Okinawa Expressway—allow 90–120 minutes Naha to Churaumi with stops.",
        "zh-CN":
          "单轨连接机场与首里；北部建议租车。冲绳道路收费不高，那霸至美丽海含停靠约 90–120 分钟。",
      },
      bullets: [
        {
          en: "Start north days before 8:30 to enjoy Kouri and Manzamo before tour buses peak.",
          "zh-CN": "北部日建议 8:30 前出发，先于旅行团高峰逛古宇利与万座毛。",
        },
        {
          en: "Combine Kokusai Street dinner with duty-free runs—many close early Dec 31.",
          "zh-CN": "国际通晚餐可兼逛免税，12 月 31 日不少店提早打烊。",
        },
        {
          en: "Keep cash for rural vending and small shrines; cards widely accepted in Naha.",
          "zh-CN": "乡郊神社与自动售货机备现金；那霸市内刷卡普遍。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Common mistakes",
        "zh-CN": "常见踩坑",
      },
      body: {
        en: "Underestimating drive time on narrow coastal roads and arriving at Churaumi at lunch rush are the usual frustrations. Jellyfish exhibits are indoors, but outdoor decks are windy in January.",
        "zh-CN":
          "低估沿海小路车程、中午才到美丽海最易扫兴；室内展缸温暖，但 1 月露台观景风大。",
      },
      bullets: [
        {
          en: "Do not plan Shuri + Churaumi on the same day—both deserve half-day minimum.",
          "zh-CN": "勿安排首里城与美丽海同日，各需至少半天。",
        },
        {
          en: "Check typhoon-season debris isn’t the issue in January, but high surf can close small beaches.",
          "zh-CN": "1 月虽非台风季，大浪仍可能关闭小块沙滩。",
        },
        {
          en: "Avoid driving back to Naha after sunset on unfamiliar north roads if you’re tired.",
          "zh-CN": "初探北部夜路易疲劳，尽量避免日落后长途赶回那霸。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Naha hatsumode & Shuri heritage",
        "zh-CN": "那霸初诣与首里城",
      },
      summary: {
        en: "Gentle start with shrine visit, then Shuri Castle Park and Okinawan lunch near Makishi Market.",
        "zh-CN": "上午初诣，下午首里城公园与牧志市场一带冲绳料理。",
      },
      stops: [
        {
          en: "Naminoue Shrine hatsumode",
          "zh-CN": "波上宫初诣",
        },
        {
          en: "Shurijo Castle Park & Sonohyan-utaki gate",
          "zh-CN": "首里城公园与守礼门",
        },
        {
          en: "Makishi Public Market lunch",
          "zh-CN": "牧志公设市场午餐",
        },
        {
          en: "Kokusai Street evening stroll",
          "zh-CN": "国际通夜景散步",
        },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "North coast: Churaumi, Manzamo & Kouri",
        "zh-CN": "北部：美丽海、万座毛、古宇利",
      },
      summary: {
        en: "Full day loop via Okinawa Expressway—aquarium morning, scenic lunch, capes and bridge photos.",
        "zh-CN": "经高速一日环北部：上午水族馆，午后万座毛与古宇利大桥拍照。",
      },
      stops: [
        {
          en: "Okinawa Churaumi Aquarium",
          "zh-CN": "冲绳美丽海水族馆",
        },
        {
          en: "Cape Manzamo lookout",
          "zh-CN": "万座毛观景点",
        },
        {
          en: "Kouri Ohashi & Kouri Beach",
          "zh-CN": "古宇利大桥与古宇利海滩",
        },
        {
          en: "Return to Naha via Nago",
          "zh-CN": "经名护返回那霸",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Slow Okinawa: market, museum & beach",
        "zh-CN": "悠闲冲绳：市场、文化与海边",
      },
      summary: {
        en: "Recovery day before flying out—Okinawa Prefectural Museum or DFS, then Senaga or Ginowan sunset.",
        "zh-CN": "返程前轻松一日：县立博物馆或 DFS，濑长或宜野湾海滨日落。",
      },
      stops: [
        {
          en: "Okinawa Prefectural Museum & Art Museum",
          "zh-CN": "冲绳县立博物馆·美术馆",
        },
        {
          en: "T Galleria DFS Okinawa (if shopping)",
          "zh-CN": "DFS 冲绳（如需购物）",
        },
        {
          en: "Umikaji Terrace Senaga or Sunset Beach",
          "zh-CN": "濑长岛 Umikaji 或 Sunset Beach",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "naha-hatsumode-naminoue",
        summary: {
          en: "Hatsumode at Naminoue Shrine",
          "zh-CN": "波上宫初诣",
        },
        description: {
          en: "First shrine visit of the year overlooking Naha Port. Arrive early for shorter lines.",
          "zh-CN": "新年首次参拜，俯瞰那霸港。建议早出避开人潮。",
        },
        location: {
          en: "Naminoue Shrine, Naha",
          "zh-CN": "那霸市 波上宫",
        },
        startLocal: "2027-01-01T07:30:00",
        endLocal: "2027-01-01T09:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "naha-shuri-morning",
        summary: {
          en: "Shuri Castle Park visit",
          "zh-CN": "首里城公园参观",
        },
        description: {
          en: "Explore rebuilt palace precincts and city views. Pair with traditional sweets in Kinjo-cho.",
          "zh-CN": "参观复建王宫与城下全景，可顺访金城町传统点心。",
        },
        location: {
          en: "Shurijo Castle Park, Naha",
          "zh-CN": "那霸市 首里城公园",
        },
        startLocal: "2027-01-01T10:30:00",
        endLocal: "2027-01-01T13:00:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "naha-churaumi-day",
        summary: {
          en: "Churaumi Aquarium timed entry",
          "zh-CN": "美丽海水族馆预约入场",
        },
        description: {
          en: "North-coast day—aim for opening slot and the Kuroshio tank before crowds peak.",
          "zh-CN": "北部行程：建议开场时段入场，优先观赏黑潮之海大水槽。",
        },
        location: {
          en: "Okinawa Churaumi Aquarium, Motobu",
          "zh-CN": "本部町 冲绳美丽海水族馆",
        },
        startLocal: "2027-01-02T08:30:00",
        endLocal: "2027-01-02T12:00:00",
        isAllDay: false,
        alarmMinutesBefore: [120, 30],
      },
      {
        id: "naha-kouri-sunset",
        summary: {
          en: "Kouri Island & Cape Manzamo loop",
          "zh-CN": "古宇利岛与万座毛环线",
        },
        description: {
          en: "Afternoon photos at Manzamo rock arch and Kouri Bridge; watch for strong wind on the cape.",
          "zh-CN": "午后万座毛象鼻岩与古宇利大桥拍照，海角风大注意安全。",
        },
        location: {
          en: "Onna / Nakijin area",
          "zh-CN": "恩纳·今归仁一带",
        },
        startLocal: "2027-01-02T13:30:00",
        endLocal: "2027-01-02T17:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "naha-dec31-dinner",
        summary: {
          en: "Kokusai Street New Year’s Eve",
          "zh-CN": "国际通除夕散步",
        },
        description: {
          en: "Light shopping and Okinawan soba before early night—roads north are busy Jan 2.",
          "zh-CN": "除夕轻逛国际通吃冲绳面，早睡备足 1 月 2 日北上行程。",
        },
        location: {
          en: "Kokusai Street, Naha",
          "zh-CN": "那霸 国际通",
        },
        startLocal: "2026-12-31T18:00:00",
        endLocal: "2026-12-31T21:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90],
      },
    ],
    todos: [
      {
        id: "naha-book-churaumi",
        summary: {
          en: "Book Churaumi tickets & rental car",
          "zh-CN": "预约美丽海门票与租车",
        },
        description: {
          en: "Reserve timed aquarium entry and pick up car near airport or Naha for Jan 2 north loop.",
          "zh-CN": "确定 1 月 2 日水族馆时段，于机场或那霸取车跑北部。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440, 120],
      },
      {
        id: "naha-book-hotel",
        summary: {
          en: "Confirm Naha hotel (Dec 30–Jan 3)",
          "zh-CN": "确认那霸酒店（12/30–1/3）",
        },
        description: {
          en: "Flexible cancellation preferred; check late check-in on Dec 31 and parking fees.",
          "zh-CN": "优先可免费取消；确认 12 月 31 日晚入住与停车费。",
        },
        dueLocal: "2026-12-05T10:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "naha-check-hours",
        summary: {
          en: "Verify year-end hours (Shuri, aquarium, markets)",
          "zh-CN": "核对年末年始营业（首里、水族馆、市场）",
        },
        description: {
          en: "Official sites update Dec 20–25; save screenshots for offline access.",
          "zh-CN": "官网约 12 月 20–25 日更新，截图备查。",
        },
        dueLocal: "2026-12-20T18:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [60],
      },
    ],
  },
  relatedSlugs: ["kagoshima-yakushima"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
