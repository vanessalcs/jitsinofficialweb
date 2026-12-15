// 第32届（2025–2026）董事会。资料来源：学校官网董事会页面。
export interface BoardPerson { name: string; role: string; photo: string; deceased?: boolean }

const p = (n: number) => `/board/${String(n).padStart(2, '0')}.jpg`;

export const BOARD_ADVISOR: BoardPerson = { name: '郑奕南', role: '会务顾问（已故）', photo: p(1), deceased: true };

export const BOARD_HONORARY: BoardPerson[] = [
  { name: '陈炎顺', role: '荣誉董事', photo: p(2) },
  { name: '古润金', role: '荣誉董事', photo: p(3) },
  { name: '黄荣盛', role: '荣誉董事', photo: p(4) },
  { name: '黄智绪', role: '荣誉董事', photo: p(5) },
  { name: '陈丽莎', role: '荣誉董事', photo: p(6) },
];

export const BOARD_CHAIR: BoardPerson[] = [
  { name: '杨云贵', role: '董事长', photo: p(7) },
  { name: '黄维忠', role: '署理董事长', photo: p(8) },
];

export const BOARD_VICE: BoardPerson[] = [
  { name: '王德恭', role: '副董事长', photo: p(9) },
  { name: '陈行庆', role: '副董事长', photo: p(10) },
  { name: '伍汉勋', role: '副董事长', photo: p(11) },
  { name: '王仲文', role: '副董事长', photo: p(12) },
  { name: '黄和森', role: '副董事长', photo: p(13) },
  { name: '陈睦来', role: '副董事长', photo: p(14) },
];

export const BOARD_OFFICERS: BoardPerson[] = [
  { name: '郑克林', role: '总务（已故）', photo: p(15), deceased: true },
  { name: '杨筌贵', role: '代总务', photo: p(16) },
  { name: '杨来卫', role: '副总务', photo: p(17) },
  { name: '谢克进', role: '副总务', photo: p(18) },
  { name: '郑力宁', role: '副总务', photo: p(19) },
  { name: '叶燕新', role: '财政', photo: p(20) },
  { name: '郭雅民', role: '副财政', photo: p(21) },
  { name: '鲍家隆', role: '查账', photo: p(22) },
  { name: '李抒芩', role: '查账', photo: p(23) },
  { name: '林金励', role: '监学', photo: p(24) },
  { name: '温贵旺', role: '监学', photo: p(25) },
  { name: '李添霖', role: '中文书', photo: p(26) },
  { name: '蔡伟彬', role: '国、英文书', photo: p(27) },
];

export const BOARD_MEMBERS: string[] = '高级拿督锺佺樻、拿督林顺兴、拿督黄清德、拿督斯里王振祥、拿督陈嘉强医生、拿督洪丽香、准拿督洪贵兴、准拿督马顺财、准拿督彭玟贵、准拿督许亚历、准拿督黄基川、准拿督温志伦、准拿督王水佑、拿督杨仁德、洪光权、温振隆、曾良益、符气墐、符儒杰、何耀冠、顾国荣、许怀章、郭继成、赖炳辉、李丽金、李瑞春、罗竣传、准拿督罗达新、黄荣加、黄天龙、拿督王嵣荃硕士、黄国贺、黄伟桐、陈朝德、陈昶潗、准拿督陈威燕、陈如壮、陈坤福、陈丽恩、郑槟週、张明坚、张锡河、叶锦贵'.split('、');
