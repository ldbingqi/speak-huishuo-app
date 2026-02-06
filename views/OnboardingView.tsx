
import React, { useState } from 'react';

interface OnboardingViewProps {
  onComplete: () => void;
}

const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  
  const content = [
    {
      title: 'AI 实景对话',
      subtitle: 'AI Scenario Dialogue',
      desc: 'Practice real-world English conversations with our intelligent AI tutor anytime, anywhere.',
      icon: 'smart_toy'
    },
    {
      title: '沉浸式单词记忆',
      subtitle: 'Immersive Learning',
      desc: 'Master thousands of words through scientific memory curves and immersive scenarios.',
      icon: 'menu_book'
    },
    {
      title: '标准音标训练',
      subtitle: 'Native Pronunciation',
      desc: 'Refine your accent with visual phonetics guides and real-time AI feedback.',
      icon: 'record_voice_over'
    }
  ];

  const next = () => {
    if (step < content.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <header className="p-6 flex justify-end shrink-0">
        <button onClick={onComplete} className="text-gray-400 font-bold text-xs uppercase tracking-widest">Skip</button>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center px-8 py-4">
        <div className="relative w-full aspect-square flex items-center justify-center mb-10 max-w-[240px]">
          <div className="w-full h-full rounded-full bg-emerald-50 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-emerald-500/5 rounded-full blur-3xl scale-150"></div>
            <div className="z-10 size-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center border border-emerald-100">
              <span className="material-symbols-outlined text-emerald-500 !text-6xl">{content[step].icon}</span>
            </div>
          </div>
        </div>

        <div className="text-center space-y-4">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{content[step].subtitle}</p>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              {content[step].title}
            </h1>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-[260px] mx-auto">{content[step].desc}</p>
        </div>
      </main>

      <footer className="p-10 flex flex-col items-center gap-6 shrink-0">
        <div className="flex gap-2">
          {content.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? 'w-8 bg-emerald-500' : 'w-2 bg-gray-200'}`} />
          ))}
        </div>
        <button onClick={next} className="size-14 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-xl shadow-emerald-100 active:scale-90 transition-all">
          <span className="material-symbols-outlined !text-3xl font-bold">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
};

export default OnboardingView;
