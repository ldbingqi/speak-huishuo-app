
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SCENARIOS } from '../constants';
import { Difficulty } from '../types';

const ScenariosView: React.FC = () => {
  const navigate = useNavigate();
  const [activeDiff, setActiveDiff] = useState<Difficulty>(Difficulty.JUNIOR);

  const filteredScenarios = SCENARIOS.filter(s => s.difficulty === activeDiff);

  const renderStars = (rating: number) => {
    // Star color logic based on rating value
    let colorClass = 'text-gray-200';
    if (rating === 5) {
      colorClass = 'text-emerald-500';
    } else if (rating >= 3) {
      colorClass = 'text-amber-400';
    } else if (rating >= 1) {
      colorClass = 'text-rose-500';
    }

    return (
      <div className="flex gap-0.5 items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <span 
            key={star} 
            className={`material-symbols-outlined !text-[16px] transition-colors ${
              star <= rating ? `${colorClass} filled-icon` : 'text-gray-100'
            }`}
          >
            grade
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b">
        <h1 className="text-xl font-bold">场景选择 <span className="text-xs font-normal text-gray-400 ml-1">Categories</span></h1>
        <button className="size-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 active:scale-95 transition-transform">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <div className="px-4 pt-6 space-y-4">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text" 
            placeholder="搜索场景类别..." 
            className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {[
            { id: Difficulty.JUNIOR, label: '初级' },
            { id: Difficulty.INTERMEDIATE, label: '中级' },
            { id: Difficulty.ADVANCED, label: '高级' }
          ].map((l) => (
            <button 
              key={l.id} 
              onClick={() => setActiveDiff(l.id)}
              className={`whitespace-nowrap px-8 py-3 rounded-full font-black text-xs transition-all border ${
                activeDiff === l.id 
                ? 'bg-emerald-500 text-black border-emerald-400 shadow-lg shadow-emerald-500/10' 
                : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 p-4 overflow-y-auto pb-24 mt-2">
        {filteredScenarios.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {filteredScenarios.map(s => (
              <div 
                key={s.id} 
                onClick={() => navigate(`/scenarios/${s.id}`)}
                className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-gray-50 flex flex-col gap-3 relative cursor-pointer hover:shadow-xl hover:bg-emerald-50/30 transition-all active:scale-95 group"
              >
                {/* Icon Section */}
                <div className={`size-14 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-colors ${s.color}`}>
                  <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                </div>

                {/* Content Section */}
                <div className="space-y-1">
                  <h3 className="font-black text-gray-900 leading-tight">{s.title}</h3>
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold opacity-80">{s.enTitle}</p>
                </div>

                {/* Rating Section - Now specifically moved below the title area */}
                <div className="pt-1">
                  {renderStars(s.rating)}
                </div>

                {/* Footer Section */}
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50 group-hover:border-emerald-100 transition-colors">
                  <p className="text-[9px] text-emerald-600 font-black uppercase tracking-tighter">
                    {s.lessons} LESSONS
                  </p>
                  <span className="material-symbols-outlined text-sm text-emerald-400 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400 space-y-4">
            <span className="material-symbols-outlined text-6xl opacity-20">hourglass_empty</span>
            <p className="font-bold text-sm">该级别暂无场景，敬请期待</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ScenariosView;
