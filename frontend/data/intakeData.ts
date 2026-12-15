// 招生资料。资料来源：学校招生网站（Google Sites）与官网，数据为 2027 年度招生。

export const INTAKE_CONTACT = {
  phone: '04-530 5063（转分机 19）',
  phoneHref: 'tel:+6045305063',
  whatsapp: '011-1321 5654',
  whatsappHref: 'https://wa.me/601113215654',
  email: 'academic@jitsin-ind.edu.my',
  form: 'https://docs.google.com/forms/d/e/1FAIpQLScv52z59JMockPO3KRDN1cav48o5-aaHM9TkBHLntOLpjUkoA/viewform',
  applicationForm: 'https://drive.google.com/file/d/1gnVI4CgMsYu_QZNvalEfouL6henpUvC-/view?usp=sharing',
  coCurriculum: 'https://sites.google.com/jitsin-ind.edu.my/co-curriculum',
  magazine: 'https://issuu.com/jitsinv2/docs/____58___3',
};

// 日期以马来西亚时间 (UTC+8) 计
export const INTAKE_YEAR = 2027;
export const INTAKE_DEADLINE = new Date('2026-09-10T16:00:00+08:00');

export interface Step { date: string; title: string; desc: string }
export const INTAKE_STEPS: Step[] = [
  { date: '报名至 10.9.2026（四）下午 4:00', title: '网上报名', desc: '小六在籍生（2014 年出生）填写网上报名表格。' },
  { date: '12.9.2026（六）', title: '入学考试', desc: '上午 8:00 起，报名费 RM50。考英文、华文、国文、数学，另加科学或美术一科（二选一）。' },
  { date: '16.9.2026（三）中午 12:00', title: '放榜', desc: '成绩以 WhatsApp 通知，并公布于学校网站。' },
  { date: '放榜后两周内', title: '新生注册', desc: '周一至周五 08:00–15:30 到校办理注册手续。' },
  { date: '日期另行通知', title: '新生始业辅导营', desc: '《梦启日新，成长启航》。' },
  { date: '4.1.2027（一）07:25', title: '开学', desc: '2027 年度开学日。' },
];

export const EXAM_SCHEDULE = [
  { time: '08:00 – 09:00', subject: '英文' },
  { time: '09:10 – 10:10', subject: '华文' },
  { time: '10:20 – 11:20', subject: '国文' },
  { time: '12:00 – 12:50', subject: '数学' },
  { time: '13:00 – 14:00', subject: '科学（与美术二选一）' },
  { time: '13:00 – 15:00', subject: '美术（与科学二选一，题目《野餐》）' },
];

export const REGISTER_BRING = [
  'Mykid / 身份证 / 护照',
  '出生证明书',
  '5 × 3.5 cm 照片',
  '转账 RM50 收据',
];

export const BANK = {
  bank: 'PUBLIC BANK',
  name: 'JIT SIN INDEPENDENT HIGH SCHOOL STUDENT SOCIETY FUND',
  ref: '考生英文姓名 + NEW INTAKE',
};

export const COURSES = {
  junior: [
    { name: '统考班', desc: '依循董教总统一课程，备战初中统考。' },
    { name: '资优班', desc: '在统考课程之上，加修 3 科 SPM 科目：数学与科学（英文授课）、历史（马来文授课）。' },
  ],
  senior: [
    { name: '文商班', desc: '' },
    { name: '商科班', desc: '' },
    { name: '商美班', desc: '' },
    { name: '理科班', desc: '分中文授课与英文授课两种。' },
  ],
  englishJunior: ['Debate and Public Speaking', 'Foundation English J1 & J2', 'ICAS', 'Junior MML', 'Theme-based Lessons', 'UEC Prep J3'],
  englishSenior: ['Academic Writing', 'Business English', 'Debate S1', 'Foundation English', 'IELTS S2 & S3', 'Senior MML S1', 'MUET S2 & S3', 'UEC Prep S3'],
};

export const TIMETABLE = [
  ['07:30', '升旗礼 / 晨读'],
  ['07:50', '班务处理'],
  ['07:55', '上课'],
  ['09:05', '早休'],
  ['09:40', '上课'],
  ['12:00', '午休'],
  ['12:35', '上课'],
  ['14:25', '放学（周一为联课活动）'],
  ['16:00', '周一放学'],
];

export interface FeeRow { item: string; values: string[]; note?: string }

export const FEE_MONTHLY_JUNIOR: FeeRow[] = [
  { item: '学费（每月，12 个月）· 统考班', values: ['440', '660'] },
  { item: '学费（每月，12 个月）· 资优班', values: ['460', '680'] },
  { item: '杂费（每年）', values: ['320', '960'] },
  { item: '冷气费（每月，11 个月）', values: ['10', '10'] },
  { item: '智能白板费（每月，12 个月）', values: ['12', '12'] },
  { item: '科学实验费（每年）', values: ['30', '30'] },
];

export const FEE_MONTHLY_SENIOR: FeeRow[] = [
  { item: '学费（每月）· 文商 / 商科 / 理科', values: ['450', '675'] },
  { item: '学费（每月）· 商美', values: ['475', '700'] },
  { item: '杂费（每年）', values: ['320', '960'] },
  { item: '理科实验费（每年）', values: ['120', '120'] },
  { item: '冷气费（每月，11 个月）', values: ['10', '10'] },
  { item: '智能白板费（每月，12 个月）', values: ['12', '12'] },
];

