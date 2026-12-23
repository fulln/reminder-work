import type { CityGuideDefinition } from "../types";

export const sendaiYamagataGuide = {
  slug: "sendai-yamagata",
  countryCode: "JP",
  regionId: "tohoku",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Miyagi & Yamagata",
    "zh-CN": "宫城县·山形县",
  },
  city: {
    en: "Sendai & Yamagata",
    "zh-CN": "仙台·山形",
  },
  displayOrder: 100,
  title: {
    en: "Sendai & Yamagata winter: Matsushima, Zao snow monsters, Ginzan Onsen",
    "zh-CN": "仙台·山形冬季：松岛、藏王树冰与银山温泉",
  },
  summary: {
    en: "Use Sendai as your Tohoku hub for New Year seafood and Matsushima Bay views, then head inland to Yamagata for ropeway snow monsters and an overnight at storybook Ginzan Onsen.",
    "zh-CN":
      "以仙台为东北枢纽尝海味、看松岛；再进山形乘缆车赏藏王树冰，夜宿童话感满满的银山温泉。",
  },
  metaDescription: {
    en: "Sendai and Yamagata New Year guide: Matsushima cruise hours, Zao Juhyo ropeway weather, Ginzan Onsen reservations, and Shinkansen from Tokyo.",
    "zh-CN":
      "仙台·山形跨年攻略：松岛游船、藏王树冰缆车天气、银山温泉订房与东京新干线衔接。",
  },
  highlights: [
    { en: "Ginzan Onsen", "zh-CN": "银山温泉" },
    { en: "Zao Snow Monsters", "zh-CN": "藏王树冰" },
    { en: "Matsushima Bay", "zh-CN": "松岛湾" },
    { en: "Sendai beef tongue & seafood", "zh-CN": "仙台牛舌与海鲜" },
    { en: "Zuiganji Temple", "zh-CN": "瑞严寺" },
  ],
  bestSeason: {
    en: "January is prime for Zao rime ice and snowy Ginzan alleys; coastal Matsushima is milder but windy.",
    "zh-CN": "1 月藏王树冰与银山雪街最佳；沿海松岛较暖但风大。",
  },
  bookingWindow: {
    en: "Ginzan Onsen ryokan for Dec 30–Jan 2 often book out by August; Zao ropeway runs weather-dependent—flex one backup day.",
    "zh-CN":
      "银山温泉 12/30–1/2 旅馆常 8 月满房；藏王缆车看天气，请留一天机动。",
  },
  tripDuration: {
    en: "3 days (Sendai 1 night + Ginzan or Zao 1–2 nights)",
    "zh-CN": "3 天（仙台 1 晚 + 银山或藏王 1–2 晚）",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Tohoku New Year",
        "zh-CN": "东北跨年",
      },
      body: {
        en: "Sendai’s Osaki Hachimangu draws long Hatsumode lines; many countryside buses reduce service January 1. Mountain roads to Zao and Ginzan require chains or 4WD after heavy snow.",
        "zh-CN":
          "仙台大崎八幡宫初诣人潮长；乡巴士 1/1 班次减少。藏王、银山大雪后山路需防滑链或四驱。",
      },
      bullets: [
        {
          en: "Matsushima cruise operators pause or shorten sails in high wind—confirm same morning.",
          "zh-CN": "松岛游船大风停航或缩短，当天早上确认。",
        },
        {
          en: "Ginzan Onsen asks visitors not to block the gaslight street with tripods during peak hours.",
          "zh-CN": "银山温泉高峰时段请勿用三脚架挡路拍摄街景。",
        },
        {
          en: "Zao Juhyo illumination (when on) is cold—rental shops sell extra heat packs at ropeway base.",
          "zh-CN": "藏王树冰夜间点灯很冷，缆车站租赁点可买暖宝宝。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Mountain lodging",
        "zh-CN": "山区住宿",
      },
      body: {
        en: "Ginzan’s wooden ryokan have steep stairs and shared baths—book early and note curfew times. Sendai city hotels are easier for late Shinkansen arrivals from Tokyo.",
        "zh-CN":
          "银山木造旅馆楼梯陡、浴室共用，早订并注意门禁时间。仙台市区酒店适合东京新干线晚抵。",
      },
      bullets: [
        {
          en: "Reserve Ginzan Onsen with dinner included; town dining closes early and reservations fill.",
          "zh-CN": "银山订含晚餐方案，镇上餐厅少且早关门。",
        },
        {
          en: "Zao Sanroku or Zao Onsen hotels beat day-tripping if ropeway opens at dawn.",
          "zh-CN": "若要看清晨缆车，住藏王山脚或温泉街优于当日往返。",
        },
        {
          en: "JR East Pass or advance Shinkansen seats help on January 2 Tokyo–Sendai flows.",
          "zh-CN": "1/2 东京→仙台客流大，东北 PASS 或指定席先行。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Routing",
        "zh-CN": "路线建议",
      },
      body: {
        en: "Sendai → Matsushima is 30 minutes on JR Senseki Line. Sendai to Ginzan via Oishida Station plus shuttle or taxi is ~90 minutes; Zao is closer from Yamagata City.",
        "zh-CN":
          "仙台→松岛 JR 仙石线约 30 分。仙台经大石田转巴士/出租到银山约 90 分；藏王从山形市更近。",
      },
      bullets: [
        {
          en: "Eat gyutan lunch in Sendai before driving inland—options thin in mountain towns January 1.",
          "zh-CN": "进山前在仙台吃牛舌午餐，山区 1/1 餐饮选择少。",
        },
        {
          en: "Fugenzo ropeway queue peaks 10:00–14:00; start earlier or after 15:00 on clear days.",
          "zh-CN": "藏王釜盆索道 10:00–14:00 最挤，晴天宜提早或 15:00 后上山。",
        },
        {
          en: "Matsushima Zuiganji and Godaido are photogenic with bay islands as backdrop.",
          "zh-CN": "松岛瑞严寺·五大堂以岛景为背景很上镜。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Winter hazards",
        "zh-CN": "冬季风险",
      },
      body: {
        en: "Ropeway closures for wind or ice are common—do not pin your only Fuji-like “monster” day without buffer. Ginzan parking is limited; use hotel shuttle from Oishida.",
        "zh-CN":
          "缆车常因大风或结冰停运，别把唯一树冰日排死。银山停车位少，宜大石田乘旅馆接驳。",
      },
      bullets: [
        {
          en: "Snow on Ginzan wooden walkways is slippery; hotel loan slippers are not for outdoor alleys.",
          "zh-CN": "银山木栈道积雪易滑，旅馆拖鞋请勿穿出外街。",
        },
        {
          en: "Last train from Matsushima to Sendai is early—check holiday timetable.",
          "zh-CN": "松岛回仙台末班电车较早，查年假时刻表。",
        },
        {
          en: "Portable Wi-Fi may drop in Zao tunnels; download offline maps.",
          "zh-CN": "藏王山区隧道多，随身 Wi-Fi 可能中断，先下载离线地图。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Sendai Hatsumode & gyutan",
        "zh-CN": "仙台初诣与牛舌",
      },
      summary: {
        en: "Shrine visit, Ichibancho shopping when open, famous grilled beef tongue dinner.",
        "zh-CN": "神社初诣、一番町逛街（营业店铺），晚餐烤牛舌名店。",
      },
      stops: [
        {
          en: "Osaki Hachimangu or Sendai Toshogu",
          "zh-CN": "大崎八幡宫或仙台东照宫",
        },
        { en: "Jozenji-dori avenue", "zh-CN": "定禅寺通" },
        { en: "Gyutan alley near Sendai Station", "zh-CN": "仙台站周边牛舌店" },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Matsushima Bay",
        "zh-CN": "松岛湾",
      },
      summary: {
        en: "Cruise the bay, visit Zuiganji, return to Sendai or transit toward Yamagata.",
        "zh-CN": "游船览湾、瑞严寺参拜，回仙台或转山形方向。",
      },
      stops: [
        { en: "Matsushima Bay cruise", "zh-CN": "松岛湾游船" },
        { en: "Zuiganji Temple", "zh-CN": "瑞严寺" },
        { en: "JR to Yamagata / Oishida", "zh-CN": "JR 往山形/大石田" },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Zao snow monsters or Ginzan Onsen",
        "zh-CN": "藏王树冰或银山温泉",
      },
      summary: {
        en: "Weather pick: Zao ropeway Juhyo fields **or** afternoon check-in at Ginzan for gaslit evening stroll.",
        "zh-CN":
          "视天气：藏王缆车看树冰 **或** 午后入住银山，傍晚煤气灯街散步。",
      },
      stops: [
        {
          en: "Zao Ropeway & Juhyo (if open)",
          "zh-CN": "藏王缆车·树冰（若开放）",
        },
        { en: "Ginzan Onsen town stroll", "zh-CN": "银山温泉街散步" },
        { en: "Ryokan kaiseki dinner", "zh-CN": "旅馆会席晚餐" },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "sdy-hatsumode",
        summary: {
          en: "Sendai Hatsumode",
          "zh-CN": "仙台初诣",
        },
        description: {
          en: "Visit Osaki Hachimangu; expect crowds but manageable compared to Tokyo mega-shrines.",
          "zh-CN": "参拜大崎八幡宫；有人潮但比东京超大型神社可控。",
        },
        location: {
          en: "Osaki Hachimangu, Sendai",
          "zh-CN": "仙台大崎八幡宫",
        },
        startLocal: "2027-01-01T09:00:00",
        endLocal: "2027-01-01T11:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "sdy-gyutan",
        summary: {
          en: "Sendai gyutan lunch",
          "zh-CN": "仙台牛舌午餐",
        },
        description: {
          en: "Popular shops queue at noon—go 11:00 opening or mid-afternoon.",
          "zh-CN": "名店正午排队，建议 11:00 开店或下午错峰。",
        },
        location: {
          en: "Near Sendai Station",
          "zh-CN": "仙台站周边",
        },
        startLocal: "2027-01-01T11:30:00",
        endLocal: "2027-01-01T13:00:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "sdy-matsushima",
        summary: {
          en: "Matsushima cruise",
          "zh-CN": "松岛游船",
        },
        description: {
          en: "Buy tickets at the pier; confirm sail status for wind and holiday schedule.",
          "zh-CN": "码头购票，确认风力与年假船班。",
        },
        location: {
          en: "Matsushima Pier",
          "zh-CN": "松岛码头",
        },
        startLocal: "2027-01-02T10:00:00",
        endLocal: "2027-01-02T11:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "sdy-zao-ropeway",
        summary: {
          en: "Zao ropeway (weather window)",
          "zh-CN": "藏王缆车（天气窗口）",
        },
        description: {
          en: "Check Zao official Twitter/website morning of; dress for below-freezing summit wind.",
          "zh-CN": "当天早上查藏王官网/Twitter；山顶风寒务必防风保暖。",
        },
        location: {
          en: "Zao Sanroku Station",
          "zh-CN": "藏王山居缆车站",
        },
        startLocal: "2027-01-03T08:30:00",
        endLocal: "2027-01-03T12:00:00",
        isAllDay: false,
        alarmMinutesBefore: [120],
      },
      {
        id: "sdy-ginzan-evening",
        summary: {
          en: "Ginzan Onsen evening walk",
          "zh-CN": "银山温泉傍晚散步",
        },
        description: {
          en: "Gas lamps glow after 17:00; respect ryokan guests with quiet photography.",
          "zh-CN": "17:00 后煤气灯亮起，拍照请降低音量勿扰住客。",
        },
        location: {
          en: "Ginzan Onsen town",
          "zh-CN": "银山温泉街",
        },
        startLocal: "2027-01-03T17:00:00",
        endLocal: "2027-01-03T19:00:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
    ],
    todos: [
      {
        id: "sdy-ginzan-ryokan",
        summary: {
          en: "Book Ginzan Onsen ryokan",
          "zh-CN": "预订银山温泉旅馆",
        },
        description: {
          en: "Target Jan 2 or 3 night with shuttle from Oishida Station.",
          "zh-CN": "锁定 1/2 或 1/3 晚，含大石田站接驳更佳。",
        },
        dueLocal: "2026-08-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [4320],
      },
      {
        id: "sdy-sendai-hotel",
        summary: {
          en: "Sendai city hotel (Dec 31–Jan 1)",
          "zh-CN": "仙台市区酒店（12/31–1/1）",
        },
        description: {
          en: "Stay walking distance to station for Matsushima day trip next morning.",
          "zh-CN": "住车站步行圈，方便次日松岛一日。",
        },
        dueLocal: "2026-10-15T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440],
      },
      {
        id: "sdy-shinkansen",
        summary: {
          en: "Tokyo ↔ Sendai Shinkansen seats",
          "zh-CN": "东京↔仙台新干线指定席",
        },
        description: {
          en: "Reserve Dec 31 arrival and Jan 4 onward legs before holiday rush.",
          "zh-CN": "12/31 抵达与 1/4 离开指定席请提前购妥。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [720],
      },
    ],
  },
  relatedSlugs: ["tokyo", "hakodate"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
