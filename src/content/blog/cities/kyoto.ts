import type { CityGuideDefinition } from "../types";

export const kyotoGuide = {
  slug: "kyoto",
  countryCode: "JP",
  regionId: "kansai",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Kyoto",
    "zh-CN": "京都府",
  },
  city: {
    en: "Kyoto",
    "zh-CN": "京都",
  },
  displayOrder: 60,
  title: {
    en: "Kyoto New Year: Temples, Fushimi Inari & Arashiyama",
    "zh-CN": "京都元旦：古寺、伏见稻荷与岚山",
  },
  summary: {
    en: "Experience Kyoto’s layered hatsumode at shrines and temples—Kiyomizu-dera, Fushimi Inari’s torii tunnels, golden Kinkaku-ji, and a Nara deer park side trip—while respecting early closures and crowd flows.",
    "zh-CN":
      "京都正月叠神社寺庙初诣：清水寺、伏见稻荷千本鸟居、金阁寺，并可一日延伸奈良喂鹿——注意提早闭门与人潮动线。",
  },
  metaDescription: {
    en: "Kyoto 2027 winter guide: Kiyomizu-dera, Fushimi Inari, Arashiyama bamboo, Kinkaku-ji, Nara day trip, bus passes, and New Year temple etiquette.",
    "zh-CN":
      "2027 京都冬季攻略：清水寺、伏见稻荷、岚山竹林、金阁寺、奈良日游、巴士通与寺庙正月礼仪。",
  },
  highlights: [
    {
      en: "Kiyomizu-dera & Higashiyama lanes",
      "zh-CN": "清水寺与东山古道",
    },
    {
      en: "Fushimi Inari Taisha torii trail",
      "zh-CN": "伏见稻荷大社鸟居步道",
    },
    {
      en: "Arashiyama bamboo grove",
      "zh-CN": "岚山竹林小径",
    },
    {
      en: "Kinkaku-ji (Golden Pavilion)",
      "zh-CN": "金阁寺",
    },
    {
      en: "Nara Park & Todai-ji side trip",
      "zh-CN": "奈良公园·东大寺短途",
    },
  ],
  bestSeason: {
    en: "Winter air is sharp and clear for temple rooftops; snow on Kinkaku-ji is rare but iconic. Expect sunset ~16:50 in early January.",
    "zh-CN": "冬季空气通透适合眺屋顶；金阁飘雪难得但经典。1 月初日落约 16:50。",
  },
  bookingWindow: {
    en: "Gion/Higashiyama ryokan for New Year may require 2-night minimum and book months ahead. Reserve Kyoto→Nara JR seats loosely—walk-up often works off-peak.",
    "zh-CN":
      "祗园东山旅馆元旦常需连住两晚且提早数月预订。京都–奈良 JR 可宽松预约，淡季常有余席。",
  },
  tripDuration: {
    en: "3 full days in Kyoto plus optional 1 day Nara; avoid one-day Kyoto attempts during New Year.",
    "zh-CN": "京都至少满满 3 日，奈良另加 1 日；正月不宜一日快闪京都。",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Temple town etiquette",
        "zh-CN": "古刹正月礼仪",
      },
      body: {
        en: "Major temples extend hours for hatsumode Jan 1–3 but close early evening. Fushimi Inari never truly sleeps yet midnight crowds surprise first-timers. Many shops on Ninenzaka/Sannenzaka shut Dec 29–Jan 3.",
        "zh-CN":
          "名寺 1 月 1–3 日初诣延长开放但傍晚即关门。伏见稻荷虽 24 小时通行，午夜人潮仍会吓到初次来访者。二年坂/三年坂多店 12 月 29 日–1 月 3 日休业。",
      },
      bullets: [
        {
          en: "Kiyomizu-dera night illumination sometimes runs into early January—check annual schedule.",
          "zh-CN": "清水寺夜间点灯偶延续至 1 月初——查当年日程。",
        },
        {
          en: "Photography rules tighten inside halls—no flash near statues.",
          "zh-CN": "堂内摄影限制加严——佛像前禁闪光。",
        },
        {
          en: "Wear easy-off shoes for temples with tatami and long staircases.",
          "zh-CN": "榻榻米与长阶梯寺庙请穿易脱鞋子。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Passes and reservations",
        "zh-CN": "交通通票与预约",
      },
      body: {
        en: "Kyoto City Bus & Subway 1-day pass saves on scattered temples; consider Hankyu for Arashiyama from central Kyoto. Kaiseki dinners on Dec 31 need ryokan booking months earlier.",
        "zh-CN":
          "京都市巴士地铁一日券逛分散寺庙更省；去岚山可考虑阪急。12 月 31 日怀石需提早数月订旅馆。",
      },
      bullets: [
        {
          en: "Tea ceremony or temple stay experiences release New Year slots in autumn.",
          "zh-CN": "茶道与宿坊体验元旦名额通常秋后开始开放。",
        },
        {
          en: "Nara Todai-ji Great Buddha hall may shorten hours—pair with park stroll flexibility.",
          "zh-CN": "东大寺大佛殿或缩短开放——与公园散步弹性搭配。",
        },
        {
          en: "Taxis scarce 1–2am after shrine visits—plan last bus or walkable hotel.",
          "zh-CN": "初诣后凌晨 1–2 点出租车难叫——规划末班巴士或步行可达酒店。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Cluster by area",
        "zh-CN": "分区串联",
      },
      body: {
        en: "Day 1 east (Kiyomizu/Higashiyama), Day 2 west (Arashiyama/Kinkaku), Day 3 Fushimi + Nara or Nishiki market when open. Sunrise at Fushimi beats afternoon shoulder crowds.",
        "zh-CN":
          "第 1 日东山（清水/祇园），第 2 日西北（岚山/金阁），第 3 日伏见 + 奈良或开放时的锦市场。伏见日出胜下午人潮。",
      },
      bullets: [
        {
          en: "Use Keihan line to Fushimi Inari from Gion without bus loops.",
          "zh-CN": "从祇园搭京阪线去伏见稻荷，避免巴士绕圈。",
        },
        {
          en: "Arashiyama bamboo grove is free but packed—go before 8:00.",
          "zh-CN": "岚山竹林免费但拥挤——8:00 前抵达。",
        },
        {
          en: "Matcha sweets in Gion fill afternoons—balance with savory obanzai lunch.",
          "zh-CN": "祇园抹茶甜点占午后——午餐可吃京都家常菜 obanzai 平衡。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Crowds and transport",
        "zh-CN": "人潮与交通",
      },
      body: {
        en: "Trying to hit Kiyomizu, Kinkaku, Fushimi, and Arashiyama in one day is how you remember buses only. January ice on temple steps appears after dawn—slow down.",
        "zh-CN":
          "一日跑清水、金阁、伏见、岚山只会记得挤巴士。1 月清晨石阶结露易滑——放慢脚步。",
      },
      bullets: [
        {
          en: "Geisha sightings in Gion are not photo safaris—keep distance and no flash.",
          "zh-CN": "祇园见艺伎非拍照猎奇——保持距离、禁闪光。",
        },
        {
          en: "Nara deer bite brochures—paper maps away from antlers.",
          "zh-CN": "奈良鹿会咬传单——地图远离鹿角。",
        },
        {
          en: "Coin lockers at Kyoto Station fill Dec 31—travel light or use hotel storage.",
          "zh-CN": "京都站储物柜 12 月 31 日常满——轻装或酒店寄存。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Higashiyama hatsumode loop",
        "zh-CN": "东山初诣环线",
      },
      summary: {
        en: "Kiyomizu-dera bells, Yasaka Shrine, and lantern-lit Yasaka-no-to pagoda paths.",
        "zh-CN": "清水寺钟声、八坂神社与八坂塔灯笼小路。",
      },
      stops: [
        {
          en: "Kiyomizu-dera hatsumode",
          "zh-CN": "清水寺初诣",
        },
        {
          en: "Yasaka Shrine",
          "zh-CN": "八坂神社",
        },
        {
          en: "Ninenzaka & Sannenzaka lanes",
          "zh-CN": "二年坂·三年坂",
        },
        {
          en: "Kodai-ji or Maruyama Park stroll",
          "zh-CN": "高台寺或圆山公园散步",
        },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Arashiyama bamboo & Kinkaku-ji",
        "zh-CN": "岚山竹林与金阁寺",
      },
      summary: {
        en: "Early bamboo grove, Tenryu-ji garden, afternoon gold pavilion reflection.",
        "zh-CN": "清晨竹林、天龙寺庭园，下午金阁倒映拍照。",
      },
      stops: [
        {
          en: "Arashiyama bamboo grove",
          "zh-CN": "岚山竹林小径",
        },
        {
          en: "Tenryu-ji temple garden",
          "zh-CN": "天龙寺庭园",
        },
        {
          en: "Togetsukyo Bridge views",
          "zh-CN": "渡月桥眺望",
        },
        {
          en: "Kinkaku-ji (Rokuon-ji)",
          "zh-CN": "金阁寺（鹿苑寺）",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Fushimi Inari dawn & Nara deer",
        "zh-CN": "伏见稻荷晨游与奈良小鹿",
      },
      summary: {
        en: "Sunrise torii hike, then JR to Nara for Todai-ji and park crackers.",
        "zh-CN": "日出爬鸟居，JR 奈良参东大寺与买鹿饼。",
      },
      stops: [
        {
          en: "Fushimi Inari Taisha torii trail",
          "zh-CN": "伏见稻荷大社鸟居步道",
        },
        {
          en: "JR Nara → Nara Park",
          "zh-CN": "JR 奈良站→奈良公园",
        },
        {
          en: "Todai-ji Great Buddha",
          "zh-CN": "东大寺大佛",
        },
        {
          en: "Kasuga Taisha forest path",
          "zh-CN": "春日大社林间参道",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "kyoto-kiyomizu-hatsumode",
        summary: {
          en: "Kiyomizu-dera hatsumode",
          "zh-CN": "清水寺初诣",
        },
        description: {
          en: "Join bell ringing tradition; wooden stage views over Kyoto basin if weather clear.",
          "zh-CN": "体验除夜钟声；天气好时清水舞台俯瞰京都市街。",
        },
        location: {
          en: "Kiyomizu-dera, Higashiyama",
          "zh-CN": "东山 清水寺",
        },
        startLocal: "2027-01-01T06:30:00",
        endLocal: "2027-01-01T09:30:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 20],
      },
      {
        id: "kyoto-yasaka-visit",
        summary: {
          en: "Yasaka Shrine visit",
          "zh-CN": "八坂神社参拜",
        },
        description: {
          en: "Connect from Kiyomizu via scenic lanes—expect food stalls Jan 1–3.",
          "zh-CN": "自清水寺经坂道步行相连——1 月 1–3 日有小吃摊。",
        },
        location: {
          en: "Yasaka Shrine, Gion",
          "zh-CN": "祇园 八坂神社",
        },
        startLocal: "2027-01-01T10:00:00",
        endLocal: "2027-01-01T11:30:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "kyoto-arashiyama-early",
        summary: {
          en: "Arashiyama bamboo grove (early)",
          "zh-CN": "岚山竹林（早起）",
        },
        description: {
          en: "Quiet photos before tour groups; follow with Tenryu-ji if garden open.",
          "zh-CN": "趁旅行团前拍照；庭园开放则续访天龙寺。",
        },
        location: {
          en: "Arashiyama, Ukyo-ku",
          "zh-CN": "右京区 岚山",
        },
        startLocal: "2027-01-02T07:30:00",
        endLocal: "2027-01-02T10:00:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "kyoto-kinkaku-visit",
        summary: {
          en: "Kinkaku-ji afternoon visit",
          "zh-CN": "金阁寺下午参观",
        },
        description: {
          en: "Northern Kyoto temple—go post-lunch when sun angles on gold leaf.",
          "zh-CN": "京都北端名刹——午餐后光线斜照金箔更上镜。",
        },
        location: {
          en: "Kinkaku-ji, Kita-ku",
          "zh-CN": "北区 金阁寺",
        },
        startLocal: "2027-01-02T14:00:00",
        endLocal: "2027-01-02T16:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "kyoto-fushimi-sunrise",
        summary: {
          en: "Fushimi Inari sunrise hike",
          "zh-CN": "伏见稻荷日出徒步",
        },
        description: {
          en: "Climb to Yotsutsuji overlook if fit; descending by 10:00 frees Nara afternoon.",
          "zh-CN": "体力许可登四つ辻展望；10:00 前下山可排奈良下午。",
        },
        location: {
          en: "Fushimi Inari Taisha",
          "zh-CN": "伏见稻荷大社",
        },
        startLocal: "2027-01-03T06:45:00",
        endLocal: "2027-01-03T09:30:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 20],
      },
    ],
    todos: [
      {
        id: "kyoto-ryokan-book",
        summary: {
          en: "Book Kyoto hotel or ryokan",
          "zh-CN": "预订京都酒店或旅馆",
        },
        description: {
          en: "Near Gion or Kyoto Station for night buses; confirm New Year meal plans.",
          "zh-CN": "宜祇园或京都站附近便于夜巴；确认正月餐饮安排。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440],
      },
      {
        id: "kyoto-bus-pass",
        summary: {
          en: "Buy bus/subway 1-day pass on arrival",
          "zh-CN": "抵达购巴士地铁一日券",
        },
        description: {
          en: "Purchase at subway stations Dec 30 evening to skip Jan 1 lines.",
          "zh-CN": "12 月 30 日晚于地铁站购买，避开 1 月 1 日排队。",
        },
        dueLocal: "2026-12-30T17:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [120],
      },
      {
        id: "kyoto-temple-hours",
        summary: {
          en: "Check temple New Year hours",
          "zh-CN": "核对寺庙正月开放",
        },
        description: {
          en: "Kiyomizu, Kinkaku, Todai-ji publish PDFs mid-December.",
          "zh-CN": "清水寺、金阁、东大寺约 12 月中旬发布 PDF 公告。",
        },
        dueLocal: "2026-12-20T18:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [60],
      },
      {
        id: "kyoto-nara-jr",
        summary: {
          en: "Reserve Kyoto–Nara JR (optional)",
          "zh-CN": "预约京都–奈良 JR（可选）",
        },
        description: {
          en: "Miyakoji Rapid seats help with luggage on Jan 3.",
          "zh-CN": "1 月 3 日携行李可预约みやこじ快速指定席。",
        },
        dueLocal: "2026-12-28T10:00:00",
        isAllDay: false,
        priority: 9,
        alarmMinutesBefore: [60],
      },
    ],
  },
  relatedSlugs: ["osaka", "kanazawa-shirakawa-go"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
