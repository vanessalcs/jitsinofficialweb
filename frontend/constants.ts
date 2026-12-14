import { NewsItem, CalendarEvent, MonthInfo, Facility, RecruitmentJob, CountdownConfig, PortalConfig } from './types';

export const SCHOOL_INFO = {
  nameZh: '大山脚日新独立中学',
  nameEn: 'JIT SIN (IND) HIGH SCHOOL',
  motto: '敬爱勤诚',
  established: '1918',
  address: 'Jalan Aston, 14000 Bukit Mertajam, Pulau Pinang, Malaysia',
  phone: '+604-539 6023 / +604-539 9621',
  email: 'info@jitsin-ind.edu.my',
  admissionEmail: 'admission@jitsin-ind.edu.my',
  workingHours: '星期一至星期五: 7:30 AM - 4:30 PM | 星期六: 8:00 AM - 12:30 PM',
};

// 2027 年各月份上课天数统计（依据官方第 7 版校历）
export const CALENDAR_2027_METADATA = {
  version: '2027 年行事历（第 7 版: 2.12.2026）',
  totalSchoolDays: 194,
  notes: '全学年共分为二个学期四个学段，统筹规划三期期考、J3/S3毕业考及全国华文独中董总统一考试。'
};

export const MONTH_INFOS: MonthInfo[] = [
  { month: 1, nameZh: '一月 (January)', nameEn: 'January', schoolDays: 18 },
  { month: 2, nameZh: '二月 (February)', nameEn: 'February', schoolDays: 13 },
  { month: 3, nameZh: '三月 (March)', nameEn: 'March', schoolDays: 18 },
  { month: 4, nameZh: '四月 (April)', nameEn: 'April', schoolDays: 21 },
  { month: 5, nameZh: '五月 (May)', nameEn: 'May', schoolDays: 10 },
  { month: 6, nameZh: '六月 (June)', nameEn: 'June', schoolDays: 16 },
  { month: 7, nameZh: '七月 (July)', nameEn: 'July', schoolDays: 20 },
  { month: 8, nameZh: '八月 (August)', nameEn: 'August', schoolDays: 19 },
  { month: 9, nameZh: '九月 (September)', nameEn: 'September', schoolDays: 17 },
  { month: 10, nameZh: '十月 (October)', nameEn: 'October', schoolDays: 17 },
  { month: 11, nameZh: '十一月 (November)', nameEn: 'November', schoolDays: 22 },
  { month: 12, nameZh: '十二月 (December)', nameEn: 'December', schoolDays: 3 },
];

// 2027 统考官方考期倒计时配置（完全按照 2027 校历核定版）
export const UEC_COUNTDOWNS: CountdownConfig[] = [
  {
    id: 'uec-senior',
    name: '2027 年第 53 届全国华文独立中学高中统考 (Senior UEC)',
    shortName: '高中统考正考 (S.M.3)',
    category: '高中统考',
    targetDate: '2027-10-18T08:00:00+08:00',
    endDate: '2027-10-22',
    durationText: '2027年10月18日（星期一）至 10月22日（星期五）· 共施考 5 天',
    description: '董总全国华文独中高中统一考试，涵盖高三理科、文商科全部学术科目，是通往全球顶尖大学直接报读本科的重要国际文凭。',
    quote: '十年寒窗磨利剑，今朝出鞘斩长鲸。日新健儿，奋力拼搏！'
  },
  {
    id: 'uec-junior',
    name: '2027 年第 53 届全国华文独立中学初中统考 (Junior UEC)',
    shortName: '初中统考正考 (J.M.3)',
    category: '初中统考',
    targetDate: '2027-10-18T08:00:00+08:00',
    endDate: '2027-10-22',
    durationText: '2027年10月18日（星期一）至 10月22日（星期五）· 共施考 5 天',
    description: '董总全国华文独中初中统一考试，检验初中三年母语教育、三语能力与数理基础成果，奠定高中卓越分流根基。',
    quote: '学海无涯苦作舟，书山有路勤为径。打好根基，迎战初统！'
  },
  {
    id: 'uec-art',
    name: '2027 年高中统考美术科与平面设计科 (UEC Art & Design Practical)',
    shortName: '统考美术设计专业考',
    category: '专业术科',
    targetDate: '2027-10-09T08:00:00+08:00',
    endDate: '2027-10-10',
    durationText: '10月9日（美术科实操）/ 10月10日（平面设计专业考）',
    description: '高中美术与设计班全国专业术科考核，考核素描、色彩、平面构成、水彩与创意设计表现力。',
    quote: '妙笔生花绘丹青，巧手匠心夺天工。日新美设，独占鳌头！'
  },
  {
    id: 'uec-grad-exam',
    name: '2027 年初三 (J3) 及高三 (S3) 毕业大考 (J3 & S3 Graduation Exams)',
    shortName: 'J3/S3 毕业大考',
    category: '毕业考',
    targetDate: '2027-09-13T08:00:00+08:00',
    endDate: '2027-09-17',
    durationText: '2027年9月13日（星期一）至 9月17日（星期五）',
    description: '毕业班统考前最重要全真模拟与毕业评定考核，严密按照董总考务规程施考，查缺补漏，备战统考。',
    quote: '毕业试炼扬帆起，蓄力冲刺踏浪行。知不足而奋进，望远山而力行！'
  },
  {
    id: 'uec-results',
    name: '2027 年董总全国华文独立中学统考成绩放榜日 (UEC Results Day)',
    shortName: '全国统考放榜日',
    category: '放榜',
    targetDate: '2027-12-29T09:00:00+08:00',
    durationText: '2027年12月29日（星期三）上午 09:00 隆重放榜',
    description: '董总全国统一考试成绩正式公布，全校师生共庆日新学子摘取学术硕果，随后开启海内外名校保送推荐。',
    quote: '春华秋实硕果累，日新学子折桂枝。金榜题名，扬名寰宇！'
  }
];

