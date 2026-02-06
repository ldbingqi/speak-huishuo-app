
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface SymbolData {
  ipa: string;
  example: string;
  type: 'monophthong' | 'diphthong' | 'consonant';
  desc: string;
}

const SYMBOLS: SymbolData[] = [
  // Row 1 Vowels (i:, ɪ, ʊ, u: | eɪ)
  { ipa: 'i:', example: 'Sheep', type: 'monophthong', desc: '前、高、不圆唇、长' },
  { ipa: 'ɪ', example: 'Ship', type: 'monophthong', desc: '前、次高、不圆唇' },
  { ipa: 'ʊ', example: 'Foot', type: 'monophthong', desc: '后、次高、圆唇' },
  { ipa: 'u:', example: 'Goose', type: 'monophthong', desc: '后、高、圆唇、长' },
  { ipa: 'eɪ', example: 'Face', type: 'diphthong', desc: '合口双元音' },

  // Row 2 Vowels (e, ə, ɜ:, ɔ: | ɔɪ, əʊ)
  { ipa: 'e', example: 'Bed', type: 'monophthong', desc: '前、中开、不圆唇' },
  { ipa: 'ə', example: 'Teacher', type: 'monophthong', desc: '中、中开、不圆唇' },
  { ipa: 'ɜ:', example: 'Bird', type: 'monophthong', desc: '中、中开、不圆唇、长' },
  { ipa: 'ɔ:', example: 'Door', type: 'monophthong', desc: '后、中开、圆唇、长' },
  { ipa: 'ɔɪ', example: 'Boy', type: 'diphthong', desc: '合口双元音' },
  { ipa: 'əʊ', example: 'Goat', type: 'diphthong', desc: '合口双元音' },

  // Row 3 Vowels (æ, ʌ, ɑ:, ɒ | aɪ, aʊ)
  { ipa: 'æ', example: 'Cat', type: 'monophthong', desc: '前、低、不圆唇' },
  { ipa: 'ʌ', example: 'Cup', type: 'monophthong', desc: '中、低、不圆唇' },
  { ipa: 'ɑ:', example: 'Car', type: 'monophthong', desc: '后、低、不圆唇、长' },
  { ipa: 'ɒ', example: 'Hot', type: 'monophthong', desc: '后、低、圆唇' },
  { ipa: 'aɪ', example: 'Price', type: 'diphthong', desc: '合口双元音' },
  { ipa: 'aʊ', example: 'Mouth', type: 'diphthong', desc: '合口双元音' },

  // Extra Vowels (ɪə, eə, ʊə)
  { ipa: 'ɪə', example: 'Near', type: 'diphthong', desc: '集中双元音' },
  { ipa: 'eə', example: 'Hair', type: 'diphthong', desc: '集中双元音' },
  { ipa: 'ʊə', example: 'Cure', type: 'diphthong', desc: '集中双元音' },

  // Consonants Row 1 (p, b, t, d, tʃ, dʒ, k, g)
  { ipa: 'p', example: 'Pen', type: 'consonant', desc: '双唇爆破清辅音' },
  { ipa: 'b', example: 'Bag', type: 'consonant', desc: '双唇爆破浊辅音' },
  { ipa: 't', example: 'Tea', type: 'consonant', desc: '舌尖齿龈爆破清辅音' },
  { ipa: 'd', example: 'Dog', type: 'consonant', desc: '舌尖齿龈爆破浊辅音' },
  { ipa: 'tʃ', example: 'Church', type: 'consonant', desc: '舌叶齿龈破擦清辅音' },
  { ipa: 'dʒ', example: 'Judge', type: 'consonant', desc: '舌叶齿龈破擦浊辅音' },
  { ipa: 'k', example: 'Cat', type: 'consonant', desc: '软腭爆破清辅音' },
  { ipa: 'g', example: 'Go', type: 'consonant', desc: '软腭爆破浊辅音' },

  // Consonants Row 2 (f, v, θ, ð, s, z, ʃ, ʒ)
  { ipa: 'f', example: 'Fan', type: 'consonant', desc: '唇齿摩擦清辅音' },
  { ipa: 'v', example: 'Van', type: 'consonant', desc: '唇齿摩擦浊辅音' },
  { ipa: 'θ', example: 'Think', type: 'consonant', desc: '舌尖齿间摩擦清辅音' },
  { ipa: 'ð', example: 'This', type: 'consonant', desc: '舌尖齿间摩擦浊辅音' },
  { ipa: 's', example: 'Sun', type: 'consonant', desc: '舌尖齿龈摩擦清辅音' },
  { ipa: 'z', example: 'Zoo', type: 'consonant', desc: '舌尖齿龈摩擦浊辅音' },
  { ipa: 'ʃ', example: 'Ship', type: 'consonant', desc: '舌叶齿龈摩擦清辅音' },
  { ipa: 'ʒ', example: 'Measure', type: 'consonant', desc: '舌叶齿龈摩擦浊辅音' },

  // Consonants Row 3 (m, n, ŋ, h, l, r, w, j)
  { ipa: 'm', example: 'Man', type: 'consonant', desc: '双唇鼻音' },
  { ipa: 'n', example: 'No', type: 'consonant', desc: '舌尖齿龈鼻音' },
  { ipa: 'ŋ', example: 'Sing', type: 'consonant', desc: '软腭鼻音' },
  { ipa: 'h', example: 'Hot', type: 'consonant', desc: '声门摩擦音' },
  { ipa: 'l', example: 'Light', type: 'consonant', desc: '舌尖齿龈旁流音' },
  { ipa: 'r', example: 'Red', type: 'consonant', desc: '齿龈后无擦通音' },
  { ipa: 'w', example: 'Wet', type: 'consonant', desc: '软腭半元音' },
  { ipa: 'j', example: 'Yes', type: 'consonant', desc: '硬腭半元音' },
];

