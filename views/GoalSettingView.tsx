
import React, { useState } from 'react';

interface GoalSettingViewProps {
  onComplete: () => void;
}

const GoalSettingView: React.FC<GoalSettingViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0); // 0: Content, 1: Plan
  const [goal, setGoal] = useState('daily');
  const [period, setPeriod] = useState('15');
  const [wordsPerDay, setWordsPerDay] = useState('10');
  const [convoPerDay, setConvoPerDay] = useState('1');
  const [toast, setToast] = useState<{ show: boolean, msg: string }>({ show: false, msg: '' });

  const showToast = (msg: string) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 3000);
  };

  const handleWordsChange = (val: string) => {
    const num = parseInt(val.replace(/\D/g, '')) || 0;
    if (num > 100) {
      showToast('非常有志气！但建议从每天100个开始。');
      setWordsPerDay('100');
    } else {
      setWordsPerDay(num.toString());
    }
  };

  const handleConvoChange = (val: string) => {
    const num = parseInt(val.replace(/\D/g, '')) || 0;
    if (num > 20) {
      showToast('每天20场对话已经负荷拉满啦！');
      setConvoPerDay('20');
    } else {
      setConvoPerDay(num.toString());
    }
  };

  const totalWords = (parseInt(period) || 0) * (parseInt(wordsPerDay) || 0);
  const totalConvo = (parseInt(period) || 0) * (parseInt(convoPerDay) || 0);

  const goalOptions = [
    { id: 'daily', title: '日常口语', img: 'https://picsum.photos/seed/daily/150' },
    { id: 'business', title: '职场商务', img: 'https://picsum.photos/seed/biz/150' },
    { id: 'travel', title: '旅游出行', img: 'https://picsum.photos/seed/trip/150' },
    { id: 'academic', title: '学术研究', img: 'https://picsum.photos/seed/study/150' },
    { id: 'ielts', title: '雅思托福', img: 'https://picsum.photos/seed/ielts/150' },
    { id: 'cet', title: '四六级考试', img: 'https://picsum.photos/seed/cet/150' },
    { id: 'kids', title: '少儿英语', img: 'https://picsum.photos/seed/kids/150' },
    { id: 'medical', title: '医学专业', img: 'https://picsum.photos/seed/med/150' },
    { id: 'it', title: 'IT技术', img: 'https://picsum.photos/seed/tech/150' },
    { id: 'culture', title: '文化交流', img: 'https://picsum.photos/seed/culture/150' },
    { id: 'basic', title: '零基础入门', img: 'https://picsum.photos/seed/zero/150' },
    { id: 'movie', title: '影视配音', img: 'https://picsum.photos/seed/film/150' },
  ];

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleNext = () => {
    if (step === 0) {
      setStep(1);
    } else {
      onComplete();
    }
  };

  const selectedGoalTitle = goalOptions.find(g => g.id === goal)?.title;

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
      {/* Toast Reminder */}
      {toast.show && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-[60] animate-in fade-in slide-in-from-top-4 duration-300 w-[80%] max-w-[280px]">
          <div className="bg-gray-900/90 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 border border-white/10 text-center justify-center">
            <span className="material-symbols-outlined text-emerald-400 text-sm">tips_and_updates</span>
            <span className="text-[10px] font-bold">{toast.msg}</span>
          </div>
        </div>
      )}

      <header className="p-4 flex items-center justify-between shrink-0">
        <button onClick={handleBack} className={`size-10 flex items-center justify-center ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}>
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <div className="flex flex-col items-center">
          <h2 className="font-bold text-sm">{step === 0 ? '选择学习内容' : '制定学习计划'}</h2>
          <div className="flex gap-1 mt-1">
            <div className={`h-1 w-4 rounded-full transition-all ${step === 0 ? 'bg-emerald-500' : 'bg-emerald-100'}`}></div>
            <div className={`h-1 w-4 rounded-full transition-all ${step === 1 ? 'bg-emerald-500' : 'bg-emerald-100'}`}></div>
          </div>
        </div>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto px-6 space-y-6 pb-10">
        {step === 0 ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-1">
              <h1 className="text-xl font-black text-gray-900">你想学习什么？</h1>
              <p className="text-gray-400 text-[10px]">选择一个你感兴趣的领域，我们将为你定制对话场景。</p>
            </div>

            {/* Embedded Scrollable Goal Selection Window */}
            <div className="bg-gray-50 rounded-3xl p-3 border border-gray-100 shadow-inner">
              <div className="h-[420px] overflow-y-auto pr-1 space-y-2 scrollbar-thin scrollbar-thumb-emerald-200">
                <div className="grid grid-cols-2 gap-2 pb-4">
                  {goalOptions.map(g => (
                    <div 
                      key={g.id}
                      onClick={() => setGoal(g.id)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${goal === g.id ? 'border-emerald-500 ring-2 ring-emerald-500/10' : 'border-transparent'}`}
                    >
                      <img src={g.img} className="w-full h-full object-cover" alt={g.title} />
                      <div className={`absolute inset-0 flex items-end p-2 transition-colors ${goal === g.id ? 'bg-emerald-500/30' : 'bg-black/40'}`}>
                        <span className="text-white text-[10px] font-black drop-shadow-sm leading-tight">{g.title}</span>
                      </div>
                      {goal === g.id && (
                        <div className="absolute top-1 right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-md flex items-center justify-center">
                          <span className="material-symbols-outlined !text-[8px] filled-icon">check</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-2 text-center text-gray-300">
                <span className="material-symbols-outlined !text-lg animate-bounce">expand_more</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100 mb-2">
                <span className="material-symbols-outlined !text-xs filled-icon">target</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">{selectedGoalTitle}</span>
              </div>
              <h1 className="text-xl font-black text-gray-900">设定你的学习节奏</h1>
              <p className="text-gray-400 text-[10px]">合理的计划能让你坚持更久，收获更多。</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-widest text-gray-400">计划周期 Plan Duration</h3>
              <div className="flex gap-2">
                {['7', '15', '30'].map(p => (
                  <button 
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all ${period === p ? 'bg-emerald-500 text-black shadow-md' : 'bg-gray-50 text-gray-400 border border-gray-100'}`}
                  >
                    {p}天
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 flex flex-col gap-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="size-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-md"><span className="material-symbols-outlined !text-xl filled-icon">auto_awesome</span></div>
                <h4 className="font-bold text-emerald-900 text-sm">每日学习强度</h4>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-emerald-50">
                  <div className="flex flex-col">
                    <span className="text-emerald-900 text-xs font-black">每日记词</span>
                    <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-tighter">Vocabulary daily</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      inputMode="numeric"
                      value={wordsPerDay}
                      onChange={(e) => handleWordsChange(e.target.value)}
                      className="w-12 h-9 bg-emerald-50 border border-emerald-100 rounded-lg text-center text-sm font-bold text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                    <span className="text-[10px] font-bold text-emerald-900/40">words</span>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-emerald-50">
                  <div className="flex flex-col">
                    <span className="text-emerald-900 text-xs font-black">场景对话</span>
                    <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-tighter">Scenario practice</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      inputMode="numeric"
                      value={convoPerDay}
                      onChange={(e) => handleConvoChange(e.target.value)}
                      className="w-12 h-9 bg-emerald-50 border border-emerald-100 rounded-lg text-center text-sm font-bold text-emerald-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                    <span className="text-[10px] font-bold text-emerald-900/40">times</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-200/50">
                <p className="text-center text-[10px] text-emerald-800 font-medium leading-relaxed">
                  本周期预计掌握 <span className="text-emerald-600 font-black text-xs">{totalWords}</span> 个单词 <br/> 
                  并完成 <span className="text-emerald-600 font-black text-xs">{totalConvo}</span> 场实战对话演练
                </p>
              </div>
            </div>
          </div>
        )}
        
        <button 
          onClick={handleNext} 
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-4 rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm mt-4"
        >
          {step === 0 ? '下一步: 设置计划' : '开启智能学习之旅'}
          <span className="material-symbols-outlined !text-lg font-bold">
            {step === 0 ? 'arrow_forward' : 'celebration'}
          </span>
        </button>
      </main>
    </div>
  );
};

export default GoalSettingView;
