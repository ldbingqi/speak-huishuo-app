
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GrammarModeSelectionView: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const topic = location.state?.topic || { id: 'default', title: '一般过去时', en: 'Past Simple', icon: 'history' };

  // 安全返回逻辑：如果有历史记录则回退，否则强制定向到语法列表页
  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/grammar');
    }
  };

  return (
    <div className={`flex flex-col h-full overflow-hidden relative font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* 提高 z-index 到最高等级，并确保背景不透明 */}
      <header className={`px-4 py-4 flex items-center gap-4 border-b shrink-0 relative z-[1000] shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <button 
          type="button"
          onClick={handleBack} 
          className={`size-11 flex items-center justify-center rounded-2xl active:scale-75 transition-all cursor-pointer pointer-events-auto relative ${isDarkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <div className="flex-1 truncate">
          <h2 className="text-base font-black tracking-tight">{topic.title}</h2>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">{topic.en}</p>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-8 space-y-8 z-10">
        <div className="size-24 bg-blue-500/10 rounded-[2.5rem] flex items-center justify-center text-blue-500 shadow-inner mb-4 animate-in zoom-in duration-500">
          <span className="material-symbols-outlined !text-5xl">{topic.icon}</span>
        </div>

        <div className="text-center mb-6">
          <h3 className="text-2xl font-black mb-2">选择修炼模式</h3>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Select Your Path</p>
        </div>

        <div className="w-full space-y-4">
          <button 
            onClick={() => navigate('/grammar/study', { state: { topic } })}
            className={`w-full p-6 rounded-[2.5rem] border flex items-center gap-5 group transition-all active:scale-95 text-left ${
              isDarkMode ? 'bg-slate-900 border-slate-800 shadow-xl' : 'bg-white border-gray-100 shadow-lg shadow-gray-100'
            }`}
          >
            <div className="size-16 bg-blue-500 rounded-[1.5rem] flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
              <span className="material-symbols-outlined !text-3xl">school</span>
            </div>
            <div className="flex-1">
              <h4 className="font-black text-lg">语法深度精讲</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">Theory & Examples</p>
            </div>
            <span className="material-symbols-outlined text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
          </button>

          <button 
            onClick={() => navigate('/grammar/exercise', { state: { topic } })}
            className={`w-full p-6 rounded-[2.5rem] border flex items-center gap-5 group transition-all active:scale-95 text-left ${
              isDarkMode ? 'bg-slate-900 border-slate-800 shadow-xl' : 'bg-white border-gray-100 shadow-lg shadow-gray-100'
            }`}
          >
            <div className="size-16 bg-emerald-500 rounded-[1.5rem] flex items-center justify-center text-white shadow-lg group-hover:-rotate-12 transition-transform">
              <span className="material-symbols-outlined !text-3xl">bolt</span>
            </div>
            <div className="flex-1">
              <h4 className="font-black text-lg">实战巩固练习</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">Practical Drills</p>
            </div>
            <span className="material-symbols-outlined text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default GrammarModeSelectionView;