interface PhoneticsViewProps {
  isDarkMode?: boolean;
}

const PhoneticsView: React.FC<PhoneticsViewProps> = ({ isDarkMode }) => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<SymbolData>(SYMBOLS[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [waveData, setWaveData] = useState<number[]>(Array(24).fill(10));
  const recordTimer = useRef<number | null>(null);
  const longPressTimer = useRef<number | null>(null);

  // 播放 IPA
  const playIPA = (s: SymbolData) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(s.ipa);
    utterance.lang = 'en-UK';
    utterance.rate = 0.5;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // 播放 IPA + 单词
  const playFull = (s: SymbolData) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${s.ipa}, for ${s.example}`);
    utterance.lang = 'en-UK';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const handleSymbolClick = (s: SymbolData) => {
    setSelected(s);
    playIPA(s);
  };

  const handleLongPressStart = (s: SymbolData) => {
    longPressTimer.current = window.setTimeout(() => {
      setSelected(s);
      playFull(s);
      if (navigator.vibrate) navigator.vibrate(20);
    }, 500);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  useEffect(() => {
    if (isRecording) {
      recordTimer.current = window.setInterval(() => {
        setWaveData(prev => prev.map(() => 15 + Math.random() * 80));
      }, 80);
    } else {
      if (recordTimer.current) clearInterval(recordTimer.current);
      setWaveData(Array(24).fill(15));
    }
    return () => { if (recordTimer.current) clearInterval(recordTimer.current); };
  }, [isRecording]);

  const vowels = SYMBOLS.filter(s => s.type !== 'consonant');
  const consonants = SYMBOLS.filter(s => s.type === 'consonant');

  return (
    <div className={`flex flex-col h-full overflow-hidden relative font-['Lexend'] transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-gray-900'}`}>
      
      {/* Header */}
      <header className={`px-4 py-4 flex items-center justify-between shrink-0 relative z-[70] border-b ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <button onClick={() => navigate(-1)} className={`size-11 flex items-center justify-center rounded-2xl active:scale-90 transition-all ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
          <span className="material-symbols-outlined !text-2xl font-black">arrow_back</span>
        </button>
        <div className="text-center">
          <h2 className="text-sm font-black tracking-tight">音标键盘训练</h2>
          <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">IPA Keyboard Layout</p>
        </div>
        <div className="size-11 flex items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] font-black text-emerald-500">18/44</span>
        </div>
      </header>

      {/* IPA Grid Content - 开启滑动模式 */}
      <main className="flex-1 overflow-y-auto p-4 custom-scroll relative z-50">
        
        {/* Vowels Grid */}
        <div className="mb-8">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-1">Vowels 元音区</p>
          <div className="grid grid-cols-6 gap-2">
             {vowels.map(s => (
               <button
                 key={s.ipa}
                 onMouseDown={() => handleLongPressStart(s)}
                 onMouseUp={handleLongPressEnd}
                 onTouchStart={() => handleLongPressStart(s)}
                 onTouchEnd={handleLongPressEnd}
                 onClick={() => handleSymbolClick(s)}
                 className={`aspect-square flex flex-col items-center justify-center rounded-xl transition-all border-b-4 border-r-2 ${
                   selected.ipa === s.ipa 
                   ? 'bg-emerald-500 border-emerald-600 text-black shadow-lg scale-95' 
                   : isDarkMode 
                     ? 'bg-slate-900 border-slate-800 text-slate-400 active:bg-slate-800' 
                     : 'bg-white border-slate-200 text-gray-600 active:bg-slate-50'
                 }`}
               >
                 <span className="text-lg font-black tracking-tighter">{s.ipa}</span>
               </button>
             ))}
          </div>
        </div>

        {/* Consonants Grid */}
        <div className="mb-80"> {/* 增加底部外边距，确保内容能滚出浮层遮挡区 */}
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-1">Consonants 辅音区</p>
          <div className="grid grid-cols-8 gap-1.5">
             {consonants.map(s => (
               <button
                 key={s.ipa}
                 onMouseDown={() => handleLongPressStart(s)}
                 onMouseUp={handleLongPressEnd}
                 onTouchStart={() => handleLongPressStart(s)}
                 onTouchEnd={handleLongPressEnd}
                 onClick={() => handleSymbolClick(s)}
                 className={`aspect-square flex flex-col items-center justify-center rounded-lg transition-all border-b-2 border-r-2 ${
                   selected.ipa === s.ipa 
                   ? 'bg-emerald-500 border-emerald-600 text-black shadow-lg scale-95' 
                   : isDarkMode 
                     ? 'bg-slate-900 border-slate-800 text-slate-400 active:bg-slate-800' 
                     : 'bg-white border-slate-200 text-gray-600 active:bg-slate-50'
                 }`}
               >
                 <span className="text-base font-black tracking-tighter">{s.ipa}</span>
               </button>
             ))}
          </div>
        </div>
      </main>

      {/* Floating Action Panel - 保持绝对定位在最上层 */}
      <div className={`absolute bottom-0 left-0 right-0 rounded-t-[3.5rem] shadow-[0_-15px_60px_rgba(0,0,0,0.25)] p-8 pb-10 z-[60] border-t transition-all duration-500 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
        <div className={`w-12 h-1 rounded-full mx-auto mb-6 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}></div>
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className={`size-20 rounded-[2rem] flex items-center justify-center border shadow-inner ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-emerald-50 border-emerald-100'}`}>
               <span className="material-symbols-outlined text-emerald-500 !text-4xl filled-icon">graphic_eq</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-4xl font-black tracking-tighter truncate">{selected.ipa}</h3>
                <button onClick={() => playFull(selected)} className="size-8 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500 shrink-0">
                  <span className="material-symbols-outlined !text-sm">volume_up</span>
                </button>
              </div>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mt-1 truncate">{selected.desc}</p>
              <p className="text-emerald-500 text-[10px] font-black uppercase tracking-widest truncate">Example: {selected.example}</p>
            </div>
          </div>
          <button 
            className={`size-14 rounded-2xl flex items-center justify-center shadow-xl active:scale-90 transition-all border-2 border-white/10 shrink-0 ${isDarkMode ? 'bg-slate-800 text-emerald-500' : 'bg-emerald-500 text-black'}`}
            onClick={() => playIPA(selected)}
          >
            <span className="material-symbols-outlined !text-3xl font-black">play_arrow</span>
          </button>
        </div>

        {/* Sound Wave Animation */}
        <div className="h-16 flex items-end justify-center gap-1 mb-8">
          {waveData.map((h, i) => (
            <div 
              key={i} 
              className={`flex-1 rounded-full transition-all duration-100 ${isRecording ? 'bg-emerald-500' : isDarkMode ? 'bg-slate-800' : 'bg-gray-200'}`} 
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <button 
          onMouseDown={() => { setIsRecording(true); if(navigator.vibrate) navigator.vibrate(40); }}
          onMouseUp={() => { setIsRecording(false); if(navigator.vibrate) navigator.vibrate([20, 10, 20]); }}
          onTouchStart={() => { setIsRecording(true); if(navigator.vibrate) navigator.vibrate(40); }}
          onTouchEnd={() => { setIsRecording(false); if(navigator.vibrate) navigator.vibrate([20, 10, 20]); }}
          className={`w-full h-18 rounded-[2rem] font-black flex items-center justify-center gap-3 transition-all active:scale-[0.96] text-sm tracking-widest border-2 ${
            isRecording 
            ? 'bg-rose-500 border-rose-400 text-white shadow-xl shadow-rose-500/30' 
            : isDarkMode 
              ? 'bg-slate-950 border-emerald-500/30 text-emerald-500' 
              : 'bg-gray-900 border-gray-800 text-white shadow-xl shadow-gray-200'
          }`}
        >
          <span className={`material-symbols-outlined !text-2xl font-black ${isRecording ? 'animate-pulse' : ''}`}>
            {isRecording ? 'graphic_eq' : 'mic'}
          </span>
          {isRecording ? 'LISTENING...' : 'HOLD TO PRACTICE'}
        </button>
      </div>

      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 0px; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
};

export default PhoneticsView;
