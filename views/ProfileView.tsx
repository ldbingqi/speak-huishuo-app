
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LearningStats } from '../types';

interface ProfileViewProps {
  stats: LearningStats;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ stats, isDarkMode, toggleTheme }) => {
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem('logged');
    localStorage.removeItem('onboarded');
    localStorage.removeItem('has_set_goals');
    localStorage.removeItem('super_admin'); // 清除超级管理员标记
    // 不清除学习数据
    setShowLogoutConfirm(false);
    navigate('/login');
  };

  const handleNotImplemented = () => {
    alert('该功能即将推出！');
  };

  const handleManagementClick = (label: string) => {
    switch (label) {
      case '学习目标设置':
        navigate('/goal-setting');
        break;
      case '我的生词本':
        navigate('/wordbook');
        break;
      case '错题回顾':
        navigate('/wordbook', { state: { filter: 'wrong' } });
        break;
      default:
        break;
    }
  };

  const handleSettingsClick = (label: string) => {
    switch (label) {
      case '帮助与反馈':
        showToast('感谢反馈，我们将尽快处理！');
        break;
      case '关于慧说英语':
        navigate('/about');
        break;
      default:
        break;
    }
  };

  return (
    <div className={`flex flex-col h-full pb-20 transition-colors duration-500 relative ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      {toast && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-[200] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-gray-900/90 backdrop-blur-md text-white px-6 py-2.5 rounded-full shadow-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest">
            {toast}
          </div>
        </div>
      )}

      <header className={`px-4 pt-12 pb-8 flex items-center justify-between transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="flex items-center gap-4">
          <div className={`size-20 rounded-full border-4 overflow-hidden shadow-xl ${isDarkMode ? 'border-slate-800' : 'border-emerald-100'}`}>
            <img src="https://picsum.photos/seed/user/200" className="w-full h-full object-cover" alt="Profile" />
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight">Learner_99</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="bg-emerald-500 text-black text-[9px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest shadow-sm shadow-emerald-500/20">Elite Learner</span>
              <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>已获得 {stats.totalPoints} 积分</p>
            </div>
          </div>
        </div>
        <button className={`size-11 rounded-2xl flex items-center justify-center transition-all active:scale-90 ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-gray-50 text-gray-400'}`}>
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <main className="flex-1 p-4 space-y-6 overflow-y-auto custom-scroll">
        {/* Stats Grid */}
        <div className={`p-6 rounded-[2.5rem] shadow-sm border flex gap-8 transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-1.5 text-gray-400">
              <span className="material-symbols-outlined text-sm">schedule</span>
              <span className="text-[9px] font-black uppercase tracking-widest">学习总时长</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black">12.5</span>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-tighter">hrs</span>
            </div>
            <p className="text-emerald-500 text-[10px] font-black">+1.2 hrs 今日</p>
          </div>
          <div className={`w-px transition-colors ${isDarkMode ? 'bg-slate-800' : 'bg-gray-100'}`} />
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-1.5 text-gray-400">
              <span className="material-symbols-outlined text-sm">auto_stories</span>
              <span className="text-[9px] font-black uppercase tracking-widest">掌握单词数</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black">{stats.wordsMastered}</span>
              <span className="text-gray-400 text-xs font-bold uppercase tracking-tighter">words</span>
            </div>
            <p className="text-emerald-500 text-[10px] font-black">+25 本周</p>
          </div>
        </div>

        {/* Theme Switching Toggle */}
        <div className={`p-6 rounded-[2.5rem] border flex items-center justify-between transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <div className="flex items-center gap-4">
            <div className={`size-11 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-amber-50 text-amber-500'}`}>
              <span className="material-symbols-outlined filled-icon">{isDarkMode ? 'dark_mode' : 'light_mode'}</span>
            </div>
            <div>
              <span className="font-black text-sm">{isDarkMode ? '深夜学习模式' : '白天清晰模式'}</span>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">App Display Theme</p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className={`w-14 h-8 rounded-full p-1 transition-all duration-300 relative ${isDarkMode ? 'bg-indigo-600' : 'bg-slate-200'}`}
          >
            <div className={`size-6 bg-white rounded-full shadow-md transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </button>
        </div>

        {/* Action Menu */}
        <section className="space-y-3">
          <h3 className="px-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">学习管理 Management</h3>
          <div className={`rounded-[2.5rem] overflow-hidden border shadow-sm transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            {[
              { icon: 'tune', label: '学习目标设置', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
              { icon: 'menu_book', label: '我的生词本', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
              { icon: 'edit_notifications', label: '错题回顾', color: 'text-red-500', bg: 'bg-red-500/10' }
            ].map((item, i) => (
              <div
                key={i}
                data-clickable="true"
                onClick={() => handleManagementClick(item.label)}
                className={`flex items-center justify-between p-5 border-b last:border-0 cursor-pointer active:scale-95 transition-all ${isDarkMode ? 'border-slate-800 hover:bg-slate-800/50' : 'border-gray-50 hover:bg-gray-50'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`size-11 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center`}><span className="material-symbols-outlined">{item.icon}</span></div>
                  <span className="font-black text-sm">{item.label}</span>
                </div>
                <span className="material-symbols-outlined text-gray-300">chevron_right</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="px-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">系统设置 Settings</h3>
          <div className={`rounded-[2.5rem] overflow-hidden border shadow-sm transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            {[
              { icon: 'help_center', label: '帮助与反馈' },
              { icon: 'info', label: '关于慧说英语' }
            ].map((item, i) => (
              <div
                key={i}
                data-clickable="true"
                onClick={() => handleSettingsClick(item.label)}
                className={`flex items-center justify-between p-5 border-b last:border-0 cursor-pointer active:scale-95 transition-all ${isDarkMode ? 'border-slate-800 hover:bg-slate-800/50' : 'border-gray-50 hover:bg-gray-50'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`size-11 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-slate-800 text-slate-500' : 'bg-gray-50 text-gray-400'}`}><span className="material-symbols-outlined">{item.icon}</span></div>
                  <span className="font-black text-sm">{item.label}</span>
                </div>
                <span className="material-symbols-outlined text-gray-300">chevron_right</span>
              </div>
            ))}
          </div>
        </section>

        <button
          onClick={() => { localStorage.removeItem('logged'); navigate('/login'); }}
          className={`w-full py-5 font-black text-sm rounded-[1.8rem] border shadow-sm active:bg-red-50 transition-all mb-8 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-red-400' : 'bg-white border-gray-100 text-red-500'}`}
        >
          退出当前账号 Sign Out
        </button>
      </main>
      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default ProfileView;
