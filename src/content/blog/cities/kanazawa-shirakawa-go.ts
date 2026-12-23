import type { CityGuideDefinition } from "../types";

export const kanazawaShirakawaGoGuide = {
  slug: "kanazawa-shirakawa-go",
  countryCode: "JP",
  regionId: "chubu-hokuriku",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Ishikawa & Gifu",
    "zh-CN": "石川县·岐阜县",
  },
  city: {
    en: "Kanazawa & Shirakawa-go",
    "zh-CN": "金泽·白川乡",
  },
  displayOrder: 70,
  title: {
    en: "Kanazawa & Shirakawa-go New Year: gardens, geisha districts, and gassho villages",
    "zh-CN": "金泽·白川乡跨年：名园、茶屋街与合掌村雪景",
  },
  summary: {
    en: "Pair Edo-era Kanazawa—Kenroku-en, gold-leaf crafts, and teahouse streets—with an overnight or day trip to Shirakawa-go’s UNESCO gassho farmhouses, ideal for a quieter Hokuriku New Year than Kyoto or Tokyo.",
    "zh-CN":
      "把江户风情浓郁的金泽（兼六园、金箔工艺、茶屋街）与白川乡世界遗产合掌造村串联起来，北陆跨年比京都、东京更清静，雪景也更出片。",
  },
  metaDescription: {
    en: "New Year 2027 guide to Kanazawa and Shirakawa-go: Hatsumode hours, Kenroku-en winter light-ups, Shirakawa-go bus reservations, and a 3-day Hokuriku itinerary.",
    "zh-CN":
      "2027 跨年金泽·白川乡攻略：初诣开放时间、兼六园冬季点灯、合掌乡巴士预约与 3 日北陆行程。",
  },
  highlights: [
    { en: "Kenroku-en Garden", "zh-CN": "兼六园" },
    { en: "Higashi Chaya District", "zh-CN": "东茶屋街" },
    { en: "Shirakawa-go Gassho Village", "zh-CN": "白川乡合掌造集落" },
    { en: "Omicho Market", "zh-CN": "近江町市场" },
    { en: "Nagamachi samurai district", "zh-CN": "长町武家屋敷" },
  ],
  bestSeason: {
    en: "Late December–February for snow-lit gardens and Shirakawa-go night illumination; early January is calm if you book lodging early.",
    "zh-CN":
      "12 月下旬至 2 月兼六园雪景与白川乡点灯最美；元旦前后人少，但住宿须尽早订。",
  },
  bookingWindow: {
    en: "Shirakawa-go lodges and limited-availability buses sell out by October; Kanazawa ryokan for Dec 30–Jan 2 book 2–4 months ahead.",
    "zh-CN":
      "白川乡民宿与定额巴士常于 10 月售罄；金泽 12/30–1/2 的旅馆建议提前 2–4 个月预订。",
  },
  tripDuration: {
    en: "3 days (2 nights Kanazawa + Shirakawa-go day or 1 night in Ogimachi)",
    "zh-CN": "建议 3 天（金泽住 2 晚 + 白川乡当日或住合掌村 1 晚）",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "New Year in Hokuriku",
        "zh-CN": "北陆跨年要点",
      },
      body: {
        en: "Kanazawa shrines welcome Hatsumode visitors on January 1–3; Kenroku-en often runs special winter hours and illuminations around the holidays. Many museums and some restaurants close December 31–January 1, while convenience stores and major stations stay open.",
        "zh-CN":
          "金泽神社 1 月 1–3 日接待初诣；兼六园假日常有特别开放与夜间点灯。不少博物馆与餐厅在 12/31–1/1 休业，便利店与主要车站仍营业。",
      },
      bullets: [
        {
          en: "Oyama Shrine and Ishiura Shrine are popular for first prayers; go before 10:00 to avoid long queues.",
          "zh-CN": "尾山神社、石浦神社初诣人气高，建议 10:00 前到以避开长队。",
        },
        {
          en: "Shirakawa-go illumination events (when scheduled) require advance parking or shuttle reservations—do not drive in without a slot.",
          "zh-CN":
            "白川乡点灯活动（若举办）须提前预约停车位或接驳，无预约勿自驾进入。",
        },
        {
          en: "Heavy snow can delay Hokuriku Shinkansen and highway buses; build buffer time on Jan 2–3 travel days.",
          "zh-CN": "大雪可能延误北陆新干线与高速巴士，1/2–1/3 移动请留缓冲。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Reserve early",
        "zh-CN": "尽早预约",
      },
      body: {
        en: "Winter Hokuriku is peak for domestic travelers combining Kanazawa cuisine with Shirakawa-go. Secure intercity transport and any gassho-house minshuku before airline tickets.",
        "zh-CN":
          "冬季北陆是日本人「金泽美食 + 白川乡」热线，请先订好城际交通与合掌民宿，再订机票。",
      },
      bullets: [
        {
          en: "Book Kanazawa Station area hotels or machiya stays for Dec 30–Jan 2 by early October.",
          "zh-CN": "金泽站周边酒店或町屋请至少在 10 月初订好 12/30–1/2。",
        },
        {
          en: "Reserve Shirakawa-go → Kanazawa or Takayama highway bus seats online (Nohi / Hokutetsu) as soon as release dates open.",
          "zh-CN":
            "白川乡往返金泽/高山的高速巴士请放票当日网上预约（能登金泽等）。",
        },
        {
          en: "Popular kaiseki restaurants near Omicho Market often take New Year holiday reservations only by phone in Japanese.",
          "zh-CN": "近江町附近的人气怀石店年假常仅接受日文电话订位。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Getting around",
        "zh-CN": "交通节奏",
      },
      body: {
        en: "Kanazawa Loop Bus and walking cover the core sights. Shirakawa-go is 75–90 minutes by bus from Kanazawa or Takayama; day tours work if you cannot get an overnight in the village.",
        "zh-CN":
          "金泽循环巴士加步行可覆盖核心景点。白川乡距金泽或高山巴士约 75–90 分钟；订不到住宿可选当日团。",
      },
      bullets: [
        {
          en: "Start Kenroku-en near opening for photos without tour groups, then warm up with gold-leaf ice cream in the garden district.",
          "zh-CN": "兼六园开园即到，人少好拍照，再在园旁尝金箔冰淇淋取暖。",
        },
        {
          en: "Higashi Chaya and Kazuemachi are best at dusk when lanterns light up; many cafés close early on January 1.",
          "zh-CN": "东茶屋街与药师町黄昏灯笼最美；1/1 不少咖啡店较早打烊。",
        },
        {
          en: "If staying in Shirakawa-go, walk the Shiroyama viewpoint trail early morning before day-trippers arrive by bus.",
          "zh-CN": "住白川乡的话，清晨先走城山展望台步道，巴士团到达前人最少。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Common mistakes",
        "zh-CN": "常见踩坑",
      },
      body: {
        en: "Assuming taxis are plentiful late at night in Shirakawa-go or rural bus stops—they are not. Also check whether your ryokan serves dinner on December 31; many require pre-order.",
        "zh-CN":
          "别以为白川乡或乡下巴士站深夜好打车——几乎没有。另确认旅馆 12/31 是否供餐，不少须提前预约晚餐。",
      },
      bullets: [
        {
          en: "Walking on icy teahouse streets in geta-style heels is risky; wear boots with good grip.",
          "zh-CN": "茶屋街结冰，别穿细高跟；穿防滑靴。",
        },
        {
          en: "Last buses from Shirakawa-go to Kanazawa can sell out on January 2—buy return tickets when you buy outbound.",
          "zh-CN": "1/2 白川乡回金泽的末班车易售罄，去程票一并买回程。",
        },
        {
          en: "21st Century Museum of Contemporary Art may use timed entry even on holidays; book online if you must visit Jan 1–2.",
          "zh-CN":
            "金泽 21 世纪美术馆假日也可能分时段，若 1/1–1/2 必去请先网购时段。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Kanazawa Hatsumode & Kenroku-en",
        "zh-CN": "金泽初诣与兼六园",
      },
      summary: {
        en: "Morning shrine visit, afternoon garden and samurai district, evening chaya stroll.",
        "zh-CN": "上午初诣，下午名园与长町，傍晚茶屋街散步。",
      },
      stops: [
        { en: "Oyama Shrine Hatsumode", "zh-CN": "尾山神社初诣" },
        { en: "Kenroku-en Garden", "zh-CN": "兼六园" },
        { en: "Nagamachi Bukeyashiki", "zh-CN": "长町武家屋敷" },
        { en: "Higashi Chaya District", "zh-CN": "东茶屋街" },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Market breakfast & Shirakawa-go",
        "zh-CN": "近江町早餐与白川乡",
      },
      summary: {
        en: "Early seafood bowl at Omicho, bus to Shirakawa-go, gassho village and viewpoint.",
        "zh-CN": "近江町海鲜丼早餐后乘巴士抵白川乡，游览合掌村与展望台。",
      },
      stops: [
        { en: "Omicho Market", "zh-CN": "近江町市场" },
        { en: "Bus to Shirakawa-go", "zh-CN": "乘巴士至白川乡" },
        { en: "Wada House & Ogimachi village", "zh-CN": "和田家与荻町村落" },
        { en: "Shiroyama Tenshukaku viewpoint", "zh-CN": "城山天守阁展望台" },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Crafts, museum, or northbound",
        "zh-CN": "工艺、美术馆或北上",
      },
      summary: {
        en: "Flexible last morning for gold-leaf workshop or museum before Shinkansen to Tokyo or the Japan Sea coast.",
        "zh-CN": "最后半天可选金箔体验或美术馆，再乘新干线往东京或日本海一侧。",
      },
      stops: [
        {
          en: "Hakuza gold-leaf gallery (optional)",
          "zh-CN": "箔一金箔馆（可选）",
        },
        {
          en: "21st Century Museum (if open)",
          "zh-CN": "21 世纪美术馆（若开放）",
        },
        { en: "Kanazawa Station → next city", "zh-CN": "金泽站转往下一站" },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "knz-hatsumode",
        summary: {
          en: "Oyama Shrine Hatsumode",
          "zh-CN": "尾山神社初诣",
        },
        description: {
          en: "First shrine visit of the year; arrive early for shorter waits and omamori stock.",
          "zh-CN": "新年第一拜，早到排队较短，御守款式也较全。",
        },
        location: {
          en: "Oyama Shrine, Kanazawa",
          "zh-CN": "石川县金泽市尾山神社",
        },
        startLocal: "2027-01-01T08:00:00",
        endLocal: "2027-01-01T10:00:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "knz-kenrokuen",
        summary: {
          en: "Kenroku-en morning visit",
          "zh-CN": "兼六园上午入园",
        },
        description: {
          en: "Check holiday hours online; winter pines and snow bridges photograph best in soft morning light.",
          "zh-CN": "事先查假日开放时间；雪吊与松景宜上午柔光拍摄。",
        },
        location: {
          en: "Kenroku-en, Kanazawa",
          "zh-CN": "兼六园",
        },
        startLocal: "2027-01-01T10:30:00",
        endLocal: "2027-01-01T12:30:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "knz-chaya-evening",
        summary: {
          en: "Higashi Chaya lantern walk",
          "zh-CN": "东茶屋街灯笼夜游",
        },
        description: {
          en: "Stroll teahouse streets at dusk; confirm café hours—many adjust for New Year.",
          "zh-CN": "黄昏逛茶屋街看灯笼；确认店铺营业，年假营业时间多变。",
        },
        location: {
          en: "Higashi Chaya District",
          "zh-CN": "东茶屋街",
        },
        startLocal: "2027-01-01T16:30:00",
        endLocal: "2027-01-01T18:30:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "knz-shirakawa-bus",
        summary: {
          en: "Bus to Shirakawa-go",
          "zh-CN": "前往白川乡巴士",
        },
        description: {
          en: "Be at Kanazawa Station or Hokutetsu bus stop 20 minutes early with printed or mobile reservation.",
          "zh-CN": "提前 20 分钟到金泽站或北铁巴士站，备好预约凭证。",
        },
        location: {
          en: "Kanazawa Station bus terminal",
          "zh-CN": "金泽站巴士总站",
        },
        startLocal: "2027-01-02T08:30:00",
        endLocal: "2027-01-02T09:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 20],
      },
      {
        id: "knz-return-bus",
        summary: {
          en: "Return bus from Shirakawa-go",
          "zh-CN": "白川乡返程巴士",
        },
        description: {
          en: "Leave the village in time for your reserved seat; queues form early on January 2.",
          "zh-CN": "按预约时间离村，1/2 候车队伍往往很长。",
        },
        location: {
          en: "Shirakawa-go bus stop",
          "zh-CN": "白川乡巴士站",
        },
        startLocal: "2027-01-02T15:30:00",
        endLocal: "2027-01-02T16:00:00",
        isAllDay: false,
        alarmMinutesBefore: [60],
      },
    ],
    todos: [
      {
        id: "knz-book-lodging",
        summary: {
          en: "Book Kanazawa lodging (Dec 30–Jan 2)",
          "zh-CN": "预订金泽住宿（12/30–1/2）",
        },
        description: {
          en: "Target hotels near Korinbo or the station for walkable access to Kenroku-en and chaya districts.",
          "zh-CN": "优先香林坊或车站附近，方便步行兼六园与茶屋街。",
        },
        dueLocal: "2026-10-15T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440],
      },
      {
        id: "knz-shirakawa-bus",
        summary: {
          en: "Reserve Shirakawa-go highway bus",
          "zh-CN": "预约白川乡高速巴士",
        },
        description: {
          en: "Book round-trip Kanazawa ↔ Shirakawa-go for January 2 (or overnight stay in Ogimachi).",
          "zh-CN": "预约 1/2 金泽↔白川乡往返（或订合掌村住宿过夜）。",
        },
        dueLocal: "2026-11-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "knz-ryokan-dinner",
        summary: {
          en: "Confirm New Year dinners at ryokan",
          "zh-CN": "确认旅馆跨年晚餐",
        },
        description: {
          en: "Verify Dec 31 and Jan 1 meal times; request kaiseki or room-only if needed.",
          "zh-CN": "确认 12/31、1/1 供餐时段，按需预约会席或订不含餐。",
        },
        dueLocal: "2026-12-10T10:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [120],
      },
    ],
  },
  relatedSlugs: ["kyoto", "kawaguchiko-fuji"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
