export type BlockId = 'A' | 'B';
export type ApartmentTypeId = 'A' | 'B' | 'C' | 'D';

export interface NavItem {
  id: string;
  label: string;
}

export interface PhoneContact {
  raw: string;
  formatted: string;
  href: string;
}

export interface BlockInfo {
  id: BlockId;
  name: string;
  apartments: number;
  floors: number;
  summary: string;
  podiumNote: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface RoomBreakdownItem {
  name: string;
  area: string;
}

export interface ApartmentType {
  id: ApartmentTypeId;
  label: string;
  areaSqm: number;
  areaDisplay: string;
  image: string;
  imageAlt: string;
  summary: string;
  rooms: RoomBreakdownItem[];
  hasBalcony: boolean;
  hasWalkInCloset: boolean;
  /** Ирээдүйд 360° панорама эсвэл GLB модель холбох бүтэц */
  panoramaSourceUrl?: string;
  panoramaRooms: string[];
}

export interface FloorPlanRecord {
  blockId: BlockId;
  floor: number;
  /** Албан ёсны давхрын план зураг нэмэгдэх үед зам нь энд орно */
  planImageUrl?: string;
}

export interface TechnicalSpecCategory {
  id: string;
  number: string;
  title: string;
  statusNote: string;
  items: string[];
}

export interface LandscapingFeature {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tag: string;
}

export const PROJECT_INFO = {
  brandName: 'HOME TOWN',
  projectTitle: 'HOME TOWN хотхон',
  developer: 'Сүлдэт Хойморь Констракшн ХХК',
  locationFull:
    'Улаанбаатар хот, Сүхбаатар дүүрэг, 11-р хороо, Дөлгөөн нуур, Go.to Market худалдааны төвийн яг баруун талд',
  locationShort: 'Сүхбаатар дүүрэг, 11-р хороо, Дөлгөөн нуур, Go.to Market-ийн баруун талд',
  city: 'Улаанбаатар хот',
  totalBlocks: 2,
  totalApartments: 202,
  totalFloors: 16,
  heroHeadline: 'ТАНЫ АМЬДРАЛЫН ШИНЭ ОРЧИН',
  heroSubtitle:
    'HOME TOWN — тав тухтай амьдрах орчныг бүрдүүлэх орон сууцны цогцолбор.',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Go.to Market, Ulaanbaatar'),
  mapsEmbedQuery: 'Go.to Market, Ulaanbaatar',
} as const;

export const LOCATION_ADVANTAGES = [
  { place: 'Go.to Market', detail: 'яг баруун талд' },
  { place: 'Хоймор оффис', detail: 'хойш 300 м' },
  { place: 'Сүхбаатарын талбай', detail: 'хойш 1.6 км орчим' },
] as const;

export const PHONE_CONTACTS: PhoneContact[] = [
  { raw: '94892323', formatted: '9489-2323', href: 'tel:+97694892323' },
  { raw: '94883223', formatted: '9488-3223', href: 'tel:+97694883223' },
  { raw: '95066093', formatted: '9506-6093', href: 'tel:+97695066093' },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'nuur', label: 'Нүүр' },
  { id: 'tosliin-tuhai', label: 'Төслийн тухай' },
  { id: '3d-hothon', label: '3D хотхон' },
  { id: 'orchnii-tohijilt', label: 'Орчны тохижилт' },
  { id: 'bairshil', label: 'Байршил' },
  { id: 'holboo-barih', label: 'Холбоо барих' },
];

export const ASSETS = {
  aerialOverview: '/images/home-town/01_site_aerial_overview.webp',
  mainGate: '/images/home-town/02_main_gate_exterior.webp',
  towersFront: '/images/home-town/03_towers_front_exterior.webp',
  podiumBase: '/images/home-town/04_podium_and_building_base.webp',
  playground: '/images/home-town/05_childrens_playground.webp',
  parkingArea: '/images/home-town/06_parking_area.webp',
  aerialSecond: '/images/home-town/07_site_aerial_second_angle.webp',
  typeB: '/images/home-town/08_apartment_type_B_42-64sqm.webp',
  typeD: '/images/home-town/09_apartment_type_D_38-07sqm.webp',
  typeA: '/images/home-town/10_apartment_type_A_43-72sqm.webp',
  typeC: '/images/home-town/11_apartment_type_C_46-65sqm.webp',
  projectOverview: '/images/home-town/12_project_and_floorplan_overview.webp',
} as const;