// 校园平台 / 支付平台 的真实网址（行政单位没有外部网址，改为打开行政单位目录）
export const PORTAL_LINKS: Partial<Record<PortalType, string>> = {
  campus: 'https://jsportal.jitsin-ind.edu.my:8077/',
  payment: 'https://pay.jitsin-ind.edu.my/',
};

// 三大登入平台配置
export const PORTALS_DATA: PortalConfig[] = [
  {
    id: 'campus',
    title: '智慧校园平台',
    subtitle: 'Smart Campus e-Learning Portal',
    description: '供在校学生、家长及教师登入之教学云端系统。查询日常功课作业、段考期考成绩单、出席请假记录及e-Class线上互动课室。',
    iconName: 'GraduationCap',
    badge: '师生与家长',
    features: ['成绩与出勤即时查阅', '联课活动与选修课系统', '电子图书馆借阅与微课', '班级公告与亲师联络簿'],
    loginUrlPlaceholder: 'https://jsportal.jitsin-ind.edu.my:8077/'
  },
  {
    id: 'payment',
    title: '学杂费线上支付平台',
    subtitle: 'Online Fee Payment Gateway',
    description: '日新独中官方线上缴费通道，支持 FPX 网上银行、信用卡、电子钱包及分期交款。随时查阅每月学费账单、宿舍住宿费及赞助收据。',
    iconName: 'CreditCard',
    badge: '财务缴费直通',
    features: ['支持全马各大银行 FPX / DuitNow', '即时生成免税电子正式收据', '学费与冷气费清晰明细', '学杂费清寒助学金自动减免'],
    loginUrlPlaceholder: 'https://pay.jitsin-ind.edu.my/'
  },
  {
    id: 'admin',
    title: '行政单位管理系统',
    subtitle: 'School Administration & Staff ERP',
    description: '校领导、教务处、训导处、总务处与人力资源专用核心办公内网。负责全校档案管理、教师排课调课、资产盘点及董教协同流程。',
    iconName: 'ShieldAlert',
    badge: '教职员专用',
    features: ['教务排课与统考报考汇入', '训导操行与奖惩数据库', '公文OA签核与资产审批', '教职员工资与考勤管理'],
    loginUrlPlaceholder: 'https://admin.jitsin-ind.edu.my'
  }
];

