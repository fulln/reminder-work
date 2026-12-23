import type { CityGuidePhotos } from "./types";

/**
 * Self-hosted, optimized WebP photography for each city guide.
 * Sources: Wikimedia Commons (free licenses). Attribution lives on each asset.
 */
export const cityPhotosBySlug = {
  tokyo: {
    cover: {
      src: "/images/blog/tokyo/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Tokyo Skytree rising above the Sumida River skyline",
        "zh-CN": "东京晴空塔耸立于隅田川天际线之上",
      },
      credit: {
        photographer: "Kakidai",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3ATokyo_Sky_Tree_2012.JPG",
      },
    },
    hero: {
      src: "/images/blog/tokyo/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Tokyo Skytree rising above the Sumida River skyline",
        "zh-CN": "东京晴空塔耸立于隅田川天际线之上",
      },
      credit: {
        photographer: "Kakidai",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3ATokyo_Sky_Tree_2012.JPG",
      },
    },
    scenic: {
      src: "/images/blog/tokyo/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Senso-ji temple buildings in Asakusa, Tokyo",
        "zh-CN": "东京浅草寺殿堂建筑",
      },
      credit: {
        photographer: "Guilhem Vellut from Annecy, France",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File%3ASenso-ji_Temple_%40_Asakusa_(13824839284).jpg",
      },
    },
  },
  osaka: {
    cover: {
      src: "/images/blog/osaka/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Osaka Castle keep framed by autumn trees and moat",
        "zh-CN": "秋色树木与护城河环绕的大阪城天守阁",
      },
      credit: {
        photographer: "663highland",
        license: "CC BY 2.5",
        url: "https://commons.wikimedia.org/wiki/File%3AOsaka_Castle_01bs3200.jpg",
      },
    },
    hero: {
      src: "/images/blog/osaka/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Osaka Castle keep framed by autumn trees and moat",
        "zh-CN": "秋色树木与护城河环绕的大阪城天守阁",
      },
      credit: {
        photographer: "663highland",
        license: "CC BY 2.5",
        url: "https://commons.wikimedia.org/wiki/File%3AOsaka_Castle_01bs3200.jpg",
      },
    },
    scenic: {
      src: "/images/blog/osaka/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Umeda Sky Building twin towers in Osaka",
        "zh-CN": "大阪梅田空中庭园展望台双子塔",
      },
      credit: {
        photographer: "Eriyasu",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3AUmeda_Sky_Building.jpg",
      },
    },
  },
  kyoto: {
    cover: {
      src: "/images/blog/kyoto/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Kiyomizu-dera wooden stage overlooking Kyoto hills in autumn",
        "zh-CN": "清水寺木造舞台俯瞰京都秋色山峦",
      },
      credit: {
        photographer: "Martin Falbisoner",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AKiyomizu-dera%2C_Kyoto%2C_November_2016_-01.jpg",
      },
    },
    hero: {
      src: "/images/blog/kyoto/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Kiyomizu-dera wooden stage overlooking Kyoto hills in autumn",
        "zh-CN": "清水寺木造舞台俯瞰京都秋色山峦",
      },
      credit: {
        photographer: "Martin Falbisoner",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AKiyomizu-dera%2C_Kyoto%2C_November_2016_-01.jpg",
      },
    },
    scenic: {
      src: "/images/blog/kyoto/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Vermilion torii path at Fushimi Inari, Kyoto",
        "zh-CN": "京都伏见稻荷朱红鸟居小径",
      },
      credit: {
        photographer: "Fg2 at English Wikipedia",
        license: "Public domain",
        url: "https://commons.wikimedia.org/wiki/File%3AFushimiInari.jpg",
      },
    },
  },
  "naha-okinawa": {
    cover: {
      src: "/images/blog/naha-okinawa/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Shuri Castle Seiden glowing red under a bright Okinawa sky",
        "zh-CN": "冲绳那霸首里城正殿在晴空下呈朱红色",
      },
      credit: {
        photographer: "CEphoto, Uwe Aranas",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3ANaha_Okinawa_Japan_Shuri-Castle-02.jpg",
      },
    },
    hero: {
      src: "/images/blog/naha-okinawa/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Shuri Castle Seiden glowing red under a bright Okinawa sky",
        "zh-CN": "冲绳那霸首里城正殿在晴空下呈朱红色",
      },
      credit: {
        photographer: "CEphoto, Uwe Aranas",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3ANaha_Okinawa_Japan_Shuri-Castle-02.jpg",
      },
    },
    scenic: {
      src: "/images/blog/naha-okinawa/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Kokusai-dori shopping street in Naha, Okinawa",
        "zh-CN": "冲绳那霸国际通商店街",
      },
      credit: {
        photographer: "Kugel~commonswiki",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3ANaha_Kokusai_Street_202005_02.jpg",
      },
    },
  },
  fukuoka: {
    cover: {
      src: "/images/blog/fukuoka/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Fukuoka city skyline and Hakata Bay from Fukuoka Tower",
        "zh-CN": "从福冈塔眺望福冈市区与博多湾",
      },
      credit: {
        photographer: "そらみみ",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AFukuoka_City_from_Fukuoka_Tower.jpg",
      },
    },
    hero: {
      src: "/images/blog/fukuoka/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Fukuoka city skyline and Hakata Bay from Fukuoka Tower",
        "zh-CN": "从福冈塔眺望福冈市区与博多湾",
      },
      credit: {
        photographer: "そらみみ",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AFukuoka_City_from_Fukuoka_Tower.jpg",
      },
    },
    scenic: {
      src: "/images/blog/fukuoka/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Canal City Hakata riverside complex in Fukuoka",
        "zh-CN": "福冈博多运河城沿河建筑群",
      },
      credit: {
        photographer: "ltsc1980",
        license: "CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File%3ACanal_City_Hakata.jpg",
      },
    },
  },
  hiroshima: {
    cover: {
      src: "/images/blog/hiroshima/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Floating torii of Itsukushima Shrine on Miyajima near Hiroshima",
        "zh-CN": "广岛宫岛严岛神社的海上大鸟居",
      },
      credit: {
        photographer: "Dmitrij Rodionov (DR)",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AItsukushima-jinja_torii.jpg",
      },
    },
    hero: {
      src: "/images/blog/hiroshima/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Floating torii of Itsukushima Shrine on Miyajima near Hiroshima",
        "zh-CN": "广岛宫岛严岛神社的海上大鸟居",
      },
      credit: {
        photographer: "Dmitrij Rodionov (DR)",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AItsukushima-jinja_torii.jpg",
      },
    },
    scenic: {
      src: "/images/blog/hiroshima/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Atomic Bomb Dome at Hiroshima Peace Memorial",
        "zh-CN": "广岛和平纪念公园原爆圆顶",
      },
      credit: {
        photographer: "Hirotsugu Mori",
        license: "CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3AHiroshima_Peace_Memorial.jpg",
      },
    },
  },
  "kagoshima-yakushima": {
    cover: {
      src: "/images/blog/kagoshima-yakushima/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Sakurajima volcano across the bay from Kagoshima",
        "zh-CN": "鹿儿岛市区隔湾眺望樱岛火山",
      },
      credit: {
        photographer: "Immanuelle",
        license: "CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AView_of_Sakurajima_from_Kagoshima.jpg",
      },
    },
    hero: {
      src: "/images/blog/kagoshima-yakushima/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Sakurajima volcano across the bay from Kagoshima",
        "zh-CN": "鹿儿岛市区隔湾眺望樱岛火山",
      },
      credit: {
        photographer: "Immanuelle",
        license: "CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AView_of_Sakurajima_from_Kagoshima.jpg",
      },
    },
    scenic: {
      src: "/images/blog/kagoshima-yakushima/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Ancient Jomon Sugi cedar on Yakushima island",
        "zh-CN": "屋久岛绳文杉古树",
      },
      credit: {
        photographer: "JoshBerglund19 on Flickr",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File%3AJomon_Sugi.jpg",
      },
    },
  },
  "kanazawa-shirakawa-go": {
    cover: {
      src: "/images/blog/kanazawa-shirakawa-go/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Thatched gassho-zukuri village of Shirakawa-go in the mountains",
        "zh-CN": "白川乡山间合掌造茅草屋村落",
      },
      credit: {
        photographer: "Gilles Desjardins",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AShirakawa-go_01.jpg",
      },
    },
    hero: {
      src: "/images/blog/kanazawa-shirakawa-go/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Thatched gassho-zukuri village of Shirakawa-go in the mountains",
        "zh-CN": "白川乡山间合掌造茅草屋村落",
      },
      credit: {
        photographer: "Gilles Desjardins",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AShirakawa-go_01.jpg",
      },
    },
    scenic: {
      src: "/images/blog/kanazawa-shirakawa-go/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Kenroku-en garden landscape in Kanazawa",
        "zh-CN": "金泽兼六园庭园景色",
      },
      credit: {
        photographer: "Fg2",
        license: "Public domain",
        url: "https://commons.wikimedia.org/wiki/File%3AKenroku-en.jpg",
      },
    },
  },
  "kawaguchiko-fuji": {
    cover: {
      src: "/images/blog/kawaguchiko-fuji/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Mount Fuji rising beyond Lake Kawaguchi",
        "zh-CN": "河口湖对岸的富士山",
      },
      credit: {
        photographer: "Subramaniam K V",
        license: "CC BY 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3AMount_Fuji_from_Lake_Kawaguchi.jpg",
      },
    },
    hero: {
      src: "/images/blog/kawaguchiko-fuji/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Mount Fuji rising beyond Lake Kawaguchi",
        "zh-CN": "河口湖对岸的富士山",
      },
      credit: {
        photographer: "Subramaniam K V",
        license: "CC BY 3.0",
        url: "https://commons.wikimedia.org/wiki/File%3AMount_Fuji_from_Lake_Kawaguchi.jpg",
      },
    },
    scenic: {
      src: "/images/blog/kawaguchiko-fuji/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Chureito Pagoda with Mount Fuji in the distance",
        "zh-CN": "忠灵塔与远处的富士山",
      },
      credit: {
        photographer: "Manish Prabhune",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AChureito_Pagoda.jpg",
      },
    },
  },
  "sendai-yamagata": {
    cover: {
      src: "/images/blog/sendai-yamagata/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Sendai city rooftops and green hills under a clear sky",
        "zh-CN": "晴空下的仙台市区屋顶与山丘",
      },
      credit: {
        photographer: "Thipp7",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3ASendai_Japan.jpg",
      },
    },
    hero: {
      src: "/images/blog/sendai-yamagata/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Sendai city rooftops and green hills under a clear sky",
        "zh-CN": "晴空下的仙台市区屋顶与山丘",
      },
      credit: {
        photographer: "Thipp7",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3ASendai_Japan.jpg",
      },
    },
    scenic: {
      src: "/images/blog/sendai-yamagata/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Autumn colors around Okama crater lake on Mount Zao",
        "zh-CN": "藏王御釜火口湖周围的秋色",
      },
      credit: {
        photographer: "OKJaguar",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3AFall_colors_at_Okama_crater_lake%2C_Mt._Zao%2C_Tohoku_region%2C_Japan%2C.jpg",
      },
    },
  },
  hakodate: {
    cover: {
      src: "/images/blog/hakodate/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Night panorama of Hakodate harbor from Mount Hakodate",
        "zh-CN": "函馆山俯瞰港湾夜景全景",
      },
      credit: {
        photographer: "掬茶",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3ANight_scape_seen_from_Mount_Hakodate_Ropeway.jpg",
      },
    },
    hero: {
      src: "/images/blog/hakodate/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Night panorama of Hakodate harbor from Mount Hakodate",
        "zh-CN": "函馆山俯瞰港湾夜景全景",
      },
      credit: {
        photographer: "掬茶",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File%3ANight_scape_seen_from_Mount_Hakodate_Ropeway.jpg",
      },
    },
    scenic: {
      src: "/images/blog/hakodate/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Daytime harbor and hillside streets of Hakodate",
        "zh-CN": "函馆港湾与山坡街道日景",
      },
      credit: {
        photographer: "lumoplank",
        license: "CC0",
        url: "https://commons.wikimedia.org/wiki/File%3AHakodate_-_Hakodate922.jpg",
      },
    },
  },
  "sapporo-otaru": {
    cover: {
      src: "/images/blog/sapporo-otaru/cover.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Sapporo TV Tower above the central boulevard",
        "zh-CN": "札幌电视塔与中央大道",
      },
      credit: {
        photographer: "Yo Hibino from Lafayette IN, United States",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File%3ASapporo_TV_Tower.jpg",
      },
    },
    hero: {
      src: "/images/blog/sapporo-otaru/hero.webp",
      width: 1200,
      height: 675,
      alt: {
        en: "Sapporo TV Tower above the central boulevard",
        "zh-CN": "札幌电视塔与中央大道",
      },
      credit: {
        photographer: "Yo Hibino from Lafayette IN, United States",
        license: "CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File%3ASapporo_TV_Tower.jpg",
      },
    },
    scenic: {
      src: "/images/blog/sapporo-otaru/scenic.webp",
      width: 800,
      height: 500,
      alt: {
        en: "Historic stone warehouses along Otaru Canal",
        "zh-CN": "小樽运河沿岸的历史石造仓库",
      },
      credit: {
        photographer:
          "Hyougushi / Hideyuki KAMON from Takarazuka, Hyogo, JAPAN",
        license: "CC BY-SA 2.5",
        url: "https://commons.wikimedia.org/wiki/File%3AOtaru_Canal.jpg",
      },
    },
  },
} as const satisfies Record<string, CityGuidePhotos>;

export function photosForSlug(slug: string): CityGuidePhotos {
  if (!Object.hasOwn(cityPhotosBySlug, slug)) {
    throw new Error(`Missing blog photos for city slug "${slug}"`);
  }
  return cityPhotosBySlug[slug as keyof typeof cityPhotosBySlug];
}
