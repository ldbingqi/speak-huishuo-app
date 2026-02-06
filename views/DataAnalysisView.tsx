
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const DataAnalysisView: React.FC = () => {
  const navigate = useNavigate();

  const timeData = [
    { name: '周一', min: 40 }, { name: '周二', min: 60 }, { name: '周三', min: 35 },
    { name: '周四', min: 80 }, { name: '周五', min: 50 }, { name: '周六', min: 100 }, { name: '周日', min: 120 }
  ];

  const wordData = [
    { name: '一', count: 12 }, { name: '二', count: 25 }, { name: '三', count: 18 },
    { name: '四', count: 32 }, { name: '五', count: 20 }, { name: '六', count: 45 }, { name: '日', count: 30 }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden relative">
      <header className="bg-white border-b px-4 py-4 sticky top-0 z-20 flex items-center justify-between shrink-0">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center"><span className="material-symbols-outlined">arrow_back_ios_new</span></button>
        <h2 className="text-base font-bold">学习数据透视</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-5 pb-40">
        <div className="bg-gray-100 p-1 rounded-2xl flex">
          <button className="flex-1 py-2.5 text-gray-500 font-bold text-xs">今日</button>
          <button className="flex-1 py-2.5 bg-white rounded-xl shadow-sm text-emerald-600 font-bold text-xs">本周</button>
          <button className="flex-1 py-2.5 text-gray-500 font-bold text-xs">本月</button>
        </div>

        <section className="space-y-3">
          <h3 className="px-1 font-bold text-sm">学习趋势</h3>
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
             <p className="text-gray-400 text-[10px] font-bold uppercase mb-4 tracking-widest">学习分钟数 Analysis</p>
             <div className="h-[180px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={timeData}>
                   <defs>
                     <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <Tooltip />
                   <Area type="monotone" dataKey="min" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorMin)" />
                   <XAxis dataKey="name" hide />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
             <div className="flex justify-between px-2 mt-2">
               {timeData.map(d => <span key={d.name} className="text-[9px] text-gray-400 font-bold">{d.name}</span>)}
             </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="px-1 font-bold text-sm">词汇增长</h3>
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
             <div className="h-[180px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={wordData}>
                   <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                     {wordData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={index === 5 ? '#10b981' : '#10b98144'} />
                     ))}
                   </Bar>
                   <XAxis dataKey="name" hide />
                 </BarChart>
               </ResponsiveContainer>
             </div>
             <div className="flex justify-between px-2 mt-2">
               {wordData.map(d => <span key={d.name} className="text-[9px] text-gray-400 font-bold">{d.name}</span>)}
             </div>
          </div>
        </section>

        <section className="space-y-3">
           <h3 className="px-1 font-bold text-sm">学习记录</h3>
           <div className="space-y-3">
             {[
               { date: '11月10日', day: '星期日', words: 30, convo: 5 },
               { date: '11月09日', day: '星期六', words: 45, convo: 8 },
               { date: '11月08日', day: '星期五', words: 20, convo: 3 }
             ].map((d, i) => (
               <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                 <div>
                   <p className="font-bold text-xs">{d.date}</p>
                   <p className="text-[10px] text-gray-400">{d.day}</p>
                 </div>
                 <div className="flex gap-4">
                   <div className="text-right"><p className="text-emerald-500 font-bold text-xs">{d.words}</p><p className="text-[8px] text-gray-400 font-bold uppercase">词汇</p></div>
                   <div className="text-right"><p className="font-bold text-xs">{d.convo}</p><p className="text-[8px] text-gray-400 font-bold uppercase">对话</p></div>
                 </div>
               </div>
             ))}
           </div>
        </section>
      </main>

      {/* Lifted button position to bottom-24 to avoid nav bar overlap */}
      <div className="absolute bottom-24 left-6 right-6 z-30 shrink-0">
        <button className="w-full h-14 bg-emerald-500 text-black font-black rounded-2xl shadow-xl shadow-emerald-200 flex items-center justify-center gap-2 active:scale-95 transition-all text-sm border-2 border-emerald-400/20">
          <span className="material-symbols-outlined">ios_share</span>
          生成我的学习周报
        </button>
      </div>
    </div>
  );
};

export default DataAnalysisView;
