
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getScenarioResponse } from '../geminiService';
import { ChatMessage, Word, WordHint } from '../types';

interface Phase {
  keywords: string[];
  reference: string;
}

interface Mission {
  id: string;
  title: string;
  en: string;
  intro: string;
  phases: Phase[];
  targetCount: number;
  firstMsg?: string;
  diff: string;
  vocabulary?: Partial<Word>[];
  categoryId?: string;
}

const DialogueView: React.FC<{ isDarkMode?: boolean }> = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [gameState, setGameState] = useState<'intro' | 'vocab' | 'playing' | 'finished'>(location.state?.resumeState || 'intro');
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('voice');
  
  const mission: Mission = location.state?.mission || {
    id: 'default',
    title: '场景对话练习',
    en: 'Dialogue Practice',
    intro: '请选择一个场景开始练习。',
    targetCount: 15,
    diff: 'Normal',
    vocabulary: [],
    phases: [],
    firstMsg: 'Hello!'
  };

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [timer, setTimer] = useState(30);
  
  const [totalResponseTime, setTotalResponseTime] = useState(0);
  const [vocabScores, setVocabScores] = useState<number[]>([]);
  const [grammarScores, setGrammarScores] = useState<number[]>([]);
  const responseStartRef = useRef<number>(0);

  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [userWords, setUserWords] = useState<Word[]>(() => {
    const saved = localStorage.getItem('user_words');
    return saved ? JSON.parse(saved) : [];
  });

  // 获取当前对话阶段的提示信息
  const currentPhase = useMemo(() => {
    if (!mission.phases || mission.phases.length === 0) return null;
    const idx = Math.min(currentPhaseIndex, mission.phases.length - 1);
    return mission.phases[idx];
  }, [currentPhaseIndex, mission.phases]);

  useEffect(() => {
    if (gameState === 'playing' && messages.length === 0) {
      const first = mission.firstMsg || 'Hello!';
      setMessages([{ role: 'model', text: first, wordHints: [] }]);
      playVoice(first);
      responseStartRef.current = Date.now();
    }
  }, [gameState]);

  useEffect(() => {
    let interval: number;
    const shouldPause = isLoading || isAudioPlaying;
    
    if (gameState === 'playing' && timer > 0 && !shouldPause) {
      interval = window.setInterval(() => setTimer(prev => prev - 1), 1000);
    } else if (timer === 0 && gameState === 'playing' && !shouldPause) {
      // 倒计时结束自动发送参考句
      if (currentPhase?.reference) {
        handleSend(currentPhase.reference, true);
      }
    }
    return () => clearInterval(interval);
  }, [gameState, timer, isLoading, isAudioPlaying, currentPhase]);

  useEffect(() => {
    if (scrollRef.current) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      }, 100);
    }
  }, [messages, isLoading, isAudioPlaying]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const playVoice = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace('[建议] ', ''));
    utterance.lang = 'en-US';
    utterance.onstart = () => setIsAudioPlaying(true);
    utterance.onend = () => {
      setIsAudioPlaying(false);
      responseStartRef.current = Date.now();
    };
    utterance.onerror = () => setIsAudioPlaying(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSmartBack = (e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (gameState === 'playing') {
      if (window.confirm('练习尚未结束，确认要退出对话并返回词汇预习吗？')) {
        setGameState('vocab');
      }
    } else if (gameState === 'vocab') {
      setGameState('intro');
    } else {
      const parentPath = location.state?.fromPath || '/scenarios';
      navigate(parentPath, { replace: true });
    }
  };

  const handleSend = async (text: string, isAuto: boolean = false) => {
    if (!text.trim()) return;
    const timeSpent = Date.now() - responseStartRef.current;
    setTotalResponseTime(prev => prev + Math.min(30000, timeSpent));

    const userMsg: ChatMessage = { role: 'user', text: isAuto ? `[建议] ${text}` : text };
    const nextMsgs = [...messages, userMsg];
    setMessages(nextMsgs);
    setInputText('');
    setIsLoading(true);
    setTimer(30);

    // 每次用户发言后，逻辑上向下一个阶段推移
    if (messages.length % 4 === 0 && currentPhaseIndex < (mission.phases?.length || 0) - 1) {
      setCurrentPhaseIndex(prev => prev + 1);
    }

    try {
      const data = await getScenarioResponse(mission.title, nextMsgs);
      setMessages(prev => [...prev, { role: 'model', text: data.text, wordHints: data.wordHints }]);
      setVocabScores(prev => [...prev, data.vocabularyScore]);
      setGrammarScores(prev => [...prev, data.grammarScore]);
      setTimer(30);
      playVoice(data.text);

      if (data.isComplete) {
        setTimeout(() => { showToast("AI 检测到对话已结束，准备结算..."); handleManualFinish(); }, 3000);
      }
    } catch (err) {
      showToast("连接失败，请检查网络");
    } finally {
      setIsLoading(false);
    }
  };

  const saveWordHint = (hint: WordHint) => {
    const saved = localStorage.getItem('user_words');
    let words: Word[] = saved ? JSON.parse(saved) : [];
    
    if (words.find(w => w.spelling.toLowerCase() === hint.word.toLowerCase())) {
      showToast(`单词 "${hint.word}" 已在生词本中`);
      return;
    }

    const newWord: Word = {
      id: 'h_' + Date.now() + Math.random(),
      spelling: hint.word,
      meaning: hint.translation,
      phonetic: '',
      partOfSpeech: 'n.',
      status: 'new',
      category: '对话收藏'
    };

    words.push(newWord);
    localStorage.setItem('user_words', JSON.stringify(words));
    setUserWords(words);
    showToast(`"${hint.word}" 已加入生词本`);
  };

  const addVocabToWordbook = () => {
    if (!mission.vocabulary) return;
    const saved = localStorage.getItem('user_words');
    let words: Word[] = saved ? JSON.parse(saved) : [];
    let addedCount = 0;
    mission.vocabulary.forEach(v => {
      if (!words.find(w => w.spelling.toLowerCase() === v.spelling?.toLowerCase())) {
        words.push({ ...v, id: 'v_' + Date.now() + Math.random(), status: 'new', category: '场景预习' } as Word);
        addedCount++;
      }
    });
    if (addedCount > 0) {
      localStorage.setItem('user_words', JSON.stringify(words));
      setUserWords(words);
      showToast(`${addedCount} 个新单词已同步至生词本！`);
    }
  };

  const getTimerColor = () => {
    if (timer > 15) return 'bg-emerald-50 border-emerald-100 text-emerald-500';
    if (timer > 10) return 'bg-amber-50 border-amber-100 text-amber-500';
    return 'bg-rose-50 border-rose-100 text-rose-500 animate-pulse';
  };

  const vocabItems = useMemo(() => {
    return mission.vocabulary?.map(v => {
      const exists = userWords.some(uw => uw.spelling.toLowerCase() === v.spelling?.toLowerCase());
      return { ...v, exists };
    }) || [];
  }, [mission.vocabulary, userWords]);

  const allVocabExists = useMemo(() => {
    if (vocabItems.length === 0) return false;
    return vocabItems.every(item => item.exists);
  }, [vocabItems]);

  const handleManualFinish = () => {
    if (messages.length < 3) {
      showToast("对话太短啦，多聊几句再结束吧！");
      return;
    }
    const userTurnCount = messages.filter(m => m.role === 'user').length;
    const fluency = Math.max(40, Math.min(100, Math.round(100 * (1 - (totalResponseTime / 1000) / (userTurnCount * 30)))));
    const avgVocab = vocabScores.length > 0 ? Math.round(vocabScores.reduce((a, b) => a + b, 0) / vocabScores.length) : 80;
    const avgGrammar = grammarScores.length > 0 ? Math.round(grammarScores.reduce((a, b) => a + b, 0) / grammarScores.length) : 80;
    const finalScore = Math.round((fluency + avgVocab + avgGrammar) / 3);

    navigate('/scenario-result', { 
      state: { 
        score: finalScore,
        metrics: { fluency, vocab: avgVocab, grammar: avgGrammar }
      } 
    });
  };

  if (gameState === 'intro') {
    return (
      <div className="flex flex-col h-full bg-white relative font-['Lexend'] overflow-hidden">
        <header className="sticky top-0 z-[100] px-6 py-6 flex items-center shrink-0 bg-white">
          <button onClick={handleSmartBack} className="size-11 flex items-center justify-center text-gray-900 active:scale-75 transition-all bg-slate-100 rounded-2xl border border-slate-200 cursor-pointer">
            <span className="material-symbols-outlined !text-2xl font-bold">arrow_back</span>
          </button>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center px-10 pb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="size-24 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center text-white mb-8 shadow-2xl shadow-emerald-200">
            <span className="material-symbols-outlined !text-5xl">hub</span>
          </div>
          <h1 className="text-2xl font-black mb-4 text-gray-900 leading-tight">{mission.title}</h1>
          <div className="bg-emerald-50/50 p-7 rounded-[2.5rem] border border-emerald-100 mb-12 text-emerald-900 text-sm leading-relaxed font-medium shadow-inner">
            {mission.intro}
          </div>
          <button onClick={() => setGameState('vocab')} className="w-full h-16 bg-emerald-500 text-black font-black rounded-3xl shadow-2xl shadow-emerald-500/30 active:scale-95 transition-all text-lg flex items-center justify-center gap-3 border-b-4 border-emerald-600">
            开启实战演练 <span className="material-symbols-outlined">rocket_launch</span>
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'vocab') {
    return (
      <div className="flex flex-col h-full bg-slate-50 relative font-['Lexend'] overflow-hidden">
        {toast && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[110] bg-gray-900/95 backdrop-blur-md text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest animate-in fade-in slide-in-from-top-4 shadow-2xl border border-white/10 text-center">{toast}</div>
        )}
        <header className="sticky top-0 z-[100] px-6 py-6 flex items-center justify-between shrink-0 bg-white border-b shadow-sm">
          <button onClick={handleSmartBack} className="size-11 flex items-center justify-center text-gray-900 active:scale-75 transition-all bg-slate-100 rounded-2xl border border-slate-200">
            <span className="material-symbols-outlined !text-2xl font-bold">arrow_back</span>
          </button>
          <div className="text-center"><h2 className="text-base font-black tracking-tight">词汇预热</h2><p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Vocabulary Prep</p></div>
          <div className="size-11" />
        </header>
        <main className="flex-1 overflow-y-auto p-6 space-y-6 pb-40 custom-scroll">
          <div className="grid grid-cols-1 gap-4">
            {vocabItems.map((v, i) => (
              <div key={i} className={`p-5 rounded-[2.5rem] border shadow-sm flex items-center justify-between group transition-all ${v.exists ? 'bg-emerald-50/50 border-emerald-200' : 'bg-white border-gray-100'}`}>
                <div className="flex items-center gap-4">
                  <div className={`size-12 rounded-2xl flex items-center justify-center ${v.exists ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-500'}`}><span className="material-symbols-outlined !text-xl">auto_stories</span></div>
                  <div>
                    <div className="flex items-center gap-2"><h4 className="text-base font-black text-gray-900">{v.spelling}</h4>{v.exists && <span className="text-[8px] font-black text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-md uppercase tracking-tighter">已在生词本</span>}</div>
                    <p className="text-xs text-gray-400 font-medium italic">{v.phonetic} • {v.meaning}</p>
                  </div>
                </div>
                <button onClick={() => playVoice(v.spelling || '')} className="size-10 rounded-full flex items-center justify-center text-gray-300 hover:text-emerald-500 active:scale-90"><span className="material-symbols-outlined">volume_up</span></button>
              </div>
            ))}
          </div>
          <button onClick={addVocabToWordbook} disabled={allVocabExists} className={`w-full py-4 border-2 border-dashed rounded-[2rem] font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${allVocabExists ? 'bg-gray-100 border-gray-200 text-gray-400' : 'border-emerald-200 text-emerald-600 active:bg-emerald-50'}`}>
            <span className="material-symbols-outlined !text-lg">{allVocabExists ? 'check_circle' : 'add_circle'}</span>{allVocabExists ? '词汇已全部同步' : '一键加入生词本同步预习'}
          </button>
        </main>
        <footer className="p-8 absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-100 flex gap-4 z-50">
           <button onClick={() => navigate('/wordbook/memory', { state: { words: mission.vocabulary, mode: 'card', fromScenario: true, mission } })} className="flex-1 h-16 bg-gray-100 text-gray-500 font-black rounded-3xl active:scale-95 text-xs uppercase tracking-widest flex items-center justify-center gap-2">
             <span className="material-symbols-outlined !text-lg">bolt</span> 单词特训
           </button>
           <button onClick={() => setGameState('playing')} className="flex-[1.5] h-16 bg-emerald-500 text-black font-black rounded-3xl shadow-xl shadow-emerald-500/20 active:scale-95 text-sm uppercase tracking-widest flex items-center justify-center gap-2 border-b-4 border-emerald-600">
             我已准备好 <span className="material-symbols-outlined">chat</span>
           </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden relative font-['Lexend']">
      {toast && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-[110] bg-gray-900/95 backdrop-blur-md text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest animate-in fade-in slide-in-from-top-4 shadow-2xl border border-white/10 text-center">{toast}</div>
      )}
      <header className="sticky top-0 z-[100] px-4 py-4 bg-white border-b flex items-center justify-between shrink-0 shadow-sm">
        <button onClick={handleSmartBack} className="size-11 flex items-center justify-center text-gray-900 active:scale-75 transition-all bg-slate-100 rounded-2xl border border-slate-200">
          <span className="material-symbols-outlined !text-2xl font-bold">arrow_back</span>
        </button>
        <div className="text-center px-4 flex-1 truncate"><h2 className="font-black text-sm truncate text-gray-900">{mission.title}</h2></div>
        <button onClick={handleManualFinish} className="h-11 px-6 bg-gray-900 text-white rounded-2xl font-black text-xs shadow-xl active:scale-90 transition-all">结束</button>
      </header>

      {/* 智能提示层：15秒关键词，10秒参考句 */}
      <div className="bg-white px-6 pb-2 shrink-0 shadow-sm relative z-[90]">
        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 transition-all duration-1000 ease-out shadow-[0_0_10px_#10b981]" style={{ width: `${Math.min(100, (messages.length / mission.targetCount) * 100)}%` }}></div>
        </div>
        
        {timer <= 15 && currentPhase && (
          <div className="mt-3 py-3 px-4 bg-emerald-50 rounded-2xl border border-emerald-100 animate-in slide-in-from-top-2 duration-500 flex flex-col gap-2">
             <div className="flex items-center gap-2">
               <span className="material-symbols-outlined text-emerald-500 !text-sm font-black">lightbulb</span>
               <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">智能锦囊</span>
             </div>
             {timer <= 15 && timer > 10 && (
               <div className="flex flex-wrap gap-2">
                 {currentPhase.keywords.map((k, ki) => (
                   <span key={ki} className="bg-white px-2.5 py-1 rounded-lg border border-emerald-200 text-[10px] font-bold text-emerald-600 shadow-sm">#{k}</span>
                 ))}
               </div>
             )}
             {timer <= 10 && (
               <button 
                 onClick={() => handleSend(currentPhase.reference, true)}
                 className="w-full bg-white p-3 rounded-xl border border-emerald-200 text-left group active:scale-[0.98] transition-all"
               >
                 <p className="text-[9px] text-gray-400 font-bold uppercase mb-1">参考回复 (点击自动发送)：</p>
                 <p className="text-xs font-black text-emerald-600 leading-snug group-hover:underline">{currentPhase.reference}</p>
               </button>
             )}
          </div>
        )}
      </div>

      <main ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 pb-64 relative z-50 scroll-smooth custom-scroll">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-3 animate-in slide-in-from-bottom-4`}>
            {m.role === 'model' && (
              <div className="size-10 rounded-2xl bg-emerald-500 flex items-center justify-center shrink-0 shadow-lg text-white">
                <span className="material-symbols-outlined !text-2xl">face</span>
              </div>
            )}
            <div className={`p-5 rounded-[2rem] shadow-xl relative transition-all max-w-[80%] ${m.role === 'user' ? 'bg-emerald-500 text-black rounded-tr-none border border-emerald-400' : 'bg-white rounded-tl-none border border-gray-50'}`}>
              <p className="text-sm font-bold leading-relaxed">{m.text}</p>
              {m.wordHints && m.wordHints.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 pt-3 border-t border-dashed border-gray-100">
                  {m.wordHints.map((h, hi) => (
                    <div key={hi} className="flex items-center gap-1.5 bg-slate-50 pl-2.5 pr-1 py-1 rounded-xl border border-slate-100 group">
                      <span className="text-[10px] font-black text-gray-700">{h.word}: {h.translation}</span>
                      <button 
                        onClick={() => saveWordHint(h)}
                        className="size-6 flex items-center justify-center bg-white border border-slate-200 text-emerald-500 rounded-lg active:scale-75 transition-all shadow-sm hover:bg-emerald-500 hover:text-white hover:border-emerald-500"
                        title="添加到生词本"
                      >
                        <span className="material-symbols-outlined !text-[14px] font-black">add</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {m.role === 'user' && (
              <div className="size-10 rounded-2xl border-4 border-white overflow-hidden shadow-xl shrink-0">
                <img src="https://picsum.photos/seed/user/100" alt="Avatar" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start items-center gap-3 animate-in fade-in duration-500">
            <div className="animate-bounce size-10 rounded-2xl bg-emerald-100 flex items-center justify-center">
              <span className="size-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            </div>
          </div>
        )}
      </main>

      <div className="absolute bottom-0 left-0 right-0 bg-transparent flex flex-col z-[80]">
        <footer className="px-6 py-8 bg-white/95 backdrop-blur-[40px] border-t border-gray-100 pb-12 shadow-[0_-20px_60px_rgba(0,0,0,0.1)] rounded-t-[3rem]">
          <div className="flex items-center gap-4">
            <div className={`size-14 rounded-[1.4rem] flex flex-col items-center justify-center border-2 font-black transition-all shadow-inner shrink-0 ${getTimerColor()}`}>
              <span className="text-xl">{timer}</span><span className="text-[6px] uppercase -mt-1">Sec</span>
            </div>
            <div className="flex-1 flex items-center gap-4">
              <button onClick={() => setInputMode(inputMode === 'voice' ? 'text' : 'voice')} className="size-14 rounded-[1.4rem] bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-emerald-500 transition-all shrink-0">
                <span className="material-symbols-outlined">{inputMode === 'voice' ? 'keyboard' : 'mic'}</span>
              </button>
              {inputMode === 'text' ? (
                <div className="flex-1 flex gap-3">
                  <input value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)} placeholder="Type response..." className="flex-1 bg-gray-50 border-none rounded-[1.4rem] px-6 py-4 text-sm font-bold shadow-inner outline-none focus:ring-2 focus:ring-emerald-500/10" />
                  <button onClick={() => handleSend(inputText)} className="size-14 rounded-[1.4rem] bg-emerald-500 flex items-center justify-center text-black shadow-xl active:scale-90"><span className="material-symbols-outlined">send</span></button>
                </div>
              ) : (
                <button onMouseDown={() => !isAudioPlaying && setIsRecording(true)} onMouseUp={() => setIsRecording(false)} className={`flex-1 h-14 rounded-[1.4rem] flex items-center justify-center gap-3 transition-all shadow-md active:scale-95 ${isRecording ? 'bg-rose-500 text-white shadow-rose-200' : 'bg-emerald-500 text-black shadow-emerald-500/20'}`}>
                  <span className="material-symbols-outlined">{isRecording ? 'graphic_eq' : 'mic'}</span>
                  <span className="font-black text-xs uppercase tracking-widest">{isRecording ? 'Listening' : 'Hold to Speak'}</span>
                </button>
              )}
            </div>
          </div>
        </footer>
      </div>
      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default DialogueView;
