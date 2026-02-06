
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Word } from '../types';
import { MOCK_WORDS } from '../constants';
import { getWordDetails } from '../geminiService';

const WordEditView: React.FC = () => {
  const navigate = useNavigate();
  const { wordId } = useParams();
  const isEdit = !!wordId;

  const [form, setForm] = useState<Partial<Word>>({
    spelling: '',
    phonetic: '',
    meaning: '',
    partOfSpeech: '',
    status: 'new',
    category: '全部'
  });
  const [customCategory, setCustomCategory] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const presetCategories = ['出行', '办公', '生活'];

  useEffect(() => {
    if (isEdit) {
      const saved = localStorage.getItem('user_words');
      const words: Word[] = saved ? JSON.parse(saved) : MOCK_WORDS;
      const found = words.find(w => w.id === wordId);
      if (found) {
        setForm(found);
        if (found.category && !presetCategories.includes(found.category)) {
          setCustomCategory(found.category);
        }
      }
    }
  }, [wordId, isEdit]);

  const handleAISmartFill = async () => {
    if (!form.spelling?.trim()) {
      alert('请先输入单词拼写');
      return;
    }
    setIsAiLoading(true);
    try {
      const details = await getWordDetails(form.spelling);
      setForm(prev => ({
        ...prev,
        phonetic: details.phonetic || prev.phonetic,
        meaning: details.meaning || prev.meaning,
        partOfSpeech: details.partOfSpeech || prev.partOfSpeech
      }));
    } catch (error) {
      console.error('AI Smart Fill Error:', error);
      alert('AI 智能填充失败，请重试');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSave = () => {
    if (!form.spelling?.trim() || !form.meaning?.trim()) {
      alert('请填写单词拼写和中文含义');
      return;
    }

    const finalCategory = customCategory.trim() || form.category || '全部';

    const saved = localStorage.getItem('user_words');
    let words: Word[] = saved ? JSON.parse(saved) : MOCK_WORDS;

    const wordData = {
      ...form,
      category: finalCategory,
      partOfSpeech: form.partOfSpeech || ''
    } as Word;

    if (isEdit) {
      words = words.map(w => w.id === wordId ? { ...w, ...wordData } : w);
    } else {
      const newWord: Word = {
        ...wordData,
        id: 'w' + Date.now(),
        status: form.status || 'new'
      };
      words = [newWord, ...words];
    }

    localStorage.setItem('user_words', JSON.stringify(words));
    navigate('/wordbook');
  };

  const statusOptions: { key: Word['status'], label: string }[] = [
    { key: 'new', label: '新词' },
    { key: 'review', label: '复习中' },
    { key: 'mastered', label: '已掌握' },
    { key: 'wrong', label: '常错' }
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden font-['Lexend']">
      <header className="px-4 py-4 border-b flex items-center justify-between shrink-0 bg-white sticky top-0 z-[60] shadow-sm">
        <button 
          type="button"
          onClick={() => navigate(-1)} 
          className="size-11 flex items-center justify-center bg-slate-50 rounded-2xl active:scale-90 transition-all border border-slate-100"
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <h2 className="font-black text-base text-gray-900 tracking-tight">{isEdit ? '编辑单词' : '新增单词'}</h2>
        <div className="w-11" />
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8 custom-scroll">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-end mb-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Word Spelling</label>
              <button 
                type="button"
                onClick={handleAISmartFill}
                disabled={isAiLoading || !form.spelling}
                className={`flex items-center gap-1.5 text-[9px] font-black px-3 py-1.5 rounded-xl transition-all ${
                  isAiLoading ? 'bg-gray-50 text-gray-300' : 'bg-emerald-50 text-emerald-600 active:scale-95 border border-emerald-100 shadow-sm'
                }`}
              >
                <span className={`material-symbols-outlined !text-[16px] font-black ${isAiLoading ? 'animate-spin' : ''}`}>
                  {isAiLoading ? 'progress_activity' : 'auto_fix_high'}
                </span>
                {isAiLoading ? 'ANALYZING...' : 'AI SMART FILL'}
              </button>
            </div>
            <input 
              type="text" 
              value={form.spelling}
              onChange={(e) => setForm({ ...form, spelling: e.target.value })}
              placeholder="例如：Itinerary"
              className="w-full h-14 bg-slate-50 border-none rounded-2xl px-6 font-black text-gray-900 focus:ring-2 focus:ring-emerald-500/20 shadow-inner outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Part of Speech</label>
              <input 
                type="text" 
                value={form.partOfSpeech}
                onChange={(e) => setForm({ ...form, partOfSpeech: e.target.value })}
                placeholder="n. / v."
                className="w-full h-14 bg-slate-50 border-none rounded-2xl px-6 font-black focus:ring-2 focus:ring-emerald-500/20 shadow-inner outline-none text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Phonetic</label>
              <input 
                type="text" 
                value={form.phonetic}
                onChange={(e) => setForm({ ...form, phonetic: e.target.value })}
                placeholder="/.../"
                className="w-full h-14 bg-slate-50 border-none rounded-2xl px-6 font-black focus:ring-2 focus:ring-emerald-500/20 shadow-inner outline-none text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Meaning</label>
            <textarea 
              rows={3}
              value={form.meaning}
              onChange={(e) => setForm({ ...form, meaning: e.target.value })}
              placeholder="请输入中文释义..."
              className="w-full bg-slate-50 border-none rounded-[2rem] p-6 font-bold text-sm focus:ring-2 focus:ring-emerald-500/20 shadow-inner outline-none transition-all resize-none"
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Category</label>
            <div className="flex flex-wrap gap-2.5">
              {presetCategories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => { setForm({ ...form, category: cat }); setCustomCategory(''); }}
                  className={`px-5 py-2.5 rounded-xl text-[10px] font-black transition-all border ${
                    form.category === cat && !customCategory 
                    ? 'bg-emerald-500 text-black border-emerald-400 shadow-md shadow-emerald-500/10' 
                    : 'bg-white text-gray-400 border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative mt-2">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 !text-lg">label</span>
              <input 
                type="text" 
                value={customCategory}
                onChange={(e) => {
                  setCustomCategory(e.target.value);
                  if (e.target.value) setForm({...form, category: ''});
                }}
                placeholder="或者输入自定义标签..."
                className="w-full h-12 bg-slate-50 border-none rounded-2xl pl-12 pr-6 text-[11px] font-bold focus:ring-2 focus:ring-emerald-500/20 shadow-inner outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Learning Status</label>
            <div className="flex gap-2">
              {statusOptions.map(opt => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setForm({...form, status: opt.key})}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all border ${
                    form.status === opt.key 
                    ? 'bg-emerald-500 text-black border-emerald-400 shadow-md shadow-emerald-500/10' 
                    : 'bg-white text-gray-300 border-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="p-8 shrink-0 bg-white border-t border-slate-50 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
        <button 
          type="button"
          onClick={handleSave}
          className="w-full h-16 bg-gray-900 text-white font-black rounded-[1.8rem] shadow-2xl flex items-center justify-center gap-3 active:scale-[0.97] transition-all border-t border-white/10"
        >
          <span className="material-symbols-outlined font-black !text-xl">check_circle</span>
          {isEdit ? 'SAVE CHANGES' : 'CREATE WORD'}
        </button>
      </footer>
      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default WordEditView;
