import { NewsItem, Facility, RecruitmentJob, CountdownConfig, PortalConfig, PortalType } from './types';

export const SCHOOL_INFO = {
  nameZh: '大山脚日新独立中学',
  nameEn: 'JIT SIN (IND) HIGH SCHOOL',
  motto: '敬爱勤朴',
  established: '1918',
  address: 'Jalan Aston, 14000 Bukit Mertajam, Pulau Pinang, Malaysia',
  phone: '+604-539 6023 / +604-539 9621',
  email: 'info@jitsin-ind.edu.my',
  admissionEmail: 'admission@jitsin-ind.edu.my',
  workingHours: '星期一至星期五: 7:30 AM - 4:30 PM | 星期六: 8:00 AM - 12:30 PM',
};

// 2027 统考官方考期倒计时配置（完全按照 2027 校历核定版）
export const UEC_COUNTDOWNS: CountdownConfig[] = [
  {
    id: 'uec-senior',
    name: '2027 年第 53 届全国华文独立中学高中统考 (Senior UEC)',
    shortName: '高中统考正考 (S.M.3)',
    category: '高中统考',
    targetDate: '2027-10-15T08:00:00+08:00',
    endDate: '2027-10-22',
    durationText: '2027年10月15日（星期五）至 10月22日（星期五）',
    description: '董总全国华文独中高中统一考试，涵盖高三理科、文商科全部学术科目，是通往全球顶尖大学直接报读本科的重要国际文凭。',
    quote: '十年寒窗磨利剑，今朝出鞘斩长鲸。日新健儿，奋力拼搏！'
  },
  {
    id: 'uec-junior',
    name: '2027 年第 53 届全国华文独立中学初中统考 (Junior UEC)',
    shortName: '初中统考正考 (J.M.3)',
    category: '初中统考',
    targetDate: '2027-10-15T08:00:00+08:00',
    endDate: '2027-10-19',
    durationText: '2027年10月15日（星期五）至 10月19日（星期二）',
    description: '董总全国华文独中初中统一考试，检验初中三年母语教育、三语能力与数理基础成果，奠定高中卓越分流根基。',
    quote: '学海无涯苦作舟，书山有路勤为径。打好根基，迎战初统！'
  },
  {
    id: 'uec-art',
    name: '2027 年高中统考美术科与平面设计科 (UEC Art & Design Practical)',
    shortName: '统考美术设计专业考',
    category: '专业术科',
    targetDate: '2027-10-10T08:00:00+08:00',
    endDate: '2027-10-11',
    durationText: '10月10日（美术科实操）/ 10月11日（平面设计专业考）',
    description: '高中美术与设计班全国专业术科考核，考核素描、色彩、平面构成、水彩与创意设计表现力。',
    quote: '妙笔生花绘丹青，巧手匠心夺天工。日新美设，独占鳌头！'
  },
  {
    id: 'uec-grad-exam',
    name: '2027 年初三 (J3) 及高三 (S3) 毕业大考 (J3 & S3 Graduation Exams)',
    shortName: 'J3/S3 毕业大考',
    category: '毕业考',
    targetDate: '2027-09-13T08:00:00+08:00',
    endDate: '2027-09-22',
    durationText: '2027年9月13日（星期一）至 9月22日（星期三）',
    description: '毕业班统考前最重要全真模拟与毕业评定考核，严密按照董总考务规程施考，查缺补漏，备战统考。',
    quote: '毕业试炼扬帆起，蓄力冲刺踏浪行。知不足而奋进，望远山而力行！'
  },
  {
    id: 'uec-results',
    name: '2027 年董总全国华文独立中学统考成绩放榜日 (UEC Results Day)',
    shortName: '全国统考放榜日',
    category: '放榜',
    targetDate: '2027-12-29T09:00:00+08:00',
    durationText: '2027年12月29日（星期三）放榜',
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
    title: '校园平台',
    subtitle: 'Jit Sin Portal',
    description: '供在校学生、家长及教师登入的校园平台：出勤、购买课本和簿册、打卡检查。',
    iconName: 'GraduationCap',
    badge: '师生与家长',
    features: ['出勤', '购买课本和簿册', '打卡检查'],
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
    content: '大山脚日新独中秉承“敬爱勤朴”校训，致力于培养具备中华文化素养与全球视野的跨时代英才。2026年度初一新生保送与入学试报名通道已正式开放。凡品学兼优或家境清寒之学生，均可申请校友会与董教总设立之助学奖学金。',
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
    id: 'fac-computer-lab',
    nameZh: '电脑室',
    nameEn: 'Computer Lab',
    category: '教学科研',
    description: '宽敞明亮的电脑室，学生每人一台一体式电脑，座位整齐编号，配备投影设备与冷气空调，适合信息科技课程、电脑实习与上机练习。',
    features: ['一人一机一体式电脑', '座位编号，管理有序', '天花板投影设备', '冷气空调环境'],
    image: '/facilities/computer-lab.jpg',
    location: '校园内'
  },
  {
    id: 'fac-clock-tower',
    nameZh: '钟楼',
    nameEn: 'Clock Tower',
    category: '历史文化',
    description: '钟楼是日新独中最具代表性的建筑之一，楼前广场铺设红砖，旁立国旗与州旗，楼上标示「日新中学 JIT SIN HIGH SCHOOL 1959」，见证学校的发展历程。',
    features: ['校园地标建筑', '楼上标示 1959', '红砖广场', '典礼与集会场地'],
    image: '/facilities/clock-tower.jpg',
    location: '校园内'
  },
  {
    id: 'fac-huai-de-hall',
    nameZh: '怀德堂',
    nameEn: 'Huai De Hall',
    category: '历史文化',
    description: '怀德堂是学校的礼堂，建筑外墙标示「怀德堂 1961」，前方为开阔的草场与绿树，背靠青山，是学校举行集会、典礼与活动的重要场所。',
    features: ['建于 1961 年', '学校礼堂', '前方开阔草场', '青山环绕'],
    image: '/facilities/huai-de-hall.jpg',
    location: '校园内'
  },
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
    id: 'job-counselor',
    title: '辅导教师',
    department: '教师招聘',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '具辅导、心理学或相关系大学学士学位。',
      '具备良好的聆听、沟通与协调能力，能协助学生处理情绪、学习及人际关系问题。',
      '重视学生隐私，具责任感及耐心；有学校辅导工作经验者优先考虑。',
      '对教育工作充满热忱，工作态度积极主动，具良好的问题处理能力。',
      '能独立备课、管理课堂秩序，并配合学校教学安排。'
    ],
    responsibilities: [],
    deadline: ''
  },
  {
    id: 'job-computer-teacher',
    title: '电脑教师（两位）',
    department: '教师招聘',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '具备电脑科学、资讯科技或相关领域专业知识及教学能力。',
      '熟悉编程基础、办公软件及数码应用，能指导学生进行实作学习。',
      '具电脑科教学、程式设计或相关教学活动指导经验者优先考虑。',
      '具相关科系大学学士学位，对教育工作充满热忱。',
      '工作态度积极主动，具责任感、耐心及良好的问题处理能力。',
      '能独立备课、管理课堂秩序，并配合学校教学安排。'
    ],
    responsibilities: [],
    deadline: ''
  },
  {
    id: 'job-hostel-assistant',
    title: '宿舍助理（男女各一位）',
    department: '职员招聘',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '至少拥有统考 (UEC) 或 SPM 文凭。',
      '具备基本电脑操作能力。',
      '能掌握三语（华语、英语、马来语）者优先考虑。',
      '工作态度积极主动、细心负责，具耐心、良好的沟通协调及问题处理能力。',
      '能独立完成工作，配合团队及学校相关工作安排，并按时完成任务。'
    ],
    responsibilities: [
      '负责协助管理宿舍事务及照顾住宿生生活起居。'
    ],
    deadline: ''
  },
  {
    id: 'job-school-worker',
    title: '校工',
    department: '职员招聘',
    type: '全职 (Full-time)',
    urgent: false,
    requirements: [
      '具相关工作经验者优先考虑。',
      '工作态度积极主动、细心负责，具耐心、良好的沟通协调及问题处理能力。',
      '能独立完成工作，配合团队及学校相关工作安排，并按时完成任务。'
    ],
    responsibilities: [
      '负责校园清洁、环境整理及校方安排的相关工作。'
    ],
    deadline: ''
  }
];
