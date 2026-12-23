import type { CityGuideDefinition } from "../types";

export const fukuokaGuide = {
  slug: "fukuoka",
  countryCode: "JP",
  regionId: "kyushu",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Fukuoka",
    "zh-CN": "福冈县",
  },
  city: {
    en: "Fukuoka",
    "zh-CN": "福冈",
  },
  displayOrder: 30,
  title: {
    en: "Fukuoka New Year: Hakata Food, Dazaifu Shrines & Onsen Side Trips",
    "zh-CN": "福冈元旦：博多美食、太宰府天满宫与温泉小旅行",
  },
  summary: {
    en: "Base in Hakata/Tenjin for yatai stalls and shopping arcades, day-trip to Dazaifu Tenmangu for hatsumode crowds, and slot Yufuin or Beppu hot springs if you extend to 4 days.",
    "zh-CN":
      "以博多·天神为据点尝屋台与商店街，元旦可一日游太宰府天满宫初诣；若增至 4 天可插由布院或别府温泉。",
  },
  metaDescription: {
    en: "Fukuoka 2027 New Year guide: Hakata ramen, Dazaifu hatsumode, subway tips, Yufuin/Beppu booking, and a compact 3-day itinerary.",
    "zh-CN":
      "2027 福冈元旦攻略：博多拉面、太宰府初诣、地铁出行、由布院/别府预约与 3 日紧凑行程。",
  },
  highlights: [
    {
      en: "Dazaifu Tenmangu shrine & approach",
      "zh-CN": "太宰府天满宫与表参道",
    },
    {
      en: "Hakata Canal City & yatai food stalls",
      "zh-CN": "博多运河城与屋台",
    },
    {
      en: "Yufuin or Beppu onsen side trip",
      "zh-CN": "由布院或别府温泉短途",
    },
  ],
  bestSeason: {
    en: "Winter is dry and mild (5–10°C); plum blossoms may start late January near Dazaifu—less rainy than summer.",
    "zh-CN":
      "冬季干燥温和（约 5–10°C）；太宰府一带梅花开得更早，少于夏季多雨。",
  },
  bookingWindow: {
    en: "Hotels around Hakata Station fill for Dec 30–Jan 2—book by early December. Limited express seats to Yufuin/Beppu need JR reserve 2–3 weeks ahead for New Year.",
    "zh-CN":
      "博多站周边酒店 12 月 30 日至 1 月 2 日紧俏，建议 12 月上旬订房；前往由布院/别府的特急指定席需提前 2–3 周预约。",
  },
  tripDuration: {
    en: "3 days in the city; add 1 night for Yufuin or Beppu onsen.",
    "zh-CN": "市区 3 天；温泉可加 1 晚由布院或别府。",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Fukuoka during Oshogatsu",
        "zh-CN": "福冈过正月",
      },
      body: {
        en: "Department stores and malls run long hours until Dec 31; many reopen Jan 2. Dazaifu Tenmangu draws massive hatsumode lines Jan 1—arrive by train before 9:00 or visit Jan 2 for calmer paths.",
        "zh-CN":
          "百货与商场 12 月 31 日前营业至较晚；多数 1 月 2 日复开。太宰府天满宫 1 月 1 日初诣人潮巨大——9:00 前乘电车抵达，或改 1 月 2 日较清静。",
      },
      bullets: [
        {
          en: "Hakata Station underground keeps eateries open; grab ekiben for shrine day trips.",
          "zh-CN": "博多站地下餐饮多营业，访神社可买駅弁便当。",
        },
        {
          en: "Cash still helps at yatai—some stalls close Dec 31; Tenjin yatai row resumes Jan 2–3.",
          "zh-CN":
            "屋台个别备现金，12 月 31 日部分休息；天神屋台 1 月 2–3 日陆续开档。",
        },
        {
          en: "Miyajima is not here—use this base before heading east to Hiroshima by shinkansen.",
          "zh-CN": "严岛不在这区——可由此向东乘新干线往广岛。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Trains, hotels & onsen",
        "zh-CN": "列车、酒店与温泉",
      },
      body: {
        en: "Nishitetsu Dazaifu line can be packed—consider reserved seat on limited express from Hakata or Tenjin. Onsen ryokan in Yufuin require dinner time slots at check-in.",
        "zh-CN":
          "西铁太宰府线易拥挤——可从博多/天神搭特急指定席。由布院温泉旅馆入住时需选定晚餐时段。",
      },
      bullets: [
        {
          en: "Hakata hotel near subway for airport subway link (5 min).",
          "zh-CN": "订博多站附近地铁酒店，机场地铁约 5 分钟。",
        },
        {
          en: "JR Kyushu Pass or individual shinkansen tickets if continuing to Hiroshima.",
          "zh-CN": "若续程广岛，可购 JR 九州通票或单买新干线票。",
        },
        {
          en: "Popular ramen shops (e.g. Ichiran main areas) queue even in winter—use app or off-peak hours.",
          "zh-CN": "人气拉面店冬季仍排队——错峰或善用取号方式。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "City vs. countryside",
        "zh-CN": "都心与国际乡",
      },
      body: {
        en: "Keep heavy shopping in Tenjin/Canal City and dedicate one full day to Dazaifu + optional Kyushu National Museum. Onsen side trips need early departure from Hakata.",
        "zh-CN":
          "购物集中在天神/运河城；专留一日给太宰府并可顺访九州国立博物馆。温泉日行须从博多早出发。",
      },
      bullets: [
        {
          en: "Subway + bus combo passes save on multiple Dazaifu/Linier transfers.",
          "zh-CN": "地铁巴士套票多次换乘去太宰府更划算。",
        },
        {
          en: "Fukuoka Tower night view is open most holidays—check wind closures.",
          "zh-CN": "福冈塔夜景多数假日开放——大风可能关闭。",
        },
        {
          en: "Try motsunabe hot pot for New Year warmth—reserve for groups.",
          "zh-CN": "过年可吃牛肠锅暖身，人多请预约。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Crowds & closures",
        "zh-CN": "人潮与休馆",
      },
      body: {
        en: "Assuming yatai open all night on Dec 31 leads to empty streets—confirm stall calendars. Driving to Dazaifu Jan 1 parking is painful; trains win.",
        "zh-CN":
          "别以为屋台除夕通宵——须查休业表。1 月 1 日自驾太宰府停车极难，电车远胜。",
      },
      bullets: [
        {
          en: "Ohori Park and museums may close Dec 29–Jan 1—verify individually.",
          "zh-CN": "大濠公园与部分博物馆 12 月 29 日–1 月 1 日休馆——逐一确认。",
        },
        {
          en: "Do not stack Dazaifu + Yufuin same day unless you enjoy 4+ hours on trains.",
          "zh-CN": "除非乐意坐车 4 小时以上，否则勿同日排太宰府与由布院。",
        },
        {
          en: "Airport subway ends late but not 24h—check last train after New Year parties.",
          "zh-CN": "机场地铁末班车较晚但非通宵——聚餐后留意终电。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Dazaifu hatsumode day",
        "zh-CN": "太宰府初诣一日",
      },
      summary: {
        en: "Early Nishitetsu ride to Tenmangu, umegae-mochi snacks, optional museum stop.",
        "zh-CN": "乘西铁早班至天满宫，尝梅枝饼，可选九州国立博物馆。",
      },
      stops: [
        {
          en: "Nishitetsu train to Dazaifu Station",
          "zh-CN": "西铁至太宰府站",
        },
        {
          en: "Dazaifu Tenmangu shrine & hatsumode",
          "zh-CN": "太宰府天满宫初诣",
        },
        {
          en: "Starbucks Dazaifu (architecture) & approach shops",
          "zh-CN": "太宰府星巴克建筑与参道商铺",
        },
        {
          en: "Return to Hakata for light yatai dinner",
          "zh-CN": "返回博多轻松屋台晚餐",
        },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Hakata core & shopping",
        "zh-CN": "博多核心区与购物",
      },
      summary: {
        en: "Kushida Shrine, Canal City, and ramen pilgrimage—pace yourself between arcades.",
        "zh-CN": "栉田神社、运河城与拉面巡礼——商店街注意节奏。",
      },
      stops: [
        {
          en: "Kushida Shrine (local hatsumode alternative)",
          "zh-CN": "栉田神社（在地初诣备选）",
        },
        {
          en: "Canal City Hakata",
          "zh-CN": "博多运河城",
        },
        {
          en: "Hakata ramen lunch (e.g. neighborhood shop)",
          "zh-CN": "博多拉面午餐",
        },
        {
          en: "Tenjin underground shopping",
          "zh-CN": "天神地下街",
        },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Onsen preview or Fukuoka Tower",
        "zh-CN": "温泉预览或福冈塔",
      },
      summary: {
        en: "Choose a half-day trip toward Beppu hot springs (hells circuit) or stay urban with Ohori Park and tower sunset.",
        "zh-CN": "半日往别府温泉（地狱巡游），或留市区逛大濠公园与福冈塔日落。",
      },
      stops: [
        {
          en: "JR sonic/limited express toward Beppu (optional)",
          "zh-CN": "JR 特急往别府（可选）",
        },
        {
          en: "Beppu jigoku meguri (hells tour)",
          "zh-CN": "别府地狱巡游",
        },
        {
          en: "Or: Ohori Park & Fukuoka Tower evening view",
          "zh-CN": "或：大濠公园 + 福冈塔夜景",
        },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "fuku-dazaifu-hatsumode",
        summary: {
          en: "Dazaifu Tenmangu hatsumode",
          "zh-CN": "太宰府天满宫初诣",
        },
        description: {
          en: "Kyushu’s busiest study-luck shrine visit—enter from Nishi-no-hama side if lines loop the approach.",
          "zh-CN": "九州最热闹的学业祈福初诣——若参道绕圈可改从侧面进入。",
        },
        location: {
          en: "Dazaifu Tenmangu",
          "zh-CN": "太宰府天满宫",
        },
        startLocal: "2027-01-01T07:30:00",
        endLocal: "2027-01-01T11:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 20],
      },
      {
        id: "fuku-kushida-visit",
        summary: {
          en: "Kushida Shrine visit",
          "zh-CN": "栉田神社参拜",
        },
        description: {
          en: "Hakata Gion Yamakasa heritage site—quieter alternative if Dazaifu was crowded.",
          "zh-CN": "博多祇园山笠相关神社——若太宰府太挤可改此处。",
        },
        location: {
          en: "Kushida Shrine, Hakata",
          "zh-CN": "福冈市 栉田神社",
        },
        startLocal: "2027-01-02T09:30:00",
        endLocal: "2027-01-02T11:00:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "fuku-canal-city",
        summary: {
          en: "Canal City shopping & fountain show",
          "zh-CN": "运河城购物与喷泉秀",
        },
        description: {
          en: "Indoor warmth and late-Jan sales—good rainy-day backup.",
          "zh-CN": "室内温暖、初卖优惠——雨天备选。",
        },
        location: {
          en: "Canal City Hakata",
          "zh-CN": "博多运河城",
        },
        startLocal: "2027-01-02T14:00:00",
        endLocal: "2027-01-02T18:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "fuku-beppu-day",
        summary: {
          en: "Beppu onsen day trip",
          "zh-CN": "别府温泉一日游",
        },
        description: {
          en: "Catch morning sonic train; buy jigoku combo ticket for steamy viewpoints.",
          "zh-CN": "搭乘上午 SONIC 特急；购买地狱共通券看蒸汽奇观。",
        },
        location: {
          en: "Beppu, Oita",
          "zh-CN": "大分县 别府",
        },
        startLocal: "2027-01-03T08:00:00",
        endLocal: "2027-01-03T17:30:00",
        isAllDay: false,
        alarmMinutesBefore: [120, 30],
      },
    ],
    todos: [
      {
        id: "fuku-hotel-hakata",
        summary: {
          en: "Book Hakata/Tenjin hotel",
          "zh-CN": "预订博多/天神酒店",
        },
        description: {
          en: "Near subway for airport run; confirm breakfast on Jan 1 if needed.",
          "zh-CN": "靠近地铁方便去机场；确认 1 月 1 日是否供早餐。",
        },
        dueLocal: "2026-12-05T10:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [720],
      },
      {
        id: "fuku-yufuin-optional",
        summary: {
          en: "Reserve onsen ryokan (optional)",
          "zh-CN": "预约温泉旅馆（可选）",
        },
        description: {
          en: "If extending to Yufuin/Beppu overnight, secure kaiseki dinner slot.",
          "zh-CN": "若改由布院/别府过夜，预订怀石晚餐时段。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [1440],
      },
      {
        id: "fuku-jr-seats",
        summary: {
          en: "Reserve JR seats to Beppu/Hiroshima",
          "zh-CN": "预约往别府/广岛 JR 指定席",
        },
        description: {
          en: "Especially Dec 30 outbound and Jan 3–4 eastbound shinkansen.",
          "zh-CN": "尤其 12 月 30 日出发与 1 月 3–4 日东行新干线。",
        },
        dueLocal: "2026-12-20T12:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [180],
      },
    ],
  },
  relatedSlugs: ["kagoshima-yakushima", "hiroshima"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
