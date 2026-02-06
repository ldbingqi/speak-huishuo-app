
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Word } from '../types';
import { getWordStudyDetails, evaluateSentence } from '../geminiService';

type MemoryMode = 'card' | 'quiz' | 'listening' | 'spelling' | 'sentence';

const WordMemoryView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const rawWords: Word[] = location.state?.words || [];
  const mode: MemoryMode = location.state?.mode || 'card';
  const fromScenario = location.state?.fromScenario || false;
  const mission = location.state?.mission || null;
  
  const [trainingList, setTrainingList] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [aiDetails, setAiDetails] = useState<{ sentence: string; translation: string; tip: string } | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [results, setResults] = useState<{ mastered: string[], review: string[] }>({ mastered: [], review: [] });
  const [finished, setFinished] = useState(false);

  const [isEnAudioEnabled, setIsEnAudioEnabled] = useState(true);
  const [isZhAudioEnabled, setIsZhAudioEnabled] = useState(false);

  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [spellingInput, setSpellingInput] = useState('');
  const [showSpellingFeedback, setShowSpellingFeedback] = useState<boolean | null>(null);
  const [spellingAttempts, setSpellingAttempts] = useState(0); 
  
  const [sentenceInput, setSentenceInput] = useState('');
  const [sentenceEvaluation, setSentenceEvaluation] = useState<any>(null);

  const currentWord = trainingList[currentIndex];

  useEffect(() => {
    const shuffled = [...rawWords].sort(() => Math.random() - 0.5);
    setTrainingList(shuffled);
  }, [rawWords]);

  useEffect(() => {
    if (currentWord) {
      if (mode === 'quiz' || mode === 'listening') {
        generateQuizOptions();
      }
      autoPlayWordVoice();
    }
  }, [currentIndex, currentWord, mode]);

  const renderHighlightedWord = (word: string) => {
    return word.split('').map((char, index) => {
      const isVowel = /[aeiouAEIOU]/.test(char);
      return (
        <span key={index} className={isVowel ? 'text-indigo-600 font-black' : ''}>
          {char}
        </span>
      );
    });
  };

  const generateQuizOptions = () => {
    const correct = currentWord.meaning;
    const others = rawWords
      .filter(w => w.id !== currentWord.id)
      .map(w => w.meaning)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    setQuizOptions([correct, ...others].sort(() => Math.random() - 0.5));
  };

  const getBestVoice = (lang: string) => {
    const voices = window.speechSynthesis.getVoices();
    return voices.find(v => v.lang === lang) || 
           voices.find(v => v.lang.startsWith(lang.split('-')[0]));
  };

  const playSingleVoice = (text: string, lang: 'en-US' | 'zh-CN') => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    const voice = getBestVoice(lang);
    if (voice) utterance.voice = voice;
    utterance.rate = lang === 'en-US' ? 0.85 : 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const playBothVoices = (enText: string, zhText: string) => {
    window.speechSynthesis.cancel();
    const enUtterance = new SpeechSynthesisUtterance(enText);
    enUtterance.lang = 'en-US';
    enUtterance.voice = getBestVoice('en-US') || null;
    enUtterance.rate = 0.85;

    const zhUtterance = new SpeechSynthesisUtterance(zhText);
    zhUtterance.lang = 'zh-CN';
    zhUtterance.voice = getBestVoice('zh-CN') || null;
    zhUtterance.rate = 1.0;

    enUtterance.onend = () => {
      setTimeout(() => {
        window.speechSynthesis.speak(zhUtterance);
      }, 400);
    };
    window.speechSynthesis.speak(enUtterance);
  };

  const autoPlayWordVoice = () => {
    if (!currentWord) return;
    setTimeout(() => {
      if (isEnAudioEnabled && isZhAudioEnabled) {
        playBothVoices(currentWord.spelling, currentWord.meaning);
      } else if (isEnAudioEnabled) {
        playSingleVoice(currentWord.spelling, 'en-US');
      } else if (isZhAudioEnabled) {
        playSingleVoice(currentWord.meaning, 'zh-CN');
      }
    }, 400);
  };

  const toggleEnAudio = () => {
    const nextVal = !isEnAudioEnabled;
    setIsEnAudioEnabled(nextVal);
    if (nextVal && currentWord) playSingleVoice(currentWord.spelling, 'en-US');
  };

  const toggleZhAudio = () => {
    const nextVal = !isZhAudioEnabled;
    setIsZhAudioEnabled(nextVal);
    if (nextVal && currentWord) playSingleVoice(currentWord.meaning, 'zh-CN');
  };

  const handleFlip = async () => {
    if (!isFlipped) {
      setIsFlipped(true);
      if (isZhAudioEnabled && !isEnAudioEnabled) {
        playSingleVoice(currentWord.meaning, 'zh-CN');
      }
      if (!aiDetails && currentWord) {
        setIsAiLoading(true);
        try {
          const details = await getWordStudyDetails(currentWord.spelling);
          setAiDetails(details);
        } catch (e) {
          console.error("AI load failed");
        } finally {
          setIsAiLoading(false);
        }
      }
    }
  };

  const handleAction = (type: 'mastered' | 'review') => {
    const wordId = currentWord.id;
    setResults(prev => ({ ...prev, [type]: [...prev[type], wordId] }));

    const saved = localStorage.getItem('user_words');
    if (saved) {
      let allWords: Word[] = JSON.parse(saved);
      allWords = allWords.map(w => w.id === wordId ? { ...w, status: type === 'mastered' ? 'mastered' : 'review' } : w);
      localStorage.setItem('user_words', JSON.stringify(allWords));
    }

    if (currentIndex < trainingList.length - 1) {
      resetTurn();
      setCurrentIndex(prev => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const resetTurn = () => {
    setIsFlipped(false);
    setAiDetails(null);
    setSelectedOption(null);
    setSpellingInput('');
    setShowSpellingFeedback(null);
    setSpellingAttempts(0); 
    setSentenceInput('');
    setSentenceEvaluation(null);
  };

  const handleQuizSelect = (opt: string) => {
    setSelectedOption(opt);
    const isCorrect = opt === currentWord.meaning;
    if (isCorrect) autoPlayWordVoice();
    setTimeout(() => handleAction(isCorrect ? 'mastered' : 'review'), 1000);
  };

  const handleSpellingCheck = () => {
    const isCorrect = spellingInput.trim().toLowerCase() === currentWord.spelling.toLowerCase();
    
    if (isCorrect) {
      setShowSpellingFeedback(true);
      autoPlayWordVoice();
      const finalStatus = spellingAttempts > 0 ? 'review' : 'mastered';
      setTimeout(() => handleAction(finalStatus), 1500);
    } else {
      setShowSpellingFeedback(false);
      setSpellingAttempts(prev => prev + 1);
      setTimeout(() => setShowSpellingFeedback(null), 1000);
    }
  };

  const getSpellingHint = () => {
    if (spellingAttempts === 0) return null;
    const spelling = currentWord.spelling;
    if (spellingAttempts === 1) {
      return spelling.split('').map(char => /[aeiouAEIOU]/.test(char) ? char : '_').join(' ');
    }
    return spelling.split('').join(' ');
  };

  const handleSentenceSubmit = async () => {
    if (!sentenceInput.trim()) return;
    setIsAiLoading(true);
    try {
      const result = await evaluateSentence(currentWord.spelling, sentenceInput);
      setSentenceEvaluation(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGlobalBack = (e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (fromScenario && mission) {
      // 强制回退到对话页面的 vocab 状态
      navigate('/dialogue', { state: { mission, resumeState: 'vocab' }, replace: true });
    } else {
      // 在历史栈深度不足时回退到主页
      if (window.history.length <= 1) {
        navigate('/');
      } else {
        navigate(-1);
      }
    }
  };

  if (finished) {
    return (
      <div className="flex flex-col h-full bg-white p-8 items-center justify-center text-center font-['Lexend'] animate-in fade-in duration-500">
        <div className="size-24 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center text-white mb-8 shadow-2xl shadow-emerald-200">
          <span className="material-symbols-outlined !text-5xl">celebration</span>
        </div>
        <h1 className="text-3xl font-black text-gray-900 mb-2">训练完成！</h1>
        <p className="text-gray-400 text-sm mb-12 uppercase tracking-widest font-black">Training Session Complete</p>
        <div className="w-full grid grid-cols-2 gap-4 mb-12">
          <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100">
            <span className="text-3xl font-black text-emerald-600">{results.mastered.length}</span>
            <p className="text-[10px] font-black text-emerald-700 uppercase tracking-widest mt-1">Mastered</p>
          </div>
          <div className="bg-rose-50 p-6 rounded-[2rem] border border-rose-100">
            <span className="text-3xl font-black text-rose-600">{results.review.length}</span>
            <p className="text-[10px] font-black text-rose-700 uppercase tracking-widest mt-1">Review</p>
          </div>
        </div>
        <button 
          type="button"
          onClick={(e) => handleGlobalBack(e)} 
          className="w-full h-16 bg-gray-900 text-white rounded-[1.4rem] font-black text-base shadow-xl active:scale-95 transition-all uppercase tracking-widest relative z-[200] cursor-pointer"
        >
          {fromScenario ? '返回场景演练' : '返回库'}
        </button>
      </div>
    );
  }

  if (!currentWord) return null;

  const progress = ((currentIndex + 1) / trainingList.length) * 100;

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden font-['Lexend'] relative">
      <header className="sticky top-0 z-[100] px-6 py-6 flex flex-col shrink-0 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button 
            type="button"
            onClick={(e) => handleGlobalBack(e)} 
            className="size-11 flex items-center justify-center text-gray-900 active:scale-75 transition-all bg-slate-100 rounded-2xl border border-slate-200 cursor-pointer pointer-events-auto"
          >
            <span className="material-symbols-outlined !text-2xl font-bold">arrow_back</span>
          </button>
          <div className="flex-1 px-8">
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <div className="size-11" />
        </div>
        <div className="flex items-center justify-center gap-3">
          <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mr-2">Audio Setting:</p>
          <button 
            type="button"
            onClick={toggleEnAudio}
            className={`px-3 py-1.5 rounded-xl border text-[9px] font-black transition-all flex items-center gap-1.5 ${
              isEnAudioEnabled ? 'bg-emerald-50 border-emerald-200 text-emerald-600 shadow-sm' : 'bg-gray-50 border-gray-100 text-gray-300'
            }`}
          >
            <span className="material-symbols-outlined !text-[12px]">{isEnAudioEnabled ? 'volume_up' : 'volume_off'}</span>
            EN
          </button>
          <button 
            type="button"
            onClick={toggleZhAudio}
            className={`px-3 py-1.5 rounded-xl border text-[9px] font-black transition-all flex items-center gap-1.5 ${
              isZhAudioEnabled ? 'bg-emerald-50 border-emerald-200 text-emerald-600 shadow-sm' : 'bg-gray-50 border-gray-100 text-gray-300'
            }`}
          >
            <span className="material-symbols-outlined !text-[12px]">{isZhAudioEnabled ? 'volume_up' : 'volume_off'}</span>
            ZH
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col items-center justify-center relative overflow-y-auto z-10 custom-scroll">
        {mode === 'card' && (
          <div className="perspective-1000 w-full max-w-[340px] aspect-[4/5]" onClick={handleFlip}>
            <div className={`relative w-full h-full transition-all duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
              <div className="absolute inset-0 bg-white rounded-[3.5rem] shadow-2xl p-10 flex flex-col items-center justify-center backface-hidden border border-white">
                <h1 className="text-4xl font-black text-gray-900 mb-6 text-center tracking-tight">
                  {renderHighlightedWord(currentWord.spelling)}
                </h1>
                <div className="flex items-center gap-3 mb-10">
                  <span className="text-gray-400 font-bold">{currentWord.phonetic}</span>
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); playSingleVoice(currentWord.spelling, 'en-US'); }} 
                    className="size-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                  >
                    <span className="material-symbols-outlined !text-2xl">volume_up</span>
                  </button>
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse">Tap to reveal</div>
              </div>
              <div className="absolute inset-0 bg-white rounded-[3.5rem] shadow-2xl p-10 flex flex-col items-center justify-center rotate-y-180 backface-hidden border border-emerald-100">
                <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl italic text-xs font-black mb-4">{currentWord.partOfSpeech}</span>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-3xl font-black text-gray-900 text-center">{currentWord.meaning}</h2>
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); playSingleVoice(currentWord.spelling, 'en-US'); }} 
                    className="size-10 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center shadow-inner active:scale-90 transition-transform"
                  >
                    <span className="material-symbols-outlined !text-xl">volume_up</span>
                  </button>
                </div>
                <div className="w-full h-px bg-gray-100 mb-6" />
                {isAiLoading ? <div className="space-y-3 w-full"><div className="h-2 bg-gray-100 rounded-full animate-pulse w-full"></div><div className="h-2 bg-gray-100 rounded-full animate-pulse w-2/3"></div></div> : aiDetails && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 text-center">
                    <p className="text-xs font-bold text-gray-800 italic leading-relaxed">"{aiDetails.sentence}"</p>
                    <p className="text-[10px] text-gray-400 mt-2">{aiDetails.translation}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {(mode === 'quiz' || mode === 'listening') && (
          <div className="w-full max-w-[340px] space-y-8 animate-in zoom-in-95">
            <div className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-white flex flex-col items-center">
               {mode === 'listening' ? (
                 <button 
                   type="button"
                   onClick={() => autoPlayWordVoice()} 
                   className="size-20 bg-rose-500 text-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-rose-200 active:scale-90 transition-all relative overflow-hidden"
                 >
                   <span className="material-symbols-outlined !text-4xl z-10">volume_up</span>
                   <div className="absolute inset-0 bg-white/20 animate-ping opacity-20"></div>
                 </button>
               ) : (
                 <div className="flex flex-col items-center gap-6">
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight text-center">
                      {renderHighlightedWord(currentWord.spelling)}
                    </h1>
                    <button 
                      type="button"
                      onClick={() => playSingleVoice(currentWord.spelling, 'en-US')}
                      className="size-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined !text-2xl">volume_up</span>
                    </button>
                 </div>
               )}
               <p className="text-gray-400 font-bold mt-4 italic">{currentWord.phonetic}</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
               {quizOptions.map((opt, i) => (
                 <button 
                  key={i} 
                  type="button"
                  onClick={() => !selectedOption && handleQuizSelect(opt)}
                  className={`p-6 rounded-2xl border-2 font-bold transition-all text-sm ${
                    selectedOption === opt 
                      ? (opt === currentWord.meaning ? 'bg-emerald-500 text-white border-emerald-400 shadow-lg' : 'bg-rose-500 text-white border-rose-400') 
                      : (selectedOption && opt === currentWord.meaning ? 'bg-emerald-100 text-emerald-600 border-emerald-500/20' : 'bg-white text-gray-600 border-white hover:border-gray-200')
                  }`}
                 >
                   {opt}
                 </button>
               ))}
            </div>
          </div>
        )}

        {mode === 'spelling' && (
          <div className="w-full max-w-[340px] space-y-8 animate-in slide-in-from-bottom-4">
             <div className="bg-white p-10 rounded-[3.5rem] shadow-xl text-center space-y-4 relative">
                <button 
                  type="button"
                  onClick={() => playSingleVoice(currentWord.spelling, 'en-US')}
                  className="absolute top-6 right-6 size-10 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center active:scale-90 transition-all border border-emerald-100"
                >
                  <span className="material-symbols-outlined !text-xl">volume_up</span>
                </button>
                <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 rounded-xl italic text-xs font-black uppercase tracking-widest">{currentWord.partOfSpeech}</span>
                <h2 className="text-3xl font-black text-gray-900">{currentWord.meaning}</h2>
                <p className="text-gray-400 font-bold italic">{currentWord.phonetic}</p>
             </div>
             {spellingAttempts > 0 && (
               <div className="bg-amber-50/50 p-4 rounded-2xl border border-dashed border-amber-200 text-center animate-in fade-in slide-in-from-top-2">
                 <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-2">
                   {spellingAttempts === 1 ? 'Hint: Vowels' : 'Hint: Full Spelling'}
                 </p>
                 <p className="text-lg font-black tracking-widest text-amber-900">
                   {getSpellingHint()}
                 </p>
               </div>
             )}
             <div className="space-y-4">
               <input 
                 autoFocus
                 value={spellingInput}
                 onChange={(e) => setSpellingInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSpellingCheck()}
                 placeholder="Type the word here..."
                 className={`w-full h-16 bg-white border-4 rounded-[1.4rem] px-6 text-xl font-black text-center shadow-inner transition-all outline-none ${
                   showSpellingFeedback === true ? 'border-emerald-500 text-emerald-600' : showSpellingFeedback === false ? 'border-rose-500 text-rose-600 shake' : 'border-white focus:border-amber-500'
                 }`}
               />
               <button type="button" onClick={handleSpellingCheck} className="w-full h-14 bg-amber-500 text-black font-black rounded-2xl shadow-xl shadow-amber-200 active:scale-95">Check Spelling</button>
             </div>
          </div>
        )}

        {mode === 'sentence' && (
          <div className="w-full max-w-[360px] space-y-6 animate-in slide-in-from-bottom-4 pb-20">
             <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-white flex justify-between items-center">
                <div>
                   <h2 className="text-2xl font-black text-gray-900">{renderHighlightedWord(currentWord.spelling)}</h2>
                   <p className="text-gray-400 text-xs font-bold">{currentWord.meaning}</p>
                </div>
                <button 
                  type="button"
                  onClick={() => playSingleVoice(currentWord.spelling, 'en-US')} 
                  className="size-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                >
                  <span className="material-symbols-outlined !text-2xl">volume_up</span>
                </button>
             </div>
             {!sentenceEvaluation ? (
               <div className="space-y-4">
                 <textarea 
                   rows={4}
                   value={sentenceInput}
                   onChange={(e) => setSentenceInput(e.target.value)}
                   placeholder={`Use "${currentWord.spelling}" in a sentence...`}
                   className="w-full bg-white rounded-[2rem] p-6 text-sm font-bold border-none shadow-inner focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                 />
                 <button 
                   type="button"
                   onClick={handleSentenceSubmit}
                   disabled={isAiLoading || !sentenceInput.trim()}
                   className="w-full h-16 bg-blue-500 text-white font-black rounded-[1.4rem] shadow-xl shadow-blue-200 flex items-center justify-center gap-3 disabled:bg-gray-200"
                 >
                   {isAiLoading ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : <span className="material-symbols-outlined">auto_fix_high</span>}
                   {isAiLoading ? 'AI Evaluating...' : 'Submit to AI'}
                 </button>
               </div>
             ) : (
               <div className="bg-white p-8 rounded-[2.5rem] shadow-xl space-y-6 animate-in zoom-in-95 relative overflow-hidden">
                 <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-3xl font-black text-white ${sentenceEvaluation.isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                   {sentenceEvaluation.score} Pts
                 </div>
                 <div className="space-y-4">
                   <div className="flex items-center gap-2">
                     <span className="material-symbols-outlined text-blue-500">reviews</span>
                     <h4 className="font-black text-sm uppercase tracking-widest text-gray-400">AI Feedback</h4>
                   </div>
                   <p className="text-sm font-medium leading-relaxed text-gray-700">{sentenceEvaluation.feedback}</p>
                 </div>
                 <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                    <h5 className="text-[10px] font-black text-blue-500 uppercase mb-2">Better Version</h5>
                    <p className="text-sm font-black italic text-blue-900">"{sentenceEvaluation.betterVersion}"</p>
                 </div>
                 <button type="button" onClick={() => handleAction(sentenceEvaluation.score > 60 ? 'mastered' : 'review')} className="w-full py-4 bg-gray-900 text-white font-black rounded-2xl">Continue</button>
               </div>
             )}
          </div>
        )}
      </main>
      {mode === 'card' && (
        <footer className="p-10 shrink-0 bg-transparent flex gap-6 relative z-50">
          <button type="button" onClick={() => handleAction('review')} className="flex-1 h-16 bg-white border-2 border-orange-100 text-orange-500 rounded-3xl font-black flex items-center justify-center gap-2 shadow-xl shadow-orange-100/20 active:scale-95 transition-all cursor-pointer">
            <span className="material-symbols-outlined font-black">sentiment_dissatisfied</span>
            没记住
          </button>
          <button type="button" onClick={() => handleAction('mastered')} className="flex-1 h-16 bg-emerald-500 text-black rounded-3xl font-black flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer">
            <span className="material-symbols-outlined font-black">check_circle</span>
            记住了
          </button>
        </footer>
      )}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
        .custom-scroll::-webkit-scrollbar { width: 0px; }
      `}</style>
    </div>
  );
};

export default WordMemoryView;
