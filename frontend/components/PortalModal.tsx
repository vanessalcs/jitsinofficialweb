import React, { useState } from 'react';
import { PortalConfig, PortalType } from '../types';
import { PORTALS_DATA, SCHOOL_INFO } from '../constants';
import { logPortalAccess } from '../services/firebaseService';
import { 
  GraduationCap, 
  CreditCard, 
  ShieldAlert, 
  X, 
  Lock, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';

interface PortalModalProps {
  portalType: PortalType | null;
  onClose: () => void;
}

export const PortalModal: React.FC<PortalModalProps> = ({ portalType, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  if (!portalType) return null;

  const currentPortal: PortalConfig = PORTALS_DATA.find(p => p.id === portalType) || PORTALS_DATA[0];

  const getPortalIcon = (id: PortalType) => {
    switch (id) {
      case 'campus':
        return <GraduationCap className="w-6 h-6 text-amber-400" />;
      case 'payment':
        return <CreditCard className="w-6 h-6 text-emerald-400" />;
      case 'admin':
        return <ShieldAlert className="w-6 h-6 text-blue-400" />;
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert('请输入您的账号与密码！');
      return;
    }
    setIsLoading(true);

    // 记录访问日志至 Firebase
    await logPortalAccess(currentPortal.id, username);

    setTimeout(() => {
      setIsLoading(false);
      setLoginSuccess(true);
      setTimeout(() => {
        alert(`验证成功！正在为您转接至 [${currentPortal.title}] 认证服务。\n用户身份：${username}`);
        setLoginSuccess(false);
        setUsername('');
        setPassword('');
        onClose();
      }, 1200);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 animate-in zoom-in-95 duration-200 relative">
        
        {/* Header with official banner */}
        <div className="bg-gradient-to-r from-jitsin-deepred via-jitsin-red to-stone-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center">
              {getPortalIcon(currentPortal.id)}
            </div>
            <div>
              <span className="text-[11px] font-semibold bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                {currentPortal.badge}
              </span>
              <h3 className="text-xl font-bold font-serif text-white mt-1">
                {currentPortal.title}
              </h3>
            </div>
          </div>
          <p className="text-xs text-stone-300 font-sans tracking-wide">
            {currentPortal.subtitle}
          </p>
        </div>

        {/* Portal Features / Intro */}
        <div className="p-6 bg-stone-50 border-b border-stone-200/80">
          <p className="text-xs text-stone-600 leading-relaxed mb-3">
            {currentPortal.description}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {currentPortal.features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[11px] text-stone-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              {currentPortal.id === 'campus' ? '学号 / 家长注册手机号 / 教师编号' : currentPortal.id === 'payment' ? '学生统考学号 / 身份证号码 (IC)' : '行政人员工号 / 电子邮箱'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={currentPortal.id === 'campus' ? '例如: 20248888 或 P012345678' : currentPortal.id === 'payment' ? '例如: 081205-07-xxxx' : 'admin@jitsin-ind.edu.my'}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-stone-700">
                登入密码 (Password)
              </label>
              <button
                type="button"
                onClick={() => alert(`如需重置密码，请联系日新独中资讯处或致电 ${SCHOOL_INFO.phone}`)}
                className="text-[11px] text-jitsin-red hover:underline"
              >
                忘记密码？
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading || loginSuccess}
              className="w-full py-2.5 rounded-xl bg-jitsin-red hover:bg-jitsin-deepred text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loginSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-amber-300" />
                  <span>认证通过，跳转中...</span>
                </>
              ) : isLoading ? (
                <span>安全网关验证中...</span>
              ) : (
                <>
                  <span>安全登入 {currentPortal.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400 text-center pt-2">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>日新独立中学 SSL 256-bit 高强度统一身份认证中心保护</span>
          </div>
        </form>

      </div>
    </div>
  );
};
