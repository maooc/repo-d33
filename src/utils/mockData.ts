import { CustomerData } from '../types';

const FIRST_NAMES = ['张伟', '王伟', '李娜', '刘洋', '陈明', '杨静', '赵磊', '黄丽', '周杰', '吴敏',
  '徐强', '孙艳', '马超', '朱婷', '胡军', '郭芳', '林峰', '何雪', '高翔', '罗琳'];

const LAST_NAMES = ['张', '王', '李', '刘', '陈', '杨', '赵', '黄', '周', '吴',
  '徐', '孙', '马', '朱', '胡', '郭', '林', '何', '高', '罗'];

const COMPANY_NAMES = ['科技', '贸易', '实业', '发展', '集团', '电子', '网络', '信息', '软件', '咨询',
  '服务', '物流', '金融', '投资', '房地产', '建筑', '工程', '设计', '制造', '传媒'];

const CITIES = ['北京', '上海', '广州', '深圳', '杭州', '南京', '苏州', '成都', '武汉', '西安',
  '重庆', '天津', '长沙', '郑州', '青岛', '大连', '宁波', '厦门', '济南', '合肥'];

const REGIONS = ['华北', '华东', '华南', '华中', '西南', '西北', '东北'];

const COUNTRIES = ['中国', '美国', '日本', '韩国', '德国', '英国', '法国', '加拿大', '澳大利亚', '新加坡'];

const COMPANY_SIZES = ['微型', '小型', '中型', '大型', '超大型'];

const INDUSTRIES = ['互联网', '金融', '制造业', '零售业', '医疗健康', '教育', '房地产', '物流', '能源', '通信',
  '媒体', '娱乐', '旅游', '餐饮', '农业', '建筑', '咨询', '法律服务', '广告', '设计'];

const CUSTOMER_TYPES = ['新客户', '活跃客户', '潜在客户', '流失客户', 'VIP客户'];

const STATUSES = ['活跃', '休眠', '流失', '跟进中', '已签约', '已过期'];

const CONTACT_TITLES = ['总经理', '副总经理', '市场总监', '销售总监', '财务总监', '技术总监', '运营总监',
  '产品经理', '项目经理', '采购经理', '人事经理', '行政经理', '客户经理', '商务经理'];

const ACCOUNT_MANAGERS = ['李明', '张华', '王芳', '刘强', '陈静', '杨磊', '赵敏', '黄杰', '周丽', '吴强',
  '徐艳', '孙军', '马超', '朱婷', '胡芳', '郭强', '林静', '何军', '高杰', '罗丽'];

const CREDIT_RATINGS = ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC', 'CC', 'C', 'D'];

const PAYMENT_TERMS = ['月结30天', '月结60天', '月结90天', '预付款', '货到付款', '信用证'];

const NOTES = ['重要客户，需重点跟进', '潜在大客户，持续关注', '新开发客户，建立信任关系',
  '长期合作客户，维护良好关系', '有投诉记录，需谨慎处理', '付款及时，信用良好',
  '订单稳定，利润可观', '价格敏感，需关注竞品', '技术要求高，需技术支持',
  '战略合作伙伴，高层关注'];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
}

function generatePhone(): string {
  const prefixes = ['138', '139', '136', '137', '135', '150', '151', '152', '158', '159',
    '186', '187', '188', '189', '130', '131', '132', '155', '156', '185'];
  const prefix = randomChoice(prefixes);
  const suffix = randomInt(10000000, 99999999).toString();
  return `${prefix}${suffix}`;
}

function generateEmail(name: string): string {
  const domains = ['gmail.com', 'outlook.com', 'qq.com', '163.com', '126.com', 'hotmail.com',
    'sina.com', 'sohu.com', '139.com', 'icloud.com'];
  const domain = randomChoice(domains);
  return `${name.toLowerCase().replace(/\s/g, '')}${randomInt(1, 100)}@${domain}`;
}

function generatePostalCode(): string {
  return randomInt(100000, 999999).toString();
}

function generateAddress(city: string): string {
  const streets = ['中山路', '解放路', '人民路', '建设路', '文化路', '科技路', '创业路', '发展路', '和平路', '友谊路'];
  const street = randomChoice(streets);
  const number = randomInt(1, 999);
  const buildings = ['大厦', '广场', '中心', '楼', '园', '苑', '里', '区'];
  const building = randomChoice(buildings);
  const buildingNumber = randomInt(1, 30);
  const floor = randomInt(1, 30);
  const room = randomInt(101, 999);
  return `${city}市${street}${number}号${building}${buildingNumber}栋${floor}层${room}室`;
}

function generateRevenue(): number {
  const categories = [
    { min: 10, max: 100, multiplier: 10000 },
    { min: 100, max: 1000, multiplier: 10000 },
    { min: 1000, max: 10000, multiplier: 10000 },
    { min: 10000, max: 100000, multiplier: 10000 },
    { min: 100000, max: 1000000, multiplier: 10000 },
  ];
  const category = randomChoice(categories);
  return randomInt(category.min, category.max) * category.multiplier;
}

function generateEmployeeCount(): number {
  const categories = [
    { min: 1, max: 10 },
    { min: 10, max: 50 },
    { min: 50, max: 200 },
    { min: 200, max: 1000 },
    { min: 1000, max: 10000 },
  ];
  const category = randomChoice(categories);
  return randomInt(category.min, category.max);
}

function generateTotalPurchases(): number {
  return randomInt(1000, 100000000);
}

export function generateMockData(count: number): CustomerData[] {
  const data: CustomerData[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = randomChoice(FIRST_NAMES);
    const lastName = randomChoice(LAST_NAMES);
    const contactName = `${lastName}${firstName.slice(1)}`;
    const customerName = `${randomChoice(LAST_NAMES)}${randomChoice(COMPANY_NAMES)}有限公司`;
    const city = randomChoice(CITIES);

    data.push({
      id: `CUST${String(i + 1).padStart(8, '0')}`,
      customerName,
      contactName,
      contactTitle: randomChoice(CONTACT_TITLES),
      phone: generatePhone(),
      email: generateEmail(contactName),
      address: generateAddress(city),
      city,
      region: randomChoice(REGIONS),
      postalCode: generatePostalCode(),
      country: randomChoice(COUNTRIES),
      companySize: randomChoice(COMPANY_SIZES),
      industry: randomChoice(INDUSTRIES),
      revenue: generateRevenue(),
      employeeCount: generateEmployeeCount(),
      customerType: randomChoice(CUSTOMER_TYPES),
      status: randomChoice(STATUSES),
      lastContactDate: randomDate(new Date('2023-01-01'), new Date()),
      nextFollowUpDate: randomDate(new Date(), new Date('2025-12-31')),
      accountManager: randomChoice(ACCOUNT_MANAGERS),
      creditRating: randomChoice(CREDIT_RATINGS),
      paymentTerms: randomChoice(PAYMENT_TERMS),
      totalPurchases: generateTotalPurchases(),
      lastPurchaseDate: randomDate(new Date('2023-01-01'), new Date()),
      notes: randomChoice(NOTES),
    });
  }

  return data;
}