// 完整录入《2027 年行事历（第 7 版: 2.12.2026）》核心事件清单
export const CALENDAR_EVENTS: CalendarEvent[] = [
  // === 1 月 (January) - 上课天数: 18 ===
  {
    id: '2027-01-01',
    date: '2027-01-01',
    month: 1,
    day: 1,
    title: '新年元旦 (New Year Holiday)',
    type: 'holiday',
    description: '公定假日，学校放假一天。'
  },
  {
    id: '2027-01-04',
    date: '2027-01-04',
    month: 1,
    day: 4,
    title: '开课日 / 召集团体主席',
    type: 'activity',
    isImportant: true,
    description: '2027学年度第一学期正式开课，各学生社团主席齐集筹备新学年联课活动。'
  },
  {
    id: '2027-01-05',
    date: '2027-01-05',
    month: 1,
    day: 5,
    title: '班会 1 / 新生乐理测试',
    type: 'activity',
    description: '新学期第一次班会，进行初一新生管乐与华乐基础乐理水平甄选。'
  },
  {
    id: '2027-01-09',
    date: '2027-01-09',
    month: 1,
    day: 9,
    title: '团体规划发表会 / 福德正神会老人红包分派筹备日',
    type: 'activity',
    description: '全校学生团体年度规划发表汇报；筹备社区敬老慈善福利活动。'
  },
  {
    id: '2027-01-11',
    date: '2027-01-11',
    month: 1,
    day: 11,
    title: '联课 1 - 团体招生活动',
    type: 'activity',
    description: '全校四十余个学术、文艺、体育、音乐社团开展初一新生招生招募。'
  },
  {
    id: '2027-01-12',
    date: '2027-01-12',
    month: 1,
    day: 12,
    title: '全校开学典礼',
    type: 'activity',
    isImportant: true,
    description: '董事长、董事、校友会及全校师生齐聚黄景荣大礼堂举行隆重开学礼。'
  },
  {
    id: '2027-01-16',
    date: '2027-01-16',
    month: 1,
    day: 16,
    title: '日新董家教保龄球赛',
    type: 'activity',
    description: '董事会、家教协会与教职员保龄球联谊赛。'
  },
  {
    id: '2027-01-21',
    date: '2027-01-21',
    month: 1,
    day: 21,
    title: '赞助人大会',
    type: 'meeting',
    description: '日新独中常年赞助人大会。'
  },
  {
    id: '2027-01-22',
    date: '2027-01-22',
    month: 1,
    day: 22,
    title: '大宝森节 (Thaipusam)',
    type: 'holiday',
    description: '公定假日，学校放假。'
  },
  {
    id: '2027-01-29',
    date: '2027-01-29',
    month: 1,
    day: 29,
    title: '教职员专业日 1',
    type: 'special',
    description: '教师在职专业素养研习与教学法精进工作坊。'
  },

  // === 2 月 (February) - 上课天数: 13 ===
  {
    id: '2027-02-04',
    date: '2027-02-04',
    month: 2,
    day: 4,
    title: '全校迎新春庆典',
    type: 'activity',
    isImportant: true,
    description: '师生挥春、瑞狮献吉、廿四节令鼓表演及春节联欢庆祝活动。'
  },
  {
    id: '2027-02-06',
    date: '2027-02-06',
    month: 2,
    day: 6,
    title: '农历新年除夕与正月初一至初七假期 (Cuti KPM)',
    type: 'holiday',
    isImportant: true,
    description: '农历丁未年新春特假（2月5日至2月12日连休）。'
  },
  {
    id: '2027-02-15',
    date: '2027-02-15',
    month: 2,
    day: 15,
    title: '日新文学奖征稿启动 (15/2 - 31/8)',
    type: 'activity',
    description: '鼓励日新学子文艺创作，散文、小说、诗歌组别全校公开征稿。'
  },
  {
    id: '2027-02-17',
    date: '2027-02-17',
    month: 2,
    day: 17,
    title: '校内华语辩论比赛 (初赛/复赛)',
    type: 'activity',
    description: '班级华语辩论赛展开思辨对决。'
  },
  {
    id: '2027-02-20',
    date: '2027-02-20',
    month: 2,
    day: 20,
    title: 'English Debate Competition (元宵节)',
    type: 'activity',
    description: '全校英语议会制辩论锦标赛。'
  },
  {
    id: '2027-02-23',
    date: '2027-02-23',
    month: 2,
    day: 23,
    title: '全校防火演习 / 华语辩论比赛 (决赛)',
    type: 'activity',
    description: '模拟紧急疏散演练提升安全意识；同日下午进行华语辩论赛冠亚军总决战。'
  },
  {
    id: '2027-02-25',
    date: '2027-02-25',
    month: 2,
    day: 25,
    title: '家教协会大会',
    type: 'meeting',
    description: '日新独中家长教师协会常年会员大会。'
  },

  // === 3 月 (March) - 上课天数: 18 ===
  {
    id: '2027-03-06',
    date: '2027-03-06',
    month: 3,
    day: 6,
    title: '学校第一学段假期 (6/3 - 14/3)',
    type: 'holiday',
    isImportant: true,
    description: '第一学段学校假期，师生休整，行政照常值班。'
  },
  {
    id: '2027-03-10',
    date: '2027-03-10',
    month: 3,
    day: 10,
    title: '开斋节 (Hari Raya Aidilfitri)',
    type: 'holiday',
    description: '马来西亚穆斯林重大开斋节公假。'
  },
  {
    id: '2027-03-20',
    date: '2027-03-20',
    month: 3,
    day: 20,
    title: '教职员专业日 2',
    type: 'special',
    description: '第一期考前命题、素养评量与数智化备课进修。'
  },
  {
    id: '2027-03-22',
    date: '2027-03-22',
    month: 3,
    day: 22,
    title: '第一期考及作业抽查 (First Term Exam)',
    type: 'exam',
    isImportant: true,
    termPhase: '第一期考及作业抽查',
    description: '全校初一至高三统一进行第一学期第一期统考测验及各科作业质量抽查。'
  },
  {
    id: '2027-03-27',
    date: '2027-03-27',
    month: 3,
    day: 27,
    title: '日新独中合唱团音乐会',
    type: 'activity',
    description: '黄景荣大礼堂盛大献艺。'
  },

  // === 4 月 (April) - 上课天数: 21 ===
  {
    id: '2027-04-05',
    date: '2027-04-05',
    month: 4,
    day: 5,
    title: '清明节特假',
    type: 'holiday',
    description: '校方特假一天，慎终追远。'
  },
  {
    id: '2027-04-08',
    date: '2027-04-08',
    month: 4,
    day: 8,
    title: '全校说书比赛 / 校园法律宣导讲座',
    type: 'activity',
    description: '说书比赛发掘语言艺术才华；推行校园霸凌与青少年儿童保护法律防范讲座。'
  },
  {
    id: '2027-04-12',
    date: '2027-04-12',
    month: 4,
    day: 12,
    title: '上学期观课周 / 台湾高等教育展',
    type: 'special',
    termPhase: '上学期观课周',
    description: '教务处开展全校公开课观摩；同日台湾顶尖大学代表团来校举办高等教育升学展。'
  },
  {
    id: '2027-04-17',
    date: '2027-04-17',
    month: 4,
    day: 17,
    title: '管乐团年度音乐会',
    type: 'activity',
    description: '日新独中管乐团于礼堂奏响管乐交响乐章。'
  },
  {
    id: '2027-04-19',
    date: '2027-04-19',
    month: 4,
    day: 19,
    title: '日新黄花艺术季：美展 — 毕业展 — 书展',
    type: 'activity',
    isImportant: true,
    termPhase: '日新黄花艺术季',
    description: '年度大型美育文化品牌盛事，包含高三美术设计班毕业展、师生书画展及大型文化书展。'
  },
  {
    id: '2027-04-25',
    date: '2027-04-25',
    month: 4,
    day: 25,
    title: '家长日 / J3 初三选科说明会',
    type: 'meeting',
    isImportant: true,
    description: '第一期成绩单面谈；为初三学生与家长举行高中理科、文商科及美术设计班专业选组说明会。'
  },

  // === 5 月 (May) - 上课天数: 10 ===
  {
    id: '2027-05-01',
    date: '2027-05-01',
    month: 5,
    day: 1,
    title: '劳动节 (Labour Day)',
    type: 'holiday',
    description: '公共假期。'
  },
  {
    id: '2027-05-08',
    date: '2027-05-08',
    month: 5,
    day: 8,
    title: '华乐团音乐会 / 校园 English Week',
    type: 'activity',
    description: '日新华乐团年度音乐演奏晚会；全校英语周系列活动。'
  },
  {
    id: '2027-05-14',
    date: '2027-05-14',
    month: 5,
    day: 14,
    title: '日新独中教职员节庆典',
    type: 'activity',
    isImportant: true,
    description: '感恩敬师，学生会与董事会共同欢庆教师节盛典。'
  },
  {
    id: '2027-05-17',
    date: '2027-05-17',
    month: 5,
    day: 17,
    title: '高中文商科乡土考察 / 哈芝节与卫塞节特假',
    type: 'special',
    termPhase: '高中文商乡土考察',
    description: '高中文商科学生实地田野调查；哈芝节(17日)与卫塞节(20日)放假。'
  },
  {
    id: '2027-05-22',
    date: '2027-05-22',
    month: 5,
    day: 22,
    title: '年中第一学期学校假期 (22/5 - 6/6)',
    type: 'holiday',
    isImportant: true,
    description: '第一学期结束，全校放假两周。'
  },

  // === 6 月 (June) - 上课天数: 16 ===
  {
    id: '2027-06-07',
    date: '2027-06-07',
    month: 6,
    day: 7,
    title: '国家元首诞辰公假 (Agong\'s Birthday)',
    type: 'holiday',
    description: '公共假期，8日补假。'
  },
  {
    id: '2027-06-09',
    date: '2027-06-09',
    month: 6,
    day: 9,
    title: '第二学期开课 / 端午节',
    type: 'activity',
    description: '第二学期正式开课，弘扬传统端午文化。'
  },
  {
    id: '2027-06-12',
    date: '2027-06-12',
    month: 6,
    day: 12,
    title: '威省华小学生阅读营',
    type: 'activity',
    description: '日新独中主办，惠及威省各华小的阅读素养培力营。'
  },
  {
    id: '2027-06-18',
    date: '2027-06-18',
    month: 6,
    day: 18,
    title: '全校硬笔书法比赛 / 校园急救培训',
    type: 'activity',
    description: '传承汉字美育，全校同步进行硬笔书法评比；红十字圣约翰急救队实训。'
  },
  {
    id: '2027-06-26',
    date: '2027-06-26',
    month: 6,
    day: 26,
    title: '教职员专业日 3',
    type: 'special',
    description: '下半学年教研推进与期考命题统筹。'
  },
  {
    id: '2027-06-28',
    date: '2027-06-28',
    month: 6,
    day: 28,
    title: '第二期考 (Second Term Exam) 正式开考',
    type: 'exam',
    isImportant: true,
    termPhase: '第二期考',
    description: '全校初一至高三统一学期中段考试（跨越至7月初）。'
  },

  // === 7 月 (July) - 上课天数: 20 ===
  {
    id: '2027-07-07',
    date: '2027-07-07',
    month: 7,
    day: 7,
    title: '乔治市世遗日公假 (George Town Heritage Day)',
    type: 'holiday',
    description: '槟州公定节假日。'
  },
  {
    id: '2027-07-10',
    date: '2027-07-10',
    month: 7,
    day: 10,
    title: '槟州元首诞辰公假',
    type: 'holiday',
    description: '槟城公定假日。'
  },
  {
    id: '2027-07-13',
    date: '2027-07-13',
    month: 7,
    day: 13,
    title: 'MUET 英语水平测试 (Ujian Lisan 口试)',
    type: 'exam',
    description: '马来西亚大学英语测试（MUET）考场口试。'
  },
  {
    id: '2027-07-19',
    date: '2027-07-19',
    month: 7,
    day: 19,
    title: '学科周 (历史、辅导) / 诗展 / 跨阅 7.0 展',
    type: 'activity',
    termPhase: '学科周与成果展',
    description: '跨学科深度阅读与文史研究成果展。'
  },
  {
    id: '2027-07-24',
    date: '2027-07-24',
    month: 7,
    day: 24,
    title: '全校校园开放日 (Open Day) / MUET 笔试',
    type: 'activity',
    isImportant: true,
    description: '欢迎全马家长、学生及公众进校参观现代设备、实验室及办学成果。'
  },
  {
    id: '2027-07-28',
    date: '2027-07-28',
    month: 7,
    day: 28,
    title: 'FSI 生涯规划讲座与教育展',
    type: 'activity',
    description: '为高中生指引大学选系与职业生涯定向。'
  },

  // === 8 月 (August) - 上课天数: 19 ===
  {
    id: '2027-08-05',
    date: '2027-08-05',
    month: 8,
    day: 5,
    title: '全校爱校筹款运动启动 (4/8 - 18/8)',
    type: 'activity',
    isImportant: true,
    description: '日新全校师生齐心发动爱校筹款，维护提升校园智慧软硬件设备。'
  },
  {
    id: '2027-08-09',
    date: '2027-08-09',
    month: 8,
    day: 9,
    title: '下学期全校观课周',
    type: 'special',
    termPhase: '下学期观课周',
    description: '科任老师相互观课交流与优秀教学示范。'
  },
  {
    id: '2027-08-16',
    date: '2027-08-16',
    month: 8,
    day: 16,
    title: '中元节补假 / 穆罕默德诞辰',
    type: 'holiday',
    description: '公定节假日与补假。'
  },
  {
    id: '2027-08-21',
    date: '2027-08-21',
    month: 8,
    day: 21,
    title: '日新中学教育基金助学金颁发礼',
    type: 'activity',
    description: '颁发清寒学子助学金，发扬饮水思源爱心精神。'
  },
  {
    id: '2027-08-28',
    date: '2027-08-28',
    month: 8,
    day: 28,
    title: '第二学期学段学校假期 (28/8 - 5/9)',
    type: 'holiday',
    isImportant: true,
    description: '放假一周，涵盖8月31日马来西亚国庆日。'
  },
  {
    id: '2027-08-31',
    date: '2027-08-31',
    month: 8,
    day: 31,
    title: '马来西亚国庆日 (Merdeka Day)',
    type: 'holiday',
    description: '国家独立公假。'
  },

  // === 9 月 (September) - 上课天数: 17 ===
  {
    id: '2027-09-06',
    date: '2027-09-06',
    month: 9,
    day: 6,
    title: '联课 20 - 团体会员大会 (改选)',
    type: 'activity',
    description: '各社团进行新届干事交接与选举。'
  },
  {
    id: '2027-09-11',
    date: '2027-09-11',
    month: 9,
    day: 11,
    title: '2028 学年度初一新生入学考试',
    type: 'exam',
    isImportant: true,
    description: '全马及各华小报考日新独中初一新生全真入学考试。'
  },
  {
    id: '2027-09-15',
    date: '2027-09-15',
    month: 9,
    day: 15,
    title: '中秋节特假',
    type: 'holiday',
    description: '中秋传统节日放假。'
  },
  {
    id: '2027-09-16',
    date: '2027-09-16',
    month: 9,
    day: 16,
    title: '马来西亚日 (Malaysia Day)',
    type: 'holiday',
    description: '法定公共节假日。'
  },
  {
    id: '2027-09-13',
    date: '2027-09-13',
    month: 9,
    day: 13,
    title: '初三 (J3) 及高三 (S3) 毕业考 / 第三期考及作业抽查',
    type: 'exam',
    isImportant: true,
    termPhase: 'J3/S3毕业考 & 第三期考',
    description: '毕业班最后冲刺大考及全校第三期综合考查。'
  },

  // === 10 月 (October) - 上课天数: 17 ===
  {
    id: '2027-10-04',
    date: '2027-10-04',
    month: 10,
    day: 4,
    title: '联课 21 - 团体总结发表会 / 全校杰出学生拉票',
    type: 'activity',
    description: '联课学术活动总结表彰，全校杰出学生奖候选人竞选演说。'
  },
  {
    id: '2027-10-09',
    date: '2027-10-09',
    month: 10,
    day: 9,
    title: '全国高中统考 (美术科) / 校庆宴会',
    type: 'exam',
    isImportant: true,
    termPhase: '全国统考',
    description: '全国高中统考美术实操试；日新校庆联欢公宴。'
  },
  {
    id: '2027-10-10',
    date: '2027-10-10',
    month: 10,
    day: 10,
    title: '全国高中统考 (平面设计科)',
    type: 'exam',
    isImportant: true,
    termPhase: '全国统考',
    description: '高中统考平面设计专业试题考试。'
  },
  {
    id: '2027-10-18',
    date: '2027-10-18',
    month: 10,
    day: 18,
    title: '全国华文独中初中统考 & 高中统考正式开考 (18/10 - 22/10)',
    type: 'exam',
    isImportant: true,
    termPhase: '初中统考 & 高中统考',
    description: '第53届董总全国华文独立中学初中统一考试与高中统一考试正式开考！'
  },
  {
    id: '2027-10-28',
    date: '2027-10-28',
    month: 10,
    day: 28,
    title: '屠妖节 (Deepavali)',
    type: 'holiday',
    description: '屠妖节与学校教育局额外特假 (Cuti Tambahan KPM)。'
  },

  // === 11 月 (November) - 上课天数: 22 ===
  {
    id: '2027-11-04',
    date: '2027-11-04',
    month: 11,
    day: 4,
    title: '全校班歌比赛 / 田径锦标赛筹备',
    type: 'activity',
    description: '班级合唱班歌比赛；运动健儿角逐全校田径锦标赛。'
  },
  {
    id: '2027-11-06',
    date: '2027-11-06',
    month: 11,
    day: 6,
    title: '教职员专业日 4 - 教学成果发表会',
    type: 'special',
    description: '全校教师年度课题研究与教学创新成果公开汇报。'
  },
  {
    id: '2027-11-15',
    date: '2027-11-15',
    month: 11,
    day: 15,
    title: '联课 24 - 日星颁奖礼',
    type: 'activity',
    isImportant: true,
    description: '隆重颁发全校最高荣誉日星奖章、学术优异奖与杰出社团奖。'
  },
  {
    id: '2027-11-20',
    date: '2027-11-20',
    month: 11,
    day: 20,
    title: '2027 年度高中毕业典礼',
    type: 'activity',
    isImportant: true,
    description: '高三毕业生拨穗礼成，唱响骊歌，踏上人生新征途。'
  },
  {
    id: '2027-11-24',
    date: '2027-11-24',
    month: 11,
    day: 24,
    title: '高一 (S1) 华文戏剧比赛',
    type: 'activity',
    description: '高一年级华文舞台剧原创比赛展演。'
  },
  {
    id: '2027-11-26',
    date: '2027-11-26',
    month: 11,
    day: 26,
    title: '2027 学年度休业仪式',
    type: 'activity',
    isImportant: true,
    description: '全校师生齐聚举行学年总结及休业礼。'
  },
  {
    id: '2027-11-27',
    date: '2027-11-27',
    month: 11,
    day: 27,
    title: '年终假期辅导班 (27/11 - 3/12)',
    type: 'special',
    description: '基础强化与重点科目年终辅导提升课程。'
  },

  // === 12 月 (December) - 上课天数: 3 ===
  {
    id: '2027-12-04',
    date: '2027-12-04',
    month: 12,
    day: 4,
    title: '年终大假 (学校长假 4/12 - 31/12)',
    type: 'holiday',
    isImportant: true,
    description: '全校学生年终假期开始。'
  },
  {
    id: '2027-12-11',
    date: '2027-12-11',
    month: 12,
    day: 11,
    title: '华教之旅 (日新独中承办)',
    type: 'activity',
    description: '传承马来西亚华教历史寻根与文教交流考察活动。'
  },
  {
    id: '2027-12-25',
    date: '2027-12-25',
    month: 12,
    day: 25,
    title: '圣诞节 (Christmas Day)',
    type: 'holiday',
    description: '公共假期。'
  },
  {
    id: '2027-12-28',
    date: '2027-12-28',
    month: 12,
    day: 28,
    title: '校务会议 / 班导师会议',
    type: 'meeting',
    description: '全校教职员筹备 2028 学年开学工作，联课首席与学科主任会议。'
  },
  {
    id: '2027-12-29',
    date: '2027-12-29',
    month: 12,
    day: 29,
    title: '全国华文独中统考放榜',
    type: 'exam',
    isImportant: true,
    description: '董总全国统考成绩隆重放榜，日新学子喜摘硕果。'
  },
  {
    id: '2027-12-31',
    date: '2027-12-31',
    month: 12,
    day: 31,
    title: '2028 年度新生始业辅导营',
    type: 'activity',
    isImportant: true,
    description: '热烈欢迎 2028 学年度初一新生报到与适应性始业营。'
  }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: '日新独中荣获 2024 年度全槟华文独中华语辩论赛总冠军',
    date: '2025-05-18',
    category: '学术成就',
    summary: '我校辩论队在经历多场强强对话后，凭借扎实的论据与敏捷的思辨能力，勇夺本届赛会常年杯！',
    content: '大山脚日新独中辩论队在刚落幕的全槟华文独中华语辩论赛中力克群雄，勇夺桂冠。辩论队员在立论深度、现场反应及团队配合上展现了高超水准，其中高三理科班林同学更斩获最佳辩手荣誉。董事长及校长特发贺信赞扬指导老师与同学们的辛勤付出。',
    image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&w=800&q=80',
    featured: true,
  },
  {
    id: 'news-2',
    title: '2026 学年度初一新生入学考试报名正式启动',
    date: '2025-05-12',
    category: '校务公告',
    summary: '欢迎全马及槟威各华小应届毕业生报考，即日起开放线上及现场报名，提供奖助学金申请。',
    content: '大山脚日新独中秉承“敬爱勤诚”校训，致力于培养具备中华文化素养与全球视野的跨时代英才。2026年度初一新生保送与入学试报名通道已正式开放。凡品学兼优或家境清寒之学生，均可申请校友会与董教总设立之助学奖学金。',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    featured: true,
  },
  {
    id: 'news-3',
    title: '“科技与人文交融”：全新AI创客实验室与STEAM中心落成启用',
    date: '2025-04-28',
    category: '学生活动',
    summary: '由热心校友与社会贤达联合赞助之智能创客空间正式投入使用，配置全套3D打印机、Arduino开发套件与AI机器人训练平台。',
    content: '为紧跟全球教育数智化变革，日新独中怀德科技楼三楼正式改建为现代STEAM创客中心。新中心集成了人工智能基础演练机房、竞赛级机器人测试台以及物联网项目工作台，让独中生在兼顾人文传统的同时，抢先掌握前沿数理工程技术。',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    id: 'news-4',
    title: '弦歌不辍：日新独中华乐团暨管乐团年度联合音乐晚会圆满举行',
    date: '2025-04-15',
    category: '文娱体育',
    summary: '两团联袂于黄景荣大礼堂献艺，动人心弦的传统民乐与磅礴交响曲震撼全场，逾千名嘉宾校友齐聚一堂。',
    content: '当晚演奏曲目融合了中西经典，《大山脚的回响》、《黄河大合唱》改编版以及现代电影配乐博得在场观众雷鸣掌声。此次音乐会亦为音乐室添置乐器筹得款项，展现了日新独中深厚扎实的艺术美育成果。',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    id: 'news-5',
    title: '深化国际教育交流：台湾清华大学及中国上海复旦大学代表团到访日新',
    date: '2025-03-30',
    category: '外界交流',
    summary: '两所顶尖大学招生组深入座谈，为高三毕业班学子开启多元海外升学绿色推荐通道。',
    content: '多所知名海内外大学到访我校并签署升学合作意向，为我校毕业生提供专项全额与半额奖学金名额。日新独中历届统考文凭备受全球顶尖学府公认，每年有近85%毕业生顺利进入海内外一流高等院校深造。',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    featured: false,
  }
];

