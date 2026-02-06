
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutView: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();

  return (
    <div className={`flex flex-col h-full overflow-hidden transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-gray-900'}`}>
      <header className={`px-4 py-4 flex items-center gap-4 border-b shrink-0 relative z-[100] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <button 
          onClick={() => navigate(-1)} 
          className={`size-11 flex items-center justify-center rounded-2xl active:scale-90 transition-all ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <div>
          <h2 className="text-base font-black tracking-tight">关于慧说英语</h2>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">About Smart Speak English</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-8 flex flex-col items-center">
        <div className="mt-12 mb-8 flex flex-col items-center animate-in fade-in duration-700">
          <div className="size-24 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-500/20 mb-6">
            <span className="material-symbols-outlined text-white !text-5xl">translate</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-center">慧说英语</h1>
          <p className="text-emerald-500 font-black text-xs mt-1 uppercase tracking-[0.3em]">Version 2.5.0</p>
        </div>

        <div className={`w-full p-8 rounded-[3rem] border shadow-sm leading-relaxed space-y-6 ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-50 border-gray-100 text-gray-600'}`}>
          <p className="text-sm font-medium">
            慧说英语是一款基于最新生成式 AI 技术的智能英语学习应用。我们致力于通过沉浸式的对话场景、科学的单词记忆法以及精准的发音矫正，帮助学习者突破“哑巴英语”的困境。
          </p>
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-emerald-500">verified</span>
              <span className="text-xs font-bold">由 Google Gemini 驱动的 AI 对话核心</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-emerald-500">verified</span>
              <span className="text-xs font-bold">针对中国学习者定制的语法与音标课程</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-emerald-500">verified</span>
              <span className="text-xs font-bold">离线单词库与多维学习数据分析</span>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-12 pb-8 text-center space-y-2 opacity-30">
          <p className="text-[10px] font-black uppercase tracking-widest">© 2024 Smart Speak AI Team</p>
          <p className="text-[8px] font-bold">All rights reserved.</p>
        </div>
      </main>
    </div>
  );
};

export default AboutView;
