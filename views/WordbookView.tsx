
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MOCK_WORDS } from '../constants';
import { Word, WordStatus } from '../types';
import { wordbookService } from '../services/wordbook';

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");

const WordbookView: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const listRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const [words, setWords] = useState<Word[]>(() => {
    const saved = localStorage.getItem('user_words');
    return saved ? JSON.parse(saved) : MOCK_WORDS;
  });

  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isModeSelectorOpen, setIsModeSelectorOpen] = useState(false);
  const [wordsPerSession, setWordsPerSession] = useState<number>(() => {
    const saved = localStorage.getItem('words_per_session');
    return saved ? parseInt(saved) : 10;
  });

  const [searchTerm, setSearchTerm] = useState('');

  // 支持外部传入的 filter，例如来自“错题回顾”
  const initialTag = location.state?.filter === 'wrong' ? '常错' : '全部';
  const [activeTag, setActiveTag] = useState(initialTag);

  // Load words from Service
  useEffect(() => {
    const loadWords = async () => {
      const data = await wordbookService.getWords();
      setWords(data);
    };
    loadWords();
  }, []);

  // Persist settings only
  useEffect(() => {
    localStorage.setItem('words_per_session', wordsPerSession.toString());
  }, [wordsPerSession]);

  const renderHighlightedWord = (word: string) => {
    return word.split('').map((char, index) => {
      const isVowel = /[aeiouAEIOU]/.test(char);
      return (
        <span key={index} className={isVowel ? 'text-indigo-600 font-bold' : ''}>
          {char}
        </span>
      );
    });
  };

  const allTags = useMemo(() => {
    const tags = new Set(['全部', '新词', '复习中', '已掌握', '常错']);
    words.forEach(w => { if (w.category) tags.add(w.category); });
    return Array.from(tags);
  }, [words]);

  const filteredAndSortedWords = useMemo(() => {
    return words
      .filter(w => {
        const matchesSearch = w.spelling.toLowerCase().includes(searchTerm.toLowerCase()) ||
          w.meaning.includes(searchTerm);

        let matchesTag = activeTag === '全部' || w.category === activeTag;
        // 支持状态筛选
        if (activeTag === '新词') matchesTag = w.status === 'new';
        if (activeTag === '复习中') matchesTag = w.status === 'review';
        if (activeTag === '已掌握') matchesTag = w.status === 'mastered';
        if (activeTag === '常错') matchesTag = w.status === 'wrong';

        return matchesSearch && matchesTag;
      })
      .sort((a, b) => a.spelling.localeCompare(b.spelling));
  }, [words, searchTerm, activeTag]);

  const alphabetStats = useMemo(() => {
    const stats: Record<string, number> = {};
    words.forEach(w => {
      const first = w.spelling[0]?.toUpperCase() || '#';
      const key = /[A-Z]/.test(first) ? first : '#';
      stats[key] = (stats[key] || 0) + 1;
    });
    return stats;
  }, [words]);

  const getLetterColor = (letter: string) => {
    const count = alphabetStats[letter] || 0;
    if (count === 0) return 'text-slate-200 opacity-40';
    if (count <= 2) return 'text-emerald-400';
    if (count <= 5) return 'text-amber-500';
    if (count <= 9) return 'text-orange-500';
    return 'text-rose-500 font-black';
  };

  const scrollToLetter = (letter: string) => {
    const target = letterRefs.current[letter];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderMemoryGrid = (status: WordStatus) => {
    let yellowCount = 0;
    switch (status) {
      case 'mastered': yellowCount = 10; break;
      case 'review': yellowCount = 6; break;
      case 'new': yellowCount = 2; break;
      case 'wrong': yellowCount = 1; break;
      default: yellowCount = 0;
    }

    return (
      <div className="flex gap-[4px] mt-2">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`size-2.5 rounded-[2px] transition-all duration-500 ${i < yellowCount
              ? 'bg-amber-400 shadow-[0_0_4px_rgba(251,191,36,0.5)]'
              : 'bg-slate-100'
              }`}
          />
        ))}
      </div>
    );
  };

  const toggleSelection = (id: string) => {
    const next = new Set(selectedIds);
    const idStr = String(id);
    if (next.has(idStr)) {
      next.delete(idStr);
    } else {
      next.add(idStr);
    }
    setSelectedIds(next);
  };

  const handleDeleteSelected = async () => {
    const count = selectedIds.size;
    if (count === 0) return;

    if (window.confirm(`确认删除所选的 ${count} 个单词吗？`)) {
      const idsToRemove = new Set(selectedIds);

      // Async delete
      const promises = Array.from(idsToRemove).map(id => wordbookService.deleteWord(id));
      await Promise.all(promises);

      // Refresh local state
      const remaining = words.filter(word => !idsToRemove.has(String(word.id)));
      setWords(remaining);

      setSelectedIds(new Set());
      setIsSelectionMode(false);
      if (navigator.vibrate) navigator.vibrate(50);
    }
  };

  const startMemoryMode = (mode: string) => {
    if (filteredAndSortedWords.length === 0) return;
    const shuffledSlice = [...filteredAndSortedWords].sort(() => Math.random() - 0.5).slice(0, wordsPerSession);
    navigate('/wordbook/memory', { state: { words: shuffledSlice, mode } });
  };

  const modes = [
    { id: 'card', name: '卡片记忆', icon: 'flip', desc: '看词识义，快速初扫', color: 'bg-emerald-500' },
    { id: 'quiz', name: '单词识义', icon: 'quiz', desc: '四选一测试，精准强化', color: 'bg-indigo-500' },
    { id: 'listening', name: '听音选义', icon: 'audio_file', desc: '纯听力驱动，磨耳朵', color: 'bg-rose-500' },
    { id: 'spelling', name: '单词拼写', icon: 'keyboard', desc: '手工拼写，肌肉记忆', color: 'bg-amber-500' },
    { id: 'sentence', name: '单词造句', icon: 'edit_square', desc: 'AI 实时点评语境应用', color: 'bg-blue-500' },
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden relative font-['Lexend']">
      {/* Header */}
      <header className="sticky top-0 z-[100] bg-white/95 backdrop-blur-md px-4 py-4 flex items-center justify-between shrink-0 border-b border-slate-50 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="size-11 flex items-center justify-center bg-slate-50 rounded-2xl active:scale-90 transition-all border border-slate-100"
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <h2 className="text-base font-black text-gray-900 tracking-tight">我的单词库</h2>
        <button
          onClick={() => { setIsSelectionMode(!isSelectionMode); setSelectedIds(new Set()); }}
          className={`text-sm font-black px-5 py-2 rounded-xl transition-all ${isSelectionMode ? 'bg-gray-900 text-white shadow-lg' : 'bg-emerald-50 text-emerald-600'}`}
        >
          {isSelectionMode ? '取消选择' : '批量管理'}
        </button>
      </header>

      {/* Filter & Search Area */}
      <div className="px-4 pt-4 pb-2 space-y-4 bg-white z-30">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-2xl text-[10px] font-black transition-all border ${activeTag === tag
                ? 'bg-emerald-500 text-black border-emerald-400 shadow-md shadow-emerald-100'
                : 'bg-slate-50 text-slate-400 border-slate-100'
                }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 !text-xl">search</span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索单词、含义..."
            className="w-full h-12 bg-slate-50 border-none rounded-2xl pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 shadow-inner outline-none transition-all"
          />
        </div>
      </div>

      <main className="flex-1 overflow-hidden flex relative">
        <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-6 pb-48 custom-scroll scroll-smooth">
          {filteredAndSortedWords.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 opacity-20 grayscale">
              <span className="material-symbols-outlined !text-7xl mb-4">folder_open</span>
              <p className="text-sm font-black uppercase tracking-widest text-center leading-tight">未找到匹配单词<br />快去添加新词吧</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAndSortedWords.map((w, index) => {
                const firstLetter = /[A-Z]/.test(w.spelling[0]?.toUpperCase()) ? w.spelling[0].toUpperCase() : '#';
                const showHeader = index === 0 ||
                  (filteredAndSortedWords[index - 1].spelling[0].toUpperCase() !== firstLetter);

                const isSelected = selectedIds.has(String(w.id));

                return (
                  <div key={w.id} ref={el => { if (showHeader) letterRefs.current[firstLetter] = el; }}>
                    {showHeader && (
                      <div className="flex items-center gap-3 mb-3 px-2">
                        <span className="text-xs font-black text-emerald-500/40 tracking-wider">{firstLetter}</span>
                        <div className="h-px flex-1 bg-slate-50" />
                      </div>
                    )}
                    <div
                      onClick={() => isSelectionMode && toggleSelection(w.id)}
                      className={`group p-5 rounded-[2.5rem] bg-white border transition-all duration-300 flex items-start gap-4 ${isSelectionMode && isSelected
                        ? 'border-emerald-500 bg-emerald-50 shadow-[0_4px_20px_rgba(16,185,129,0.08)] scale-[0.98]'
                        : 'border-slate-50 shadow-sm'
                        } ${isSelectionMode ? 'cursor-pointer active:scale-95' : ''}`}
                    >
                      {isSelectionMode && (
                        <div className={`size-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${isSelected ? 'bg-emerald-500 border-emerald-500' : 'border-slate-200 bg-white'
                          }`}>
                          {isSelected && <span className="material-symbols-outlined !text-[12px] text-white font-black animate-in zoom-in duration-300">check</span>}
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-black text-slate-900 tracking-tight leading-none">
                            {renderHighlightedWord(w.spelling)}
                          </h3>
                          <span className="text-[8px] font-black text-emerald-600 px-1.5 py-0.5 bg-emerald-50 rounded uppercase tracking-tighter">
                            {w.partOfSpeech || 'N.'}
                          </span>
                        </div>
                        <p className="text-slate-400 text-[11px] font-medium leading-relaxed mb-3 line-clamp-1">{w.meaning}</p>

                        <div className="flex flex-col gap-1.5">
                          <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest">Memory Grid</p>
                          {renderMemoryGrid(w.status)}
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); navigate(`/wordbook/edit/${w.id}`); }}
                        className="size-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 hover:text-emerald-500 transition-all active:scale-90"
                      >
                        <span className="material-symbols-outlined !text-lg">edit</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {!isSelectionMode && (
          <aside className="w-10 flex flex-col items-center justify-center py-6 bg-white shrink-0 shadow-[-4px_0_12px_rgba(0,0,0,0.01)] border-l border-slate-50">
            <div className="flex flex-col gap-[1px] w-full">
              {ALPHABET.map(letter => (
                <button
                  key={letter}
                  onClick={() => scrollToLetter(letter)}
                  className={`w-full text-[10px] font-black py-0.5 transition-all active:scale-150 active:text-emerald-500 rounded-l-md ${getLetterColor(letter)}`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </aside>
        )}
      </main>

      <div className="absolute bottom-24 left-6 right-6 flex items-center gap-4 z-[70]">
        {isSelectionMode ? (
          <button
            onClick={handleDeleteSelected}
            disabled={selectedIds.size === 0}
            className="flex-1 h-16 rounded-[2rem] bg-gradient-to-r from-[#FF5E7B] to-[#FF4767] text-white font-black text-sm shadow-[0_12px_24px_-8px_rgba(255,71,103,0.5)] disabled:opacity-30 disabled:grayscale flex items-center justify-center gap-3 transition-all active:scale-[0.96] active:brightness-95"
          >
            <span className="material-symbols-outlined font-black !text-xl">delete_forever</span>
            确认删除所选 ({selectedIds.size})
          </button>
        ) : (
          <>
            <button
              onClick={() => setIsModeSelectorOpen(true)}
              className="flex-1 h-16 bg-emerald-500 text-black font-black rounded-[2rem] shadow-2xl shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center gap-3 text-sm relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="material-symbols-outlined font-black">bolt</span>
              开启单词特训
            </button>
            <button
              onClick={() => navigate('/wordbook/add')}
              className="size-16 bg-gray-900 text-white rounded-[2rem] shadow-2xl flex items-center justify-center active:scale-95 transition-all shrink-0 border border-white/10"
            >
              <span className="material-symbols-outlined !text-2xl">add</span>
            </button>
          </>
        )}
      </div>

      {isModeSelectorOpen && (
        <div className="absolute inset-0 z-[110] flex items-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModeSelectorOpen(false)}></div>
          <div className="bg-white w-full rounded-t-[3.5rem] p-8 pb-12 shadow-2xl relative z-10 animate-in slide-in-from-bottom-full duration-500">
            <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8"></div>

            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-gray-900">特训模式</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Select Study Drill</p>
            </div>

            <div className="mb-8">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">每组单词量 Session Count</p>
              <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                {[5, 10, 15, 20].map(count => (
                  <button
                    key={count}
                    onClick={() => setWordsPerSession(count)}
                    className={`flex-1 py-3.5 rounded-xl font-black text-xs transition-all ${wordsPerSession === count ? 'bg-white text-emerald-600 shadow-sm border border-emerald-50' : 'text-slate-400'
                      }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1 custom-scroll">
              {modes.map(m => (
                <button
                  key={m.id}
                  onClick={() => startMemoryMode(m.id)}
                  className="w-full p-5 bg-slate-50 hover:bg-emerald-50 rounded-[2.2rem] border border-slate-100 hover:border-emerald-100 transition-all flex items-center gap-5 group"
                >
                  <div className={`size-14 ${m.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined !text-3xl">{m.icon}</span>
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-base font-black text-gray-900 tracking-tight">{m.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{m.desc}</p>
                  </div>
                  <span className="material-symbols-outlined text-slate-200 group-hover:text-emerald-500 transition-all">chevron_right</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 0px; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default WordbookView;
