
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicyView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <header className="px-4 py-4 bg-white border-b sticky top-0 flex items-center gap-4 z-20 shrink-0">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold">隐私政策</h1>
      </header>
      <main className="flex-1 p-6 space-y-6 text-sm text-gray-600 leading-relaxed pb-10">
        <p>慧说英语非常重视用户的隐私保护。本政策将向您说明我们如何收集、使用和存储您的个人信息。</p>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">1. 信息收集范围</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>注册信息：手机号或邮箱用于账号创建。</li>
            <li>语音数据：当您使用AI对话或音标评测时，我们需要访问您的麦克风以采集语音进行实时分析。</li>
            <li>学习习惯：我们记录您的单词掌握程度、对话频率，以便为您推荐更合适的课程。</li>
          </ul>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">2. 信息的使用</h2>
          <p>我们收集的信息仅用于优化学习体验、提供个性化分析以及改善AI回复的准确性。我们承诺不向任何第三方机构出售用户的学习数据。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">3. 权限说明</h2>
          <p>为了提供核心功能，我们可能会请求以下系统权限：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>麦克风权限：用于语音对话练习。</li>
            <li>存储权限：用于离线下载单词本或缓存图片。</li>
            <li>通知权限：用于每日学习打卡提醒。</li>
          </ul>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">4. 您的权利</h2>
          <p>您可以随时在“个人中心-设置”中修改您的个人资料，或申请注销账号。账号注销后，所有关联学习记录将被永久删除。</p>
        </section>
        <div className="pt-10 text-center text-gray-400 text-[10px] font-bold uppercase tracking-widest">
          Last Updated: 2024.11.10
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicyView;
