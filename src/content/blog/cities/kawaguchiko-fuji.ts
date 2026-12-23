import type { CityGuideDefinition } from "../types";

export const kawaguchikoFujiGuide = {
  slug: "kawaguchiko-fuji",
  countryCode: "JP",
  regionId: "chubu-hokuriku",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Yamanashi & Kanagawa",
    "zh-CN": "山梨县·神奈川县",
  },
  city: {
    en: "Mt. Fuji & Kawaguchiko",
    "zh-CN": "富士山·河口湖",
  },
  displayOrder: 80,
  title: {
    en: "Mt. Fuji & Lake Kawaguchiko New Year: views, onsen, and optional Hakone",
    "zh-CN": "富士山·河口湖跨年：湖景、温泉与箱根可选",
  },
  summary: {
    en: "Ring in 2027 with Fuji reflected on Lake Kawaguchiko, classic shots from Arakurayama Sengen Park, and room to add a Hakone day for ropeway and open-air onsen—without the Tokyo crowds.",
    "zh-CN":
      "在河口湖看富士倒影、浅间公园拍经典明信片角度，并可加一天箱根缆车与露天温泉，避开东京人潮的跨年选择。",
  },
  metaDescription: {
    en: "New Year at Mt. Fuji and Kawaguchiko: winter visibility tips, Chureito steps, Fuji Q and bus passes, Hakone side trip, and booking onsen ryokan early.",
    "zh-CN":
      "富士山·河口湖跨年：冬季能见度、浅间塔阶梯、巴士周游券、箱根副线及温泉旅馆早订攻略。",
  },
  highlights: [
    { en: "Lake Kawaguchiko", "zh-CN": "河口湖" },
    { en: "Arakurayama Sengen Park", "zh-CN": "新仓山浅间公园" },
    { en: "Hakone side trip", "zh-CN": "箱根一日游" },
    { en: "Oishi Park north shore view", "zh-CN": "大石公园北岸视角" },
    { en: "Fuji Five Lakes winter scenery", "zh-CN": "富士五湖冬景" },
  ],
  bestSeason: {
    en: "Winter brings crisp air and fewer clouds at dawn—though Fuji hides often until mid-morning; December 28–January 3 is busy but festive.",
    "zh-CN":
      "冬季清晨空气通透、游客相对少，但富士常中午才露脸；12/28–1/3 较热闹。",
  },
  bookingWindow: {
    en: "Lake-view ryokan for Dec 30–Jan 2 sell out by September; reserve rental car or highway bus from Shinjuku at least 6 weeks ahead for holiday peaks.",
    "zh-CN":
      "湖景温泉旅馆 12/30–1/2 常 9 月售罄；新宿发车高速巴士或租车建议提前 6 周预约。",
  },
  tripDuration: {
    en: "2–3 days (Kawaguchiko base + optional Hakone day)",
    "zh-CN": "2–3 天（以河口湖为据点 + 可选箱根一日）",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Fuji area holidays",
        "zh-CN": "富士周边年假",
      },
      body: {
        en: "Small shrines around Kawaguchiko hold Hatsumode January 1; ropeways and Fuji Q may run shortened hours December 31–January 1. Roads can ice near the Five Lakes—rent 4WD or use buses if you are not confident on snow.",
        "zh-CN":
          "河口湖周边神社 1/1 初诣；缆车与富士急 12/31–1/1 可能缩短营业。五湖道路易结冰，不熟悉雪路请乘巴士或租四驱。",
      },
      bullets: [
        {
          en: "Check Fuji visibility webcams the night before; plan Chureito for sunrise only if the forecast is clear.",
          "zh-CN": "前晚看富士直播摄像头；预报晴朗再排浅间塔日出。",
        },
        {
          en: "Many lakeside restaurants close January 1; stock breakfast at konbini or book hotel meals.",
          "zh-CN": "1/1 湖畔餐厅多休业，便利店或酒店早餐先备好。",
        },
        {
          en: "Hakone Freepass is convenient for a side day from Gotemba or Odawara but crowded on January 2–3.",
          "zh-CN":
            "从御殿场或小田原进箱根用 Freepass 很方便，但 1/2–1/3 很挤。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Lodging & lifts",
        "zh-CN": "住宿与交通",
      },
      body: {
        en: "Room with Fuji view is the main splurge; second priority is reserved bus seats from Tokyo. Theme parks and museums are easier to walk in after you secure sleep and transport.",
        "zh-CN":
          "最值得砸预算的是富士山景房；其次是新宿等始发巴士座位。住宿和交通搞定后，乐园博物馆较好安排。",
      },
      bullets: [
        {
          en: "Book kawaguchiko onsen hotels on the north/east shore for classic reflection photos at dawn.",
          "zh-CN": "湖北东岸温泉酒店经典倒影机位，尽早预订。",
        },
        {
          en: "Reserve Hakone Ropeway is not always needed, but Owakudani may restrict entry in high wind—have a museum backup.",
          "zh-CN": "箱根缆车未必需预约，但大涌谷大风会停运，备室内景点。",
        },
        {
          en: "If driving, confirm whether your rental includes ETC and winter tires.",
          "zh-CN": "自驾确认租车含 ETC 与冬季轮胎。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Viewpoint strategy",
        "zh-CN": "观景策略",
      },
      body: {
        en: "One morning for Chureito (400 steps) and one for a relaxed lakeside walk spreads your Fuji chances. Afternoons suit onsen and museums when clouds rise.",
        "zh-CN":
          "一天上午给浅间公园（400 级台阶），另一天湖畔散步，提高见到富士的概率；午后多云适合泡温泉逛馆。",
      },
      bullets: [
        {
          en: "Arakurayama Sengen Park gets crowded by 9:00; taxi or early bus from Kawaguchiko Station beats sleeping in on clear days.",
          "zh-CN":
            "浅间公园 9:00 后人潮汹，天气好时宜提早从河口湖站打车或搭早班。",
        },
        {
          en: "Lake Saiko and Aokigahara forest are quieter alternatives if Kawaguchiko waterfront feels packed.",
          "zh-CN": "西湖与青木原人较少，河口湖岸太挤可改这里。",
        },
        {
          en: "Sunset from Oishi Park faces west—layer up; wind off the lake is biting in January.",
          "zh-CN": "大石公园看日落向西，1 月湖面风大寒意重，多穿衣服。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Watch for",
        "zh-CN": "注意",
      },
      body: {
        en: "Do not assume you will see Fuji every day—winter is better than summer but still not guaranteed. Overnight gaps between last bus and first train can strand you without a taxi in Kawaguchiko town.",
        "zh-CN":
          "冬季虽比夏天易见富士，仍不保证天天露头。末班巴士与首班电车之间若滞留在河口湖，出租车很少。",
      },
      bullets: [
        {
          en: "Chureito stairs are icy in January; microspikes or grippy shoes are worth packing.",
          "zh-CN": "1 月浅间塔台阶结冰，建议带冰爪或防滑鞋。",
        },
        {
          en: "Highway traffic from Tokyo on January 2 morning is heavy—leave before 7:00 or after 10:00.",
          "zh-CN": "1/2 上午东京方向高速很堵，宜 7:00 前或 10:00 后出发。",
        },
        {
          en: "Drone rules are strict near Fuji and military zones—fly only where explicitly allowed.",
          "zh-CN": "富士周边与军事区域禁飞严格，仅在明示可飞处使用无人机。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Shrine, lake walk, and onsen",
        "zh-CN": "初诣、湖畔散步与温泉",
      },
      summary: {
        en: "Gentle start after travel: local Hatsumode, north shore stroll, evening hot spring.",
        "zh-CN": "抵達后轻松开局：湖畔初诣、湖北岸散步、晚上泡汤。",
      },
      stops: [
        { en: "Kawaguchiko Asama Shrine area", "zh-CN": "河口湖浅间神社一带" },
        { en: "Oishi Park lakeside", "zh-CN": "大石公园湖岸" },
        { en: "Onsen at ryokan", "zh-CN": "旅馆温泉" },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Chureito & Fuji Five Lakes",
        "zh-CN": "浅间公园与富士五湖",
      },
      summary: {
        en: "Sunrise attempt at Arakurayama Sengen, then optional Saiko or Fuji Q if weather cooperates.",
        "zh-CN": "新仓山浅间公园冲日出，天气好再逛西湖或富士急。",
      },
      stops: [
        {
          en: "Arakurayama Sengen Park (Chureito Pagoda)",
          "zh-CN": "新仓山浅间公园·忠灵塔",
        },
        {
          en: "Lake Kawaguchiko Loop (bike or bus)",
          "zh-CN": "河口湖环湖（骑行或巴士）",
        },
        {
          en: "Itchiku Kubota Art Museum (optional)",
          "zh-CN": "久保田一竹美术馆（可选）",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Hakone day or Tokyo transfer",
        "zh-CN": "箱根一日或转东京",
      },
      summary: {
        en: "Loop Hakone ropeway and lake cruise from Gotemba/Odawara, or head to Tokyo/Shinjuku for the next leg.",
        "zh-CN": "从御殿场或小田原走箱根缆车与大涌谷，或直接转往东京下一站。",
      },
      stops: [
        { en: "Hakone Ropeway & Owakudani", "zh-CN": "箱根缆车与大涌谷" },
        {
          en: "Lake Ashi cruise (weather permitting)",
          "zh-CN": "芦之湖游船（视天气）",
        },
        { en: "Shinjuku or Tokyo Station", "zh-CN": "新宿或东京站" },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "kfg-lake-dawn",
        summary: {
          en: "Lake Kawaguchiko dawn walk",
          "zh-CN": "河口湖清晨湖畔",
        },
        description: {
          en: "Check webcam; if clear, photograph Fuji mirror from north shore before wind ripples the lake.",
          "zh-CN": "查看摄像头；若晴朗在无风的湖北岸拍富士倒影。",
        },
        location: {
          en: "Oishi Park area",
          "zh-CN": "大石公园一带",
        },
        startLocal: "2027-01-01T06:30:00",
        endLocal: "2027-01-01T08:00:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "kfg-hatsumode",
        summary: {
          en: "Hatsumode near Kawaguchiko",
          "zh-CN": "河口湖周边初诣",
        },
        description: {
          en: "Visit a lakeside shrine; draw omikuji and buy limited New Year charms.",
          "zh-CN": "湖畔神社参拜，抽签并购买限定御守。",
        },
        location: {
          en: "Kawaguchiko Asama Shrine",
          "zh-CN": "河口湖浅间神社",
        },
        startLocal: "2027-01-01T09:30:00",
        endLocal: "2027-01-01T11:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "kfg-chureito",
        summary: {
          en: "Arakurayama Sengen Park sunrise",
          "zh-CN": "浅间公园日出",
        },
        description: {
          en: "Climb to Chureito Pagoda; allow 45 minutes for stairs and tripod setup.",
          "zh-CN": "登上忠灵塔观景台；台阶往返加拍照约 45 分钟。",
        },
        location: {
          en: "Arakurayama Sengen Park, Fujiyoshida",
          "zh-CN": "富士吉田市新仓山浅间公园",
        },
        startLocal: "2027-01-02T06:45:00",
        endLocal: "2027-01-02T08:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "kfg-onsen",
        summary: {
          en: "Evening onsen at ryokan",
          "zh-CN": "旅馆晚间温泉",
        },
        description: {
          en: "Peak open-air bath time before dinner; confirm gender rotation if baths alternate.",
          "zh-CN": "晚餐前泡露天风吕最佳；确认男女汤交替时段。",
        },
        startLocal: "2027-01-02T17:00:00",
        endLocal: "2027-01-02T18:30:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
    ],
    todos: [
      {
        id: "kfg-lakeview-hotel",
        summary: {
          en: "Book Fuji-view ryokan (Dec 30–Jan 2)",
          "zh-CN": "预订富士山景温泉旅馆",
        },
        description: {
          en: "Request north-facing room and half-board for nights when restaurants close.",
          "zh-CN": "申请向北客房并含早晚餐，应对餐厅休业日。",
        },
        dueLocal: "2026-09-20T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [2880],
      },
      {
        id: "kfg-highway-bus",
        summary: {
          en: "Reserve Tokyo ↔ Kawaguchiko bus",
          "zh-CN": "预约东京↔河口湖高速巴士",
        },
        description: {
          en: "Highway bus from Shinjuku or Tokyo Station for arrival Dec 31 and departure Jan 3.",
          "zh-CN": "新宿或东京站高速巴士，12/31 抵达、1/3 离开。",
        },
        dueLocal: "2026-11-15T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "kfg-hakone-pass",
        summary: {
          en: "Buy Hakone Freepass if doing side trip",
          "zh-CN": "若去箱根则购 Freepass",
        },
        description: {
          en: "Compare online vs station purchase; pick 2-day pass if overnighting in Hakone.",
          "zh-CN": "比较网购与现场票价；箱根过夜选两日券。",
        },
        dueLocal: "2026-12-20T10:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [240],
      },
    ],
  },
  relatedSlugs: ["kanazawa-shirakawa-go", "tokyo"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
