export type Category = "lakes" | "mountains" | "cultural" | "adventure" | "winter";

export interface Place {
  id: string;
  slug: string;
  name: { en: string; ru: string };
  description: { en: string; ru: string };
  category: Category;
  region: { en: string; ru: string };
  heroVideo: string;
  poster: string;
  photos: string[];
  bestSeason: { en: string; ru: string };
  duration: { en: string; ru: string };
  rating: number;
  coordinates: { lat: number; lng: number };
  tags: string[];
}

export interface Agency {
  id: string;
  slug: string;
  name: string;
  logo: string;
  description: { en: string; ru: string };
  rating: number;
  reviewCount: number;
  phone: string;
  email: string;
  whatsapp: string;
  verified: boolean;
}

export interface Tour {
  id: string;
  agencyId: string;
  placeId: string;
  title: { en: string; ru: string };
  description: { en: string; ru: string };
  price: number;
  currency: string;
  duration: { en: string; ru: string };
  included: { en: string[]; ru: string[] };
  maxGroupSize: number;
  availableDates: string[];
}

// ── Free stock videos (Pexels / Coverr) ──
const V = {
  hero: "https://videos.pexels.com/video-files/30588406/13070879_2560_1440_30fps.mp4",
  lake1: "https://videos.pexels.com/video-files/4328548/4328548-uhd_2560_1440_25fps.mp4",
  lake2: "https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4",
  mountains1: "https://videos.pexels.com/video-files/2491284/2491284-hd_1920_1080_24fps.mp4",
  mountains2: "https://videos.pexels.com/video-files/1448735/1448735-hd_1920_1080_24fps.mp4",
  mountains3: "https://videos.pexels.com/video-files/857032/857032-hd_1920_1080_25fps.mp4",
  canyon: "https://videos.pexels.com/video-files/4782040/4782040-uhd_2560_1440_25fps.mp4",
  forest: "https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4",
  winter: "https://videos.pexels.com/video-files/856798/856798-hd_1920_1080_25fps.mp4",
  culture: "https://videos.pexels.com/video-files/5095498/5095498-uhd_2560_1440_24fps.mp4",
  horse: "https://videos.pexels.com/video-files/4328548/4328548-uhd_2560_1440_25fps.mp4",
};

