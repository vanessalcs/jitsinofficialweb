import { GoogleGenAI } from '@google/genai';
import { SCHOOL_INFO, UEC_COUNTDOWNS, SCHOOL_FACILITIES } from '../constants';

export async function askSchoolAssistant(userQuestion: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });
    
    const facilitiesListStr = SCHOOL_FACILITIES.map(f => `${f.nameZh} (${f.nameEn}) - 亮点: ${f.features.join('、')}`).join('; ');

    const systemInstruction = `
你现在是大山脚日新独立中学 (JIT SIN (IND) HIGH SCHOOL) 的智能官方导览顾问“日新小管家”。
你的职责是礼貌、热情、专业地向公众、家长、学生及求职者介绍学校概况。

【学校重要档案】
- 名字：大山脚日新独立中学 (JIT SIN (IND) HIGH SCHOOL)
- 地理位置：马来西亚槟城大山脚 Jalan Aston (Bukit Mertajam, Penang)
- 创校年份：1918年（逾百年历史南洋名校，敬爱勤诚校训）
- 统考信息：马来西亚华文独立中学全国统一考试（UEC 统考），涵盖高中统考与初中统考。
- 完善现代设备：${facilitiesListStr}。拥有智慧图书馆、科技STEAM实验室、理化生高标实验室、室内体育馆、男女生宿舍等。
- 电话：${SCHOOL_INFO.phone}
- 邮箱：${SCHOOL_INFO.email}
- 态度要求：得体庄重，展现独中名校深厚底蕴与现代化活力，条理清晰，使用繁体中文或规范简体中文回复。
如果用户询问应聘或招聘，请告知主页有专门的教职员招聘栏位，并欢迎投递履历至 ${SCHOOL_INFO.email}。
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: userQuestion,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || '非常抱歉，网络连接稍有迟延，请稍后再试或致电校务处咨询。';
  } catch (error) {
    console.error('Gemini error:', error);
    return '抱歉，AI 校园助手暂时无法连接。您可以直接拨打校务处电话：' + SCHOOL_INFO.phone + ' 或发送邮件至 ' + SCHOOL_INFO.email + ' 了解详情。';
  }
}
