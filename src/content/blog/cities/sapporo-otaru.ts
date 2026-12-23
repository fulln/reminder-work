import type { CityGuideDefinition } from "../types";

export const sapporoOtaruGuide = {
  slug: "sapporo-otaru",
  countryCode: "JP",
  regionId: "hokkaido",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Hokkaido",
    "zh-CN": "北海道",
  },
  city: {
    en: "Sapporo & Otaru",
    "zh-CN": "札幌·小樽",
  },
  displayOrder: 120,
  title: {
    en: "Sapporo & Otaru New Year: Snow Festival prep, canal lights, and onsen day trips",
    "zh-CN": "札幌·小樽跨年：雪节预热、运河灯火与温泉日游",
  },
  summary: {
    en: "Close a northbound Japan trip in Sapporo’s grid-cut city—Odori snow sculptures building toward February—and nostalgic Otaru Canal, with optional Noboribetsu or Lake Toya hot springs for a steamy January reset.",
    "zh-CN":
      "北上行程在札幌收官：大通公园已见雪雕雏形，小樽运河怀旧夜景，并可加登别或洞爷湖温泉一日洗掉旅途疲惫。",
  },
  metaDescription: {
    en: "Sapporo and Otaru winter New Year guide: Odori Park, Sapporo Beer Museum hours, Otaru Steam Railway of Light, JR day trip slots, and Noboribetsu onsen logistics.",
    "zh-CN":
      "札幌·小樽冬季攻略：大通公园、啤酒博物馆年假、小樽运河灯路、JR 一日游与登别温泉交通。",
  },
  highlights: [
    { en: "Odori Park", "zh-CN": "大通公园" },
    { en: "Otaru Canal", "zh-CN": "小樽运河" },
    { en: "Noboribetsu/Toya side trip", "zh-CN": "登别·洞爷温泉副线" },
    { en: "Sapporo ramen alley", "zh-CN": "札幌拉面横丁" },
    { en: "Mt. Moiwa night view", "zh-CN": "藻岩山夜景" },
  ],
  bestSeason: {
    en: "Early January is cold but drier than late February; Odori shows test snow statues before full Snow Festival crowds.",
    "zh-CN":
      "1 月初寒冷但比 2 月下旬干爽；大通可见雪雕试作，尚未到雪节最高峰。",
  },
  bookingWindow: {
    en: "Susukino hotels for Dec 30–Jan 2 mirror national demand; Otaru canal-view ryokan book early. Noboribetsu day-trip buses need winter seat reservations.",
    "zh-CN":
      "薄野 12/30–1/2 酒店与全国旺季同步紧俏；小樽运河景旅馆早订。登别冬季巴士宜预约座位。",
  },
  tripDuration: {
    en: "3 days (Sapporo base + Otaru day + optional onsen day)",
    "zh-CN": "3 天（札幌住店 + 小樽一日 + 可选温泉日）",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Hokkaido capital holidays",
        "zh-CN": "北海道首府年假",
      },
      body: {
        en: "Hokkaido Shrine Hatsumode draws huge crowds January 1–3; subway runs on Sunday/holiday timetable. Otaru Music Box Museum and glass workshops open with limited hours—check each artisan studio.",
        "zh-CN":
          "北海道神宫 1/1–1/3 初诣人潮巨大；地铁走周日/假日时刻。小樽音乐盒堂与玻璃工房限缩营业，各工坊请单独查询。",
      },
      bullets: [
        {
          en: "Odori Park snow sites may be under construction early January—still photogenic with cranes and half-finished sculptures.",
          "zh-CN": "1 月初大通雪雕施工中，吊车与半成品仍值得拍。",
        },
        {
          en: "Warm underground walkways (chika-dori) link Sapporo Station and Odori—use them when windchill drops below −15°C.",
          "zh-CN": "体感低于 −15°C 请走地下步行街连通车站与大通。",
        },
        {
          en: "Otaru canal gas lamps glow from afternoon; pair with sushi dinner at Sakaimachi.",
          "zh-CN": "小樽运河煤气灯下午起亮，搭配堺町寿司晚餐。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Northern bookings",
        "zh-CN": "北国预约",
      },
      body: {
        en: "Sapporo New Year concerts and pop-up events sell quickly, but the bigger crunch is hotels and reserved seats on scenic trains to Otaru.",
        "zh-CN": "札幌跨年活动票紧，但更关键是酒店与往小樽景观列车座位。",
      },
      bullets: [
        {
          en: "Book Sapporo Station or Odori area hotel with laundry—winter layers need daily dry.",
          "zh-CN": "订车站或大通附近且有洗衣房的酒店，厚衣服天天要烘干。",
        },
        {
          en: "Reserve dinner at long-established Otaru sushi counters for Jan 2–3 if you skip walk-in luck.",
          "zh-CN": "若不想碰运气，1/2–1/3 小樽老牌寿司请预订。",
        },
        {
          en: "Noboribetsu Jigokudani loop walk is icy—shuttle from Sapporo beats tight self-drive parking.",
          "zh-CN": "登别地狱谷步道结冰，札幌発大巴比自驾停车省心。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "City pairing",
        "zh-CN": "双城搭配",
      },
      body: {
        en: "JR rapid to Otaru is 30–40 minutes; spend daylight on Sakaimachi glass shops and canal, night for illuminations. Keep one Sapporo day for shrine, beer museum, and ramen alley.",
        "zh-CN":
          "JR 快速到小樽 30–40 分；白天堺町玻璃馆与运河，夜晚看灯。留一天札幌给神宫、啤酒博物馆与拉面横丁。",
      },
      bullets: [
        {
          en: "Sapporo Beer Museum tasting often needs timed ticket December 28–January 3.",
          "zh-CN": "12/28–1/3 札幌啤酒博物馆试饮常需分时票。",
        },
        {
          en: "Mt. Moiwa ropeway is smaller than Hakodate but good if you miss south night views.",
          "zh-CN": "藻岩山缆车规模小于函馆，若南下没看成夜景可补这里。",
        },
        {
          en: "Lake Toya is farther—choose Noboribetsu for one-day onsen unless overnighting.",
          "zh-CN": "洞爷湖更远，一日温泉首选登别，除非过夜。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Cold-weather slips",
        "zh-CN": "寒冬注意",
      },
      body: {
        en: "Black ice on Sapporo sidewalks sends tourists to clinics each January. Taxi apps work but surge after midnight December 31 in Susukino.",
        "zh-CN":
          "札幌人行道暗冰常致游客滑倒就医。打车 App 可用但 12/31 薄野深夜加价难叫车。",
      },
      bullets: [
        {
          en: "Do not eat ramen immediately before outdoor canal photography—you will cool off fast.",
          "zh-CN": "别刚吃完拉面就长时间户外拍运河，体感温度骤降。",
        },
        {
          en: "Otaru return trains after 21:00 are sparse; check last JR for your platform.",
          "zh-CN": "小樽 21:00 后回札幌电车稀疏，查清末班时刻与站台。",
        },
        {
          en: "Snow Festival main week is February—manage expectations for early January sculpture scale.",
          "zh-CN": "雪节正赛在 2 月，1 月初雕塑规模较小属正常。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Hokkaido Shrine & Odori",
        "zh-CN": "北海道神宫与大通",
      },
      summary: {
        en: "Morning Hatsumode, afternoon Odori snow site walk, evening ramen in Susukino.",
        "zh-CN": "上午初诣，下午大通雪雕工地散步，薄野拉面晚餐。",
      },
      stops: [
        { en: "Hokkaido Shrine Hatsumode", "zh-CN": "北海道神宫初诣" },
        { en: "Odori Park winter displays", "zh-CN": "大通公园冬季展示" },
        { en: "Sapporo Ramen Yokocho", "zh-CN": "札幌拉面横丁" },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Otaru canal day",
        "zh-CN": "小樽运河一日",
      },
      summary: {
        en: "JR to Otaru, Sakaimachi glass and sweets, canal and warehouse dusk lights.",
        "zh-CN": "JR 到小樽，堺町玻璃甜点名物，运河与仓库群黄昏点灯。",
      },
      stops: [
        { en: "JR Sapporo → Otaru", "zh-CN": "札幌→小樽 JR" },
        { en: "Sakaimachi glass district", "zh-CN": "堺町玻璃街区" },
        { en: "Otaru Canal & gas lamps", "zh-CN": "小樽运河·煤气灯" },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Beer museum or Noboribetsu onsen",
        "zh-CN": "啤酒博物馆或登别温泉",
      },
      summary: {
        en: "Choose urban Sapporo Beer Museum and market **or** Noboribetsu Jigokudani day soak before departure.",
        "zh-CN":
          "城市线选啤酒博物馆与市场和并可登藻岩山 **或** 登别地狱谷泡汤后离境。",
      },
      stops: [
        { en: "Sapporo Beer Museum (timed entry)", "zh-CN": "札幌啤酒博物馆" },
        { en: "Nijo Fish Market brunch", "zh-CN": "二条市场早午餐" },
        {
          en: "Noboribetsu Jigokudani & dai-ichi takimotokan soak (alternate)",
          "zh-CN": "登别地狱谷·温泉（备选）",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "spr-shrine",
        summary: {
          en: "Hokkaido Shrine Hatsumode",
          "zh-CN": "北海道神宫初诣",
        },
        description: {
          en: "Expect long bus queues from Maruyama; go early or late afternoon January 2 instead.",
          "zh-CN": "圆山公交排队长，可提早或改 1/2 下午错峰。",
        },
        location: {
          en: "Hokkaido Shrine, Maruyama",
          "zh-CN": "北海道神宫",
        },
        startLocal: "2027-01-01T08:00:00",
        endLocal: "2027-01-01T10:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60, 15],
      },
      {
        id: "spr-odori",
        summary: {
          en: "Odori Park snow walk",
          "zh-CN": "大通公园雪景散步",
        },
        description: {
          en: "Preview Snow Festival construction; TV Tower optional for city overview.",
          "zh-CN": "预览雪雕施工；可选电视塔俯瞰市区。",
        },
        location: {
          en: "Odori Park, Sapporo",
          "zh-CN": "大通公园",
        },
        startLocal: "2027-01-01T14:00:00",
        endLocal: "2027-01-01T16:00:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "spr-otaru-day",
        summary: {
          en: "Train to Otaru",
          "zh-CN": "乘列车至小樽",
        },
        description: {
          en: "Sit sea-side on JR for snow coast views; start Sakaimachi before tour buses.",
          "zh-CN": "JR 坐靠海一侧看雪海岸；观光团抵堺町前先逛。",
        },
        location: {
          en: "JR Sapporo Station",
          "zh-CN": "札幌站",
        },
        startLocal: "2027-01-02T09:00:00",
        endLocal: "2027-01-02T09:45:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "spr-canal-lights",
        summary: {
          en: "Otaru Canal illumination",
          "zh-CN": "小樽运河点灯",
        },
        description: {
          en: "Blue-hour photos 16:30–17:30; reserve sushi dinner nearby after.",
          "zh-CN": "16:30–17:30 魔法时刻拍照，随后在附近订寿司晚餐。",
        },
        location: {
          en: "Otaru Canal",
          "zh-CN": "小樽运河",
        },
        startLocal: "2027-01-02T16:30:00",
        endLocal: "2027-01-02T18:30:00",
        isAllDay: false,
        alarmMinutesBefore: [60],
      },
      {
        id: "spr-noboribetsu",
        summary: {
          en: "Noboribetsu onsen day (optional)",
          "zh-CN": "登别温泉日（可选）",
        },
        description: {
          en: "Bus tour or ltd express to Noboribetsu; allow 2+ hours for hell valley walk and soak.",
          "zh-CN": "巴士团或特急至登别，地狱谷徒步加热泉至少留 2 小时。",
        },
        location: {
          en: "Noboribetsu Jigokudani",
          "zh-CN": "登别地狱谷",
        },
        startLocal: "2027-01-03T08:30:00",
        endLocal: "2027-01-03T17:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90],
      },
    ],
    todos: [
      {
        id: "spr-susukino-hotel",
        summary: {
          en: "Book Sapporo hotel (Dec 30–Jan 3)",
          "zh-CN": "预订札幌酒店（12/30–1/3）",
        },
        description: {
          en: "Susukino or Odori for nightlife and subway; confirm late check-in Dec 31.",
          "zh-CN": "薄野或大通便于夜生活与地铁；确认 12/31 晚到可入住。",
        },
        dueLocal: "2026-10-01T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [1440],
      },
      {
        id: "spr-otaru-sushi",
        summary: {
          en: "Reserve Otaru sushi dinner",
          "zh-CN": "预约小樽寿司晚餐",
        },
        description: {
          en: "Book Jan 2 canal-area counter if you want premium seafood omakase.",
          "zh-CN": "若要高质海鲜 omakase，请订 1/2 运河附近吧台。",
        },
        dueLocal: "2026-11-25T10:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [720],
      },
      {
        id: "spr-beer-museum",
        summary: {
          en: "Sapporo Beer Museum timed ticket",
          "zh-CN": "札幌啤酒博物馆分时票",
        },
        description: {
          en: "Grab Jan 3 morning tasting slot if doing city route.",
          "zh-CN": "走城市线则抢 1/3 上午试饮时段。",
        },
        dueLocal: "2026-12-15T09:00:00",
        isAllDay: false,
        priority: 9,
        alarmMinutesBefore: [360],
      },
    ],
  },
  relatedSlugs: ["hakodate"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