export const BLOCKS: Record<BlockId, BlockInfo> = {
  A: {
    id: 'A',
    name: 'A блок',
    apartments: 96,
    floors: 16,
    summary:
      'Гол авто замын уулзвар болон төв орцны хэсэгтэй ойр байрлалтай, 2 давхар бараан өнгийн суурь (podium) бүхий 16 давхар орон сууцны блок.',
    podiumNote:
      'Рендер зурагт харагдах суурь давхрын террас дээр сүүдрэвч бүхий тохижилттой бөгөөд дотоод авто зогсоол болон тоглоомын талбайтай шууд холбогдоно.',
    primaryImage: ASSETS.podiumBase,
    primaryImageAlt: 'HOME TOWN хотхоны A блокийн суурь хэсэг болон гадна фасад',
    secondaryImage: ASSETS.aerialOverview,
    secondaryImageAlt: 'HOME TOWN хотхоны ерөнхий төлөвлөлт — дээрээс авсан харагдац',
  },
  B: {
    id: 'B',
    name: 'B блок',
    apartments: 106,
    floors: 16,
    summary:
      'Хотхоны дотоод ногоон байгууламж, хүүхдийн тоглоомын талбай болон авто зогсоолын дунд нам гүм байрлалтай 16 давхар орон сууцны блок.',
    podiumNote:
      'A блоктой ижил цэвэр цагаан ба бараан саарал фасад, булангийн шилэн тагтны хийцтэй бөгөөд хотхоны хоёр дахь барилгын төлөвлөлтийг бүрдүүлнэ.',
    primaryImage: ASSETS.towersFront,
    primaryImageAlt: 'HOME TOWN хотхоны хоёр блокийн нүүрэн талын архитектур',
    secondaryImage: ASSETS.aerialSecond,
    secondaryImageAlt: 'HOME TOWN хотхоны дээрээс авсан хоёр дахь өнцгийн рендер',
  },
};

/**
 * Зурагт тодорхой харагдаж буй (08, 09, 10, 11) төрөл ба талбайн мэдээлэл.
 * A, B, C, D нь барилгын блок биш, орон сууцны зохион байгуулалтын төрөл юм.
 */
