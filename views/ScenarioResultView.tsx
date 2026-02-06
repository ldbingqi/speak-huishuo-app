
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ScenarioResultView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get dynamic scores from location state
  const { 
    score = 85, 
    metrics = { fluency: 88, vocab: 72, grammar: 95 } 
  } = location.state || {};

  const [animatedScore, setAnimatedScore] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    const contentTimer = setTimeout(() => setShowContent(true), 600);
    return () => {
      clearTimeout(timer);
      clearTimeout(contentTimer);
    };
  }, [score]);

  const getResultConfig = () => {
    if (score >= 90) {
      return {
        title: 'EXCELLENT',
        zhTitle: '表现惊艳',
        color: 'text-amber-500',
        stroke: '#f59e0b',
        bg: 'bg-amber-50',
        icon: 'workspace_premium',
        desc: '你的回复极其迅速且精准，词汇运用丰富，语法几乎无懈可击！',
        btn: 'bg-amber-500 shadow-amber-200'
      };
    } else if (score >= 70) {
      return {
        title: 'GOOD JOB',
        zhTitle: '表现出色',
        color: 'text-emerald-500',
        stroke: '#10b981',
        bg: 'bg-emerald-50',
        icon: 'verified',
        desc: '整体沟通顺畅，流利度表现亮眼。在词汇深度上仍有提升空间。',
        btn: 'bg-emerald-500 shadow-emerald-200'
      };
    } else {
      return {
        title: 'KEEP GOING',
        zhTitle: '继续努力',
        color: 'text-orange-500',
        stroke: '#f97316',
        bg: 'bg-orange-50',
        icon: 'trending_up',
        desc: '虽然完成了对话，但思考时间较长。建议多进行即兴跟读练习。',
        btn: 'bg-orange-500 shadow-orange-200'
      };
    }
  };

  const cfg = getResultConfig();
  
  // Circle parameters
  const radius = 70;
  const strokeWidth = 10;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const displayMetrics = [
    { label: 'Fluency', val: metrics.fluency, zh: '流利度' },
    { label: 'Vocab', val: metrics.vocab, zh: '词汇量' },
    { label: 'Grammar', val: metrics.grammar, zh: '语法' }
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      {/* Header */}
      <header className="px-4 py-4 flex justify-between items-center shrink-0">
        <button onClick={() => navigate('/')} className="size-10 flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">Assessment</span>
          <h2 className="text-xs font-black text-gray-900">对话结算报告</h2>
        </div>
        <div className="size-10" />
      </header>

      <main className="flex-1 overflow-y-auto px-6 py-4 flex flex-col items-center">
        {/* Score Section */}
        <div className="relative size-52 flex items-center justify-center shrink-0 mt-2 mb-8">
          <svg viewBox="0 0 160 160" className="absolute inset-0 size-full -rotate-90">
            <circle cx="80" cy="80" r={radius} fill="transparent" stroke="#f8fafc" strokeWidth={strokeWidth} />
            <circle 
              cx="80" cy="80" r={radius} fill="transparent" 
              stroke={cfg.stroke} strokeWidth={strokeWidth} 
              strokeDasharray={circumference} 
              style={{ strokeDashoffset, transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col items-center z-10 animate-in zoom-in-95 duration-500">
            <span className={`text-6xl font-black ${cfg.color} tracking-tighter`}>{animatedScore}</span>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest -mt-1">Score</span>
          </div>
        </div>

        {/* Status Badge */}
        <div className={`mb-8 transition-all duration-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex flex-col items-center gap-2">
            <div className={`px-4 py-1.5 rounded-full ${cfg.bg} ${cfg.color} flex items-center gap-2 border border-current/10`}>
               <span className="material-symbols-outlined !text-sm filled-icon">{cfg.icon}</span>
               <span className="text-[10px] font-black uppercase tracking-widest">{cfg.title}</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">{cfg.zhTitle}</h1>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className={`w-full bg-slate-50/80 border border-slate-100 p-5 rounded-[2.5rem] relative transition-all duration-700 delay-150 ${showContent ? 'opacity-100 translate-y-0 shadow-sm' : 'opacity-0 translate-y-4'}`}>
          <div className="absolute -top-3 left-8 bg-white border border-slate-100 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">AI Tutor Feedback</span>
          </div>
          <p className="text-slate-600 text-xs leading-relaxed font-medium">
            {cfg.desc}
          </p>
        </div>

        {/* Progress Metrics */}
        <div className={`w-full mt-8 space-y-5 transition-all duration-700 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {displayMetrics.map((m, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between items-end px-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black text-slate-800 uppercase tracking-tight">{m.label}</span>
                  <span className="text-[9px] text-slate-400 font-bold">{m.zh}</span>
                </div>
                <span className="text-[11px] font-black text-slate-900">{m.val}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${cfg.btn} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: showContent ? `${m.val}%` : '0%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Buttons */}
      <footer className={`p-6 space-y-3 bg-white border-t border-slate-50 transition-all duration-700 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <button 
          onClick={() => navigate('/dialogue')}
          className={`w-full py-4.5 rounded-2xl text-black font-black text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-xl ${cfg.btn}`}
        >
          <span className="material-symbols-outlined font-bold">refresh</span>
          再试一次 (Retry)
        </button>
        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 rounded-2xl bg-white text-slate-400 font-bold text-sm border-2 border-slate-100 active:bg-slate-50 transition-all flex items-center justify-center"
        >
          回到主页 Home
        </button>
      </footer>
    </div>
  );
};

export default ScenarioResultView;