// ── Free stock images (Unsplash) ──
const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format`;

export const places: Place[] = [
  {
    id: "1",
    slug: "issyk-kul",
    name: { en: "Issyk-Kul Lake", ru: "Озеро Иссык-Куль" },
    description: {
      en: "The world's second-largest alpine lake, surrounded by the snow-capped peaks of the Tien Shan mountains. Crystal-clear waters never freeze, even in winter.",
      ru: "Второе по величине горное озеро в мире, окружённое заснеженными вершинами Тянь-Шаня. Кристально чистые воды не замерзают даже зимой.",
    },
    category: "lakes",
    region: { en: "Issyk-Kul Region", ru: "Иссык-Кульская область" },
    heroVideo: V.lake1,
    poster: img("photo-1596466600668-76676795f1b1"),
    photos: [
      img("photo-1596466600668-76676795f1b1"),
      img("photo-1506905925346-21bda4d32df4"),
      img("photo-1464822759023-fed622ff2c3b"),
    ],
    bestSeason: { en: "June — September", ru: "Июнь — Сентябрь" },
    duration: { en: "2-5 days", ru: "2-5 дней" },
    rating: 4.9,
    coordinates: { lat: 42.45, lng: 77.25 },
    tags: ["lake", "beach", "swimming", "mountains"],
  },
  {
    id: "2",
    slug: "son-kul",
    name: { en: "Son-Kul Lake", ru: "Озеро Сон-Куль" },
    description: {
      en: "A pristine alpine lake at 3,016m altitude. Summer yurt camps dot the shores where nomadic herders graze their livestock on lush green pastures.",
      ru: "Нетронутое высокогорное озеро на высоте 3016 м. Летом берега усеяны юрточными лагерями, где кочевники пасут свой скот на зелёных пастбищах.",
    },
    category: "lakes",
    region: { en: "Naryn Region", ru: "Нарынская область" },
    heroVideo: V.lake2,
    poster: img("photo-1506905925346-21bda4d32df4"),
    photos: [
      img("photo-1506905925346-21bda4d32df4"),
      img("photo-1464822759023-fed622ff2c3b"),
    ],
    bestSeason: { en: "June — August", ru: "Июнь — Август" },
    duration: { en: "2-3 days", ru: "2-3 дня" },
    rating: 4.8,
    coordinates: { lat: 41.78, lng: 75.15 },
    tags: ["lake", "yurt", "nomadic", "horse riding"],
  },
  {
    id: "3",
    slug: "ala-archa",
    name: { en: "Ala-Archa National Park", ru: "Национальный парк Ала-Арча" },
    description: {
      en: "A spectacular alpine park just 40km from Bishkek. Towering peaks, glaciers, wild rivers, and diverse hiking trails for all skill levels.",
      ru: "Впечатляющий альпийский парк всего в 40 км от Бишкека. Высокие пики, ледники, бурные реки и разнообразные пешие маршруты для любого уровня.",
    },
    category: "mountains",
    region: { en: "Chuy Region", ru: "Чуйская область" },
    heroVideo: V.mountains1,
    poster: img("photo-1464822759023-fed622ff2c3b"),
    photos: [
      img("photo-1464822759023-fed622ff2c3b"),
      img("photo-1506905925346-21bda4d32df4"),
    ],
    bestSeason: { en: "May — October", ru: "Май — Октябрь" },
    duration: { en: "1-2 days", ru: "1-2 дня" },
    rating: 4.7,
    coordinates: { lat: 42.55, lng: 74.48 },
    tags: ["hiking", "glacier", "mountains", "trekking"],
  },
  {
    id: "4",
    slug: "fairy-tale-canyon",
    name: { en: "Fairy Tale Canyon", ru: "Каньон Сказка" },
    description: {
      en: "Surreal rock formations shaped by millions of years of wind erosion. The red and orange sandstone creates an otherworldly landscape on the southern shore of Issyk-Kul.",
      ru: "Сюрреалистические скальные образования, созданные ветровой эрозией за миллионы лет. Красный и оранжевый песчаник создаёт неземной пейзаж на южном берегу Иссык-Куля.",
    },
    category: "adventure",
    region: { en: "Issyk-Kul Region", ru: "Иссык-Кульская область" },
    heroVideo: V.canyon,
    poster: img("photo-1509316785289-025f5b846b35"),
    photos: [
      img("photo-1509316785289-025f5b846b35"),
      img("photo-1506905925346-21bda4d32df4"),
    ],
    bestSeason: { en: "April — October", ru: "Апрель — Октябрь" },
    duration: { en: "Half day", ru: "Полдня" },
    rating: 4.6,
    coordinates: { lat: 42.33, lng: 77.28 },
    tags: ["canyon", "photography", "geological"],
  },
  {
    id: "5",
    slug: "jeti-oguz",
    name: { en: "Jeti-Oguz (Seven Bulls)", ru: "Джети-Огуз (Семь Быков)" },
    description: {
      en: "Iconic red sandstone formations resembling seven bulls. A valley of flower-filled meadows, hot springs, and dramatic mountain scenery.",
      ru: "Знаменитые красные скальные образования, напоминающие семь быков. Долина цветущих лугов, горячих источников и захватывающих горных пейзажей.",
    },
    category: "mountains",
    region: { en: "Issyk-Kul Region", ru: "Иссык-Кульская область" },
    heroVideo: V.mountains2,
    poster: img("photo-1454496522488-7a8e488e8606"),
    photos: [
      img("photo-1454496522488-7a8e488e8606"),
      img("photo-1464822759023-fed622ff2c3b"),
    ],
    bestSeason: { en: "May — September", ru: "Май — Сентябрь" },
    duration: { en: "1-2 days", ru: "1-2 дня" },
    rating: 4.7,
    coordinates: { lat: 42.33, lng: 78.23 },
    tags: ["rocks", "hot springs", "hiking", "photography"],
  },
  {
    id: "6",
    slug: "burana-tower",
    name: { en: "Burana Tower", ru: "Башня Бурана" },
    description: {
      en: "An ancient 11th-century minaret and archaeological site on the Silk Road. Climb the tower for panoramic views and explore the open-air museum of balbals (stone figures).",
      ru: "Древний минарет XI века и археологический памятник на Шёлковом пути. Поднимитесь на башню ради панорамного вида и исследуйте музей балбалов под открытым небом.",
    },
    category: "cultural",
    region: { en: "Chuy Region", ru: "Чуйская область" },
    heroVideo: V.culture,
    poster: img("photo-1539650116574-8efeb43e2750"),
    photos: [
      img("photo-1539650116574-8efeb43e2750"),
    ],
    bestSeason: { en: "Year-round", ru: "Круглый год" },
    duration: { en: "Half day", ru: "Полдня" },
    rating: 4.3,
    coordinates: { lat: 42.75, lng: 75.05 },
    tags: ["history", "silk road", "architecture", "museum"],
  },
  {
    id: "7",
    slug: "arslanbob",
    name: { en: "Arslanbob", ru: "Арсланбоб" },
    description: {
      en: "The world's largest natural walnut forest. A sacred place with stunning waterfalls, community-based tourism, and warm Uzbek hospitality in a mountain village.",
      ru: "Крупнейший в мире природный ореховый лес. Священное место с потрясающими водопадами, общинным туризмом и тёплым узбекским гостеприимством в горном селе.",
    },
    category: "adventure",
    region: { en: "Jalal-Abad Region", ru: "Жалал-Абадская область" },
    heroVideo: V.forest,
    poster: img("photo-1448375240586-882707db888b"),
    photos: [
      img("photo-1448375240586-882707db888b"),
      img("photo-1464822759023-fed622ff2c3b"),
    ],
    bestSeason: { en: "May — October", ru: "Май — Октябрь" },
    duration: { en: "2-3 days", ru: "2-3 дня" },
    rating: 4.6,
    coordinates: { lat: 41.33, lng: 72.94 },
    tags: ["forest", "waterfall", "community", "trekking"],
  },
  {
    id: "8",
    slug: "ala-kul",
    name: { en: "Ala-Kul Lake", ru: "Озеро Ала-Куль" },
    description: {
      en: "A turquoise glacial lake at 3,532m altitude, one of the most rewarding treks in Central Asia. The challenging 2-day hike rewards with breathtaking panoramas.",
      ru: "Бирюзовое ледниковое озеро на высоте 3532 м — один из самых впечатляющих треков в Центральной Азии. Сложный двухдневный поход вознаграждает потрясающими панорамами.",
    },
    category: "lakes",
    region: { en: "Issyk-Kul Region", ru: "Иссык-Кульская область" },
    heroVideo: V.mountains3,
    poster: img("photo-1501785888041-af3ef285b470"),
    photos: [
      img("photo-1501785888041-af3ef285b470"),
      img("photo-1506905925346-21bda4d32df4"),
    ],
    bestSeason: { en: "July — September", ru: "Июль — Сентябрь" },
    duration: { en: "2-3 days", ru: "2-3 дня" },
    rating: 4.9,
    coordinates: { lat: 42.38, lng: 78.56 },
    tags: ["trekking", "glacier", "lake", "alpine"],
  },
  {
    id: "9",
    slug: "sulaiman-too",
    name: { en: "Sulaiman-Too Sacred Mountain", ru: "Священная гора Сулайман-Тоо" },
    description: {
      en: "A UNESCO World Heritage Site in the city of Osh, one of the oldest pilgrimage destinations in Central Asia with 1,500+ years of worship.",
      ru: "Объект Всемирного наследия ЮНЕСКО в городе Ош — одно из древнейших мест паломничества в Центральной Азии с историей поклонения более 1500 лет.",
    },
    category: "cultural",
    region: { en: "Osh Region", ru: "Ошская область" },
    heroVideo: V.culture,
    poster: img("photo-1551632811-561732d1e306"),
    photos: [
      img("photo-1551632811-561732d1e306"),
    ],
    bestSeason: { en: "Year-round", ru: "Круглый год" },
    duration: { en: "Half day", ru: "Полдня" },
    rating: 4.4,
    coordinates: { lat: 40.53, lng: 72.8 },
    tags: ["unesco", "sacred", "history", "pilgrimage"],
  },
  {
    id: "10",
    slug: "tash-rabat",
    name: { en: "Tash Rabat", ru: "Таш-Рабат" },
    description: {
      en: "A 15th-century stone caravanserai on the ancient Silk Road at 3,200m. One of the best-preserved medieval buildings in Central Asia, set in a remote mountain valley.",
      ru: "Каменный караван-сарай XV века на древнем Шёлковом пути на высоте 3200 м. Одно из наиболее сохранившихся средневековых зданий в Центральной Азии.",
    },
    category: "cultural",
    region: { en: "Naryn Region", ru: "Нарынская область" },
    heroVideo: V.mountains1,
    poster: img("photo-1470071459604-3b5ec3a7fe05"),
    photos: [
      img("photo-1470071459604-3b5ec3a7fe05"),
    ],
    bestSeason: { en: "June — September", ru: "Июнь — Сентябрь" },
    duration: { en: "1-2 days", ru: "1-2 дня" },
    rating: 4.5,
    coordinates: { lat: 40.83, lng: 75.55 },
    tags: ["silk road", "history", "caravanserai", "remote"],
  },
  {
    id: "11",
    slug: "karakol-ski",
    name: { en: "Karakol Ski Resort", ru: "Горнолыжка Каракол" },
    description: {
      en: "Affordable skiing with stunning views of the Tien Shan. Uncrowded slopes, powder snow, and a fraction of the cost of European resorts.",
      ru: "Доступное катание с потрясающими видами на Тянь-Шань. Немноголюдные склоны, пушистый снег и цены в разы ниже европейских курортов.",
    },
    category: "winter",
    region: { en: "Issyk-Kul Region", ru: "Иссык-Кульская область" },
    heroVideo: V.winter,
    poster: img("photo-1551524559-8af4e6624178"),
    photos: [
      img("photo-1551524559-8af4e6624178"),
      img("photo-1506905925346-21bda4d32df4"),
    ],
    bestSeason: { en: "December — March", ru: "Декабрь — Март" },
    duration: { en: "2-5 days", ru: "2-5 дней" },
    rating: 4.5,
    coordinates: { lat: 42.45, lng: 78.39 },
    tags: ["skiing", "snowboard", "winter", "mountains"],
  },
  {
    id: "12",
    slug: "chon-kemin",
    name: { en: "Chon-Kemin Valley", ru: "Долина Чон-Кемин" },
    description: {
      en: "A pristine valley between two mountain ranges, perfect for horse trekking, hiking, and experiencing traditional Kyrgyz village life.",
      ru: "Нетронутая долина между двумя горными хребтами — идеальна для конных прогулок, пеших походов и знакомства с традиционной кыргызской деревенской жизнью.",
    },
    category: "adventure",
    region: { en: "Chuy Region", ru: "Чуйская область" },
    heroVideo: V.horse,
    poster: img("photo-1476514525535-07fb3b4ae5f1"),
    photos: [
      img("photo-1476514525535-07fb3b4ae5f1"),
    ],
    bestSeason: { en: "May — October", ru: "Май — Октябрь" },
    duration: { en: "2-4 days", ru: "2-4 дня" },
    rating: 4.6,
    coordinates: { lat: 42.78, lng: 75.65 },
    tags: ["horse riding", "valley", "village", "trekking"],
  },
];

export const agencies: Agency[] = [
  {
    id: "a1",
    slug: "nomad-trails",
    name: "Nomad Trails",
    logo: "NT",
    description: {
      en: "Premier adventure travel company specializing in horse treks, yurt stays, and cultural immersion experiences across Kyrgyzstan.",
      ru: "Ведущая компания приключенческого туризма, специализирующаяся на конных треках, проживании в юртах и культурном погружении по всему Кыргызстану.",
    },
    rating: 4.8,
    reviewCount: 342,
    phone: "+996 555 123 456",
    email: "info@nomadtrails.kg",
    whatsapp: "996555123456",
    verified: true,
  },
  {
    id: "a2",
    slug: "silk-road-adventures",
    name: "Silk Road Adventures",
    logo: "SR",
    description: {
      en: "Experienced guides and custom itineraries for trekking, mountaineering, and cultural tours along the ancient Silk Road.",
      ru: "Опытные гиды и индивидуальные маршруты для треккинга, альпинизма и культурных туров по древнему Шёлковому пути.",
    },
    rating: 4.7,
    reviewCount: 218,
    phone: "+996 700 987 654",
    email: "hello@silkroadadventures.kg",
    whatsapp: "996700987654",
    verified: true,
  },
  {
    id: "a3",
    slug: "kyrgyz-peaks",
    name: "Kyrgyz Peaks",
    logo: "KP",
    description: {
      en: "Mountain specialists offering guided climbs, ski touring, and high-altitude trekking in the Tien Shan and Pamir-Alay ranges.",
      ru: "Специалисты по горам: восхождения с гидом, ски-тур и высокогорный треккинг в хребтах Тянь-Шаня и Памиро-Алая.",
    },
    rating: 4.9,
    reviewCount: 156,
    phone: "+996 770 555 333",
    email: "climb@kyrgyzpeaks.kg",
    whatsapp: "996770555333",
    verified: true,
  },
  {
    id: "a4",
    slug: "tengri-travel",
    name: "Tengri Travel",
    logo: "TT",
    description: {
      en: "Budget-friendly group tours and transfers to the most popular destinations in Kyrgyzstan. Great for solo travelers.",
      ru: "Бюджетные групповые туры и трансферы по самым популярным направлениям Кыргызстана. Отлично подходит для соло-путешественников.",
    },
    rating: 4.5,
    reviewCount: 489,
    phone: "+996 550 111 222",
    email: "book@tengritravel.kg",
    whatsapp: "996550111222",
    verified: true,
  },
  {
    id: "a5",
    slug: "eagle-tours",
    name: "Eagle Tours",
    logo: "ET",
    description: {
      en: "Luxury and premium tours with top-notch accommodation, private guides, and exclusive experiences including eagle hunting demonstrations.",
      ru: "Премиум-туры с первоклассным размещением, персональными гидами и эксклюзивными впечатлениями, включая демонстрацию охоты с беркутами.",
    },
    rating: 4.6,
    reviewCount: 97,
    phone: "+996 777 888 999",
    email: "vip@eagletours.kg",
    whatsapp: "996777888999",
    verified: true,
  },
];

export const tours: Tour[] = [
  {
    id: "t1", agencyId: "a1", placeId: "1",
    title: { en: "Issyk-Kul Beach & Culture Tour", ru: "Тур по Иссык-Кулю: Пляж и Культура" },
    description: {
      en: "A 3-day tour exploring the northern and southern shores of Issyk-Kul with beach time, cultural visits, and mountain views.",
      ru: "3-дневный тур по северному и южному берегам Иссык-Куля с отдыхом на пляже, культурными визитами и горными видами.",
    },
    price: 250, currency: "USD", duration: { en: "3 days", ru: "3 дня" },
    included: {
      en: ["Transport", "Accommodation", "Meals", "Guide", "Entrance fees"],
      ru: ["Транспорт", "Проживание", "Питание", "Гид", "Входные билеты"],
    },
    maxGroupSize: 12, availableDates: ["2026-06-15", "2026-07-01", "2026-07-15", "2026-08-01"],
  },
  {
    id: "t2", agencyId: "a2", placeId: "1",
    title: { en: "Issyk-Kul Explorer Premium", ru: "Иссык-Куль Эксплорер Премиум" },
    description: {
      en: "5-day luxury circuit around the entire lake with stays in boutique hotels and exclusive cultural experiences.",
      ru: "5-дневный люкс-тур вокруг всего озера с проживанием в бутик-отелях и эксклюзивными культурными впечатлениями.",
    },
    price: 580, currency: "USD", duration: { en: "5 days", ru: "5 дней" },
    included: {
      en: ["Private transport", "4* Hotels", "Full board", "Private guide", "All activities"],
      ru: ["Личный транспорт", "Отели 4*", "Полный пансион", "Персональный гид", "Все активности"],
    },
    maxGroupSize: 6, availableDates: ["2026-06-20", "2026-07-10", "2026-08-05"],
  },
  {
    id: "t3", agencyId: "a1", placeId: "2",
    title: { en: "Son-Kul Nomadic Experience", ru: "Кочевой опыт на Сон-Куле" },
    description: {
      en: "Live like a nomad for 2 days: yurt stays, horse riding, milking mares, and stargazing at 3,000m altitude.",
      ru: "Живите как кочевник 2 дня: ночёвка в юрте, конные прогулки, дойка кобыл и наблюдение за звёздами на высоте 3000 м.",
    },
    price: 180, currency: "USD", duration: { en: "2 days", ru: "2 дня" },
    included: {
      en: ["Transport", "Yurt stay", "Meals", "Horse riding", "Guide"],
      ru: ["Транспорт", "Юрта", "Питание", "Конная прогулка", "Гид"],
    },
    maxGroupSize: 10, availableDates: ["2026-06-10", "2026-06-25", "2026-07-10", "2026-07-25", "2026-08-10"],
  },
  {
    id: "t4", agencyId: "a3", placeId: "3",
    title: { en: "Ala-Archa Peak Trekking", ru: "Треккинг к пикам Ала-Арча" },
    description: {
      en: "A challenging day hike to the Ak-Sai glacier and waterfall with panoramic views of snow-capped peaks.",
      ru: "Сложный однодневный поход к леднику Ак-Сай и водопаду с панорамными видами на заснеженные вершины.",
    },
    price: 65, currency: "USD", duration: { en: "1 day", ru: "1 день" },
    included: {
      en: ["Transport from Bishkek", "Guide", "Lunch", "Park entrance"],
      ru: ["Транспорт из Бишкека", "Гид", "Обед", "Вход в парк"],
    },
    maxGroupSize: 15, availableDates: ["2026-05-15", "2026-06-01", "2026-06-15", "2026-07-01"],
  },
  {
    id: "t5", agencyId: "a4", placeId: "3",
    title: { en: "Ala-Archa Day Trip (Budget)", ru: "Однодневная поездка в Ала-Арча (Бюджет)" },
    description: {
      en: "Affordable group day trip from Bishkek with easy and moderate trail options. Perfect for beginners.",
      ru: "Доступная групповая поездка из Бишкека с лёгкими и средними маршрутами. Идеально для начинающих.",
    },
    price: 35, currency: "USD", duration: { en: "1 day", ru: "1 день" },
    included: {
      en: ["Shared transport", "Guide", "Park entrance"],
      ru: ["Групповой транспорт", "Гид", "Вход в парк"],
    },
    maxGroupSize: 20, availableDates: ["2026-05-10", "2026-05-20", "2026-06-05", "2026-06-20"],
  },
  {
    id: "t6", agencyId: "a2", placeId: "4",
    title: { en: "South Shore Wonders: Canyon + Jeti-Oguz", ru: "Чудеса южного берега: Каньон + Джети-Огуз" },
    description: {
      en: "Combine Fairy Tale Canyon and Jeti-Oguz in one epic day trip from Karakol or Tamga.",
      ru: "Объедините Каньон Сказка и Джети-Огуз в одной эпической однодневной поездке из Каракола или Тамги.",
    },
    price: 75, currency: "USD", duration: { en: "1 day", ru: "1 день" },
    included: {
      en: ["Transport", "Guide", "Lunch", "Entrance fees"],
      ru: ["Транспорт", "Гид", "Обед", "Входные билеты"],
    },
    maxGroupSize: 12, availableDates: ["2026-06-01", "2026-06-15", "2026-07-01", "2026-07-15"],
  },
  {
    id: "t7", agencyId: "a3", placeId: "5",
    title: { en: "Jeti-Oguz Valley Trek", ru: "Трек по долине Джети-Огуз" },
    description: {
      en: "2-day trek through the Jeti-Oguz valley with camping under the stars and visits to hot springs.",
      ru: "2-дневный трек по долине Джети-Огуз с ночёвкой под звёздами и посещением горячих источников.",
    },
    price: 140, currency: "USD", duration: { en: "2 days", ru: "2 дня" },
    included: {
      en: ["Transport", "Camping gear", "Meals", "Guide", "Hot springs"],
      ru: ["Транспорт", "Снаряжение", "Питание", "Гид", "Горячие источники"],
    },
    maxGroupSize: 8, availableDates: ["2026-06-10", "2026-07-05", "2026-07-20", "2026-08-10"],
  },
  {
    id: "t8", agencyId: "a5", placeId: "8",
    title: { en: "Ala-Kul Trek Premium", ru: "Трек Ала-Куль Премиум" },
    description: {
      en: "3-day guided trek to the stunning turquoise Ala-Kul Lake with premium camping equipment and a private chef.",
      ru: "3-дневный трек с гидом к бирюзовому озеру Ала-Куль с премиальным снаряжением и личным поваром.",
    },
    price: 350, currency: "USD", duration: { en: "3 days", ru: "3 дня" },
    included: {
      en: ["Transport", "Premium tents", "Private chef", "Guide", "Porter"],
      ru: ["Транспорт", "Премиум палатки", "Личный повар", "Гид", "Портер"],
    },
    maxGroupSize: 6, availableDates: ["2026-07-10", "2026-07-25", "2026-08-10", "2026-08-25"],
  },
  {
    id: "t9", agencyId: "a4", placeId: "7",
    title: { en: "Arslanbob Walnut Forest Homestay", ru: "Гостевой дом в ореховом лесу Арсланбоб" },
    description: {
      en: "3-day community-based tourism: stay with a local family, hike to waterfalls, explore the world's largest walnut forest.",
      ru: "3-дневный общинный туризм: проживание в местной семье, поход к водопадам, исследование крупнейшего в мире орехового леса.",
    },
    price: 120, currency: "USD", duration: { en: "3 days", ru: "3 дня" },
    included: {
      en: ["Homestay", "All meals", "Guide", "Waterfall hike", "Forest tour"],
      ru: ["Гостевой дом", "Все приёмы пищи", "Гид", "Поход к водопаду", "Тур по лесу"],
    },
    maxGroupSize: 8, availableDates: ["2026-06-01", "2026-06-20", "2026-07-10", "2026-08-01"],
  },
  {
    id: "t10", agencyId: "a1", placeId: "11",
    title: { en: "Karakol Ski Week", ru: "Лыжная неделя в Караколе" },
    description: {
      en: "5-day ski package with accommodation in Karakol, ski passes, equipment rental, and optional backcountry day.",
      ru: "5-дневный лыжный пакет с проживанием в Караколе, ски-пассами, арендой снаряжения и опциональным днём фрирайда.",
    },
    price: 420, currency: "USD", duration: { en: "5 days", ru: "5 дней" },
    included: {
      en: ["Hotel", "Ski passes", "Equipment rental", "Transfers", "Breakfast"],
      ru: ["Отель", "Ски-пассы", "Аренда снаряжения", "Трансферы", "Завтрак"],
    },
    maxGroupSize: 10, availableDates: ["2026-12-20", "2027-01-10", "2027-02-01", "2027-02-15"],
  },
];

// ── Helpers ──

export const categories: { id: Category; label: { en: string; ru: string } }[] = [
  { id: "lakes", label: { en: "Lakes & Rivers", ru: "Озёра и реки" } },
  { id: "mountains", label: { en: "Mountains", ru: "Горы" } },
  { id: "cultural", label: { en: "Cultural Heritage", ru: "Культурное наследие" } },
  { id: "adventure", label: { en: "Adventure", ru: "Приключения" } },
  { id: "winter", label: { en: "Winter Sports", ru: "Зимний спорт" } },
];

export function getPlacesByCategory(category: Category): Place[] {
  return places.filter((p) => p.category === category);
}

export function getPlaceBySlug(slug: string): Place | undefined {
  return places.find((p) => p.slug === slug);
}

export function getToursByPlaceId(placeId: string): (Tour & { agency: Agency })[] {
  return tours
    .filter((t) => t.placeId === placeId)
    .map((t) => ({
      ...t,
      agency: agencies.find((a) => a.id === t.agencyId)!,
    }));
}

export function searchPlaces(query: string): Place[] {
  const q = query.toLowerCase();
  return places.filter(
    (p) =>
      p.name.en.toLowerCase().includes(q) ||
      p.name.ru.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      p.category.includes(q)
  );
}

export function getPopularPlaces(): Place[] {
  return [...places].sort((a, b) => b.rating - a.rating).slice(0, 6);
}

export const heroVideoUrl = V.hero;
