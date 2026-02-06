
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { SCENARIOS, SUB_SCENARIOS } from '../constants';
import { generateScenariosFromPrompt } from '../geminiService';

interface Mission {
  id: string;
  title: string;
  en: string;
  diff: string;
  intro: string;
  firstMsg: string;
  targetCount: number;
  phases: any[];
  isCustom?: boolean;
}

const ScenarioItemsView: React.FC = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const category = SCENARIOS.find(s => s.id === categoryId);

  const [customMissions, setCustomMissions] = useState<Mission[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedOptions, setGeneratedOptions] = useState<Mission[] | null>(null);

  // Load custom missions from local storage
  useEffect(() => {
    const saved = localStorage.getItem(`custom_missions_${categoryId}`);
    if (saved) {
      setCustomMissions(JSON.parse(saved));
    }
  }, [categoryId]);

  // Combined missions list
  const builtInMissions = (categoryId && SUB_SCENARIOS[categoryId]) || [];
  const allMissions = [...builtInMissions, ...customMissions];

  const handleCreateScenario = async () => {
    if (!userPrompt.trim()) return;
    if (customMissions.length >= 20) {
      alert('自定义场景已达上限（20个），请先删除部分场景。');
      return;
    }

    setIsGenerating(true);
    try {
      const results = await generateScenariosFromPrompt(userPrompt);
      setGeneratedOptions(results.map((r: any, i: number) => ({ ...r, id: `ai_${Date.now()}_${i}`, isCustom: true })));
    } catch (error) {
      alert('生成失败，请重试。');
    } finally {
      setIsGenerating(false);
    }
  };

  const saveMission = (mission: Mission) => {
    const updated = [...customMissions, mission];
    setCustomMissions(updated);
    localStorage.setItem(`custom_missions_${categoryId}`, JSON.stringify(updated));
    setGeneratedOptions(null);
    setUserPrompt('');
    setIsModalOpen(false);
  };

  const deleteMission = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const updated = customMissions.filter(m => m.id !== id);
    setCustomMissions(updated);
    localStorage.setItem(`custom_missions_${categoryId}`, JSON.stringify(updated));
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // 显式返回场景大类页，不依赖历史记录
    navigate('/scenarios', { replace: true });
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden relative font-['Lexend']">
      {/* 优化后的 Header 结构 */}
      <header className="px-4 py-6 flex items-center gap-4 bg-emerald-500 text-white rounded-b-[2.5rem] shadow-xl relative z-[60] shrink-0">
        <button 
          onClick={handleBack} 
          className="size-11 flex items-center justify-center bg-white/20 rounded-2xl active:scale-90 transition-all border border-white/10"
        >
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <div className="flex-1">
          <h2 className="text-lg font-bold truncate">{category?.title || '场景对话'}</h2>
          <p className="text-emerald-100 text-[10px] uppercase tracking-widest font-black opacity-80">Select Task</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="size-11 bg-white/20 rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all border border-white/10"
        >
          <span className="material-symbols-outlined !text-2xl font-black">add</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-5 space-y-3.5 pt-6 pb-24 custom-scroll">
        {allMissions.length === 0 && (
          <div className="py-20 text-center text-gray-400 opacity-40 grayscale">
             <span className="material-symbols-outlined !text-6xl mb-2">auto_awesome</span>
             <p className="text-sm font-bold tracking-tight">还没有场景<br/>点击右上角让 AI 生成一个吧！</p>
          </div>
        )}
        
        {allMissions.map((item) => (
          <div 
            key={item.id}
            onClick={() => navigate('/dialogue', { state: { mission: item, fromPath: location.pathname } })}
            className={`group flex items-center justify-between p-4.5 rounded-[2.5rem] border cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 ${item.isCustom ? 'bg-emerald-50/50 border-emerald-100' : 'bg-gray-50 border-gray-100'}`}
          >
            <div className="flex gap-4 items-center">
              <div className={`size-12 rounded-2xl flex items-center justify-center shadow-sm border ${item.isCustom ? 'bg-white text-emerald-600 border-emerald-100' : 'bg-white text-emerald-500 border-gray-50'}`}>
                <span className="material-symbols-outlined !text-xl">{item.isCustom ? 'auto_awesome' : 'record_voice_over'}</span>
              </div>
              <div className="max-w-[160px]">
                <h4 className="font-black text-gray-900 text-sm truncate">{item.title}</h4>
                <p className="text-[10px] text-gray-400 mt-0.5 truncate font-medium">{item.en}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1.5">
                <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${item.diff === 'Hard' ? 'bg-red-50 text-red-500 border border-red-100' : item.diff === 'Normal' ? 'bg-blue-50 text-blue-500 border border-blue-100' : 'bg-emerald-50 text-emerald-500 border border-emerald-100'}`}>
                  {item.diff}
                </span>
                {item.isCustom && (
                  <button 
                    onClick={(e) => deleteMission(e, item.id)}
                    className="p-1 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <span className="material-symbols-outlined !text-lg">delete</span>
                  </button>
                )}
              </div>
              <span className="material-symbols-outlined text-emerald-300 !text-2xl opacity-60">play_circle</span>
            </div>
          </div>
        ))}
      </main>

      {/* AI Scenario Modal */}
      {isModalOpen && (
        <div className="absolute inset-0 z-[100] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => !isGenerating && setIsModalOpen(false)}></div>
          <div className="bg-white w-full rounded-t-[3.5rem] p-8 pb-12 shadow-2xl relative z-10 animate-in slide-in-from-bottom-full duration-500">
            <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-6"></div>
            
            {!generatedOptions ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="size-11 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined font-black">auto_awesome</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">AI 定制对话场景</h3>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-0.5">Custom Prompt</p>
                  </div>
                </div>

                <textarea 
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  placeholder="例如：我明天要去欧洲旅行，给我提供一个英文对话练习场景，让我能顺利办理登机手续。"
                  className="w-full h-32 bg-gray-50 border-none rounded-3xl p-5 text-sm font-bold focus:ring-2 focus:ring-emerald-500 transition-all resize-none shadow-inner"
                  disabled={isGenerating}
                />

                <button 
                  onClick={handleCreateScenario}
                  disabled={isGenerating || !userPrompt.trim()}
                  className={`w-full h-16 rounded-[1.8rem] font-black text-sm flex items-center justify-center gap-2 transition-all shadow-xl ${
                    isGenerating || !userPrompt.trim() 
                    ? 'bg-gray-100 text-gray-400' 
                    : 'bg-emerald-500 text-black shadow-emerald-500/20 active:scale-95'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <span className="material-symbols-outlined animate-spin font-black">progress_activity</span>
                      AI 正在构思剧本...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined font-black">bolt</span>
                      AI 智能生成
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <h3 className="text-lg font-black text-gray-900 text-center italic tracking-tight">选择生成的难度级别</h3>
                <div className="space-y-3">
                  {generatedOptions.map((opt) => (
                    <button 
                      key={opt.diff}
                      onClick={() => saveMission(opt)}
                      className="w-full p-5 bg-emerald-50 border border-emerald-100 rounded-[2.2rem] flex items-center justify-between group active:scale-[0.98] transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`px-2.5 py-1 rounded-xl text-[9px] font-black uppercase ${opt.diff === 'Hard' ? 'bg-red-500 text-white' : opt.diff === 'Normal' ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-black'}`}>
                          {opt.diff}
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-black text-gray-900">{opt.title}</p>
                          <p className="text-[10px] text-gray-400 font-bold">{opt.targetCount} 轮对话建议</p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-black">add_circle</span>
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setGeneratedOptions(null)}
                  className="w-full py-4 text-gray-400 font-black text-[10px] uppercase tracking-[0.2em] hover:text-emerald-500 transition-colors"
                >
                  重新输入描述
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      <style>{`.custom-scroll::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
};

export default ScenarioItemsView;
