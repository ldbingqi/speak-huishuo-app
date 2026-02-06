
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LearningStats } from '../types';

interface Task {
  id: string;
  icon: string;
  title: string;
  pts: number;
  status: 'claim' | 'todo' | 'done';
  path?: string;
}

interface TasksViewProps {
  stats: LearningStats;
  onAddPoints?: (amount: number) => void;
  isDarkMode: boolean;
}

const TasksView: React.FC<TasksViewProps> = ({ stats, onAddPoints, isDarkMode }) => {
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);
  
  // 初始化任务列表状态
  const [tasks, setTasks] = useState<Task[]>([
    { id: 't1', icon: 'menu_book', title: '学习10个单词', pts: 10, status: 'claim', path: '/wordbook' },
    { id: 't2', icon: 'forum', title: '1个场景对话', pts: 15, status: 'todo', path: '/scenarios' },
    { id: 't3', icon: 'mic', title: '发音纠正练习', pts: 5, status: 'done', path: '/phonetics' }
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleClaim = (id: string, pts: number) => {
    // 更新本地任务状态
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'done' } : t));
    
    // 调用全局积分更新
    if (onAddPoints) {
      onAddPoints(pts);
    }
    
    showToast(`+${pts} 积分 领取成功！`);
  };

  const handleTodo = (path?: string) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className={`flex flex-col h-full pb-20 relative font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Toast 提示 */}
      {toast && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-gray-900/90 backdrop-blur-md text-white px-6 py-2.5 rounded-full shadow-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest">
            {toast}
          </div>
        </div>
      )}

      <header className={`border-b px-4 py-4 sticky top-0 z-20 shadow-sm transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className={`size-11 flex items-center justify-center rounded-2xl active:scale-90 transition-all border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-100'}`}
          >
            <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
          </button>
          <div className="text-center">
            <h2 className="text-base font-black tracking-tight">任务中心</h2>
            <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Mission Center</p>
          </div>
          <button className={`size-11 flex items-center justify-center rounded-2xl active:scale-90 transition-all border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-100'}`}>
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-5 space-y-6 overflow-y-auto custom-scroll">
        {/* 积分看板 */}
        <div className={`p-6 rounded-[2.5rem] shadow-sm border flex flex-col gap-2 relative overflow-hidden group transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <div className="absolute -right-4 -top-4 size-20 bg-emerald-500/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <div className="flex justify-between items-center relative z-10">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">当前积分 TOTAL POINTS</p>
            <span className="text-[9px] font-black text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">Point Rules</span>
          </div>
          <div className="flex items-baseline gap-2 relative z-10">
            <span className="text-5xl font-black">{stats.totalPoints}</span>
            <span className="text-emerald-500 font-black text-sm uppercase tracking-widest">积分</span>
          </div>
        </div>

        {/* 每日进度 */}
        <div className={`p-6 rounded-[2.5rem] shadow-sm border space-y-4 transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
           <div className="flex justify-between items-center px-1">
             <h3 className="font-black text-sm">今日任务进度</h3>
             <div className="flex items-baseline gap-1">
               <span className="text-emerald-500 font-black text-lg">{tasks.filter(t => t.status === 'done').length}</span>
               <span className="text-gray-400 font-black text-xs">/ {tasks.length}</span>
             </div>
           </div>
           <div className={`h-2 rounded-full overflow-hidden shadow-inner p-0.5 ${isDarkMode ? 'bg-slate-800' : 'bg-gray-50'}`}>
             <div 
               className="h-full bg-emerald-500 rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(16,185,129,0.3)]" 
               style={{ width: `${(tasks.filter(t => t.status === 'done').length / tasks.length) * 100}%` }}
             ></div>
           </div>
        </div>

        {/* 每日任务列表 */}
        <section className="space-y-4">
          <h3 className="px-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">每日任务 DAILY MISSIONS</h3>
          <div className="space-y-3">
             {tasks.map((t) => (
               <div 
                 key={t.id} 
                 className={`p-4.5 rounded-[2rem] border transition-all duration-300 flex items-center justify-between ${
                   t.status === 'done' 
                   ? 'opacity-50 grayscale bg-gray-50 border-gray-100' 
                   : isDarkMode 
                     ? 'bg-slate-900 border-slate-800 shadow-sm' 
                     : 'bg-white border-gray-50 shadow-sm'
                 }`}
               >
                 <div className="flex items-center gap-4">
                    <div className={`size-12 rounded-2xl flex items-center justify-center shadow-inner transition-colors ${
                      t.status === 'done' 
                      ? 'bg-gray-200 text-gray-400' 
                      : isDarkMode 
                        ? 'bg-slate-800 text-emerald-500' 
                        : 'bg-emerald-50 text-emerald-500'
                    }`}>
                      <span className="material-symbols-outlined !text-2xl">{t.icon}</span>
                    </div>
                    <div>
                      <p className="font-black text-sm">{t.title}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="material-symbols-outlined !text-[12px] text-emerald-500 filled-icon">monetization_on</span>
                        <p className="text-[10px] text-emerald-500 font-black tracking-widest">+{t.pts} 积分</p>
                      </div>
                    </div>
                 </div>

                 {t.status === 'claim' && (
                    <button 
                      onClick={() => handleClaim(t.id, t.pts)}
                      className="bg-emerald-500 text-black px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-90 transition-all border-b-4 border-emerald-600"
                    >
                      领取 CLAIM
                    </button>
                 )}
                 {t.status === 'todo' && (
                    <button 
                      onClick={() => handleTodo(t.path)}
                      className="bg-white border-2 border-emerald-500 text-emerald-500 px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-90 transition-all shadow-sm"
                    >
                      去完成
                    </button>
                 )}
                 {t.status === 'done' && (
                    <div className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-100 border-gray-200'}`}>
                      <span className="material-symbols-outlined text-gray-400 !text-sm font-black">check_circle</span>
                      <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">已领取</span>
                    </div>
                 )}
               </div>
             ))}
          </div>
        </section>

        {/* 成就勋章区块 */}
        <section className="space-y-4">
          <h3 className="px-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">成就勋章 BADGES</h3>
          <div className="grid grid-cols-3 gap-4 pb-10">
            <div className={`p-5 rounded-[2.5rem] border shadow-sm flex flex-col items-center gap-3 transition-transform hover:scale-105 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'}`}>
               <div className="size-16 rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 flex items-center justify-center shadow-xl border-4 border-white"><span className="material-symbols-outlined text-white text-3xl filled-icon">workspace_premium</span></div>
               <p className="text-[10px] font-black uppercase tracking-tight text-center leading-tight">7天坚持<br/><span className="text-[8px] opacity-40">Streak</span></p>
            </div>
            <div className={`p-5 rounded-[2.5rem] border shadow-sm flex flex-col items-center gap-3 transition-transform hover:scale-105 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-50'}`}>
               <div className="size-16 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-600 flex items-center justify-center shadow-xl border-4 border-white"><span className="material-symbols-outlined text-white text-3xl filled-icon">chat</span></div>
               <p className="text-[10px] font-black uppercase tracking-tight text-center leading-tight">初次对话<br/><span className="text-[8px] opacity-40">Chatter</span></p>
            </div>
            <div className={`p-5 rounded-[2.5rem] flex flex-col items-center gap-3 opacity-40 grayscale ${isDarkMode ? 'bg-slate-800' : 'bg-gray-100'}`}>
               <div className="size-16 rounded-full bg-gray-300 flex items-center justify-center shadow-inner border-4 border-white/50"><span className="material-symbols-outlined text-gray-400 text-3xl">lock</span></div>
               <p className="text-[10px] font-black uppercase tracking-tight text-center leading-tight">词汇大师<br/><span className="text-[8px] opacity-40">Locked</span></p>
            </div>
          </div>
        </section>
      </main>
      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default TasksView;
