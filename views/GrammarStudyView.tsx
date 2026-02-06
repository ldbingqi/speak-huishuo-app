
import React, { useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GRAMMAR_STATIC_DATA } from '../grammarData';

const GrammarStudyView: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const topic = location.state?.topic || { id: 'past_simple', title: '一般过去时', en: 'Past Simple' };

  const sections = useMemo(() => {
    return GRAMMAR_STATIC_DATA[topic.id] || null;
  }, [topic.id]);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // 强制回到该主题的选择模式页，防止直接退出到首页
    navigate('/grammar/topic', { state: { topic }, replace: true });
  };

  const SectionTitle = ({ icon, title, color = 'blue' }: { icon: string, title: string, color?: string }) => (
    <div className="flex items-center gap-2 mb-4">
      <div className={`size-8 rounded-lg flex items-center justify-center bg-${color}-500/10 text-${color}-500`}>
        <span className="material-symbols-outlined !text-lg font-black">{icon}</span>
      </div>
      <h3 className="font-black text-sm tracking-tight">{title}</h3>
    </div>
  );

  return (
    <div className={`flex flex-col h-full overflow-hidden relative font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      <header className={`px-4 py-4 flex items-center gap-4 border-b shrink-0 relative z-[1000] shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <button 
          type="button"
          onClick={handleBack} 
          className={`size-11 flex items-center justify-center rounded-2xl active:scale-75 transition-all cursor-pointer pointer-events-auto relative ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <div className="flex-1 truncate">
          <h2 className="text-base font-black tracking-tight">{topic.title}</h2>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">语法深度精讲</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-5 space-y-6 custom-scroll pb-32">
        {!sections ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4 opacity-30">
             <span className="material-symbols-outlined !text-6xl">running_with_errors</span>
             <p className="font-black text-xs uppercase tracking-widest">此语法点解析正在编撰中...</p>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-6">
            <section className={`p-6 rounded-[2.5rem] border shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
              <SectionTitle icon="auto_awesome" title="核心秘籍 / Concept" />
              <p className={`text-sm leading-relaxed font-medium ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                {sections.definition}
              </p>
            </section>
            <section className={`p-6 rounded-[2.5rem] border shadow-sm ${isDarkMode ? 'bg-blue-900/10 border-blue-500/10' : 'bg-blue-50/50 border-blue-100'}`}>
              <SectionTitle icon="architecture" title="句式构造 / Structures" color="blue" />
              <div className={`text-sm leading-relaxed font-bold whitespace-pre-wrap p-4 rounded-2xl ${isDarkMode ? 'bg-slate-800 text-blue-300' : 'bg-white text-blue-700 shadow-inner'}`}>
                {sections.rules}
              </div>
            </section>
            <section className="px-1">
              <SectionTitle icon="label" title="信号词典 / Time Markers" color="amber" />
              <div className="flex flex-wrap gap-2">
                {sections.keywords.map((k, i) => (
                  <span key={i} className={`px-4 py-2 rounded-xl text-xs font-black shadow-sm border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-500' : 'bg-white border-amber-100 text-amber-600'}`}>
                    {k}
                  </span>
                ))}
              </div>
            </section>
            <section className={`p-6 rounded-[2.5rem] border shadow-sm ${isDarkMode ? 'bg-rose-900/10 border-rose-500/10' : 'bg-rose-50/50 border-rose-100'}`}>
              <SectionTitle icon="warning" title="避坑指南 / Common Pitfalls" color="rose" />
              <div className={`text-xs leading-relaxed font-medium italic p-4 rounded-2xl ${isDarkMode ? 'bg-slate-800 text-rose-300' : 'bg-white text-rose-600'}`}>
                {sections.tips}
              </div>
            </section>
            <section className={`p-6 rounded-[2.5rem] border shadow-sm ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
              <SectionTitle icon="format_quote" title="实战金句 / Examples" color="emerald" />
              <div className="space-y-4">
                {sections.examples.map((ex, i) => (
                  <div key={i} className={`p-4 rounded-2xl border-l-4 border-emerald-500 ${isDarkMode ? 'bg-slate-950' : 'bg-emerald-50/30'}`}>
                    <p className="text-sm font-black text-gray-900 dark:text-white leading-tight mb-1">{ex.en}</p>
                    <p className="text-[10px] text-gray-400 font-bold">{ex.zh}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <div className="absolute bottom-24 left-6 right-6 z-[80]">
        <button 
          onClick={() => navigate('/grammar/exercise', { state: { topic } })}
          className={`w-full h-16 rounded-[1.8rem] font-black flex items-center justify-center gap-3 text-sm uppercase tracking-widest shadow-2xl transition-all active:scale-95 ${
            isDarkMode ? 'bg-emerald-500 text-black shadow-emerald-500/20' : 'bg-gray-900 text-white shadow-gray-200'
          }`}
        >
          <span className="material-symbols-outlined font-black">bolt</span>
          开始实战演练 (Try Drill)
        </button>
      </div>

      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default GrammarStudyView;
