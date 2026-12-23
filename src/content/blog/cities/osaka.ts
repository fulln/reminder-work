import type { CityGuideDefinition } from "../types";

export const osakaGuide = {
  slug: "osaka",
  countryCode: "JP",
  regionId: "kansai",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Osaka",
    "zh-CN": "大阪府",
  },
  city: {
    en: "Osaka",
    "zh-CN": "大阪",
  },
  displayOrder: 50,
  title: {
    en: "Osaka New Year: USJ, Castle & Dotonbori Nights",
    "zh-CN": "大阪元旦：环球影城、大阪城与道顿堀夜景",
  },
  summary: {
    en: "Japan’s kitchen shines in winter—stack theme-park adrenaline at Universal Studios Japan with Osaka Castle history and neon-soaked Dotonbori, using JR loop lines to hop districts.",
    "zh-CN":
      "冬季「天下厨房」正当时：环球影城刺激一日、大阪城历史半日，再以道顿堀霓虹收尾，JR 环状线串各区。",
  },
  metaDescription: {
    en: "Osaka 2027 New Year: Universal Studios Japan express passes, Osaka Castle hours, Namba hatsumode, booking tips, and 3-day food-focused itinerary.",
    "zh-CN":
      "2027 大阪元旦：USJ 快速票、大阪城开放、难波初诣、预约建议与 3 日美食行程。",
  },
  highlights: [
    {
      en: "Universal Studios Japan",
      "zh-CN": "日本环球影城",
    },
    {
      en: "Osaka Castle & museum",
      "zh-CN": "大阪城与博物馆",
    },
    {
      en: "Dotonbori & Namba food street",
      "zh-CN": "道顿堀·难波美食街",
    },
  ],
  bestSeason: {
    en: "January is cold but dry; USJ crowds spike Dec 28–Jan 3—arrive at park open and dress in layers for night parades.",
    "zh-CN":
      "1 月干冷；USJ 在 12 月 28 日–1 月 3 日人潮汹涌——开园即到，夜间游行多穿一层。",
  },
  bookingWindow: {
    en: "USJ tickets and Express Passes sell out for New Year weeks—purchase the moment your dates are fixed (often November). Hotels in Namba/Umeda: book 6–8 weeks ahead.",
    "zh-CN":
      "元旦期间 USJ 门票与快速通行证极易售罄——日期一定即购（常需提前至 11 月）。难波/梅田酒店建议提前 6–8 周。",
  },
  tripDuration: {
    en: "3 days minimum (USJ, castle/north, south food night); Kyoto is 30 minutes away for extension.",
    "zh-CN":
      "至少 3 天（USJ、城北城堡、城南美食夜）；往京都不错 30 分钟可延伸。",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Osaka celebrates loud",
        "zh-CN": "大阪式热闹过年",
      },
      body: {
        en: "Shrines like Sumiyoshi Taisha draw long hatsumode queues Jan 1; USJ runs special seasonal shows. Many restaurants take Dec 31 off but Dotonbori grills reopen Jan 1 evening.",
        "zh-CN":
          "住吉大社等 1 月 1 日初诣排长龙；USJ 有季节限定演出。不少餐厅 12 月 31 日休业，但道顿堀烧烤 1 月 1 日晚陆续开。",
      },
      bullets: [
        {
          en: "Konamon culture (takoyaki, okonomiyaki) peaks at night—share plates to try more stalls.",
          "zh-CN": "章鱼烧、御好烧宜夜晚分食多摊。",
        },
        {
          en: "ICOCA works on JR, subway, and most buses—charge before holiday rush.",
          "zh-CN": "ICOCA 通用于 JR、地铁与多数巴士——节前先充值。",
        },
        {
          en: "Temmangu shrines busier for students—visit Jan 2 if you dislike lines.",
          "zh-CN": "天满宫系神社学生祈福人多——怕排队可改 1 月 2 日。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "USJ and hotels",
        "zh-CN": "USJ 与住宿",
      },
      body: {
        en: "Studio Pass + Express Pass combo is almost essential for Nintendo World and Harry Potter during New Year. Official hotels allow early entry—compare vs. Namba nightlife stay.",
        "zh-CN":
          "正月几乎需要门票 + 快速通才能高效玩任天堂与哈利波特。官方酒店可提前入园——与难波夜生活住宿权衡。",
      },
      bullets: [
        {
          en: "Download USJ app for timed area entry once inside park.",
          "zh-CN": "入园后 USJ App 领取园区整理券。",
        },
        {
          en: "Osaka Amazing Pass (winter edition) bundles transport + attractions if not doing USJ every day.",
          "zh-CN": "若不天天 USJ，可考虑冬季大阪周游卡含交通与景点。",
        },
        {
          en: "Locker hubs at Osaka Station for luggage between check-out and USJ.",
          "zh-CN": "退房与 USJ 之间可用大阪站投币储物柜。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "District hopping",
        "zh-CN": "分区游玩",
      },
      body: {
        en: "USJ is a full day in Nishi-ku; pair Osaka Castle with Umeda sky views another day; save Namba/Dotonbori for evenings when signs glow.",
        "zh-CN":
          "USJ 占满西区一日；另日搭配大阪城与梅田空中观景；难波道顿堀留给霓虹夜景。",
      },
      bullets: [
        {
          en: "JR Loop Line: Osaka → Tennoji → Nishikujo for USJ shuttle.",
          "zh-CN": "JR 环状线：大阪→天王寺→西九条转 USJ 接驳。",
        },
        {
          en: "Kuromon Market quieter Jan 1 morning but some stalls closed—check ahead.",
          "zh-CN": "黑门市场 1 月 1 日上午较静但部分休业——先确认。",
        },
        {
          en: "Shinsekai tsutenkaku tower area good for kushikatsu before 10pm closings.",
          "zh-CN": "新世界通天阁一带炸串闻名，注意多数店 22 点前打烊。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Queues and holiday hours",
        "zh-CN": "排队与假日营业",
      },
      body: {
        en: "Showing up at USJ at noon during New Year means 2-hour waits for top rides. Castle main tower may close Dec 28–Jan 1 in some years—verify before you go.",
        "zh-CN":
          "正月中午才进 USJ，热门项目等 2 小时很常见。大阪城天守个别年度 12 月 28 日–1 月 1 日休馆——行前务必确认。",
      },
      bullets: [
        {
          en: "Separate USJ day from castle day—both are walking heavy.",
          "zh-CN": "USJ 与城堡分日安排，皆耗体力。",
        },
        {
          en: "Beware unofficial ticket resale sites—use USJ official store only.",
          "zh-CN": "警惕非官方抢票网站——仅购 USJ 正规票。",
        },
        {
          en: "Dotonbori canal boat tours pause in cold rain—have indoor Kuromon backup.",
          "zh-CN": "道顿堀乘船遇雨常停——室内黑门市场替补。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Universal Studios Japan",
        "zh-CN": "日本环球影城",
      },
      summary: {
        en: "Park-open to close sprint with Express Pass targets—warm breaks in indoor shows.",
        "zh-CN": "开园至闭园冲刺，快速通锁重点项目，室内秀取暖。",
      },
      stops: [
        {
          en: "USJ park entry (early)",
          "zh-CN": "USJ 提前入园",
        },
        {
          en: "Super Nintendo World",
          "zh-CN": "超级任天堂世界",
        },
        {
          en: "Wizarding World of Harry Potter",
          "zh-CN": "哈利波特魔法世界",
        },
        {
          en: "Evening parade or night show",
          "zh-CN": "夜间游行/烟花秀",
        },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Osaka Castle & north skyline",
        "zh-CN": "大阪城与北部天际线",
      },
      summary: {
        en: "Castle park morning, museum exhibits, Umeda Floating Garden Observatory sunset.",
        "zh-CN": "上午城公园与博物馆，梅田空中庭园展望台看日落。",
      },
      stops: [
        {
          en: "Osaka Castle Park & main keep",
          "zh-CN": "大阪城公园与天守阁",
        },
        {
          en: "Osaka Museum of History (optional)",
          "zh-CN": "大阪历史博物馆（可选）",
        },
        {
          en: "Umeda Sky Building Kuchu Teien",
          "zh-CN": "梅田蓝天大厦空中庭园",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Sumiyoshi hatsumode & Dotonbori feast",
        "zh-CN": "住吉初诣与道顿堀盛宴",
      },
      summary: {
        en: "Traditional shrine visit then full food crawl: takoyaki, okonomiyaki, and Glico sign photos.",
        "zh-CN": "传统神社参拜后美食巡礼：章鱼烧、御好烧与格力高看板合影。",
      },
      stops: [
        {
          en: "Sumiyoshi Taisha hatsumode",
          "zh-CN": "住吉大社初诣",
        },
        {
          en: "Shinsekai & Tsutenkaku",
          "zh-CN": "新世界与通天阁",
        },
        {
          en: "Dotonbori & Ebisu Bridge",
          "zh-CN": "道顿堀与戎桥",
        },
        {
          en: "Namba Yasaka Shrine (lion head stage)",
          "zh-CN": "难波八阪神社狮殿",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "osaka-usj-open",
        summary: {
          en: "USJ park day (gates open)",
          "zh-CN": "USJ 开园日",
        },
        description: {
          en: "Be at security 30–45 minutes before official open; Express Pass time slots first.",
          "zh-CN": "正式开园前 30–45 分钟安检排队，优先快速通时段项目。",
        },
        location: {
          en: "Universal Studios Japan",
          "zh-CN": "日本环球影城",
        },
        startLocal: "2027-01-01T07:30:00",
        endLocal: "2027-01-01T20:00:00",
        isAllDay: false,
        alarmMinutesBefore: [120, 30],
      },
      {
        id: "osaka-castle-visit",
        summary: {
          en: "Osaka Castle main keep",
          "zh-CN": "大阪城天守阁参观",
        },
        description: {
          en: "Elevator to top observatory; combine with Nishinomaru Garden if open.",
          "zh-CN": "电梯登顶眺望；西之丸庭园开放可一并游览。",
        },
        location: {
          en: "Osaka Castle Park",
          "zh-CN": "大阪城公园",
        },
        startLocal: "2027-01-02T09:30:00",
        endLocal: "2027-01-02T12:30:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "osaka-umeda-sunset",
        summary: {
          en: "Umeda Sky Building sunset",
          "zh-CN": "梅田蓝天大厦日落",
        },
        description: {
          en: "Buy timed ticket online; rooftop open-air deck is windy—scarf recommended.",
          "zh-CN": "建议网购时段票；屋顶露台风大，带围巾。",
        },
        location: {
          en: "Umeda Sky Building",
          "zh-CN": "梅田蓝天大厦",
        },
        startLocal: "2027-01-02T16:30:00",
        endLocal: "2027-01-02T18:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "osaka-sumiyoshi-hatsumode",
        summary: {
          en: "Sumiyoshi Taisha hatsumode",
          "zh-CN": "住吉大社初诣",
        },
        description: {
          en: "Distinctive taiko-bashi bridges—go early Jan 3 after USJ recovery day.",
          "zh-CN": "标志性太鼓桥——USJ 后 1 月 3 日早访较佳。",
        },
        location: {
          en: "Sumiyoshi Taisha, Osaka",
          "zh-CN": "住吉大社",
        },
        startLocal: "2027-01-03T08:30:00",
        endLocal: "2027-01-03T10:30:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "osaka-dotonbori-night",
        summary: {
          en: "Dotonbori food crawl",
          "zh-CN": "道顿堀美食夜巡",
        },
        description: {
          en: "Photograph Glico sign, sample takoyaki rivals, reserve okonomiyaki if group >4.",
          "zh-CN": "格力高看板打卡、对比章鱼烧名店，4 人以上御好烧请预约。",
        },
        location: {
          en: "Dotonbori, Namba",
          "zh-CN": "难波 道顿堀",
        },
        startLocal: "2027-01-03T18:00:00",
        endLocal: "2027-01-03T21:30:00",
        isAllDay: false,
        alarmMinutesBefore: [90],
      },
    ],
    todos: [
      {
        id: "osaka-usj-tickets",
        summary: {
          en: "Buy USJ tickets + Express Pass",
          "zh-CN": "购买 USJ 门票与快速通行证",
        },
        description: {
          en: "Match Jan 1 date; note Express Pass ride list and Nintendo entry rules.",
          "zh-CN": "对齐 1 月 1 日入园；核对快速通包含项目与任天堂入园规则。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440, 120],
      },
      {
        id: "osaka-hotel-namba",
        summary: {
          en: "Book Namba or USJ-area hotel",
          "zh-CN": "预订难波或 USJ 附近酒店",
        },
        description: {
          en: "Dec 30–Jan 3 block; late checkout Jan 1 helpful after USJ.",
          "zh-CN": "覆盖 12/30–1/3；1 月 1 日 USJ 后延迟退房更轻松。",
        },
        dueLocal: "2026-12-05T10:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "osaka-castle-hours",
        summary: {
          en: "Verify Osaka Castle New Year hours",
          "zh-CN": "确认大阪城正月开放",
        },
        description: {
          en: "Official site updates late December—adjust Jan 2 plan if keep is closed.",
          "zh-CN": "官网 12 月下旬更新——若天守休馆则调整 1 月 2 日计划。",
        },
        dueLocal: "2026-12-28T12:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [60],
      },
    ],
  },
  relatedSlugs: ["hiroshima", "kyoto"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
