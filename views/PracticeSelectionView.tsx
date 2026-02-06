
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PracticeSelectionView: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();

  return (
    <div className={`flex flex-col h-full overflow-hidden relative font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      <header className={`px-4 py-4 flex items-center gap-4 border-b shrink-0 relative z-[100] shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <button 
          onClick={() => navigate(-1)} 
          className={`size-11 flex items-center justify-center rounded-2xl active:scale-90 transition-all cursor-pointer relative z-[110] ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <h2 className="text-base font-black tracking-tight">专项技能训练</h2>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        {/* 音标卡片 */}
        <div 
          onClick={() => navigate('/phonetics')}
          className={`p-7 rounded-[3rem] border shadow-sm flex flex-col items-center gap-5 cursor-pointer hover:shadow-xl active:scale-95 transition-all group ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'
          }`}
        >
          <div className="size-20 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 shadow-inner">
            <span className="material-symbols-outlined !text-4xl font-black">mic</span>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-black tracking-tight">44个国际音标</h3>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Phonetics Master</p>
            <div className="mt-4 flex gap-1 justify-center">
                <span className="text-emerald-500 text-[8px] font-black bg-emerald-500/10 px-2.5 py-1 rounded-full uppercase tracking-tighter border border-emerald-500/10">AI 发音纠正</span>
                <span className="text-emerald-500 text-[8px] font-black bg-emerald-500/10 px-2.5 py-1 rounded-full uppercase tracking-tighter border border-emerald-500/10">唇形同步</span>
            </div>
          </div>
        </div>

        {/* 语法卡片 - 已修改标题为 语法修炼 */}
        <div 
          onClick={() => navigate('/grammar')}
          className={`p-7 rounded-[3rem] border shadow-sm flex flex-col items-center gap-5 cursor-pointer hover:shadow-xl active:scale-95 transition-all group ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'
          }`}
        >
          <div className="size-20 rounded-[2rem] bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-inner">
            <span className="material-symbols-outlined !text-4xl font-black">hub</span>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-black tracking-tight">语法修炼</h3>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Grammar Practice</p>
            <div className="mt-4 flex gap-1 justify-center">
                <span className="text-blue-500 text-[8px] font-black bg-blue-500/10 px-2.5 py-1 rounded-full uppercase tracking-tighter border border-blue-500/10">系统化学习</span>
                <span className="text-blue-500 text-[8px] font-black bg-blue-500/10 px-2.5 py-1 rounded-full uppercase tracking-tighter border border-blue-500/10">AI 深度解析</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PracticeSelectionView;
