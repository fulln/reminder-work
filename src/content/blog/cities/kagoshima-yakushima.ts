import type { CityGuideDefinition } from "../types";

export const kagoshimaYakushimaGuide = {
  slug: "kagoshima-yakushima",
  countryCode: "JP",
  regionId: "kyushu",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Kagoshima",
    "zh-CN": "鹿儿岛县",
  },
  city: {
    en: "Kagoshima & Yakushima",
    "zh-CN": "鹿儿岛·屋久岛",
  },
  displayOrder: 20,
  title: {
    en: "Kagoshima & Yakushima Winter Escape: Sakurajima Views & Ancient Forest",
    "zh-CN": "鹿儿岛·屋久岛冬游：樱岛火山与千年森林",
  },
  summary: {
    en: "Pair mainland Kagoshima—Sakurajima ferries, satsuma cuisine, and hot sand baths—with a separate Yakushima leg for mossy cedars and January hiking (pack rain gear).",
    "zh-CN":
      "本州侧鹿儿岛赏樱岛、萨摩料理与指宿砂浴，再安排屋久岛看苔森巨杉；1 月徒步需雨具与防滑。",
  },
  metaDescription: {
    en: "Plan Sakurajima day trips, Yakushima ferry windows, New Year hatsumode in Kagoshima, and booking deadlines for 2027 winter travel.",
    "zh-CN": "樱岛一日游、屋久岛船班、鹿儿岛初诣与 2027 冬游预约节点一览。",
  },
  highlights: [
    {
      en: "Sakurajima active volcano & lava fields",
      "zh-CN": "樱岛活火山与熔岩原",
    },
    {
      en: "Yakushima Shiratani Unsuikyo & Jomon Sugi trek",
      "zh-CN": "屋久岛白谷云水峡与绳文杉徒步",
    },
  ],
  bestSeason: {
    en: "Yakushima rainfall peaks in June; January is cool (10–15°C) and humid—ideal for misty forest photos if trails are open.",
    "zh-CN":
      "屋久岛梅雨季在 6 月；1 月凉爽湿润（约 10–15°C），步道开放时适合拍雾森。",
  },
  bookingWindow: {
    en: "Ferry + lodge on Yakushima: book 4–8 weeks ahead for Dec 28–Jan 5. Kagoshima city hotels easier; rent cars on Yakushima early—fleet is small.",
    "zh-CN":
      "屋久岛船票与住宿请提前 4–8 周预订；鹿儿岛市区酒店相对好订；岛上租车数量有限需趁早。",
  },
  tripDuration: {
    en: "4–5 days total (2 in Kagoshima, 2–3 on Yakushima) is realistic; this sample uses 3 days for a New Year sampler.",
    "zh-CN":
      "完整行程宜 4–5 天（鹿儿岛 2 日 + 屋久岛 2–3 日）；本示例为元旦 3 日精华版。",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "New Year in southern Kyushu",
        "zh-CN": "南九州元旦",
      },
      body: {
        en: "Kagoshima shops reopen gradually Jan 2–3; ferries to Yakushima may run reduced schedules Dec 31–Jan 1—check Toppy/Yakushima2 operators. Volcanic ash forecasts rarely close Sakurajima ferry but can limit outdoor time.",
        "zh-CN":
          "鹿儿岛商铺多 1 月 2–3 日复业；12 月 31 日至 1 月 1 日屋久岛船班可能缩减，请查 Toppy 等公告。樱岛渡轮受火山灰影响时可能缩短户外活动时间。",
      },
      bullets: [
        {
          en: "Terukuni Shrine in Kagoshima Chuo is a major hatsumode spot—use streetcar to avoid parking stress.",
          "zh-CN":
            "照国神社是鹿儿岛核心区初诣名所，建议搭乘市营电车省停车烦恼。",
        },
        {
          en: "On Yakushima, carry headlamps and warm layers; daylight ends around 17:30 in January.",
          "zh-CN": "屋久岛请带头灯与保暖层，1 月约在 17:30 前天色转暗。",
        },
        {
          en: "Kurobuta pork and shochu tastings fill New Year meals—reserve popular grills Dec 28–30.",
          "zh-CN":
            "黑豚与烧酎是过年餐桌主角，12 月 28–30 日热门烤肉店建议预约。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Ferries, lodges & guides",
        "zh-CN": "船票、住宿与向导",
      },
      body: {
        en: "Yakushima overnight hikers need mountain hut or lodge near Anbo/Miyanoura. Wet trails make guided Jomon Sugi tours valuable for first-timers in winter.",
        "zh-CN":
          "屋久岛登山需预订山间小屋或安房/宫之浦附近旅馆；冬季湿滑步道，初访者预约绳文杉向导更稳妥。",
      },
      bullets: [
        {
          en: "High-speed ferry Kagoshima–Yakushima (Miyanoura or Anbo) with seat class if seas are rough.",
          "zh-CN": "鹿儿岛–屋久岛高速船（宫之浦或安房），晕船可选较高舱位。",
        },
        {
          en: "Sakurajima one-day car rental is optional—circle bus + foot is fine for lava observatories.",
          "zh-CN": "樱岛可不上租车，环线巴士步行即达熔岩观景台。",
        },
        {
          en: "Travel insurance covering weather-related ferry cancellations is prudent in winter.",
          "zh-CN": "建议含天气致船班取消保障的旅行保险。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Split mainland and island",
        "zh-CN": "本岛与离岛分开排",
      },
      body: {
        en: "Do not commute daily between Kagoshima and Yakushima—overnight on the island. Combine aquarium morning on Sakurajima with onsen evening in Kagoshima city.",
        "zh-CN":
          "勿每日往返鹿儿岛与屋久岛，应在岛上过夜。樱岛上午水族馆 + 鹿儿岛市区温泉晚上是经典组合。",
      },
      bullets: [
        {
          en: "JR Kyushu Rail Pass covers Kagoshima–Yoshino stations if you arrive by train.",
          "zh-CN": "若乘火车抵达，JR 九州铁路通票含鹿儿岛中央等站。",
        },
        {
          en: "Yakushima buses are infrequent—align lodge checkout with ferry times.",
          "zh-CN": "屋久岛巴士班次稀，退房时间须对齐船班。",
        },
        {
          en: "Download offline maps; mountain GPS apps help on cedar trails.",
          "zh-CN": "下载离线地图，杉林步道可用登山 GPS 辅助。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Weather & ash",
        "zh-CN": "天气与火山灰",
      },
      body: {
        en: "Underestimating Yakushima mud is the #1 complaint—proper boots beat sneakers. Sakurajima views disappear in low cloud; have a museum backup (Reimeikan or aquarium).",
        "zh-CN":
          "低估屋久岛泥路最常见——登山靴远胜运动鞋。樱岛云雾时看不见火山，备博物馆（黎明馆或水族馆）替补。",
      },
      bullets: [
        {
          en: "Jomon Sugi round trip is not a Jan 1 casual hike unless you train and book lodge—use Shiratani loops instead for short trips.",
          "zh-CN":
            "绳文杉往返非元旦休闲线路，除非体能充足且预订山间住宿；短途改走白谷云水峡环线。",
        },
        {
          en: "Ferry seasickness: eat light and sit midship on winter swells.",
          "zh-CN": "冬季浪大易晕船，少食并坐船中部。",
        },
        {
          en: "Driving on Yakushima mountain roads at night is risky—plan daylight transfers.",
          "zh-CN": "屋久岛山路夜间行车危险，行程限白天移动。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Kagoshima city & Terukuni hatsumode",
        "zh-CN": "鹿儿岛市区与照国初诣",
      },
      summary: {
        en: "Shrine visit, dolphin port views, and satsuma dinner near Tenmonkan.",
        "zh-CN": "初诣、天文馆商圈萨摩风味晚餐，远眺樱岛。",
      },
      stops: [
        {
          en: "Terukuni Shrine hatsumode",
          "zh-CN": "照国神社初诣",
        },
        {
          en: "Shiroyama Observatory (weather permitting)",
          "zh-CN": "城山展望台（天气许可）",
        },
        {
          en: "Tenmonkan arcade & kurobuta dinner",
          "zh-CN": "天文馆商店街与黑豚晚餐",
        },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Sakurajima volcano day",
        "zh-CN": "樱岛火山一日",
      },
      summary: {
        en: "Ferry loop with lava nagisa promenade, Sakurajima Visitor Center, and foot bath.",
        "zh-CN": "渡轮环岛，熔岩滨散步、樱岛游客中心与足汤体验。",
      },
      stops: [
        {
          en: "Sakurajima ferry from Kagoshima Port",
          "zh-CN": "鹿儿岛港樱岛渡轮",
        },
        {
          en: "Nagisa lava trail & Yunohira Observatory",
          "zh-CN": "熔岩滨步道与汤之平展望所",
        },
        {
          en: "Sakurajima Yogan Nagisa Park foot bath",
          "zh-CN": "樱岛熔岩公园足汤",
        },
        {
          en: "Return ferry before dinner",
          "zh-CN": "傍晚前返程渡轮",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Yakushima forest introduction",
        "zh-CN": "屋久岛森林入门",
      },
      summary: {
        en: "Arrive by morning ferry; short Shiratani Unsuikyo loop if trails are open, onsen evening in Miyanoura.",
        "zh-CN": "早班船抵岛；步道开放则走白谷云水峡短线，宫之浦温泉收尾。",
      },
      stops: [
        {
          en: "High-speed ferry to Miyanoura",
          "zh-CN": "高速船至宫之浦",
        },
        {
          en: "Shiratani Unsuikyo (Mononoke Forest course)",
          "zh-CN": "白谷云水峡（幽灵公主路线）",
        },
        {
          en: "Local seafood in Miyanoura",
          "zh-CN": "宫之浦海鲜晚餐",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "kago-terukuni-hatsumode",
        summary: {
          en: "Terukuni Shrine hatsumode",
          "zh-CN": "照国神社初诣",
        },
        description: {
          en: "Central Kagoshima’s busiest New Year shrine—go before 10:00 if possible.",
          "zh-CN": "鹿儿岛最热闹的初诣之一，尽量 10:00 前到场。",
        },
        location: {
          en: "Terukuni Shrine, Kagoshima",
          "zh-CN": "鹿儿岛市 照国神社",
        },
        startLocal: "2027-01-01T08:00:00",
        endLocal: "2027-01-01T10:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "kago-sakurajima-ferry",
        summary: {
          en: "Sakurajima island loop",
          "zh-CN": "樱岛环岛行程",
        },
        description: {
          en: "Catch early ferry; check Sakurajima volcano alert level before heading to lava fields.",
          "zh-CN": "搭早班渡轮；前往熔岩区前查看樱岛火山警戒等级。",
        },
        location: {
          en: "Sakurajima Ferry Terminal",
          "zh-CN": "樱岛渡轮码头",
        },
        startLocal: "2027-01-02T08:30:00",
        endLocal: "2027-01-02T16:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 20],
      },
      {
        id: "kago-yaku-ferry",
        summary: {
          en: "Ferry to Yakushima (Miyanoura)",
          "zh-CN": "前往屋久岛（宫之浦）船班",
        },
        description: {
          en: "Store luggage at port locker if needed; buy bus day pass at arrival.",
          "zh-CN": "如需可存行李于港；抵岛后购买巴士一日券。",
        },
        location: {
          en: "Kagoshima Honko / Yakushima Miyanoura",
          "zh-CN": "鹿儿岛本港–宫之浦",
        },
        startLocal: "2027-01-03T07:00:00",
        endLocal: "2027-01-03T09:30:00",
        isAllDay: false,
        alarmMinutesBefore: [120, 30],
      },
      {
        id: "kago-shiratani-hike",
        summary: {
          en: "Shiratani Unsuikyo hike",
          "zh-CN": "白谷云水峡徒步",
        },
        description: {
          en: "3–4 hour loop with mossy stones—turn back if heavy rain makes rocks slick.",
          "zh-CN": "约 3–4 小时环线赏苔石；大雨路滑请果断折返。",
        },
        location: {
          en: "Shiratani Unsuikyo, Yakushima",
          "zh-CN": "屋久岛 白谷云水峡",
        },
        startLocal: "2027-01-03T10:30:00",
        endLocal: "2027-01-03T15:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
    ],
    todos: [
      {
        id: "kago-yaku-ferry-lodge",
        summary: {
          en: "Book Yakushima ferry + lodge",
          "zh-CN": "预约屋久岛船票与住宿",
        },
        description: {
          en: "Match outbound Jan 3 and return Jan 4–5 with lodge location near bus stops.",
          "zh-CN": "对齐 1 月 3 日去程与 1 月 4–5 日回程，住宿靠近巴士站。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440],
      },
      {
        id: "kago-sakurajima-check",
        summary: {
          en: "Check Sakurajima visitor info",
          "zh-CN": "查看樱岛游客资讯",
        },
        description: {
          en: "Review volcano news and ferry timetable for Jan 2.",
          "zh-CN": "确认 1 月 2 日渡轮时刻与火山动态。",
        },
        dueLocal: "2026-12-28T12:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [60],
      },
      {
        id: "kago-gear-prep",
        summary: {
          en: "Pack rain gear & trail shoes",
          "zh-CN": "准备雨具与登山鞋",
        },
        description: {
          en: "Waterproof jacket, gaiters, and spare dry socks for Yakushima trails.",
          "zh-CN": "屋久岛步道需防水外套、雪套与干袜备用。",
        },
        dueLocal: "2026-12-20T18:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [120],
      },
    ],
  },
  relatedSlugs: ["naha-okinawa", "fukuoka"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
