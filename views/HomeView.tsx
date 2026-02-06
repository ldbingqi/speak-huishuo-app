
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LearningStats } from '../types';

interface HomeViewProps {
  stats: LearningStats;
}

const HomeView: React.FC<HomeViewProps> = ({ stats }) => {
  const navigate = useNavigate();

  // 进度计算：假设目标是每天 60 分钟
  const dailyTarget = 60;
  const progressPercent = Math.min(100, Math.round((stats.learningTimeMinutes / dailyTarget) * 100));

  return (
    <div className="flex flex-col h-full pb-24 overflow-y-auto bg-slate-50/50">
      {/* 顶部个人状态 - 拟物态风格 */}
      <header className="px-6 pt-8 pb-10 bg-white rounded-b-[3rem] shadow-[0_10px_30px_rgba(0,0,0,0.02)] relative">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="size-14 rounded-2xl border-2 border-emerald-400 overflow-hidden shadow-lg p-0.5 bg-white">
                <img src="https://picsum.photos/seed/user/200" alt="Avatar" className="w-full h-full object-cover rounded-[0.6rem]" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white size-6 rounded-lg flex items-center justify-center border-2 border-white text-[10px] font-black">
                LV2
              </div>
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900 leading-none">Hi, Learner!</h2>
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1.5">Your journey continues...</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="bg-orange-50 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 border border-orange-100 shadow-sm shadow-orange-100/50">
              <span className="material-symbols-outlined text-orange-500 text-sm filled-icon">local_fire_department</span>
              <span className="text-orange-700 text-xs font-black">{stats.streak} DAYS</span>
            </div>
          </div>
        </div>

        {/* 每日进度看板 */}
        <div className="bg-emerald-500 p-6 rounded-[2.5rem] text-white shadow-2xl shadow-emerald-200 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-4 left-10 size-1 bg-white rounded-full animate-pulse"></div>
            <div className="absolute bottom-10 right-20 size-2 bg-white rounded-full animate-ping"></div>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <p className="text-emerald-100 text-[10px] font-black uppercase tracking-[0.2em]">Daily Sprint</p>
                <h3 className="text-2xl font-black">今日挑战进度</h3>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black tracking-tighter">{progressPercent}%</span>
                <p className="text-[8px] text-emerald-100/60 font-bold uppercase tracking-widest -mt-1">Completed</p>
              </div>
            </div>

            <div className="relative h-16 w-full flex items-center">
              <div className="absolute h-1.5 w-full bg-black/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white/30 transition-all duration-1000 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>

              <div className="absolute right-0 flex flex-col items-center">
                <div className={`transition-all duration-700 ${progressPercent >= 100 ? 'scale-125 -translate-y-2' : 'scale-100 opacity-60'}`}>
                  <span className={`material-symbols-outlined !text-3xl ${progressPercent >= 100 ? 'text-yellow-300 filled-icon drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]' : 'text-emerald-100'}`}>
                    workspace_premium
                  </span>
                </div>
              </div>

              <div 
                className="absolute transition-all duration-1000 ease-out flex flex-col items-center z-20"
                style={{ left: `calc(${progressPercent}% - 24px)` }}
              >
                <div className="bg-white text-emerald-600 px-2 py-1 rounded-lg text-[8px] font-black mb-1 shadow-md animate-bounce">
                  {stats.learningTimeMinutes} MIN
                </div>
                <div className="relative">
                   <span className="material-symbols-outlined !text-3xl animate-[run_0.6s_infinite] drop-shadow-md">
                    directions_run
                   </span>
                </div>
              </div>
            </div>

            <p className="text-emerald-100/80 text-[10px] font-medium text-center italic">
              {progressPercent >= 100 ? '🎉 目标达成！你是最棒的！' : `加油！再坚持 ${dailyTarget - stats.learningTimeMinutes} 分钟即可登顶！`}
            </p>
          </div>
        </div>
      </header>

      {/* 学习航线布局 */}
      <main className="px-6 -mt-6 space-y-6 relative z-10">
        <div 
          onClick={() => navigate('/scenarios')}
          className="bg-white p-2 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white hover:-translate-y-1 transition-all cursor-pointer group"
        >
          <div className="bg-gray-50 rounded-[2rem] overflow-hidden p-5 flex items-center justify-between gap-4">
            <div className="flex gap-4 items-center">
              <div className="size-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-100 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-3xl">hub</span>
              </div>
              <div>
                <h4 className="font-black text-gray-900">AI 智能场景</h4>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Immersive Scenarios</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-emerald-400 font-black">chevron_right</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div 
            onClick={() => navigate('/wordbook')}
            className="bg-white p-5 rounded-[2.5rem] border border-white shadow-lg shadow-slate-200/40 space-y-4 hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className="size-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-indigo-500 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined !text-2xl">auto_stories</span>
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-sm">单词温故</h4>
              <p className="text-indigo-400 text-[8px] font-black uppercase">Vocabulary</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 bg-gray-50 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[60%]"></div>
              </div>
              <span className="text-[8px] font-black text-gray-400">60%</span>
            </div>
          </div>

          <div 
            onClick={() => navigate('/practice-selection')}
            className="bg-white p-5 rounded-[2.5rem] border border-white shadow-lg shadow-slate-200/40 space-y-4 hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className="size-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-rose-500 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined !text-2xl">fitness_center</span>
            </div>
            <div>
              <h4 className="font-black text-gray-900 text-sm">专项技能训练</h4>
              <p className="text-rose-400 text-[8px] font-black uppercase">Skill Training</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 bg-gray-50 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 w-[35%]"></div>
              </div>
              <span className="text-[8px] font-black text-gray-400">35%</span>
            </div>
          </div>
        </div>

        <div onClick={() => navigate('/grammar')} className="p-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl shadow-xl shadow-emerald-200/50 cursor-pointer active:scale-[0.98] transition-all">
          <div className="bg-white/90 backdrop-blur-md rounded-[1.4rem] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                <span className="material-symbols-outlined !text-xl">bolt</span>
              </div>
              <div>
                <h4 className="font-black text-gray-900 text-sm italic">英语语法练习</h4>
                <p className="text-gray-400 text-[9px] font-bold">English Grammar Drills</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-emerald-500 font-black">play_arrow</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-3.5 rounded-3xl border border-gray-50 shadow-sm text-center">
            <p className="text-gray-400 text-[8px] font-black uppercase tracking-tighter">Learning Time</p>
            <p className="text-lg font-black text-gray-900 mt-0.5">{stats.learningTimeMinutes}<span className="text-[9px] ml-0.5">MIN</span></p>
          </div>
          <div className="bg-white p-3.5 rounded-3xl border border-gray-50 shadow-sm text-center">
            <p className="text-gray-400 text-[8px] font-black uppercase tracking-tighter">Words</p>
            <p className="text-lg font-black text-gray-900 mt-0.5">{stats.wordsMastered}</p>
          </div>
          <div className="bg-white p-3.5 rounded-3xl border border-gray-50 shadow-sm text-center">
            <p className="text-gray-400 text-[8px] font-black uppercase tracking-tighter">Accuracy</p>
            <p className="text-lg font-black text-gray-900 mt-0.5">92<span className="text-[9px] ml-0.5">%</span></p>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes run {
          0% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-3px) rotate(5deg); }
          100% { transform: translateY(0) rotate(-5deg); }
        }
      `}</style>
    </div>
  );
};

export default HomeView;
