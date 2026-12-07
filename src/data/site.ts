export type CategoryId =
  | 'all'
  | 'oil-grain'
  | 'sauce-vinegar'
  | 'spice-hotpot'
  | 'paste-bouillon'
  | 'noodles-tofu'
  | 'canned-meat';

export interface CatalogCategory {
  id: CategoryId;
  label: string;
  shortLabel: string;
  code: string;
}

export interface CatalogItem {
  sku: string;
  category: Exclude<CategoryId, 'all'>;
  brand: string;
  name: string;
  spec: string;
  usage: string;
  shortType: string;
  note?: string;
  image?: string;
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

export interface WarehousePhoto {
  fig: string;
  title: string;
  caption: string;
  image: string;
  meta: string;
}

export interface LogisticsRule {
  step: string;
  title: string;
  summary: string;
  details: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const BASE_PREFIX = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PREFIX}${normalized}`;
}

export const SITE_CONFIG = {
  brandName: '润美调味品商行',
  brandEn: 'RUNMEI',
  legalName: '拉萨润美调味品商行',
  siteUrl: 'https://morangse.github.io/tibet-business',
  title: '润美调味品商行 — 堆龙市场调味品批发｜餐饮米面粮油与藏式辣椒大仓现货',
  description:
    '拉萨润美调味品商行位于堆龙市场，专注餐饮调味品批发、餐饮米面粮油批发、干杂香料、藏式辣椒批发与肉类罐头整箱直批。大仓一手现货，支持自提、周边送货及远距离物流，今日批发价统一通过微信小程序或电话核单。',
  keywords: [
    '堆龙市场调味品批发',
    '拉萨润美调味品商行',
    '餐饮米面粮油批发',
    '藏式辣椒批发',
    '夏尔巴辣椒批发',
    '餐饮整箱调料批发',
    '堆龙大仓现货',
  ],
  phoneDisplay: '173****5838',
  phoneHref: 'tel:17300005838', // 上线前请替换为真实 11 位手机号码
  wechatId: 'RUNMEI_5838', // 上线前请替换为真实微信号
  miniprogramName: '拉萨润美调味品商行 · 订货小程序',
  miniprogramQr: withBase('/images/miniprogram-qr.png'),
  address: '西藏拉萨市堆龙德庆区堆龙市场（润美调味品大仓）',
  serviceArea: '拉萨城区、堆龙德庆区、周边县区及西藏全区地市物流对接',
  hours: '周一至周日 08:30 — 19:30（大宗装车可提前约时）',
  icpRecord: {
    text: '藏ICP备XXXXXXXX号-1（上线前替换）',
    href: 'https://beian.miit.gov.cn/',
  },
  policeRecord: {
    text: '藏公网安备 54010002XXXXXX号（上线前替换）',
    href: 'https://beian.mps.gov.cn/',
  },
} as const;

export const NAV_ITEMS = [
  { label: '品类目录', href: '#catalog' },
  { label: '大仓实景', href: '#warehouse' },
  { label: '特色专场', href: '#specialties' },
  { label: '自提与配送', href: '#logistics' },
] as const;

export const HERO_DATA = {
  eyebrow: 'DUILONG WHOLESALE DEPOT / NO.01',
  headline: '堆龙大仓现货，餐饮调味与米面粮油整箱批发',
  facts: [
    '拉萨堆龙市场一手大仓直批，只做整箱整件与餐饮大宗供货，不设线上虚价，当日行情小程序直查。',
    '堆龙市场门店及大仓随到随提，拉萨周边满额送货上门，远距离地市及县区提前核对物流发运。',
  ],
  primaryCta: '打开小程序查今日价',
  secondaryCta: '直接致电咨询',
  image: withBase('/images/warehouse-main.jpg'),
  imageAlt: '拉萨润美调味品商行堆龙大仓内整墙整箱老陈醋现货堆放实景',
  imageCaption: 'FIG.01 — 堆龙大仓整箱现货实拍',
  ledger: [
    { label: '仓储模式', value: '堆龙市场整托备货 · 一手直批' },
    { label: '报价机制', value: '全站不挂死价 · 小程序当日核价' },
    { label: '交付规则', value: '到仓自提 / 周边送货 / 物流代发' },
  ],
} as const;

export const BRAND_MATRIX: BrandEntry[] = [
  { code: 'B-01', name: '海天', category: '味极鲜酱油 · 陈酿醋 · 金标蚝油' },
  { code: 'B-02', name: '福临门', category: '一级大豆油 · 餐饮食用油整件' },
  { code: 'B-03', name: '高金', category: '198g 午餐肉罐头 · 肉类罐头' },
  { code: 'B-04', name: '美宁', category: '198g 午餐肉 · 军工规格红烧肉' },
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

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  { id: 'all', label: '全部品类', shortLabel: '全部', code: 'ALL' },
  { id: 'oil-grain', label: '食用油与米面挂面', shortLabel: '油米面', code: '01' },
  { id: 'sauce-vinegar', label: '蚝油酱油醋料酒', shortLabel: '酱醋油', code: '02' },
  { id: 'spice-hotpot', label: '香料辣椒与火锅底料', shortLabel: '辣香料', code: '03' },
  { id: 'paste-bouillon', label: '豆瓣酱汁与鸡精鸡粉', shortLabel: '酱鸡粉', code: '04' },
  { id: 'noodles-tofu', label: '粉丝粉条与豆制品', shortLabel: '粉豆品', code: '05' },
  { id: 'canned-meat', label: '肉类罐头', shortLabel: '肉罐头', code: '06' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 01 食用油与米面挂面
  {
    sku: 'RM-101',
    category: 'oil-grain',
    brand: '福临门',
    name: '一级大豆油',
    spec: '5L × 4桶/件',
    usage: '中餐炒菜 · 食堂大锅菜 · 团餐用油',
    shortType: '大豆油',
    note: '大仓常备整墙现货',
  },
  {
    sku: 'RM-102',
    category: 'oil-grain',
    brand: '餐饮大宗',
    name: '商用非转基因菜籽调和油',
    spec: '20L/桶（大包装）',
    usage: '川湘菜馆 · 火锅油碟加工 · 食堂后厨',
    shortType: '桶装油',
  },
  {
    sku: 'RM-103',
    category: 'oil-grain',
    brand: '餐饮大宗',
    name: '东北长粒香餐饮大米',
    spec: '25kg/袋',
    usage: '快餐店 · 单位食堂 · 酒店员工餐',
    shortType: '大米',
  },
  {
    sku: 'RM-104',
    category: 'oil-grain',
    brand: '商用面品',
    name: '高筋耐煮餐饮挂面',
    spec: '20斤/件',
    usage: '早餐面馆 · 盖浇面 · 食堂配餐',
    shortType: '挂面',
  },

  // 02 蚝油酱油醋料酒
  {
    sku: 'RM-201',
    category: 'sauce-vinegar',
    brand: '海天',
    name: '味极鲜酱油',
    spec: '1.9L × 6桶/件',
    usage: '热菜炝锅 · 凉拌提鲜 · 通用后厨基础酱油',
    shortType: '酱油',
    note: '整托备货不断档',
  },
  {
    sku: 'RM-202',
    category: 'sauce-vinegar',
    brand: '海天',
    name: '陈酿醋',
    spec: '800ml × 12瓶/件',
    usage: '粉面馆桌醋 · 凉菜醋汁 · 糖醋菜品',
    shortType: '陈醋',
  },
  {
    sku: 'RM-203',
    category: 'sauce-vinegar',
    brand: '海天',
    name: '金标蚝油',
    spec: '635g × 9瓶/件',
    usage: '炒菜勾芡 · 烧烤腌制 · 火锅自助酱料台',
    shortType: '蚝油',
  },
  {
    sku: 'RM-204',
    category: 'sauce-vinegar',
    brand: '长添',
    name: '纯芝麻香油',
    spec: '350ml × 12瓶/件',
    usage: '火锅油碟 · 凉拌增香 · 饺子馆蘸料',
    shortType: '香油',
    note: '纯香油整箱批售',
  },
  {
    sku: 'RM-205',
    category: 'sauce-vinegar',
    brand: '海天',
    name: '餐饮古道料酒',
    spec: '1.9L × 6桶/件',
    usage: '肉类焯水去腥 · 红烧炖肉 · 酒店后厨',
    shortType: '料酒',
  },

  // 03 香料辣椒与火锅底料
  {
    sku: 'RM-301',
    category: 'spice-hotpot',
    brand: '高原风味',
    name: '夏尔巴辣椒',
    spec: '380g × 12瓶/箱',
    usage: '藏餐面馆 · 拌饭拌菜 · 特色蘸水',
    shortType: '辣椒酱',
    note: '区域特色畅销货源',
    image: withBase('/images/products/sherpa-chili.jpg'),
  },
  {
    sku: 'RM-302',
    category: 'spice-hotpot',
    brand: '区域直供',
    name: '藏式辣椒（整件批售）',
    spec: '整件 / 大宗散件',
    usage: '藏面馆辣子 · 本地餐饮底味 · 零售分装',
    shortType: '藏辣',
    note: '堆龙大仓直供',
  },
  {
    sku: 'RM-303',
    category: 'spice-hotpot',
    brand: '川渝老味',
    name: '重庆老火锅底料',
    spec: '500g × 20袋/件',
    usage: '干锅 · 烧菜 · 冒菜 · 牛油火锅锅底',
    shortType: '底料',
    image: withBase('/images/products/hotpot-base.jpg'),
  },
  {
    sku: 'RM-304',
    category: 'spice-hotpot',
    brand: '酒店精选',
    name: '商用菌汤包',
    spec: '整箱餐饮装',
    usage: '菌汤火锅 · 高汤吊鲜 · 酒店炖汤',
    shortType: '菌汤',
    note: '支持出餐成本优化',
  },

  // 04 豆瓣酱汁与鸡精鸡粉
  {
    sku: 'RM-401',
    category: 'paste-bouillon',
    brand: '金砖',
    name: '商用沙拉酱',
    spec: '整箱餐饮装',
    usage: '水果沙拉 · 西式简餐 · 炸物小吃蘸酱',
    shortType: '沙拉酱',
  },
  {
    sku: 'RM-402',
    category: 'paste-bouillon',
    brand: '川味大宗',
    name: '郫县红油豆瓣酱',
    spec: '5kg × 2桶/件',
    usage: '川菜炒制 · 烤鱼浇头 · 水煮肉片底料',
    shortType: '豆瓣酱',
  },
  {
    sku: 'RM-403',
    category: 'paste-bouillon',
    brand: '餐饮大宗',
    name: '后厨商用鸡精',
    spec: '2kg × 5袋/件',
    usage: '大锅炒菜 · 汤粉底味 · 单位食堂',
    shortType: '鸡精',
  },
  {
    sku: 'RM-404',
    category: 'paste-bouillon',
    brand: '餐饮大宗',
    name: '提鲜鸡粉',
    spec: '1kg × 10罐/件',
    usage: '粤菜清炒 · 烫青菜底汤 · 酒店明档',
    shortType: '鸡粉',
  },

  // 05 粉丝粉条与豆制品
  {
    sku: 'RM-501',
    category: 'noodles-tofu',
    brand: '刘氏',
    name: '商用粉丝',
    spec: '14.5斤/件',
    usage: '酸辣粉 · 火锅配菜 · 炖汤砂锅粉丝',
    shortType: '粉丝',
    note: '支持餐饮平替方案',
  },
  {
    sku: 'RM-502',
    category: 'noodles-tofu',
    brand: '地方直供',
    name: '手工粉条',
    spec: '整件餐饮大包装',
    usage: '杀猪菜炖粉 · 肥肠粉 · 牛肉粉面馆',
    shortType: '粉条',
    note: '耐煮不糊汤',
  },
  {
    sku: 'RM-503',
    category: 'noodles-tofu',
    brand: '干杂直批',
    name: '头层干腐竹',
    spec: '10斤/件',
    usage: '卤味拼盘 · 火锅涮品 · 凉拌干货',
    shortType: '腐竹',
  },
  {
    sku: 'RM-504',
    category: 'noodles-tofu',
    brand: '干杂直批',
    name: '火锅油豆皮（整件）',
    spec: '整件批售',
    usage: '麻辣烫 · 串串香 · 冒菜加料',
    shortType: '豆皮',
  },

  // 06 肉类罐头
  {
    sku: 'RM-601',
    category: 'canned-meat',
    brand: '高金',
    name: '午餐肉罐头',
    spec: '198g × 24罐/箱',
    usage: '火锅涮肉 · 冒菜串串 · 周边商超零售',
    shortType: '午餐肉',
    note: '大牌畅销整箱',
  },
  {
    sku: 'RM-602',
    category: 'canned-meat',
    brand: '宾太',
    name: '云腿午餐肉罐头',
    spec: '340g × 24罐/箱',
    usage: '火锅大份切片 · 藏面浇头 · 酒店自助餐',
    shortType: '云腿肉',
    image: withBase('/images/products/bintai-luncheon.jpg'),
  },
  {
    sku: 'RM-603',
    category: 'canned-meat',
    brand: '美宁',
    name: '午餐肉罐头',
    spec: '198g × 24罐/箱',
    usage: '麻辣烫单份加料 · 简餐配菜 · 商超铺货',
    shortType: '午餐肉',
    image: withBase('/images/products/meining-luncheon.jpg'),
  },
  {
    sku: 'RM-604',
    category: 'canned-meat',
    brand: '大宗罐头',
    name: '红烧猪肉罐头（整箱）',
    spec: '397g × 24罐/箱',
    usage: '工地团餐 · 远途补给 · 乡镇零售批发',
    shortType: '红烧肉',
    note: '整车直发备货',
  },
];

export const WAREHOUSE_GALLERY: WarehousePhoto[] = [
  {
    fig: 'FIG.02',
    title: '整托海天味极鲜备货',
    caption: '常销核心调味品整托入库码放，日期新鲜批次清晰，餐饮日耗大户随时整箱整托提取。',
    image: withBase('/images/warehouse-1.jpg'),
    meta: 'DUILONG DEPOT · PALLET STOCK',
  },
  {
    fig: 'FIG.03',
    title: '整车午餐肉罐头直发到仓',
    caption: '高金、美宁、宾太及红烧猪肉等大宗罐头由厂家大挂车直接拉运进仓，减少中转环节加价。',
    image: withBase('/images/warehouse-2.jpg'),
    meta: 'DIRECT TRUCKLOAD · CANNED GOODS',
  },
  {
    fig: 'FIG.04',
    title: '粮油糖类常年恒定高库存不断货',
    caption: '福临门一级大豆油、商用大米及白砂糖整墙满仓堆放，旺季备货与酒店月结供货不断档。',
    image: withBase('/images/warehouse-3.jpg'),
    meta: 'STABLE INVENTORY · BULK OILS & SUGAR',
  },
];

export const LOGISTICS_RULES: LogisticsRule[] = [
  {
    step: '01',
    title: '堆龙市场门店 / 大仓自提',
    summary: '核对品名规格与箱数后，现场装车点货出库。',
    details: [
      '地址：拉萨市堆龙德庆区堆龙市场（润美调味品大仓）。',
      '支持门店看样提货或提前在小程序选单备货，货车到仓即装即走。',
    ],
  },
  {
    step: '02',
    title: '拉萨周边区域送货上门',
    summary: '城区及堆龙周边餐饮、酒店、食堂、商超按排车路线配送。',
    details: [
      '达到起送件数或整单配送标准即可安排货车送达门口。',
      '建议提前半天至一天在微信或电话核对货单，避免高峰时段压车。',
    ],
  },
  {
    step: '03',
    title: '远距离发货与地市物流',
    summary: '西藏各地市、县区及偏远工地项目部发物流专线。',
    details: [
      '远距离物流费用、发运站选择及到站周期需提前沟通确认。',
      '液态瓶装及罐头整件大宗发运按规范加固打托，降低途损风险。',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '新开餐饮门店或食堂需要整单配货，怎么查价下单',
    answer:
      '不用一个个单品问价。点击页面任意「查今日价」打开订货小程序，可直接查看当天全品类真实批发价，或把常用货单发给微信客服，我们按您的后厨菜系（川菜、藏餐、粉面、火锅、食堂）一次性配齐整单清单并核算总货款。',
  },
  {
    id: 'faq-2',
    question: '同品类有高性价比平替方案吗（例如刘氏粉丝或其他常耗品）',
    answer:
      '支持。比如 14.5斤/件的刘氏粉丝、商用鸡精鸡粉、后厨底油及手工粉条等走量耗材，我们大仓备有多档位厂家直供规格。只要告知您的出餐客单价与口感要求，可推荐经本地面馆和火锅店长期验证过的平替方案，直接帮后厨降本。',
  },
  {
    id: 'faq-3',
    question: '为什么官网不直接标出具体批发价格',
    answer:
      '米面粮油、白糖、大豆油及大牌调味品的出厂行情与大宗进货批次经常波动，且单箱试货与整托/多件拼单存在合理阶梯价。官网不挂死价是为了防止过期标价误导报价，同时保护长期合作餐饮客户的真实拿货底价。',
  },
  {
    id: 'faq-4',
    question: '支持对公转账或开具发票吗',
    answer:
      '支持。酒店采购、学校医院单位食堂及企业项目部批量进货，可按实际采购货款走对公账户并按规范开具相应票据。请在确认货单与金额前提前告知开票抬头与税号信息。',
  },
  {
    id: 'faq-5',
    question: '自提或配送途中若发现漏液、破损或错发如何处理',
    answer:
      '堆龙大仓自提与周边送货请现场按箱数点验；若确属出库错发或运输导致破损漏液，请保留外箱及破损拍照并在 24 小时内联系对接电话或微信，核实后优先补发或按实退换处理。远距离第三方物流件请在签收前确认外箱完整性。',
  },
];