export const APARTMENT_TYPES: ApartmentType[] = [
  {
    id: 'A',
    label: 'A төрөл',
    areaSqm: 43.72,
    areaDisplay: '43.72 м²',
    image: ASSETS.typeA,
    imageAlt: 'HOME TOWN хотхоны A төрлийн 43.72 м² орон сууцны 2D болон изометрик план зураг',
    summary:
      'Зочин болон гал тогооны хэсэг, унтлагын өрөө, тусдаа хувцасны өрөө, ариун цэврийн өрөө болон тагт бүхий тэнцвэртэй зохион байгуулалт.',
    rooms: [
      { name: 'Коридор', area: '6.68 м²' },
      { name: 'Зочин, Гал тогоо', area: '14.52 м²' },
      { name: 'Унтлагын өрөө', area: '14.17 м²' },
      { name: 'Хувцасны өрөө', area: '2.40 м²' },
      { name: 'Ариун цэврийн өрөө', area: '4.78 м²' },
      { name: 'Тагт (30%)', area: '1.17 м²' },
    ],
    hasBalcony: true,
    hasWalkInCloset: true,
    panoramaRooms: ['Зочин, Гал тогоо', 'Унтлагын өрөө', 'Хувцасны өрөө', 'Ариун цэврийн өрөө'],
  },
  {
    id: 'B',
    label: 'B төрөл',
    areaSqm: 42.64,
    areaDisplay: '42.64 м²',
    image: ASSETS.typeB,
    imageAlt: 'HOME TOWN хотхоны B төрлийн 42.64 м² орон сууцны 2D болон изометрик план зураг',
    summary:
      'Уужим зочин болон гал тогооны орон зай, тусдаа унтлагын өрөө, ариун цэврийн өрөө бүхий оновчтой төлөвлөлт.',
    rooms: [
      { name: 'Коридор', area: '3.11 м²' },
      { name: 'Ариун цэврийн өрөө', area: '5.05 м²' },
      { name: 'Зочин, Гал тогоо', area: '22.41 м²' },
      { name: 'Унтлагын өрөө', area: '12.07 м²' },
    ],
    hasBalcony: false,
    hasWalkInCloset: false,
    panoramaRooms: ['Зочин, Гал тогоо', 'Унтлагын өрөө', 'Ариун цэврийн өрөө', 'Коридор'],
  },
  {
    id: 'C',
    label: 'C төрөл',
    areaSqm: 46.65,
    areaDisplay: '46.65 м²',
    image: ASSETS.typeC,
    imageAlt: 'HOME TOWN хотхоны C төрлийн 46.65 м² орон сууцны 2D болон изометрик план зураг',
    summary:
      'Хамгийн өргөн талбайтай зохион байгуулалт: зочин, гал тогоо, унтлагын өрөө, тусдаа хувцасны өрөө, ариун цэврийн өрөө болон тагттай.',
    rooms: [
      { name: 'Коридор', area: '6.42 м²' },
      { name: 'Ариун цэврийн өрөө', area: '4.60 м²' },
      { name: 'Зочин, Гал тогоо', area: '17.61 м²' },
      { name: 'Унтлагын өрөө', area: '12.67 м²' },
      { name: 'Хувцасны өрөө', area: '3.88 м²' },
      { name: 'Тагт (30%)', area: '1.47 м²' },
    ],
    hasBalcony: true,
    hasWalkInCloset: true,
    panoramaRooms: ['Зочин, Гал тогоо', 'Унтлагын өрөө', 'Хувцасны өрөө', 'Ариун цэврийн өрөө'],
  },
  {
    id: 'D',
    label: 'D төрөл',
    areaSqm: 38.07,
    areaDisplay: '38.07 м²',
    image: ASSETS.typeD,
    imageAlt: 'HOME TOWN хотхоны D төрлийн 38.07 м² орон сууцны 2D болон изометрик план зураг',
    summary:
      'Орон зайн ашиглалт сайтай зочин болон гал тогоо, унтлагын өрөө, ариун цэврийн өрөө болон тагт бүхий авсаархан шийдэл.',
    rooms: [
      { name: 'Зочин, гал тогоо', area: '14.52 м²' },
      { name: 'Ариун цэврийн өрөө', area: '6.68 м²' },
      { name: 'Унтлагын өрөө', area: '14.17 м²' },
      { name: 'Тагт (30%)', area: '2.40 м²' },
    ],
    hasBalcony: true,
    hasWalkInCloset: false,
    panoramaRooms: ['Зочин, гал тогоо', 'Унтлагын өрөө', 'Ариун цэврийн өрөө'],
  },
];

/**
 * Албан ёсны давхрын план зургууд нийлүүлэгдмэгц энэ бүртгэлд нэмнэ.
 * Одоогоор зохиомол давхрын план үүсгэхгүй.
 */
export const VERIFIED_FLOOR_PLANS: FloorPlanRecord[] = [];

