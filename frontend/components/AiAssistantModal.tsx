import React, { useState } from 'react';
import { askSchoolAssistant } from '../services/geminiService';
import { SCHOOL_INFO } from '../constants';
import { Sparkles, X, Send, Bot, User, HelpCircle, Loader2 } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

// Turns web addresses in the assistant's reply into clickable links. Only this site's own pages are linked
// (the reply is AI text, so other addresses stay plain text); no HTML is ever injected.
function renderWithLinks(text: string): React.ReactNode[] {
  return text.split(/(https?:\/\/[^\s<>()（）]+)/g).map((part, i) => {
    if (i % 2 === 0) return part;
    const url = part.replace(/[.,;:!?。，；：！？、]+$/, '');
    const tail = part.slice(url.length);
    let sameSite = false;
    try {
      sameSite = new URL(url).origin === window.location.origin;
    } catch {
      sameSite = false;
    }
    if (!sameSite) return part;
    return (
      <React.Fragment key={i}>
        <a href={url} className="text-jitsin-red underline break-all">
          {url}
        </a>
        {tail}
      </React.Fragment>
    );
  });
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: `您好！我是日新独中智能顾问「日新小管家」。很高兴为您服务！\n您可以向我了解：\n• 学校有哪些现代化设备与实验室？\n• 初一新生入学试与录取要求？\n• 华文独中统考 (UEC) 的课程与备考？\n• 教职员应聘或外坡宿舍寄宿环境？`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    '学校有哪些代表性的现代教学设备？',
    '如何报考日新独中初一新生？',
    '学校学生宿舍的条件与管理如何？',
    '统考文凭可以申请哪些海外名牌大学？'
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await askSchoolAssistant(textToSend);
      setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: '抱歉，系统暂时繁忙，请稍后再试。' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl h-[620px] max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-jitsin-deepred to-jitsin-red p-4 sm:p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-bold shadow">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold font-serif text-base sm:text-lg text-amber-100">
                  日新独中智能校园顾问
                </h3>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-300/40 px-2 py-0.5 rounded-full font-sans">
                  AI 在线
                </span>
              </div>
              <p className="text-[11px] text-stone-300 font-sans">
                基于 Gemini 官方模型 · 实时解答招生、校历、设备与校务
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-stone-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-stone-50 border-b border-stone-200 overflow-x-auto flex gap-2 no-scrollbar">
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-[11px] whitespace-nowrap bg-white border border-stone-200 hover:border-amber-400 hover:text-jitsin-red px-3 py-1 rounded-full text-stone-600 transition-colors shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Chat Message List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-stone-50/50">
          {messages.map((m, index) => (
            <div
              key={index}
              className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-jitsin-red text-amber-300 flex items-center justify-center flex-shrink-0 text-xs shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                  m.role === 'user'
                    ? 'bg-stone-900 text-white rounded-tr-none'
                    : 'bg-white text-stone-800 border border-stone-200 rounded-tl-none font-sans'
                }`}
              >
                {m.role === 'assistant' ? renderWithLinks(m.text) : m.text}
              </div>

              {m.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-stone-300 text-stone-700 flex items-center justify-center flex-shrink-0 text-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-xs text-stone-400">
              <div className="w-8 h-8 rounded-full bg-jitsin-red text-amber-300 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-stone-200 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-jitsin-red" />
                <span>日新小管家正在检索校园档案并组织回复...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-stone-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="询问有关大山脚日新独中设备、课程、统考或招聘..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-4 py-2.5 rounded-xl bg-jitsin-red hover:bg-jitsin-deepred text-white text-xs sm:text-sm font-semibold shadow disabled:opacity-40 transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">发送</span>
            </button>
          </form>
          <p className="text-[10px] text-stone-400 text-center mt-2">
            AI 生成内容仅供参考，具体招生与教务政策请以校务处最终公布为准。
          </p>
        </div>

      </div>
    </div>
  );
};
