const BASE_PREFIX = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') {
    return BASE_PREFIX ? `${BASE_PREFIX}/` : '/';
  }
  return `${BASE_PREFIX}${normalized}`;
}

export type NavKey = 'home' | 'categories' | 'about' | 'delivery' | 'guides';

export interface NavItem {
  key: NavKey;
  label: string;
  href: string;
}

export interface ContactPerson {
  role: string;
  name: string;
  location: string;
  phoneDisplay: string;
  phoneHref: string;
  wechatId?: string;
  duty: string;
}

export interface FactMetric {
  code: string;
  value: string;
  label: string;
  detail: string;
}

export interface MajorCategory {
  code: string;
  slug: string;
  name: string;
  shortDesc: string;
  subItems: string[];
  brands: string;
  specExample: string;
  usage: string;
  image: string;
  imageAlt: string;
}

export interface BrandEntry {
  code: string;
  name: string;
  category: string;
}

export interface SpecialtyItem {
  code: string;
  name: string;
  spec: string;
  highlight: string;
  description: string;
  image?: string;
}

export interface ServiceScenario {
  code: string;
  title: string;
  audience: string;
  supplyFocus: string;
}

export interface WarehousePhoto {
  fig: string;
  title: string;
  caption: string;
  image: string;
  meta: string;
  width: number;
  height: number;
}

export interface DeliveryMode {
  step: string;
  title: string;
  summary: string;
  details: string[];
}