export const SCHOOL_FACILITIES: Facility[] = [
  {
    id: 'fac-1',
    nameZh: '现代化智慧数字图书馆',
    nameEn: 'Smart Digital Library & Learning Commons',
    category: '教学科研',
    description: '典藏逾八万册中英文优质书籍，配置自动化RFID借还系统、高速电子学术数据库终端、静音研讨室与休闲阅览区，为全校师生打造高水准的研究与思考港湾。',
    features: ['80,000+ 藏书量', 'RFID自助借还系统', '多功能学术研讨间', '空调静音自修区'],
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
    capacity: '350人同时在席',
    location: '综合大楼 2楼至3楼'
  },
  {
    id: 'fac-2',
    nameZh: '怀德综合大礼堂 (黄景荣礼堂)',
    nameEn: 'Grand Auditorium & Cultural Centre',
    category: '历史文化',
    description: '可容纳两千余人的现代化演艺中心，配备剧院级声学吊顶、专业Stage Lighting灯光系统、P2.5超清LED巨幕及环绕立体声，是大型典礼与文艺演出的殿堂。',
    features: ['专业声学剧场设计', '超清P2.5全彩LED大屏', '中央智能空调', '专属演员化妆更衣室'],
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
    capacity: '2,200人',
    location: '主校区中央礼堂'
  },
  {
    id: 'fac-3',
    nameZh: 'STEAM 科技创客与AI实验室',
    nameEn: 'STEAM Maker Space & AI Robotics Lab',
    category: '教学科研',
    description: '配备工业级3D打印设备、激光雕刻切割机、机械臂与Python/C++编程工作站，培育学生解决跨学科实际问题的动手创新力。',
    features: ['高精度激光雕刻机', '十余台多材料3D打印机', 'VEX与FTC机器人赛道', 'AI边缘计算实验板'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    capacity: '60人/批次',
    location: '科技楼 304室'
  },
  {
    id: 'fac-4',
    nameZh: '理化生多维科学实验室',
    nameEn: 'Advanced Sciences Research Labs',
    category: '教学科研',
    description: '分为物理实验室、化学精密分析室、生物显微解剖室，配有防爆通风橱、无菌操作台及数码高倍显微镜，完全符合独中统考实验考核最高规格。',
    features: ['独立防爆通风橱系统', '数码物联显微摄像设备', '紧急冲淋安全装置', '专业废液回收系统'],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
    capacity: '每室45人',
    location: '实验大楼 2-4楼'
  },
  {
    id: 'fac-5',
    nameZh: '全天候室内多功能体育馆',
    nameEn: 'Indoor Sports Arena & Gymnasium',
    category: '体育文娱',
    description: '标准枫木减震地板，设有标准篮球场、排球场及6副专业羽毛球场，并附设器械健身房，鼓励学生德智体群美全方位发展。',
    features: ['国际认证减震实木地板', '电子计分记时系统', '专业排羽网球多用场地', '力量训练器械中心'],
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
    capacity: '看台800人',
    location: '体育馆大楼'
  },
  {
    id: 'fac-6',
    nameZh: '华乐与管乐演练厅',
    nameEn: 'Chinese Orchestra & Symphonic Band Hall',
    category: '体育文娱',
    description: '专为大型乐团排练设立的专业隔音排练厅，拥有阶梯式声学坐席与多间独立琴房，培育出无数在国际比赛斩获大奖的杰出乐手。',
    features: ['专业声学扩散墙与吸音材料', '恒温乐器贮藏室', '独立小琴房8间', '专业定音鼓与打击乐组'],
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
    capacity: '120人乐团',
    location: '艺文楼 4楼'
  },
  {
    id: 'fac-7',
    nameZh: '现代化男女生学生宿舍',
    nameEn: 'Modern Student Boarding Hostel',
    category: '生活辅导',
    description: '为外坡学子提供如家般温馨安全的寄宿环境。配有全天候门禁安保、冷热水卫浴、自修晚自习室、洗衣房及专业宿舍生活辅导老师全程照护。',
    features: ['冷暖空调与专属学习桌椅', '24小时闭路电视与门禁卡', '夜间晚自习监督与辅导', '营养配餐健康食堂'],
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
    capacity: '400床位',
    location: '日新寄宿苑'
  },
  {
    id: 'fac-8',
    nameZh: '校史馆与中华文化长廊',
    nameEn: 'School History Museum & Heritage Gallery',
    category: '历史文化',
    description: '陈列日新自1918年创校逾百载的峥嵘历史文献、创办人先驱事迹、历年统考金榜、校友杰出勋绩与南洋华文教育发展珍贵文物。',
    features: ['百年校史珍贵文物文献', '多媒体互动触摸展台', '书法与水墨画陈列廊', '校友捐建纪念墙'],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    capacity: '常设展厅',
    location: '行政楼 1楼大厅'
  }
];

export const RECRUITMENT_LIST: RecruitmentJob[] = [
  {
    id: 'job-1',
    title: '高中物理 / 化学科全职教师 (Physics / Chemistry Teacher)',
    department: '理科教学教研组',
    type: '全职 (Full-time)',
    urgent: true,
    requirements: [
      '持有大学相关专业本科或硕士文凭（理学士/教育学优先）',
      '熟悉董总华文独中高中理科统考大纲及实验操作',
      '具教育热诚，良好的师德、责任心与班级沟通协调能力',
      '具有统考或IGCSE/STPM教学经验者优先录用'
    ],
    responsibilities: [
      '负责高中理化科课程授课及实验课安全指导',
      '配合教务处规划段考、期考出题与阅卷工作',
      '担任班主任或联课课外活动顾问老师',
      '积极参与校内外教学观摩与专业技能培训'
    ],
    deadline: '2025-07-31'
  },
  {
    id: 'job-2',
    title: '初/高中英语专任教师 (English Language Teacher)',
    department: '英文教研组',
    type: '全职 (Full-time)',
    urgent: true,
    requirements: [
      '英语语言学、英语教育（TESL/TEFL）或相关领域大学学士学位',
      '优异的英语口语与书面表达能力，具备启发式教学思维',
      '善于运用多媒体教学激发学生英文口语与思辨兴趣',
      '具备剑桥国际英语或雅思相关备考辅导经验更佳'
    ],
    responsibilities: [
      '承担各年级日常英语教学及听力口语实训',
      '参与统考英语与CEFR标准衔接教材研发',
      '协助筹备校园英语周及辩论演讲培训'
    ],
    deadline: '2025-08-15'
  },
  {
    id: 'job-3',
    title: '资讯科技与编程创客教师 (IT & Computer Science Teacher)',
    department: '电脑资讯组',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '计算机科学、软件工程、人工智能或相关信息科技专业学位',
      '熟练掌握 Python, C++, HTML/JS 等基础编程语言与算法教学',
      '有带领学生参与机器人竞赛（如VEX/RoboRave）经验者优先考虑'
    ],
    responsibilities: [
      '教授初中电脑常识及高中资讯科技选修课程',
      '指导AI创客社团与程序设计竞赛队训练',
      '协同维护校内智能教学平台及教学系统'
    ],
    deadline: '2025-08-31'
  },
  {
    id: 'job-4',
    title: '全职学生心理辅导老师 (Student Counselor)',
    department: '辅导处',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '心理咨询、临床心理学、教育辅导等相关学系毕业',
      '具备马来西亚注册辅导员资格（K.B.; P.A.）优先',
      '耐心、善于倾听，具备青春期青少年心理危机干预能力'
    ],
    responsibilities: [
      '开展个别学生学业心理与情绪心理咨询辅导',
      '组织生涯规划讲座与升学辅导指导',
      '定期举办亲子教育工作坊与心理健康宣导'
    ],
    deadline: '2025-07-15'
  },
  {
    id: 'job-5',
    title: '宿舍全职生活辅导教官 / 舍监 (Hostel Warden / Boarding Supervisor)',
    department: '宿舍管理处',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '高中或大专以上学历，品行端正，生活作风严谨',
      '具备爱心、耐心及良好的组织纪律观念',
      '需常住学校宿舍，具备基础急救常识（拥有急救证书者优先）'
    ],
    responsibilities: [
      '督导寄宿生日常作息、就寝秩序、晚自习与个人内务卫生',
      '处理寄宿生突发伤病及日常就医照料',
      '协助宿舍委员会策划宿舍文娱与体育联谊活动'
    ],
    deadline: '2025-08-20'
  }
];
