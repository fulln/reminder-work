import type { CityGuideDefinition } from "../types";

export const hakodateGuide = {
  slug: "hakodate",
  countryCode: "JP",
  regionId: "hokkaido",
  travelWindowId: "2027-new-year",
  prefecture: {
    en: "Hokkaido",
    "zh-CN": "北海道",
  },
  city: {
    en: "Hakodate",
    "zh-CN": "函馆",
  },
  displayOrder: 110,
  title: {
    en: "Hakodate New Year: famous night view, star fort, and morning market",
    "zh-CN": "函馆跨年：百万夜景、星形要塞与早市",
  },
  summary: {
    en: "Start your Hokkaido leg in Hakodate—a compact port city where Mount Hakodate’s night panorama, Goryokaku’s snow-dusted star moat, and donburi breakfasts at the Morning Market set a memorable northern tone for January.",
    "zh-CN":
      "北海道第一站选函馆这座港口小城：函馆山夜景、五棱郭雪中星形护城河、早市海鲜丼，为 1 月北上旅程定调。",
  },
  metaDescription: {
    en: "Hakodate winter New Year guide: ropeway night view tickets, Goryokaku Tower hours, Morning Market holiday stalls, and Hokkaido Shinkansen connections.",
    "zh-CN":
      "函馆冬季跨年：夜景缆车订票、五棱郭塔开放、早市年假摊位与北海道新干线衔接。",
  },
  highlights: [
    { en: "Mount Hakodate night view", "zh-CN": "函馆山夜景" },
    { en: "Goryokaku Star Fort", "zh-CN": "五棱郭星形要塞" },
    { en: "Hakodate Morning Market", "zh-CN": "函馆朝市" },
    { en: "Motomachi Western district", "zh-CN": "元町西洋街" },
    { en: "Kanemori Red Brick Warehouse", "zh-CN": "金森红砖仓库" },
  ],
  bestSeason: {
    en: "January snow softens the bay lights on Mount Hakodate; cold is dry but ropeway winds can stop service.",
    "zh-CN": "1 月雪衬海湾灯光，函馆山夜景更柔和；干燥严寒但大风会停缆车。",
  },
  bookingWindow: {
    en: "Ropeway does not always require advance booking, but holiday queues are long—buy combo tickets online when offered. Bay-area hotels for Dec 31 book 3+ months ahead.",
    "zh-CN":
      "缆车未必需预约，但年假排队很长，有套票宜网购。湾区 12/31 酒店建议提前 3 个月以上。",
  },
  tripDuration: {
    en: "2 days in Hakodate before continuing to Sapporo",
    "zh-CN": "函馆停留 2 天后转札幌",
  },
  sections: {
    newYearTips: {
      heading: {
        en: "Hakodate holidays",
        "zh-CN": "函馆年假",
      },
      body: {
        en: "Morning Market stalls open with reduced hours January 1–2; Goryokaku Park is open for snow walks while tower interiors may have shortened days. Motomachi churches hold quiet New Year services.",
        "zh-CN":
          "朝市 1/1–1/2 缩短营业；五棱郭公园可雪地散步，塔楼内部可能缩短开放。元町教堂举行新年礼拜。",
      },
      bullets: [
        {
          en: "Mount Hakodate ropeway runs late for night view—return buses and taxis queue heavily after 20:00 on clear weekends.",
          "zh-CN":
            "函馆山缆车夜景延长时间，晴朗周末 20:00 后下山巴士与出租大排长龙。",
        },
        {
          en: "Foot warming stations at the summit are small; wear full winter kit before going up.",
          "zh-CN": "山顶室内取暖空间有限，上山前穿好御寒装备。",
        },
        {
          en: "JR Hakodate connects to Hokkaido Shinkansen at Shin-Hakodate-Hokuto for Sapporo-bound trains.",
          "zh-CN": "JR 函馆线在新函馆北斗接续北海道新干线往札幌。",
        },
      ],
    },
    bookingReminders: {
      heading: {
        en: "Views & seafood",
        "zh-CN": "景观与海鲜",
      },
      body: {
        en: "Bay-view hotels sell out for December 31 fireworks-less but still busy nights. Reserve popular sushi counters inside Morning Market for crab season crowds.",
        "zh-CN": "湾景酒店 12/31 依然抢手。朝市内人气寿司柜台螃蟹季宜预约。",
      },
      bullets: [
        {
          en: "Book ropeway + bus return bundle if traveling with elders or kids in snow.",
          "zh-CN": "携老人小孩雪地出行可购缆车+巴士往返套组。",
        },
        {
          en: "Shin-Hakodate-Hokuto to Sapporo Hokuto limited express seats fill on January 2—reserve early.",
          "zh-CN": "1/2 新函馆北斗→札幌特急座位紧，尽早指定席。",
        },
        {
          en: "Confirm whether your hotel has natural hot spring or just heated bath—winter soaks matter.",
          "zh-CN": "确认旅馆是天然温泉或仅加热大浴，冬季泡汤体验差很多。",
        },
      ],
    },
    itineraryTips: {
      heading: {
        en: "Compact layout",
        "zh-CN": "城市紧凑",
      },
      body: {
        en: "Tram line connects Morning Market, Motomachi slopes, and Kanemori warehouse. Goryokaku is a short bus or taxi from Hakodate Station.",
        "zh-CN":
          "市电串联朝市、元町坡道与金森仓库。五棱郭从函馆站巴士或打车很快。",
      },
      bullets: [
        {
          en: "Climb Motomachi hill via Hachiman-zaka slope photo spot before ropeway night run.",
          "zh-CN": "夜景缆车前可先走八幡坂经典坡道取景。",
        },
        {
          en: "Goryokaku from above (tower or observation) beats ground walking in deep snow.",
          "zh-CN": "积雪深时五棱郭宜登塔俯瞰，省力也更完整。",
        },
        {
          en: "Try ikura and crab donburi early—best seafood sells out by late morning.",
          "zh-CN": "鲑鱼籽、螃蟹丼宜一早吃，好货上午就售罄。",
        },
      ],
    },
    pitfalls: {
      heading: {
        en: "Avoid frustration",
        "zh-CN": "少踩坑",
      },
      body: {
        en: "Mount Hakodate closes ropeway in strong wind without much warning. Taxi supply is finite when three cruise ships and ropeway crowds overlap.",
        "zh-CN":
          "函馆山大风常突然停缆，预警有限。邮轮与夜景人潮叠加时出租车很少。",
      },
      bullets: [
        {
          en: "Do not walk the ropeway road in blizzard conditions—official closure applies to pedestrians too.",
          "zh-CN": "暴雪勿走缆车道步行上山，封路对行人同样有效。",
        },
        {
          en: "Tram day pass is cheap but holiday headways are longer; Google Maps times can slip.",
          "zh-CN": "市电一日券划算，但年假班次稀疏，导航时间易偏差。",
        },
        {
          en: "Souvenir squid shio karaage lines freeze in open air—eat hot, buy vacuum-packed to go.",
          "zh-CN": "现炸鱿鱼须宜趁热吃，外带选真空包装。",
        },
      ],
    },
  },
  days: [
    {
      date: "2027-01-01",
      title: {
        en: "Morning Market & Motomachi",
        "zh-CN": "朝市与元町",
      },
      summary: {
        en: "Seafood breakfast, red brick warehouses, church slopes, prep for night view.",
        "zh-CN": "海鲜早餐、红砖仓库、教堂坡道，为夜景养精蓄锐。",
      },
      stops: [
        { en: "Hakodate Morning Market", "zh-CN": "函馆朝市" },
        { en: "Kanemori Red Brick Warehouse", "zh-CN": "金森红砖仓库" },
        { en: "Motomachi / Hachiman-zaka", "zh-CN": "元町·八幡坂" },
      ],
    },
    {
      date: "2027-01-02",
      title: {
        en: "Goryokaku & night panorama",
        "zh-CN": "五棱郭与夜景",
      },
      summary: {
        en: "Star fort and museum morning, rest afternoon, Mount Hakodate ropeway after dusk.",
        "zh-CN": "上午星形城郭与塔，下午休息，黄昏后函馆山缆车。",
      },
      stops: [
        { en: "Goryokaku Park & Tower", "zh-CN": "五棱郭公园与塔" },
        {
          en: "Hakodate City Museum (optional)",
          "zh-CN": "函馆市立博物馆（可选）",
        },
        { en: "Mount Hakodate ropeway night view", "zh-CN": "函馆山夜景缆车" },
      ],
    },
    {
      date: "2027-01-03",
      title: {
        en: "Onward to Sapporo",
        "zh-CN": "北上札幌",
      },
      summary: {
        en: "Late checkout, tram to station, Hokkaido Shinkansen or limited express toward Sapporo corridor.",
        "zh-CN": "晚退房，市电至车站，乘北海道新干线或特急往札幌方向。",
      },
      stops: [
        { en: "Last Morning Market bite", "zh-CN": "朝市最后一顿" },
        { en: "Shin-Hakodate-Hokuto Station", "zh-CN": "新函馆北斗站" },
        { en: "Train to Sapporo area", "zh-CN": "列车往札幌方向" },
      ],
    },
  ],
  calendar: {
    timeZone: "Asia/Tokyo",
    anchorDate: "2027-01-01",
    events: [
      {
        id: "hkd-morning-market",
        summary: {
          en: "Hakodate Morning Market breakfast",
          "zh-CN": "函馆朝市早餐",
        },
        description: {
          en: "Arrive before 9:00 for widest seafood choice; many stalls close early January 1.",
          "zh-CN": "9:00 前到海鲜选择最多；1/1 不少摊位早收。",
        },
        location: {
          en: "Hakodate Morning Market",
          "zh-CN": "函馆朝市",
        },
        startLocal: "2027-01-01T07:30:00",
        endLocal: "2027-01-01T09:30:00",
        isAllDay: false,
        alarmMinutesBefore: [30],
      },
      {
        id: "hkd-motomachi",
        summary: {
          en: "Motomachi afternoon stroll",
          "zh-CN": "元町下午散步",
        },
        description: {
          en: "Walk brick church district; watch for icy cobblestones on slopes.",
          "zh-CN": "逛教堂红砖区，坡道鹅卵石结冰慢行。",
        },
        location: {
          en: "Motomachi area",
          "zh-CN": "元町一带",
        },
        startLocal: "2027-01-01T14:00:00",
        endLocal: "2027-01-01T16:30:00",
        isAllDay: false,
        alarmMinutesBefore: [20],
      },
      {
        id: "hkd-goryokaku",
        summary: {
          en: "Goryokaku Tower visit",
          "zh-CN": "五棱郭塔参观",
        },
        description: {
          en: "See star moat from observation floor; park paths snowy but walkable with boots.",
          "zh-CN": "展望台看星形护城河；园内积雪穿靴可步行。",
        },
        location: {
          en: "Goryokaku Tower",
          "zh-CN": "五棱郭塔",
        },
        startLocal: "2027-01-02T10:00:00",
        endLocal: "2027-01-02T12:00:00",
        isAllDay: false,
        alarmMinutesBefore: [45],
      },
      {
        id: "hkd-night-view",
        summary: {
          en: "Mount Hakodate night view ropeway",
          "zh-CN": "函馆山夜景缆车",
        },
        description: {
          en: "Check wind closure status after 16:00; queue 45+ minutes on holiday weekends.",
          "zh-CN": "16:00 后查是否因风停驶；假日晚排队常超 45 分钟。",
        },
        location: {
          en: "Mount Hakodate Ropeway",
          "zh-CN": "函馆山缆车",
        },
        startLocal: "2027-01-02T17:30:00",
        endLocal: "2027-01-02T20:00:00",
        isAllDay: false,
        alarmMinutesBefore: [90, 20],
      },
    ],
    todos: [
      {
        id: "hkd-bay-hotel",
        summary: {
          en: "Book bay-view Hakodate hotel",
          "zh-CN": "预订函馆湾景酒店",
        },
        description: {
          en: "Dec 31–Jan 2 near tram and ropeway bus stop simplifies night view return.",
          "zh-CN": "12/31–1/2 住市电与夜景巴士站附近，下山更方便。",
        },
        dueLocal: "2026-09-15T09:00:00",
        isAllDay: false,
        priority: 1,
        alarmMinutesBefore: [2880],
      },
      {
        id: "hkd-shinkansen",
        summary: {
          en: "Reserve Shin-Hakodate ↔ Sapporo train",
          "zh-CN": "预约新函馆↔札幌列车",
        },
        description: {
          en: "Pick Jan 3 departure with seat for luggage space if heading north.",
          "zh-CN": "若继续北上，1/3 出发选大件行李友好车厢。",
        },
        dueLocal: "2026-12-01T09:00:00",
        isAllDay: false,
        priority: 5,
        alarmMinutesBefore: [720],
      },
      {
        id: "hkd-ropeway-bundle",
        summary: {
          en: "Buy ropeway ticket bundle (if available)",
          "zh-CN": "购买缆车联票（若有）",
        },
        description: {
          en: "Online combo for ropeway + night bus can skip one ticket line.",
          "zh-CN": "网购缆车+夜间巴士联票可少排一次队。",
        },
        dueLocal: "2026-12-20T10:00:00",
        isAllDay: false,
        priority: 9,
        alarmMinutesBefore: [240],
      },
    ],
  },
  relatedSlugs: ["sendai-yamagata", "sapporo-otaru"],
  publishedAt: "2026-03-22",
  updatedAt: "2026-12-22",
} as const satisfies CityGuideDefinition;
