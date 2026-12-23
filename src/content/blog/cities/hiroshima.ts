import type { CityGuideDefinition } from "../types";

export const hiroshimaGuide = {
  slug: "hiroshima",
  countryCode: "JP",
  regionId: "chugoku-shikoku",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Hiroshima",
    "zh-CN": "广岛县",
  },
  city: {
    en: "Hiroshima",
    "zh-CN": "广岛",
  },
  displayOrder: 40,
  title: {
    en: "Hiroshima New Year: Peace Memorial Park & Miyajima Torii",
    "zh-CN": "广岛元旦：和平纪念公园与宫岛鸟居",
  },
  summary: {
    en: "Balance reflective time at the Peace Memorial Museum and park with a Miyajima day for floating torii views—tide timing matters more than crowds in early January.",
    "zh-CN":
      "和平纪念资料馆与公园宜留白静思；宫岛一日看海上鸟居——1 月初潮位比人潮更影响体验。",
  },
  metaDescription: {
    en: "Hiroshima 2027 itinerary: hatsumode at local shrines, Miyajima ferry, tide tables for Itsukushima, museum hours, and shinkansen links to Osaka.",
    "zh-CN":
      "2027 广岛行程：在地初诣、宫岛渡轮、严岛神社潮位、资料馆开放与新干线续大阪。",
  },
  highlights: [
    {
      en: "Itsukushima Shrine & Miyajima torii",
      "zh-CN": "严岛神社与宫岛鸟居",
    },
    {
      en: "Hiroshima Peace Memorial Park & Museum",
      "zh-CN": "广岛和平纪念公园与资料馆",
    },
  ],
  bestSeason: {
    en: "January is crisp (2–8°C) with clear skies ideal for Seto Inland Sea views; plum blossoms appear late month on Miyajima slopes.",
    "zh-CN": "1 月清冷干燥（约 2–8°C），濑户内海眺望佳；宫岛山坡月底可见早梅。",
  },
  bookingWindow: {
    en: "Miyajima ryokan with sea views book 2–3 months ahead for New Year. Hiroshima city hotels near Peace Park or station—reserve by mid-December.",
    "zh-CN":
      "宫岛海景旅馆元旦需提前 2–3 月；广岛市区和平公园/车站周边酒店建议 12 月中旬前订妥。",
  },
  tripDuration: {
    en: "2–3 days: one for park/museum, one full Miyajima, optional Okonomiyaki night in city.",
    "zh-CN": "2–3 天：一日公园资料馆、一日宫岛，可加一晚广岛御好烧。",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Quiet reflection season",
        "zh-CN": "静思的正月",
      },
      body: {
        en: "Peace Park events on Jan 1 are contemplative rather than festive. Miyajima shrines welcome hatsumode visitors; deer are active—secure food bags. Museum may have shortened hours—check December bulletin.",
        "zh-CN":
          "1 月 1 日和平公园氛围肃穆而非喧闹。宫岛神社迎接初诣，鹿活跃——收好食物。资料馆或缩短开放，请以 12 月公告为准。",
      },
      bullets: [
        {
          en: "Catch high tide at Itsukushima torii mid-morning Jan 2 sample schedule—verify tide table.",
          "zh-CN": "示例行程 1 月 2 日上午高潮观赏鸟居浮海——务必核对潮位表。",
        },
        {
          en: "Hiroshima-style okonomiyaki layers noodles—lines at Ogura or Nagata-ya persist through holidays.",
          "zh-CN": "广岛风御好烧夹面条，元和或长田屋假期仍排队。",
        },
        {
          en: "Streetcars run on reduced holiday timetable but cover park and Miyajima ferry pier via transfer.",
          "zh-CN": "路面电车假日减班但仍可达公园与宫岛渡轮码头（需换乘）。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Ferries, museum & shinkansen",
        "zh-CN": "渡轮、资料馆与新干线",
      },
      body: {
        en: "JR Miyajima Ferry accepts IC cards; ropeway to Mt. Misen may close in high wind. Peace Memorial Museum timed tickets help in peak summer—less critical in January but still wise online.",
        "zh-CN":
          "JR 宫岛渡轮可用 IC 卡；弥山缆车大风可能停运。资料馆夏季需预约，1 月较松但仍建议网上预约。",
      },
      bullets: [
        {
          en: "Shinkansen Hakata–Hiroshima ~1h; reserve Nozomi seats for luggage space.",
          "zh-CN": "博多–广岛新干线约 1 小时；大件行李建议预约のぞみ指定席。",
        },
        {
          en: "Overnight Miyajima: confirm luggage forwarding from Hiroshima hotel.",
          "zh-CN": "宫岛过夜可向广岛酒店确认行李转运服务。",
        },
        {
          en: "Hiroshima Carp fans sparse in winter—shopping streets still open Jan 2+.",
          "zh-CN": "冬季少了球迷人潮，商店街 1 月 2 日起多营业。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Park before island or after?",
        "zh-CN": "先市区还是先宫岛",
      },
      body: {
        en: "Do museum-heavy day when rested; Miyajima needs half day minimum plus tide wait. Sunset from Mt. Misen is stunning if ropeway open.",
        "zh-CN":
          "精神状态好的一天安排资料馆；宫岛至少半天并预留等潮时间。缆车开放时弥山日落极美。",
      },
      bullets: [
        {
          en: "Use streetcar day pass for atomic dome loop plus ferry tram combo.",
          "zh-CN": "购买路面电车一日券，串联原爆圆顶与渡轮换乘。",
        },
        {
          en: "Try local oysters (kaki) in season—grilled at Miyajima stalls.",
          "zh-CN": "正当季生蚝可在宫岛摊位炭烤品尝。",
        },
        {
          en: "Sandals not needed in January—waterproof shoes for tidal flats at low tide walks.",
          "zh-CN": "1 月无需凉鞋，低潮步行滩涂请穿防水鞋。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Tides and timing",
        "zh-CN": "潮位与时间",
      },
      body: {
        en: "Arriving at Itsukushima only at low tide still impresses but misses the ‘floating’ photo—plan around official Miyajima tide tables. Last ferries back are easy to miss after long Misen hike.",
        "zh-CN":
          "低潮时鸟居仍壮观但失去「浮海」经典画面——请按潮位表规划。弥山徒步久易错过末班渡轮。",
      },
      bullets: [
        {
          en: "Do not rush museum + Miyajima same day in winter short daylight.",
          "zh-CN": "冬季日照短，勿同日硬塞资料馆与宫岛全程。",
        },
        {
          en: "Feeding Miyajima deer is discouraged—fines and nibbled maps happen.",
          "zh-CN": "请勿投喂宫岛鹿——可能被罚且地图遭啃。",
        },
        {
          en: "Peace Park cenotaph area is solemn—keep voices low on Jan 1.",
          "zh-CN": "慰灵碑一带庄严，1 月 1 日请低声。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Peace Park & city hatsumode",
        "zh-CN": "和平公园与市区初诣",
      },
      summary: {
        en: "Morning walk through the park, museum visit, afternoon Hondori shopping when stores reopen.",
        "zh-CN": "上午漫步公园与资料馆，下午本通商圈随店铺复开购物。",
      },
      stops: [
        {
          en: "Atomic Bomb Dome exterior",
          "zh-CN": "原爆圆顶外景",
        },
        {
          en: "Hiroshima Peace Memorial Museum",
          "zh-CN": "广岛和平纪念资料馆",
        },
        {
          en: "Hiroshima Gokoku Shrine hatsumode",
          "zh-CN": "广岛护国神社初诣",
        },
        {
          en: "Hondori arcade stroll",
          "zh-CN": "本通拱廊散步",
        },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Miyajima & Itsukushima Shrine",
        "zh-CN": "宫岛与严岛神社",
      },
      summary: {
        en: "Align shrine visit with high tide; add Momijidani or ropeway if weather allows.",
        "zh-CN": "高潮时段参拜神社；天气允许可加红叶谷或缆车。",
      },
      stops: [
        {
          en: "JR ferry to Miyajima",
          "zh-CN": "JR 渡轮至宫岛",
        },
        {
          en: "Itsukushima Shrine",
          "zh-CN": "严岛神社",
        },
        {
          en: "Omotesando shopping street & grilled oysters",
          "zh-CN": "表参道商店街与烤生蚝",
        },
        {
          en: "Optional Mt. Misen ropeway",
          "zh-CN": "可选弥山缆车",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Shukkeien & onward to Osaka",
        "zh-CN": "缩景园与续程大阪",
      },
      summary: {
        en: "Compact garden morning, okonomiyaki lunch, afternoon shinkansen east.",
        "zh-CN": "上午缩景园，午餐御好烧，下午新干线东行。",
      },
      stops: [
        {
          en: "Shukkeien Garden",
          "zh-CN": "缩景园",
        },
        {
          en: "Okonomiyaki lunch near station",
          "zh-CN": "车站附近御好烧午餐",
        },
        {
          en: "Shinkansen to Osaka",
          "zh-CN": "新干线前往大阪",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "hiro-peace-museum",
        summary: {
          en: "Peace Memorial Museum visit",
          "zh-CN": "和平纪念资料馆参观",
        },
        description: {
          en: "Allow 2–3 hours; audio guide worthwhile. Bags screened at entrance.",
          "zh-CN": "预留 2–3 小时，语音导览值得；入口需安检。",
        },
        location: {
          en: "Hiroshima Peace Memorial Museum",
          "zh-CN": "广岛和平纪念资料馆",
        },
        startLocal: "2027-01-01T10:00:00",
        endLocal: "2027-01-01T13:00:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "hiro-gokoku-hatsumode",
        summary: {
          en: "Hiroshima Gokoku Shrine hatsumode",
          "zh-CN": "广岛护国神社初诣",
        },
        description: {
          en: "Near the park—combine after museum while staying respectful of the site's tone.",
          "zh-CN": "邻近公园——资料馆后参拜，保持肃穆氛围。",
        },
        location: {
          en: "Hiroshima Gokoku Shrine",
          "zh-CN": "广岛护国神社",
        },
        startLocal: "2027-01-01T14:00:00",
        endLocal: "2027-01-01T15:30:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "hiro-miyajima-high-tide",
        summary: {
          en: "Itsukushima Shrine at high tide",
          "zh-CN": "高潮时段严岛神社",
        },
        description: {
          en: "Aim for torii surrounded by water—confirm local tide chart for Jan 2.",
          "zh-CN": "目标为鸟居被海水环绕——请核对 1 月 2 日潮位。",
        },
        location: {
          en: "Miyajima, Itsukushima Shrine",
          "zh-CN": "宫岛 严岛神社",
        },
        startLocal: "2027-01-02T10:00:00",
        endLocal: "2027-01-02T12:30:00",
        isAllDay: false,
        alarmMinutesBefore: [120, 30],
      },
      {
        id: "hiro-misen-ropeway",
        summary: {
          en: "Mt. Misen ropeway window",
          "zh-CN": "弥山缆车时段",
        },
        description: {
          en: "Weather-dependent; skip if winds cancel operations—walk omotesando instead.",
          "zh-CN": "视天气而定；若停运用表参道散步替代。",
        },
        location: {
          en: "Momijidani Ropeway, Miyajima",
          "zh-CN": "宫岛 红叶谷缆车",
        },
        startLocal: "2027-01-02T13:30:00",
        endLocal: "2027-01-02T16:30:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
    ],
    todos: [
      {
        id: "hiro-museum-ticket",
        summary: {
          en: "Reserve Peace Museum entry slot",
          "zh-CN": "预约资料馆参观时段",
        },
        description: {
          en: "Online booking avoids queue even in winter holidays.",
          "zh-CN": "网上预约全年假期都省排队。",
        },
        dueLocal: "2026-12-15T10:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [120],
      },
      {
        id: "hiro-hotel",
        summary: {
          en: "Book Hiroshima city hotel",
          "zh-CN": "预订广岛市区酒店",
        },
        description: {
          en: "Walking distance to streetcar stop for Miyajima day.",
          "zh-CN": "宜近路面电车站，方便宫岛一日行。",
        },
        dueLocal: "2026-12-05T10:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "hiro-tide-check",
        summary: {
          en: "Check Miyajima tide table",
          "zh-CN": "查询宫岛潮位表",
        },
        description: {
          en: "Shift Jan 2 shrine visit ±2h to match high tide.",
          "zh-CN": "按高潮微调 1 月 2 日参拜时间（约 ±2 小时）。",
        },
        dueLocal: "2026-12-28T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [60],
      },
      {
        id: "hiro-shinkansen-osaka",
        summary: {
          en: "Reserve Jan 3 shinkansen to Osaka",
          "zh-CN": "预约 1 月 3 日往大阪新干线",
        },
        description: {
          en: "Pick midday train after okonomiyaki lunch.",
          "zh-CN": "御好烧午餐后选中午车次。",
        },
        dueLocal: "2026-12-20T12:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [180],
      },
    ],
  },
  relatedSlugs: ["fukuoka", "osaka"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
