
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface AccountLoginViewProps {
  onLogin: () => void;
}

const AccountLoginView: React.FC<AccountLoginViewProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [reminderMsg, setReminderMsg] = useState('请先阅读并勾选同意用户协议');
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');

  const triggerReminder = (msg: string) => {
    setReminderMsg(msg);
    setShowReminder(true);
    setTimeout(() => setShowReminder(false), 3000);
  };

  const handleLoginClick = () => {
    if (!agreed) {
      triggerReminder('请先阅读并勾选同意用户协议');
      return;
    }
    if (!account) {
      triggerReminder('请输入账号');
      return;
    }
    if (!password) {
      triggerReminder('请输入密码');
      return;
    }

    // 🔐 超级管理员账号验证
    if (account === 'admin' && password === 'qweasd') {
      localStorage.setItem('super_admin', 'true');
      localStorage.setItem('logged', 'true');
      localStorage.setItem('onboarded', 'true');
      triggerReminder('✅ 超级管理员登录成功！');
      setTimeout(() => {
        onLogin();
      }, 1000);
      return;
    }

    // 普通用户验证（后续可接入真实验证）
    triggerReminder('账号或密码错误');
  };

  return (
    <div className="flex flex-col h-full p-8 bg-white relative overflow-y-auto">
      {/* Toast Reminder */}
      {showReminder && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300 w-[80%] max-w-[320px]">
          <div className="bg-gray-900/90 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 border border-white/10 text-center justify-center">
            <span className="material-symbols-outlined text-emerald-400 text-sm">info</span>
            <span className="text-xs font-bold">{reminderMsg}</span>
          </div>
        </div>
      )}

      <div className="mt-8 mb-12 flex flex-col items-center animate-in fade-in duration-500">
        <div className="size-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-100 mb-6">
          <span className="material-symbols-outlined text-white !text-4xl">key</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">账号密码登录</h1>
        <p className="text-gray-400 mt-2 text-sm text-center">请使用注册过的账号进行登录</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">账号/手机/邮箱 ACCOUNT</label>
          <div className="flex items-center bg-gray-50 border border-gray-100 rounded-2xl p-4 focus-within:ring-2 focus-within:ring-emerald-500 transition-all">
            <span className="material-symbols-outlined text-gray-400 mr-3 !text-lg">person</span>
            <input
              type="text"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="请输入账号/手机/邮箱"
              className="bg-transparent border-none p-0 flex-1 focus:ring-0 text-gray-900 text-sm"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">密码 PASSWORD</label>
          <div className="flex items-center bg-gray-50 border border-gray-100 rounded-2xl p-4 focus-within:ring-2 focus-within:ring-emerald-500 transition-all">
            <span className="material-symbols-outlined text-gray-400 mr-3 !text-lg">lock</span>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入登录密码"
              className="bg-transparent border-none p-0 flex-1 focus:ring-0 text-gray-900 text-sm"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-emerald-500 transition-colors"
            >
              <span className="material-symbols-outlined !text-lg">{showPassword ? 'visibility' : 'visibility_off'}</span>
            </button>
          </div>
          <div className="flex justify-end">
            <button className="text-[9px] font-black text-gray-400 hover:text-emerald-500 transition-colors uppercase tracking-widest mr-1">忘记密码?</button>
          </div>
        </div>

        <button
          onClick={handleLoginClick}
          className={`w-full py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 font-bold ${agreed ? 'bg-emerald-500 text-black shadow-emerald-100 active:scale-[0.98]' : 'bg-gray-200 text-gray-400 shadow-none cursor-not-allowed'
            }`}
        >
          立即登录
        </button>

        <div className="flex justify-between px-2 pb-8">
          <button
            onClick={() => navigate('/login')}
            className="text-[10px] text-gray-400 hover:text-emerald-500 transition-colors font-bold uppercase tracking-widest"
          >
            返回验证码登录
          </button>
          <button className="text-[10px] text-gray-400 hover:text-emerald-500 transition-colors font-bold uppercase tracking-widest">注册账号</button>
        </div>
      </div>

      <div className="mt-auto flex flex-col items-center gap-4 pb-6">
        <p className="text-[10px] text-gray-300 uppercase tracking-widest font-bold">其他方式登录</p>
        <div className="flex gap-6">
          <div className="size-10 rounded-full border border-gray-100 flex items-center justify-center text-emerald-500 cursor-pointer active:scale-90 transition-all"><span className="material-symbols-outlined !text-xl">chat</span></div>
          <div className="size-10 rounded-full border border-gray-100 flex items-center justify-center text-blue-400 cursor-pointer active:scale-90 transition-all"><span className="material-symbols-outlined !text-xl">alternate_email</span></div>
          <div className="size-10 rounded-full border border-gray-100 flex items-center justify-center text-black cursor-pointer active:scale-90 transition-all"><span className="material-symbols-outlined !text-xl">phone_iphone</span></div>
        </div>

        <div className="flex items-center gap-2.5 mt-2">
          <input
            type="checkbox"
            id="terms-pwd"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="size-4 shrink-0 text-emerald-500 rounded border-gray-300 focus:ring-emerald-500"
          />
          <label htmlFor="terms-pwd" className="text-[10px] text-gray-400 leading-none">
            我已阅读并同意
            <span onClick={(e) => { e.preventDefault(); navigate('/user-agreement'); }} className="text-emerald-500 cursor-pointer font-bold mx-1">用户协议</span>
            和
            <span onClick={(e) => { e.preventDefault(); navigate('/privacy-policy'); }} className="text-emerald-500 cursor-pointer font-bold ml-1">隐私政策</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default AccountLoginView;
