
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface GrammarItem {
  id: string;
  title: string;
  en: string;
  icon: string;
  difficulty: string;
  progress: number; // 0-100
  bestScore: number | null;
}

const INITIAL_CATEGORIES = [
  {
    id: 'tenses',
    title: '时态探险 Tenses',
    items: [
      { id: 'past_simple', title: '一般过去时', en: 'Past Simple', icon: 'history', difficulty: 'Easy', progress: 60, bestScore: 85 },
      { id: 'present_continuous', title: '现在进行时', en: 'Present Continuous', icon: 'pending', difficulty: 'Easy', progress: 30, bestScore: 70 },
      { id: 'future_simple', title: '一般将来时', en: 'Future Simple', icon: 'fast_forward', difficulty: 'Normal', progress: 0, bestScore: null },
      { id: 'present_perfect', title: '现在完成时', en: 'Present Perfect', icon: 'task_alt', difficulty: 'Hard', progress: 0, bestScore: null },
    ]
  },
  {
    id: 'syntax',
    title: '句法逻辑 Syntax',
    items: [
      { id: 'passive_voice', title: '被动语态', en: 'Passive Voice', icon: 'sync', difficulty: 'Normal', progress: 100, bestScore: 95 },
      { id: 'relative_clauses', title: '定语从句', en: 'Relative Clauses', icon: 'link', difficulty: 'Hard', progress: 10, bestScore: 40 },
    ]
  }
];

const GrammarListView: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const [categories] = useState(INITIAL_CATEGORIES);

  return (
    <div className={`flex flex-col h-full overflow-hidden font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-gray-900'}`}>
      <header className={`px-4 py-4 flex items-center gap-4 border-b shrink-0 relative z-[100] shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <button 
          onClick={() => navigate(-1)} 
          className={`size-11 flex items-center justify-center rounded-2xl active:scale-90 transition-all cursor-pointer relative z-[110] ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <div>
          <h2 className="text-base font-black tracking-tight">英语语法练习</h2>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">English Grammar Practice</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8 custom-scroll pb-24">
        {categories.map(category => (
          <section key={category.id} className="space-y-4">
            <h3 className="px-1 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{category.title}</h3>
            <div className="grid grid-cols-1 gap-3">
              {category.items.map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate('/grammar/topic', { state: { topic: item } })}
                  className={`p-5 rounded-[2.5rem] border transition-all group active:scale-[0.98] text-left ${
                    isDarkMode 
                    ? 'bg-slate-900 border-slate-800 hover:border-emerald-500/30' 
                    : 'bg-white border-gray-100 hover:border-emerald-500 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`size-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isDarkMode ? 'bg-slate-950 text-emerald-500' : 'bg-emerald-50 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white'
                      }`}>
                        <span className="material-symbols-outlined !text-2xl">{item.icon}</span>
                      </div>
                      <div>
                        <p className="text-sm font-black tracking-tight">{item.title}</p>
                        <p className="text-[10px] text-gray-400 font-bold">{item.en}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       {item.bestScore !== null ? (
                         <div className="flex flex-col items-end">
                           <span className="text-[10px] font-black text-emerald-500 italic">Best: {item.bestScore}%</span>
                           <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase mt-1 ${
                             item.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-600' :
                             item.difficulty === 'Normal' ? 'bg-blue-100 text-blue-600' : 'bg-rose-100 text-rose-600'
                           }`}>{item.difficulty}</span>
                         </div>
                       ) : (
                         <span className="text-[8px] font-black text-gray-300 bg-gray-50 px-2 py-1 rounded-full uppercase tracking-tighter">New Skill</span>
                       )}
                    </div>
                  </div>

                  {/* Progress Section */}
                  <div className="space-y-1.5 px-1">
                    <div className="flex justify-between items-center text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      <span>Progress</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 transition-all duration-1000" 
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </main>

      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default GrammarListView;
