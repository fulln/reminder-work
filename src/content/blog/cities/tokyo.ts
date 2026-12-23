import type { CityGuideDefinition } from "../types";

export const tokyoGuide = {
  slug: "tokyo",
  countryCode: "JP",
  regionId: "kanto",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Tokyo & Kanagawa",
    "zh-CN": "东京都·神奈川县",
  },
  city: {
    en: "Tokyo",
    "zh-CN": "东京",
  },
  displayOrder: 90,
  title: {
    en: "Tokyo New Year 2027: temples, skyline, Disney, and Kamakura escape",
    "zh-CN": "东京 2027 跨年：神社寺院、天际线、迪士尼与镰仓一日",
  },
  summary: {
    en: "Experience Tokyo’s layered New Year—from Senso-ji bells and Meiji Jingu queues to Shibuya Sky at twilight—with practical notes on Disney holiday packs and a quieter January 2–3 in Kamakura.",
    "zh-CN":
      "从浅草寺除夜钟、明治神宫长队到涩谷 Sky 黄昏，再搭配迪士尼年假票与 1/2–1/3 镰仓清静一日游，把东京跨年节奏说清楚。",
  },
  metaDescription: {
    en: "Tokyo New Year travel guide: Hatsumode timing, subway holiday hours, Shibuya Sky tickets, Tokyo Disney Resort booking, Kamakura side trip, and crowded-day pitfalls.",
    "zh-CN":
      "东京跨年旅行指南：初诣时段、地铁年假、涩谷 Sky 订票、东迪预约、镰仓副线与人潮避坑。",
  },
  highlights: [
    { en: "Senso-ji Temple", "zh-CN": "浅草寺" },
    { en: "Shibuya Sky", "zh-CN": "涩谷 Sky" },
    { en: "Meiji Jingu", "zh-CN": "明治神宫" },
    { en: "Tokyo Disney Resort", "zh-CN": "东京迪士尼度假区" },
    { en: "Kamakura side trip", "zh-CN": "镰仓一日游" },
  ],
  bestSeason: {
    en: "December 29–January 3 is iconic for Hatsumode and illuminations but crowded; combine busy shrine days with suburban temple towns.",
    "zh-CN":
      "12/29–1/3 初诣与灯饰最有氛围但人潮汹涌，宜神社热闹日与近郊寺庙日搭配。",
  },
  bookingWindow: {
    en: "Disney and Shibuya Sky slots for Dec 30–Jan 3 open weeks to months ahead; central hotels should be locked by early October.",
    "zh-CN":
      "迪士尼与涩谷 Sky 在 12/30–1/3 的时段需提前数周至数月抢位；市中心酒店宜 10 月初订妥。",
  },
  tripDuration: {
    en: "3–4 days in Tokyo proper + optional Kamakura day",
    "zh-CN": "东京 3–4 天 + 可选镰仓 1 日",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Tokyo on January 1",
        "zh-CN": "东京元旦",
      },
      body: {
        en: "Most shops in Ginza and department stores stay closed until January 2–3; conbini, some ramen chains, and major shrines stay open. JR and Metro run on holiday schedules—check last trains on December 31 if you are not staying central.",
        "zh-CN":
          "银座与百货 1/1 多休，1/2 起陆续开门；便利店、部分拉面与大型神社营业。JR·地铁年假时刻表不同，12/31 若离市中心远请查末班车。",
      },
      bullets: [
        {
          en: "Meiji Jingu and Senso-ji peak midnight–3:00 January 1; visit January 2 morning for shorter waits.",
          "zh-CN": "明治神宫、浅草 1/1 0–3 点最挤，改 1/2 上午排队较短。",
        },
        {
          en: "Many restaurants require New Year holiday reservations (osechi or set menus)—book or plan konbini meals.",
          "zh-CN":
            "多数餐厅年假只接受御节料理或套餐预约，务必预订或便利店解决。",
        },
        {
          en: "Tokyo Skytree and teamLab often use timed tickets; purchase before you travel for Jan 1–3.",
          "zh-CN": "晴空塔、teamLab 等多为分时段票，1/1–1/3 请出发前网购。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Tickets that sell out",
        "zh-CN": "易售罄的票",
      },
      body: {
        en: "Disney is its own ecosystem: park tickets, Premier Access, and partner hotels for Early Entry. Non-Disney sights still need reservations for observation decks and popular kaiseki.",
        "zh-CN":
          "迪士尼独立生态：门票、尊享、合作酒店提前入园。非迪士尼景点观景台与热门日料同样需要预约。",
      },
      bullets: [
        {
          en: "Book Tokyo Disney Resort for January 2 or 3 as soon as your travel dates are firm.",
          "zh-CN": "日期确定后立即订 1/2 或 1/3 的东迪门票。",
        },
        {
          en: "Shibuya Sky sunset slots around New Year sell out—buy refundable ticket if weather is uncertain.",
          "zh-CN": "跨年黄昏涩谷 Sky 很快售罄，天气不稳可买可改期票种。",
        },
        {
          en: " Airport Limousine Bus from Haneda/Narita can be reserved; taxis surge after midnight December 31.",
          "zh-CN": "羽田/成田利木津巴士可预约；12/31 深夜出租车加价且难叫。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Beating the crowds",
        "zh-CN": "错峰技巧",
      },
      body: {
        en: "Cluster west Tokyo (Meiji, Harajuku, Shibuya) on one day and east/sumo side (Asakusa, Skytree) on another. Use Kamakura to recover from shrine queues.",
        "zh-CN":
          "一天城西（明治、原宿、涩谷），一天城东（浅草、晴空塔）；镰仓用来躲开神社人潮喘口气。",
      },
      bullets: [
        {
          en: "Carry cash for shrine offerings and food stalls; some older vendors are cash-only even in Tokyo.",
          "zh-CN": "神社献金与摊贩卖点心常备现金，部分老店只收现金。",
        },
        {
          en: "Ginza Six and Omotesando illuminations are evening activities—pair with early dinner reservation.",
          "zh-CN": "银座 Six、表参道灯饰宜晚上，搭配提早订的晚餐。",
        },
        {
          en: "Kamakura Great Buddha and Hasedera are busy but calmer than central Tokyo shrines on January 1.",
          "zh-CN": "镰仓大佛与长谷寺 1/1 虽人多，仍比市中心神社清静。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Tokyo traps",
        "zh-CN": "东京陷阱",
      },
      body: {
        en: "Underestimating walk time between shrines and stations in cold wind, and assuming every attraction reopens January 1—the imperial-adjacent areas and palaces often close several days.",
        "zh-CN":
          "低估寒风里神社到车站步行时间；别以为 1/1 全城景点都开——皇居周边等多日闭馆。",
      },
      bullets: [
        {
          en: "Shibuya scramble is packed but not a Hatsumode site—do not plan prayer queues there.",
          "zh-CN": "涩谷十字路口人潮≠初诣，别在此排队参拜。",
        },
        {
          en: "Disney bag rules and locker sizes are strict; travel light on park day.",
          "zh-CN": "迪士尼安检与储物柜尺寸严格，入园日少带大件行李。",
        },
        {
          en: "Standing-only queues at popular ramen on January 2 can exceed 90 minutes—eat off-peak or branch locations.",
          "zh-CN": "1/2 网红拉面排队可超 90 分钟，错峰或选分店。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Asakusa & east Tokyo",
        "zh-CN": "浅草与城东",
      },
      summary: {
        en: "Senso-ji Hatsumode, Nakamise shopping when stalls open, optional Skytree afternoon.",
        "zh-CN": "浅草寺初诣、仲见世摊位、下午可选晴空塔。",
      },
      stops: [
        { en: "Senso-ji & Nakamise-dori", "zh-CN": "浅草寺·仲见世" },
        { en: "Sumida River walk", "zh-CN": "隅田川沿河散步" },
        { en: "Tokyo Skytree (timed ticket)", "zh-CN": "东京晴空塔（分时票）" },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Meiji, Harajuku, Shibuya Sky",
        "zh-CN": "明治神宫、原宿、涩谷 Sky",
      },
      summary: {
        en: "Morning shrine in Yoyogi Park, cafés in Harajuku, reserved slot at Shibuya Sky sunset.",
        "zh-CN": "上午代代木明治神宫，原宿咖啡，傍晚预约涩谷 Sky。",
      },
      stops: [
        { en: "Meiji Jingu", "zh-CN": "明治神宫" },
        { en: "Takeshita Street & Omotesando", "zh-CN": "竹下通·表参道" },
        { en: "Shibuya Sky", "zh-CN": "涩谷 Sky" },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Disney or Kamakura",
        "zh-CN": "迪士尼或镰仓",
      },
      summary: {
        en: "Full day at Tokyo Disney Resort **or** Enoden rail day to Kamakura and Enoshima.",
        "zh-CN": "全天东京迪士尼 **或** 江之电镰仓·江之岛一日。",
      },
      stops: [
        {
          en: "Tokyo Disney Resort (alternate)",
          "zh-CN": "东京迪士尼（二选一）",
        },
        { en: "Kotoku-in Great Buddha, Kamakura", "zh-CN": "镰仓大佛" },
        { en: "Enoshima Island sunset", "zh-CN": "江之岛日落" },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "tyo-sensoji",
        summary: {
          en: "Senso-ji Hatsumode",
          "zh-CN": "浅草寺初诣",
        },
        description: {
          en: "If avoiding midnight crush, aim for 8:00–10:00 January 1 with warm layers for queue.",
          "zh-CN": "若想避开午夜人潮，1/1 8:00–10:00 到场，排队时做好保暖。",
        },
        location: {
          en: "Senso-ji, Asakusa",
          "zh-CN": "浅草寺",
        },
        startLocal: "2027-01-01T08:30:00",
        endLocal: "2027-01-01T11:00:00",
        isAllDay: false,
        alarmMinutesBefore: [60],
      },
      {
        id: "tyo-meiji",
        summary: {
          en: "Meiji Jingu visit",
          "zh-CN": "明治神宫参拜",
        },
        description: {
          en: "January 2 morning is calmer than January 1; deposit coins and write ema wish.",
          "zh-CN": "1/2 上午比 1/1 清静；投币并写绘马愿望。",
        },
        location: {
          en: "Meiji Jingu, Shibuya",
          "zh-CN": "明治神宫",
        },
        startLocal: "2027-01-02T09:00:00",
        endLocal: "2027-01-02T11:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "tyo-shibuya-sky",
        summary: {
          en: "Shibuya Sky entry",
          "zh-CN": "涩谷 Sky 入场",
        },
        description: {
          en: "Arrive 15 minutes before booked slot; west-facing deck for sunset over Mt. Fuji on clear days.",
          "zh-CN": "按预约提前 15 分钟入场；晴朗日西向台可看富士剪影。",
        },
        location: {
          en: "Shibuya Sky",
          "zh-CN": "涩谷 Sky",
        },
        startLocal: "2027-01-02T16:30:00",
        endLocal: "2027-01-02T18:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 15],
      },
      {
        id: "tyo-disney",
        summary: {
          en: "Tokyo Disney Resort day",
          "zh-CN": "东京迪士尼一日",
        },
        description: {
          en: "Use official app for wait times; pack snacks and power bank for long outdoor queues.",
          "zh-CN": "用官方 App 看等待时间；备零食与充电宝应对户外排队。",
        },
        location: {
          en: "Tokyo Disneyland or DisneySea",
          "zh-CN": "东京迪士尼乐园或海洋",
        },
        startLocal: "2027-01-03T08:00:00",
        endLocal: "2027-01-03T21:00:00",
        isAllDay: false,
        alarmMinutesBefore: [120, 30],
      },
      {
        id: "tyo-kamakura-alt",
        summary: {
          en: "Kamakura Enoden loop (alternate)",
          "zh-CN": "镰仓江之电环线（备选）",
        },
        description: {
          en: "If skipping Disney, start at Kamakura Station for Great Buddha and Hasedera before Enoshima.",
          "zh-CN": "若不去迪士尼，从镰仓站出发看大佛与长谷寺，傍晚江之岛。",
        },
        location: {
          en: "Kamakura Station",
          "zh-CN": "镰仓站",
        },
        startLocal: "2027-01-03T09:00:00",
        endLocal: "2027-01-03T17:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60],
      },
    ],
    todos: [
      {
        id: "tyo-hotel",
        summary: {
          en: "Book central Tokyo hotel (Dec 30–Jan 3)",
          "zh-CN": "预订东京市中心酒店",
        },
        description: {
          en: "Prioritize Asakusa, Ueno, or Shinjuku for subway access on holiday schedules.",
          "zh-CN": "优先浅草、上野、新宿，年假地铁班次较方便。",
        },
        dueLocal: "2026-10-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440],
      },
      {
        id: "tyo-disney-tickets",
        summary: {
          en: "Purchase Tokyo Disney tickets",
          "zh-CN": "购买东京迪士尼门票",
        },
        description: {
          en: "Choose Land or Sea for Jan 3; add Premier Access if traveling with kids.",
          "zh-CN": "选定 1/3 陆地或海洋园；带娃可加尊享。",
        },
        dueLocal: "2026-11-20T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "tyo-shibuya-sky",
        summary: {
          en: "Reserve Shibuya Sky slot",
          "zh-CN": "预约涩谷 Sky 时段",
        },
        description: {
          en: "Target January 2 late afternoon; note refund rules for weather.",
          "zh-CN": "锁定 1/2 傍晚时段，并阅读天气改期规则。",
        },
        dueLocal: "2026-12-01T10:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [480],
      },
      {
        id: "tyo-restaurant",
        summary: {
          en: "New Year dinner reservation",
          "zh-CN": "跨年晚餐预约",
        },
        description: {
          en: "Book Dec 31 dinner or confirm hotel kaiseki—walk-ins fail on osechi nights.",
          "zh-CN": "预约 12/31 晚餐或确认酒店会席，御节夜基本不接受现场。",
        },
        dueLocal: "2026-12-15T12:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [180],
      },
    ],
  },
  relatedSlugs: ["kawaguchiko-fuji", "sendai-yamagata"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
