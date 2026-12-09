export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: '学术成就' | '校务公告' | '学生活动' | '文娱体育' | '外界交流';
  summary: string;
  content: string;
  image: string;
  featured?: boolean;
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  month: number; // 1 - 12
  day: number;
  weekday?: string;
  title: string;
  type: 'exam' | 'holiday' | 'activity' | 'meeting' | 'special';
  location?: string;
  description: string;
  isImportant?: boolean;
  termPhase?: string; // 标识阶段，如: 第一期考、高中统考、日新黄花艺术季等
}

export interface MonthInfo {
  month: number;
  nameZh: string;
  nameEn: string;
  schoolDays: number;
}

export interface Facility {
  id: string;
  nameZh: string;
  nameEn: string;
  category: '教学科研' | '体育文娱' | '生活辅导' | '历史文化';
  description: string;
  features: string[];
  image: string;
  capacity?: string;
  location: string;
}

export interface RecruitmentJob {
  id: string;
  title: string;
  department: string;
  type: '全职 (Full-time)' | '兼职 (Part-time)';
  requirements: string[];
  responsibilities: string[];
  deadline: string;
  urgent?: boolean;
}

export interface CountdownConfig {
  id: string;
  name: string;
  shortName: string;
  targetDate: string; // ISO String
  endDate?: string;
  durationText?: string;
  description: string;
  quote: string;
  category: '高中统考' | '初中统考' | '专业术科' | '毕业考' | '放榜';
}

// 外部/内部平台单点登录定义
export type PortalType = 'campus' | 'payment' | 'admin';

export interface PortalConfig {
  id: PortalType;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
  features: string[];
  loginUrlPlaceholder: string;
}

// 详细菜单弹窗页面ID
export type MenuSectionId = 
  | 'about'          // 关于日新
  | 'organization'   // 学校组织
  | 'admission'      // 招生专区
  | 'board'          // 董事会
  | 'furtherStudy'   // 升学情报
  | 'joinUs';        // 加入我们