export const TECHNICAL_SPEC_CATEGORIES: TechnicalSpecCategory[] = [
  {
    id: 'structure',
    number: '01',
    title: 'Бүтэц ба хийцлэл',
    statusNote: 'Албан ёсны техникийн мэдээлэл баталгаажсаны дараа нэмэгдэнэ',
    items: ['Суурь ба каркасын хийцлэл', 'Газар хөдлөлтийн тэсвэрлэлтийн үзүүлэлт', 'Давхар хоорондын хучилт'],
  },
  {
    id: 'facade',
    number: '02',
    title: 'Фасад ба дулаалга',
    statusNote: 'Албан ёсны техникийн мэдээлэл баталгаажсаны дараа нэмэгдэнэ',
    items: ['Гадна фасадын материал', 'Дулаан тусгаарлалтын систем', 'Гадна өнгөлгөө ба эдэлгээний баталгаа'],
  },
  {
    id: 'glazing',
    number: '03',
    title: 'Цонх ба шиллэгээ',
    statusNote: 'Албан ёсны техникийн мэдээлэл баталгаажсаны дараа нэмэгдэнэ',
    items: ['Цонхны профиль ба давхаргын үзүүлэлт', 'Тагтны шиллэгээний шийдэл', 'Дуу, дулаан тусгаарлалт'],
  },
  {
    id: 'elevators',
    number: '04',
    title: 'Цахилгаан шат',
    statusNote: 'Албан ёсны техникийн мэдээлэл баталгаажсаны дараа нэмэгдэнэ',
    items: ['Үйлдвэрлэгч болон загварын мэдээлэл', 'Даац ба хурдны үзүүлэлт', 'Аюулгүй ажиллагааны систем'],
  },
  {
    id: 'mep',
    number: '05',
    title: 'Инженерийн шугам сүлжээ',
    statusNote: 'Албан ёсны техникийн мэдээлэл баталгаажсаны дараа нэмэгдэнэ',
    items: ['Халаалт ба дулаан хангамж', 'Цэвэр, бохир усны холболт', 'Агааржуулалт ба цахилгаан хангамж'],
  },
  {
    id: 'security',
    number: '06',
    title: 'Аюулгүй байдал ба хяналт',
    statusNote: 'Албан ёсны техникийн мэдээлэл баталгаажсаны дараа нэмэгдэнэ',
    items: ['Орц, гарцын нэвтрэх хяналт', 'Галын дохиоллын систем', 'Камержуулалт ба гэрэлтүүлэг'],
  },
];

export const LANDSCAPING_FEATURES: LandscapingFeature[] = [
  {
    id: 'playground',
    title: 'Хүүхдийн тоглоомын талбай',
    tag: 'Аюулгүй орчин',
    description:
      'Хоёр блокийн дунд хашаагаар тусгаарлагдсан, зөөлөн хучилттай тоглоомын талбай, элсний хэсэг, гулсуур болон гадаа дасгалын тоноглолыг төлөвлөсөн.',
    image: ASSETS.playground,
    imageAlt: 'HOME TOWN хотхоны хүүхдийн тоглоомын талбайн дээрээс авсан рендер',
  },
  {
    id: 'parking',
    title: 'Авто зогсоол ба хөдөлгөөний зохион байгуулалт',
    tag: 'Хөдөлгөөний урсгал',
    description:
      'Хотхоны дотоод ил авто зогсоол, тусгай хэрэгцээт иргэдэд зориулсан тэмдэглэгээтэй зогсоол, явган хүний зам болон дулаан зогсоолын орцны зохион байгуулалттай.',
    image: ASSETS.parkingArea,
    imageAlt: 'HOME TOWN хотхоны авто зогсоол болон дотоод замын зохион байгуулалт',
  },
  {
    id: 'gate',
    title: 'Гол орц, гарц ба гэрэлтүүлэг',
    tag: 'Архитектур орц',
    description:
      'Гэрэлтүүлэг бүхий орчин үеийн орцны хаалга, автомат хаалт, явган хүний гарц болон ногоон бүсийн чулуун тохижилттой.',
    image: ASSETS.mainGate,
    imageAlt: 'HOME TOWN хотхоны гол орцны хаалга болон гадна орчны харагдац',
  },
  {
    id: 'green-zones',
    title: 'Ногоон байгууламж ба явган зам',
    tag: 'Амрах орон зай',
    description:
      'Хотхоны урд болон хажуу хэсэгт ногоон зүлэг, мод бут, явган хүний цэвэрхэн зам болон гадна гэрэлтүүлгийн шонгууд төлөвлөгдсөн.',
    image: ASSETS.aerialSecond,
    imageAlt: 'HOME TOWN хотхоны ногоон бүс, зам болон хоёр блокийн ерөнхий байршил',
  },
];