export interface LogisticsRegion {
  code: string;
  region: string;
  method: string;
  description: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: '润美调味品商行',
  storefrontTitle: '堆龙润美调味品商行',
  tibetanName: 'ལུང་རུན་མའི་སྨན་སྣའི་ཚོང་ཁང་།',
  brandEn: 'RUNMEI',
  legalName: '拉萨润美调味品商行',
  siteUrl: 'https://morangse.github.io/tibet-business',
  title: '润美调味品商行 — 堆龙东嘎农贸批发市场调味品批发｜1200㎡大仓餐饮粮油直批',
  description:
    '拉萨润美调味品商行扎根堆龙12年，东嘎农贸批发市场7-101/102实体门面，柳东路三彪门窗15号1200㎡独立大仓现货直批。主营食用油、米面粮油、海天酱醋、藏式辣椒、夏尔巴辣椒、粉丝粉条与肉类罐头。支持自提、周边近距离配送与拉萨各大物流发运，当日批发价统一进微信小程序查看。',
  keywords: [
    '堆龙调味品批发',
    '拉萨东嘎农贸批发市场调料',
    '拉萨润美调味品商行',
    '堆龙餐饮米面粮油批发',
    '拉萨藏式辣椒批发',
    '夏尔巴辣椒批发',
    '拉萨物流代发调味品',
  ],
  yearsInBusiness: '12年',
  warehouseArea: '1200㎡',
  storefrontLabel: '7-101 · 7-102',
  storefrontAddress: '西藏拉萨市堆龙德庆区东嘎农贸批发市场 门面 7-101、7-102',
  warehouseAddress: '西藏拉萨市堆龙德庆区柳东路三彪门窗 15 号仓库（1200㎡）',
  serviceArea: '东嘎市场周边近距离配送 · 拉萨各大物流直发西藏各地市及周边县区',
  hours: '周一至周日 08:30 — 19:30（大宗装车可提前约时）',
  wechatId: 's17335555838',
  miniprogramName: '拉萨润美调味品商行 · 订货小程序',
  miniprogramQr: withBase('/images/miniprogram-qr.png'),
  storefrontImage: withBase('/images/storefront.jpg'),
  warehouse1200Image: withBase('/images/warehouse-1200.jpg'),
  contacts: [
    {
      role: '仓库对接',
      name: '孙老板',
      location: '常驻柳东路 15 号 1200㎡ 大仓',
      phoneDisplay: '173-3555-5838',
      phoneHref: 'tel:17335555838',
      wechatId: 's17335555838',
      duty: '负责大仓看货、整托备货、大宗装车与拉萨各大物流对接发运',
    },
    {
      role: '门面对接',
      name: '王老板',
      location: '常驻东嘎农贸批发市场 7-101 / 7-102',
      phoneDisplay: '153-3396-0780',
      phoneHref: 'tel:15333960780',
      duty: '负责门店看样提货、新店整单配货与日常补货咨询',
    },
  ] satisfies ContactPerson[],
  icpRecord: {
    text: '藏ICP备XXXXXXXX号-1（上线前替换）',
    href: 'https://beian.miit.gov.cn/',
  },
  policeRecord: {
    text: '藏公网安备 54010002XXXXXX号（上线前替换）',
    href: 'https://beian.mps.gov.cn/',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', label: '首页', href: withBase('/') },
  { key: 'categories', label: '主营大类', href: withBase('/categories/') },
  { key: 'about', label: '关于润美', href: withBase('/about/') },
  { key: 'delivery', label: '配送与物流', href: withBase('/delivery/') },
  { key: 'guides', label: '采购指南', href: withBase('/guides/') },
];

export const HERO_DATA = {
  eyebrow: 'DUILONG 12-YEAR WHOLESALE DEPOT / NO.01',
  headline: '扎根堆龙十二年，1200㎡大仓餐饮调味与粮油整箱直批',
  facts: [
    '东嘎农贸批发市场 7-101、7-102 双间实体门面看样，柳东路三彪门窗 15 号 1200㎡ 独立大仓整箱发车。',
    '官网按大类展示结构与实拍货源，不设线上虚价，全品类明细与当日真实批发价统一进小程序或致电核单。',
  ],
  primaryCta: '打开小程序查今日价',
  secondaryCta: '查看六大主营品类',
  image: withBase('/images/warehouse-main.jpg'),
  imageAlt: '堆龙润美调味品商行柳东路15号大仓内整墙老陈醋整箱现货堆放实拍',
  imageCaption: 'FIG.01 — 柳东路 15 号 1200㎡ 大仓整墙现货实拍',
} as const;

export const FACT_METRICS: FactMetric[] = [
  {
    code: 'M-01',
    value: '12年',
    label: '深耕拉萨堆龙市场',
    detail: '长期服务本地餐饮门店、食堂与地市批发客户',
  },
  {
    code: 'M-02',
    value: '1200㎡',
    label: '柳东路 15 号大仓',
    detail: '整墙堆货、整车直发进仓、常销品不断档',
  },
  {
    code: 'M-03',
    value: '7-101 · 102',
    label: '东嘎市场双间门面',
    detail: '现场看样拿货、就近提货补货',
  },
  {
    code: 'M-04',
    value: '双线实名',
    label: '孙老板 / 王老板直对',
    detail: '仓库装车找孙老板 · 门面配货找王老板',
  },
];

export const MAJOR_CATEGORIES: MajorCategory[] = [
  {
    code: 'CAT.01',
    slug: 'oil-grain',
    name: '食用油与米面粮油',
    shortDesc: '福临门一级大豆油、商用桶装油、餐饮大米、面粉挂面与白糖冰糖整件批售。',
    subItems: ['一级大豆油', '菜籽调和油', '餐饮大米', '耐煮挂面', '白砂糖 / 单晶冰糖'],
    brands: '福临门 · 餐饮大宗粮油',
    specExample: '5L×4桶/件 · 20L/桶 · 25kg/袋',
    usage: '中餐馆、单位学校食堂、工地团餐及酒店后厨主食耗材',
    image: withBase('/images/warehouse-3.jpg'),
    imageAlt: '润美1200㎡大仓内福临门一级大豆油与白砂糖单晶冰糖整墙堆垛实拍',
  },
  {
    code: 'CAT.02',
    slug: 'sauce-vinegar',
    name: '酱油蚝油醋与料酒香油',
    shortDesc: '海天基础调味全系、山西老陈醋、长添纯芝麻香油及后厨烹饪料酒整箱供货。',
    subItems: ['味极鲜酱油', '陈酿醋 / 老陈醋', '金标蚝油', '纯芝麻香油', '餐饮料酒'],
    brands: '海天 · 长添 · 流通大牌',
    specExample: '800ml×12瓶/件 · 635g×9瓶/件 · 350ml整箱',
    usage: '热菜炝锅、粉面馆桌醋、火锅油碟与凉拌提鲜',
    image: withBase('/images/warehouse-1.jpg'),
    imageAlt: '润美大仓整托海天味极鲜酱油及瓶装调料现货堆放实拍',
  },
  {
    code: 'CAT.03',
    slug: 'spice-hotpot',
    name: '香料辣椒与火锅底料',
    shortDesc: '藏式辣椒、夏尔巴辣椒、重庆老火锅底料、菌汤包及后厨干杂香辛料直批。',
    subItems: ['夏尔巴辣椒', '藏式辣椒', '重庆老火锅底料', '商用菌汤包', '干杂香料'],
    brands: '高原风味 · 川渝底料 · 地方直供',
    specExample: '380g/瓶整箱 · 500g×20袋/件 · 散件大宗',
    usage: '藏餐藏面、牛油火锅、麻辣烫、干锅及高原酒店炖汤',
    image: withBase('/images/products/sherpa-chili.jpg'),
    imageAlt: '夏尔巴辣椒 380g 瓶装现货实拍',
  },
  {
    code: 'CAT.04',
    slug: 'paste-bouillon',
    name: '豆瓣酱汁与鸡精鸡粉',
    shortDesc: '金砖商用沙拉酱、郫县红油豆瓣酱、商用大包装鸡精鸡粉及后厨复合酱料。',
    subItems: ['商用沙拉酱', '红油豆瓣酱', '商用鸡精', '提鲜鸡粉', '复合炒菜酱'],
    brands: '金砖 · 商用复合调味系列',
    specExample: '5kg×2桶/件 · 2kg×5袋/件 · 整箱餐饮装',
    usage: '川湘菜炒制、快餐出餐、简餐炸物蘸酱与大锅菜调味',
    image: withBase('/images/warehouse-4.jpg'),
    imageAlt: '润美大仓内酱汁与复合调料整箱高垛库存实拍',
  },
  {
    code: 'CAT.05',
    slug: 'noodles-tofu',
    name: '粉丝粉条与干货豆制品',
    shortDesc: '刘氏粉丝、手工耐煮粉条、鲜粉淀粉系列、头层干腐竹及火锅油豆皮整件批售。',
    subItems: ['刘氏粉丝（支持平替）', '手工粉条', '鲜粉 / 淀粉系列', '头层干腐竹', '油豆皮'],
    brands: '刘氏 · 地方直供粉条 · 干杂系列',
    specExample: '14.5斤/件 · 10斤/件 · 整件餐饮大包',
    usage: '酸辣粉、牛肉粉面馆、炖菜砂锅、火锅串串与卤味拼盘',
    image: withBase('/images/cat-noodles.jpg'),
    imageAlt: '润美大仓粉丝粉条整包高垛实拍',
  },
  {
    code: 'CAT.06',
    slug: 'canned-meat',
    name: '肉类罐头与餐饮副食',
    shortDesc: '厂家大挂车整车直发进仓的高金、美宁、宾太午餐肉罐头、红烧猪肉罐头及鲜鸡蛋。',
    subItems: ['高金午餐肉', '宾太云腿午餐肉', '美宁午餐肉', '红烧猪肉罐头', '整箱鲜鸡蛋'],
    brands: '高金 · 宾太 · 美宁 · 大宗肉罐头',
    specExample: '198g/340g/397g × 24罐/箱 · 整车直批',
    usage: '火锅涮肉、冒菜串串、藏面加料、工地补给与乡镇商超铺货',
    image: withBase('/images/warehouse-2.jpg'),
    imageAlt: '大挂车整车拉运美宁午餐肉罐头直接驶入润美1200㎡仓库卸货实拍',
  },
];

export const BRAND_MATRIX: BrandEntry[] = [
  { code: 'B-01', name: '海天', category: '味极鲜酱油 · 陈酿醋 · 金标蚝油' },
  { code: 'B-02', name: '福临门', category: '一级大豆油 · 餐饮食用油整件' },
  { code: 'B-03', name: '高金', category: '198g 午餐肉罐头 · 肉类罐头' },
  { code: 'B-04', name: '美宁', category: '198g 午餐肉 · 红烧肉罐头' },
  { code: 'B-05', name: '宾太', category: '340g 云腿午餐肉罐头整箱' },
  { code: 'B-06', name: '金砖', category: '商用沙拉酱 · 复合调味酱' },
  { code: 'B-07', name: '长添', category: '350ml 纯芝麻香油整箱' },
  { code: 'B-08', name: '刘氏', category: '14.5斤/件 餐饮粉丝（支持平替）' },
];

export const REGIONAL_SPECIALTIES: SpecialtyItem[] = [
  {
    code: 'SP-01',
    name: '夏尔巴辣椒',
    spec: '380g/瓶 · 整箱现货',
    highlight: '高原餐饮高频蒜香辣酱',
    description: '藏餐馆、面馆、火锅蘸料碟高频复购，油润出香，整箱出货不断档。',
    image: withBase('/images/products/sherpa-chili.jpg'),
  },
  {
    code: 'SP-02',
    name: '宾太云腿午餐肉',
    spec: '340g/罐 · 整箱现货',
    highlight: '121度高温灭菌 · 切片不散',
    description: '火锅店、串串香、冒菜及藏面加料常备大罐规格，大仓整托直批。',
    image: withBase('/images/products/bintai-luncheon.jpg'),
  },
  {
    code: 'SP-03',
    name: '藏式辣椒',
    spec: '整件 / 大宗批售',
    highlight: '本地特色辛辣风味核心料',
    description: '适配藏面辣子、凉拌菜与炒菜底味，按后厨耗用量匹配不同规格。',
  },
  {
    code: 'SP-04',
    name: '手工粉条',
    spec: '整件餐饮大包装',
    highlight: '耐煮不易断 · 炖菜粉面专用',
    description: '对比商超小包大幅压低单份出餐成本，支持中餐馆与食堂整件长期锁货。',
  },
  {
    code: 'SP-05',
    name: '菌汤包',
    spec: '整箱 / 酒店后厨装',
    highlight: '提鲜出汤快 · 稳定锅底出品',
    description: '适配菌汤锅底、酒店炖盅及高汤吊鲜，减少后厨繁琐配料工时。',
  },
];

export const SERVICE_SCENARIOS: ServiceScenario[] = [
  {
    code: 'S-01',
    title: '藏餐馆 · 甜茶馆 · 粉面馆',
    audience: '高频补货类门店',
    supplyFocus: '夏尔巴辣椒、藏式辣椒、宾太午餐肉、海天陈酿醋、刘氏粉丝与手工粉条，门面 7-101/102 就近快速补齐。',
  },
  {
    code: 'S-02',
    title: '川湘菜馆 · 火锅串串 · 烧烤',
    audience: '重味料消耗型餐饮',
    supplyFocus: '福临门大豆油、海天味极鲜/金标蚝油、重庆老火锅底料、菌汤包、长添香油、高金/美宁午餐肉及鸡精鸡粉整件供货。',
  },
  {
    code: 'S-03',
    title: '酒店后厨 · 单位食堂 · 工地团餐',
    audience: '大宗稳价月耗型客户',
    supplyFocus: '对接 1200㎡ 柳东路大仓整托备货，覆盖 20L 大桶油、25kg 大米、白砂糖及整箱红烧猪肉罐头，支持提前约时装车。',
  },
  {
    code: 'S-04',
    title: '周边商超 · 县区与地市批发部',
    audience: '渠道转批与外发客户',
    supplyFocus: '东嘎市场看样选品，拉萨各大物流专线发往各地市县区，流通大牌整箱与区域爆品混批拼车直发。',
  },
];

export const WAREHOUSE_GALLERY: WarehousePhoto[] = [
  {
    fig: 'FIG.02',
    title: '柳东路三彪门窗 15 号 1200㎡ 大仓',
    caption: '1200 平方米独立仓储通道宽敞，福临门大豆油、大米杂粮与整箱副食分区码放，货车可直接进仓装卸。',
    image: withBase('/images/warehouse-1200.jpg'),
    meta: 'LIUDONG RD NO.15 · 1200 SQM DEPOT',
    width: 768,
    height: 1024,
  },
  {
    fig: 'FIG.03',
    title: '东嘎农贸批发市场 7-101、7-102 门面',
    caption: '扎根堆龙十二年的双间实体门面，王老板常驻看样接单，鲜蛋、粉条、淀粉与各类基础调料门面即拿即走。',
    image: withBase('/images/storefront.jpg'),
    meta: 'DONGGA MARKET · BOOTH 7-101 / 102',
    width: 1024,
    height: 768,
  },
  {
    fig: 'FIG.04',
    title: '大挂车整车午餐肉罐头直发到仓',
    caption: '美宁、高金、宾太等肉类罐头由厂家大挂车直接拉运进 15 号仓，减少中转倒手加价，保证整件底价与新鲜批次。',
    image: withBase('/images/warehouse-2.jpg'),
    meta: 'DIRECT TRUCKLOAD · CANNED GOODS',
    width: 768,
    height: 892,
  },
  {
    fig: 'FIG.05',
    title: '整托海天味极鲜与流通酱醋备货',
    caption: '海天味极鲜酱油、陈酿醋、金标蚝油整托库存储备，日耗大的中餐馆和食堂随时提取整箱整托。',
    image: withBase('/images/warehouse-1.jpg'),
    meta: 'PALLET STOCK · SEASONINGS',
    width: 768,
    height: 892,
  },
  {
    fig: 'FIG.06',
    title: '粮油糖类整墙常备高库存',
    caption: '福临门一级大豆油、单晶冰糖、白砂糖常年高垛储备，应对旺季集中备货与大宗团餐需求。',
    image: withBase('/images/warehouse-3.jpg'),
    meta: 'BULK INVENTORY · OILS & SUGAR',
    width: 1024,
    height: 638,
  },
  {
    fig: 'FIG.07',
    title: '副食与餐饮干杂整箱现货区',
    caption: '覆盖餐饮后厨与商超渠道的多品类整箱副食备货，同品多档位规格支持按后厨成本需求灵活搭配。',
    image: withBase('/images/warehouse-5.jpg'),
    meta: 'DRY GOODS · WHOLESALE AISLE',
    width: 768,
    height: 892,
  },
];

export const DELIVERY_MODES: DeliveryMode[] = [
  {
    step: '01',
    title: '双点自提（门面看样 / 大仓装车）',
    summary: '小批量补货找东嘎市场 7-101、7-102 门面；整车整托大单直奔柳东路 15 号大仓。',
    details: [
      '门面自提：东嘎农贸批发市场 7-101、7-102（联系王老板 153-3396-0780），适合现场看样、新店试单或市场周边短驳提货。',
      '大仓装车：柳东路三彪门窗 15 号 1200㎡ 仓库（联系孙老板 173-3555-5838），货车可直接入库装车，整托出库省时省力。',
    ],
  },
  {
    step: '02',
    title: '市场周边近距离配送',
    summary: '以东嘎农贸批发市场及柳东路周边片区为主，近距离配送直接找老板核对件数与发车时间。',
    details: [
      '覆盖东嘎市场周边、堆龙近距离片区餐饮门店、食堂与零售商超。',
      '请将所需品类、箱数和收货位置发微信（s17335555838）或致电核实，按顺路及起送安排对接配送。',
    ],
  },
  {
    step: '03',
    title: '拉萨各大物流专线发运',
    summary: '拉萨城区外及西藏各地市、县区与偏远项目部，拉萨各大货运物流均可代发。',
    details: [
      '支持发往日喀则、山南、林芝、那曲、昌都、阿里等各地市及下属县区物流点。',
      '可按客户指定的拉萨物流部送货上站，液态玻璃瓶与罐头整箱按规矩加固，运费、物流站与到货时间发前确认清楚。',
    ],
  },
];

export const LOGISTICS_REGIONS: LogisticsRegion[] = [
  {
    code: 'R-01',
    region: '东嘎农贸市场及周边近距离',
    method: '门面 / 大仓自提 · 近距离配送',
    description: '东嘎市场 7-101/102、柳东路及周边餐饮门店、工地与商超，可现场装车或按单对接近距离配送。',
    note: '孙老板 / 王老板直接对接',
  },
  {
    code: 'R-02',
    region: '堆龙德庆区与拉萨城区',
    method: '大仓自提 · 周边车次协调',
    description: '餐饮店、酒店、学校及单位食堂整单采购，提前核单备货后可来 15 号大仓直装或按近距离配货安排沟通。',
    note: '大单建议提前半天备托',
  },
  {
    code: 'R-03',
    region: '日喀则 · 山南方向',
    method: '拉萨各大物流专线发运',
    description: '通过拉萨对应地市货运物流站发往日喀则、山南市区及各县区，支持粮油、罐头、辣椒与粉丝整件混批。',
    note: '可发客户指定物流部',
  },
  {
    code: 'R-04',
    region: '林芝 · 昌都方向',
    method: '拉萨各大物流专线发运',
    description: '对接拉萨发往林芝、昌都及沿线县乡的货运专线，发车前核对整箱加固、清单件数与物流收货人电话。',
    note: '液态调料按规矩打件加固',
  },
  {
    code: 'R-05',
    region: '那曲 · 阿里及各县区项目',
    method: '拉萨各大物流专线发运',
    description: '适应高海拔工地团餐与长途补给需求，整箱午餐肉、红烧肉罐头、耐储粮油与底料通过拉萨物流统一发运。',
    note: '罐头整箱抗压耐途运',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '为什么官网只按大类和示意图展示，不在网页上逐个列出几百款单品和价格',
    answer:
      '堆龙 1200㎡ 大仓常备品项繁多，且米面粮油、白糖、大豆油和部分调味品的进货行情随大宗批次波动。如果在网页死挂数百个单品和报价，极易出现过期价误导老客户，也容易泄露餐饮同行拿货底价。因此官网只做门面背书、大类索引和物流说明，所有真实现货明细与当日批发价统一进入微信小程序查看或直接致电核单。',
  },
  {
    id: 'faq-2',
    question: '东嘎市场 7-101/102 门面和柳东路 15 号大仓分别什么时候去、找哪位老板',
    answer:
      '两边都是我们做了十二年的自有实体点位：如果是现场看样、小批量补货或新店选品配货，直接到东嘎农贸批发市场门面 7-101、7-102 找王老板（153-3396-0780）；如果是整箱大宗提货、大货车装车或发地市物流，直接去堆龙柳东路三彪门窗 15 号 1200㎡ 仓库找孙老板（173-3555-5838 / 微信 s17335555838）。',
  },
  {
    id: 'faq-3',
    question: '支持配送上门和发西藏其他地市物流吗',
    answer:
      '支持。市场周边近距离范围可以根据货量与线路对接配送上门；拉萨以外或各地市县区客户，拉萨各大货运物流部都能送到并按您的指定专线发运。请发微信清单（或直接拍采购单照片）告知收货地点、箱数和常用物流部，孙老板核货后按规矩安排装车发运。',
  },
  {
    id: 'faq-4',
    question: '新开餐饮门店或粉面馆想要性价比平替方案，怎么配货省心',
    answer:
      '把您要做的菜系（如藏餐、川菜、火锅、粉面馆或单位食堂）和大概用量发给王老板或孙老板，例如 14.5 斤/件的刘氏粉丝、手工粉条、商用鸡精鸡粉及后厨底油等高频耗材，我们仓库备有不同价位与规格的厂家直批货源，可根据您的出餐标准一次配齐整单方案。',
  },
  {
    id: 'faq-5',
    question: '支持对公转账或开具票据吗',
    answer:
      '支持。酒店后厨、学校医院单位食堂及工地项目部批量采购，可按实际成交货款走规范对公结算与票据流程，下单核价前提前告知开票抬头与税号即可。',
  },
  {
    id: 'faq-6',
    question: '自提装车或发物流途中遇到破损、漏液或错发怎么处理',
    answer:
      '东嘎门面自提、柳东路大仓装车与周边配送均支持现场点验箱数与外箱完好度；若确认属出库错发或近距离配送破损，请保留破损拍照在 24 小时内联系孙老板或王老板按实核对补换。发第三方拉萨物流专线的货件，请收货人在物流站签收前先当面核对外箱完整度与件数。',
  },
];
