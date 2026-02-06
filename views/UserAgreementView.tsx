
import React from 'react';
import { useNavigate } from 'react-router-dom';

const UserAgreementView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <header className="px-4 py-4 bg-white border-b sticky top-0 flex items-center gap-4 z-20 shrink-0">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold">用户协议</h1>
      </header>
      <main className="flex-1 p-6 space-y-6 text-sm text-gray-600 leading-relaxed pb-10">
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">1. 服务协议的确认</h2>
          <p>欢迎使用慧说英语。本协议是您（下称“用户”）与慧说英语（下称“本应用”）运营者之间关于使用本应用服务所订立的协议。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">2. 账号注册与安全</h2>
          <p>用户在注册账号时，应提供真实、准确的个人资料。用户应妥善保管自己的账号及密码，因用户自身原因导致账号泄露造成的损失，由用户自行承担。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">3. 学习内容使用规则</h2>
          <p>本应用提供的AI对话、单词库、音标课程等内容的知识产权归慧说英语所有。用户仅限个人学习使用，不得用于任何商业目的或非法传播。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">4. AI服务免责声明</h2>
          <p>本应用利用AI技术生成对话回复及语音评测。由于AI技术的局限性，其生成的建议和翻译可能存在偏差，用户应结合实际情况进行参考学习。</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-gray-900 font-bold">5. 协议修改</h2>
          <p>慧说英语有权根据业务发展需要修改本协议条款。修改后的协议一经公布即刻生效。</p>
        </section>
        <div className="pt-10 text-center text-gray-400 text-[10px] font-bold uppercase tracking-widest">
          Last Updated: 2024.11.10
        </div>
      </main>
    </div>
  );
};

export default UserAgreementView;