export const FEE_HOSTEL: FeeRow[] = [
  { item: '住宿费 · 两人房（每月，11 个月）', values: ['430'], note: '含冷气、早餐与晚餐' },
  { item: '住宿费 · 四人房（每月，11 个月）', values: ['400'], note: '含冷气、早餐与晚餐' },
  { item: '宿舍活动金（每年）', values: ['150'] },
  { item: '保证金', values: ['200'] },
  { item: '寝具', values: ['200'] },
];

export const FEE_REGISTRATION: { item: string; local: string; intl: string; boysOnly?: boolean }[] = [
  { item: '学费（一个月）', local: '440', intl: '660' },
  { item: '冷气费', local: '10', intl: '10' },
  { item: '智能白板费', local: '12', intl: '12' },
  { item: '杂费发展基金', local: '320', intl: '960' },
  { item: '科学实验费', local: '30', intl: '30' },
  { item: '献书金', local: '10', intl: '10' },
  { item: '注册费', local: '50', intl: '200' },
  { item: '校闻', local: '30', intl: '30' },
  { item: '学号名牌费（5 个）', local: '25', intl: '25' },
  { item: '保险费', local: '32', intl: '32' },
  { item: '家协基金', local: '30', intl: '30' },
  { item: '班联会基金', local: '7', intl: '7' },
  { item: '槟州学联运动会基金', local: '6', intl: '6' },
  { item: '学生手册', local: '10', intl: '10' },
  { item: '学生证及卡套', local: '30', intl: '30' },
  { item: '袜子（3 双）', local: '21', intl: '21' },
  { item: '新生始业辅导营', local: '60', intl: '60' },
  { item: '摄影费', local: '15', intl: '15' },
  { item: '男生裤带', local: '10', intl: '10', boysOnly: true },
];
export const FEE_REG_TOTAL = { local: ['1,148（男）', '1,138（女）'], intl: ['2,158（男）', '2,148（女）'] };

export const INTL_STEPS = [
  { title: '提交申请', desc: '下载并填写申请表格，连同所需文件递交，由学校审核文件。' },
  { title: '入学考试', desc: '考试费 RM50，科目：华文、英文、数学，以及马来西亚文（仅限曾在马来西亚就读者），每科 1 小时。' },
  { title: '公布成绩', desc: '一周内以电邮通知结果。' },
  { title: '注册', desc: '收到成绩后 3 天内办理注册。' },
];
export const INTL_FEES = [
  ['申请费', 'RM850'],
  ['学生签证费', 'RM60 – 150'],
  ['个人保证金（可退还）', 'RM200 – 2,000'],
  ['保证金印花税', 'RM50'],
];
export const INTL_NOTE = '国际生须为非马来西亚公民、通晓华文，年龄介于 13 至 18 岁。签证事宜可联络 MR. LEE KIM HO，电话 +6016-4228850。';

export const TRANSFER_STEPS = [
  { title: '提交申请', desc: '填写申请表格，连同历年成绩单递交。' },
  { title: '入学考试', desc: '考试费 RM50，科目：华文、马来西亚文、英文、数学，每科 1 小时。' },
  { title: '注册', desc: '公布成绩后 3 天内办理注册，办公时间周一至周五 07:30–16:00。' },
];
export const TRANSFER_NOTE = '插班生须为马来西亚公民、通晓华文，年龄介于 13 至 18 岁。';

export interface Poster { src: string; title: string }
export const POSTERS_HOME: Poster[] = [
  { src: '/intake/home-00.jpg', title: '相聚日新 共创未来' },
  { src: '/intake/home-02.jpg', title: '六育并重 · 多元发展 · 家校携手' },
  { src: '/intake/home-03.jpg', title: 'START 教育理念' },
  { src: '/intake/home-04.jpg', title: '校长献词' },
  { src: '/intake/home-05.jpg', title: '校园活动' },
  { src: '/intake/home-01.jpg', title: '大钟楼' },
];
export const POSTERS_COURSE: Poster[] = [
  { src: '/intake/course-00.jpg', title: '3+3 学制' },
  { src: '/intake/course-01.jpg', title: '教务处主任献词' },
  { src: '/intake/course-02.jpg', title: '科目表' },
  { src: '/intake/course-03.jpg', title: '作息时间表' },
];
export const POSTERS_FURTHER: Poster[] = [
  { src: '/intake/fs-00.jpg', title: '辅导处主任献词' },
  { src: '/intake/fs-01.jpg', title: '校友升学统计 2015–2024' },
  { src: '/intake/fs-02.jpg', title: '校友升学足迹' },
  { src: '/intake/fs-03.jpg', title: '校友分享（一）' },
  { src: '/intake/fs-04.jpg', title: '校友分享（二）' },
  { src: '/intake/fs-05.jpg', title: '校友分享（三）' },
  { src: '/intake/fs-06.jpg', title: '校友分享（四）' },
  { src: '/intake/fs-07.jpg', title: '校友分享（五）' },
  { src: '/intake/fs-08.jpg', title: '校友分享（六）' },
];
export const POSTERS_FEE: Poster[] = [
  { src: '/intake/fee-00.jpg', title: '初中一收费标准' },
  { src: '/intake/fee-01.jpg', title: '高中一收费标准' },
  { src: '/intake/fee-02.jpg', title: '宿舍收费' },
  { src: '/intake/fee-03.jpg', title: '注册所须缴交费用' },
];
export const CAMPUS_LIFE = [
  '班歌比赛', '华文戏剧比赛', '毕业典礼', '商业广告比赛', '运动会及球类比赛',
  '班级布告栏设计比赛', '地理营', '科学周及科学展览', '家长日',
];
