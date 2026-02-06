
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getExplanation } from '../geminiService';

const TOTAL_STEPS = 10;

const GrammarExerciseView: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const topic = location.state?.topic || { id: 'default', title: '一般过去时', en: 'Past Simple' };

  const [step, setStep] = useState(1);
  const [correctCount, setCorrectCount] = useState(0);
  const [answer, setAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFinished) {
      navigate('/grammar');
    } else {
      if (window.confirm('练习尚未完成，确认退出吗？')) {
        navigate('/grammar/topic', { state: { topic }, replace: true });
      }
    }
  };

  const currentQuestion = useMemo(() => {
    const questions = [
      { text: "Yesterday I ____ (go) to the park.", hint: "昨天我去了公园。", correct: "went" },
      { text: "She ____ (be) happy to see you last night.", hint: "昨晚她见到你很高兴。", correct: "was" },
      { text: "They ____ (watch) a movie two hours ago.", hint: "两小时前他们看了电影。", correct: "watched" },
      { text: "We ____ (have) dinner at a nice restaurant.", hint: "我们在一家不错的餐厅吃了晚饭。", correct: "had" },
      { text: "It ____ (rain) heavily last weekend.", hint: "上周末雨下得很大。", correct: "rained" },
      { text: "I ____ (buy) a new phone yesterday.", hint: "我昨天买了一部新手机。", correct: "bought" },
      { text: "He ____ (not see) the news this morning.", hint: "他今天早上没看新闻。", correct: "didn't see" },
      { text: "____ you (finish) your homework yet?", hint: "你完成作业了吗？", correct: "did" },
      { text: "My father ____ (teach) me how to drive.", hint: "我父亲教我如何开车。", correct: "taught" },
      { text: "They ____ (leave) for Beijing on Monday.", hint: "他们周一动身去北京了。", correct: "left" }
    ];
    return questions[(step - 1) % questions.length];
  }, [step]);

  const isCorrectAnswer = answer.trim().toLowerCase() === currentQuestion.correct.toLowerCase();

  const handleSubmit = async () => {
    if (!answer.trim()) return;
    if (isCorrectAnswer) setCorrectCount(prev => prev + 1);
    setIsSubmitted(true);
    setIsLoading(true);
    try {
      const exp = await getExplanation(`Grammar topic: ${topic.en}. Question: "${currentQuestion.text}". User answered: "${answer}". Correct: "${currentQuestion.correct}". 请作为资深英语老师，针对该语法点进行解析。`);
      setExplanation(exp || '解释生成中...');
    } catch (e) {
      setExplanation('AI 助教暂时离开了实验室，请参考正确答案。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(prev => prev + 1);
      setIsSubmitted(false);
      setAnswer('');
      setExplanation('');
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const finalScore = Math.round((correctCount / TOTAL_STEPS) * 100);
    return (
      <div className={`flex flex-col h-full items-center justify-center p-8 text-center transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-gray-900'}`}>
        <div className="size-24 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center text-white mb-8 shadow-2xl shadow-emerald-200 animate-in zoom-in">
          <span className="material-symbols-outlined !text-5xl">celebration</span>
        </div>
        <h1 className="text-3xl font-black mb-2">练习完成!</h1>
        <p className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-10">Challenge Complete</p>
        <div className="w-full grid grid-cols-2 gap-4 mb-12">
           <div className={`p-6 rounded-[2rem] border flex flex-col items-center transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-emerald-50 border-emerald-100'}`}>
             <span className="text-3xl font-black text-emerald-500">{correctCount}/{TOTAL_STEPS}</span>
             <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Correct</span>
           </div>
           <div className={`p-6 rounded-[2rem] border flex flex-col items-center transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-blue-50 border-blue-100'}`}>
             <span className="text-3xl font-black text-blue-500">{finalScore}%</span>
             <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mt-1">Accuracy</span>
           </div>
        </div>
        <button 
          onClick={() => navigate('/grammar')}
          className="w-full h-16 bg-gray-900 text-white font-black rounded-[1.8rem] shadow-xl active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          返回列表 (Finish)
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full overflow-hidden relative font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-gray-50 text-gray-900'}`}>
      <header className={`px-4 py-4 flex flex-col shrink-0 border-b shadow-sm relative z-[1000] ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <div className="flex items-center justify-between mb-3">
          <button 
            type="button"
            onClick={handleBack} 
            className={`size-11 flex items-center justify-center rounded-2xl active:scale-75 transition-all cursor-pointer pointer-events-auto relative ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
          >
            <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
          </button>
          <div className="text-center px-4 flex-1 truncate">
            <h2 className="font-black text-[9px] text-emerald-500 uppercase tracking-widest mb-0.5">{topic.en}</h2>
            <h2 className="font-black text-sm truncate">{topic.title}</h2>
          </div>
          <div className="size-11 flex items-center justify-center font-black text-emerald-500 text-xs">{step}/{TOTAL_STEPS}</div>
        </div>
        <div className="flex gap-1 h-1.5 px-4 mb-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} className={`flex-1 rounded-full transition-all duration-500 ${i + 1 < step ? 'bg-emerald-500' : i + 1 === step ? 'bg-emerald-300 animate-pulse' : isDarkMode ? 'bg-slate-800' : 'bg-gray-100'}`} />
          ))}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-5 space-y-6 custom-scroll pb-24 z-10">
        <div className={`p-8 rounded-[3rem] shadow-sm border space-y-5 relative overflow-hidden transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
           <div className="flex items-center gap-2">
             <span className="bg-emerald-500/10 text-emerald-500 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/20">Question {step}</span>
           </div>
           <h3 className="text-2xl font-black leading-snug tracking-tight">
             {currentQuestion.text.split('____').map((part, i, arr) => (
               <React.Fragment key={i}>
                 {part}
                 {i < arr.length - 1 && (
                   <span className={`mx-2 border-b-4 px-3 min-w-[60px] inline-block text-center transition-colors ${
                     isSubmitted 
                     ? (isCorrectAnswer ? 'text-emerald-500 border-emerald-500' : 'text-rose-500 border-rose-500') 
                     : 'text-emerald-500 border-emerald-500'
                   }`}>
                     {answer || '____'}
                   </span>
                 )}
               </React.Fragment>
             ))}
           </h3>
           <p className="text-gray-400 text-xs italic font-medium">{currentQuestion.hint}</p>
        </div>

        <div className="space-y-4">
           {!isSubmitted && (
             <div className="space-y-2">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Type your answer</label>
               <input 
                 value={answer}
                 onChange={(e) => setAnswer(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                 className={`w-full h-16 rounded-2xl px-6 text-xl font-black focus:ring-4 outline-none transition-all ${
                   isDarkMode 
                   ? 'bg-slate-900 border-slate-800 focus:ring-emerald-500/10 text-white' 
                   : 'bg-white border-gray-100 focus:ring-emerald-500/10 shadow-inner'
                 }`}
                 placeholder="Input here..."
               />
             </div>
           )}

           {!isSubmitted ? (
             <button 
               onClick={handleSubmit}
               disabled={!answer.trim()}
               className={`w-full h-16 bg-emerald-500 text-black font-black rounded-3xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all text-sm uppercase tracking-widest disabled:opacity-50`}
             >
               提交答案 (Submit)
             </button>
           ) : (
             <div className={`rounded-[3rem] p-8 border space-y-6 animate-in slide-in-from-bottom-6 duration-700 shadow-xl ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
               <div className={`flex flex-col gap-3 p-5 rounded-2xl border-2 transition-all ${isCorrectAnswer ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`material-symbols-outlined filled-icon !text-2xl ${isCorrectAnswer ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isCorrectAnswer ? 'check_circle' : 'cancel'}
                      </span>
                      <span className={`font-black text-base ${isCorrectAnswer ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isCorrectAnswer ? '回答正确！' : '回答有误'}
                      </span>
                    </div>
                  </div>
                  {!isCorrectAnswer && (
                    <div className="text-2xl font-black text-rose-600 tracking-tight pl-8">
                      {currentQuestion.correct}
                    </div>
                  )}
               </div>
               <div className="space-y-4">
                 <div className="flex items-center gap-3">
                   <div className="size-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-black shadow-lg">
                     <span className="material-symbols-outlined !text-xl font-black">psychology</span>
                   </div>
                   <h4 className={`font-black text-base ${isDarkMode ? 'text-emerald-400' : 'text-emerald-900'}`}>AI 助教深度解析</h4>
                 </div>
                 {isLoading ? (
                   <div className="space-y-3">
                     <div className="h-2.5 bg-emerald-200/50 rounded-full w-full animate-pulse"></div>
                     <div className="h-2.5 bg-emerald-200/50 rounded-full w-5/6 animate-pulse"></div>
                   </div>
                 ) : (
                   <div className={`text-sm leading-relaxed font-medium whitespace-pre-wrap ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                     {explanation}
                   </div>
                 )}
               </div>
               <button 
                 onClick={handleNext}
                 className={`w-full h-16 rounded-[1.8rem] font-black flex items-center justify-center gap-2 text-sm uppercase tracking-widest shadow-xl transition-all active:scale-95 ${
                   isDarkMode ? 'bg-emerald-500 text-black shadow-emerald-500/20' : 'bg-gray-900 text-white shadow-gray-200'
                 }`}
               >
                 {step < TOTAL_STEPS ? '下一题 Next Question' : '查看最终报告 Final Result'}
                 <span className="material-symbols-outlined font-black">arrow_forward</span>
               </button>
             </div>
           )}
        </div>
      </main>
      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default GrammarExerciseView;
