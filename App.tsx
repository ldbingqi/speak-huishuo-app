import React, { useState, useEffect, Suspense } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from './lib/supabase';
import { statsService } from './services/stats';
import { wordbookService } from './services/wordbook';
import HomeView from './views/HomeView';
import ScenariosView from './views/ScenariosView';
import ScenarioItemsView from './views/ScenarioItemsView';
import PracticeSelectionView from './views/PracticeSelectionView';
import TasksView from './views/TasksView';
import ProfileView from './views/ProfileView';
import DialogueView from './views/DialogueView';
import WordbookView from './views/WordbookView';
import WordEditView from './views/WordEditView';
import WordMemoryView from './views/WordMemoryView';
import PhoneticsView from './views/PhoneticsView';
import OnboardingView from './views/OnboardingView';
import LoginView from './views/LoginView';
import AccountLoginView from './views/AccountLoginView';
import GoalSettingView from './views/GoalSettingView';
import DataAnalysisView from './views/DataAnalysisView';
import GrammarListView from './views/GrammarListView';
import GrammarExerciseView from './views/GrammarExerciseView';
import GrammarModeSelectionView from './views/GrammarModeSelectionView';
import GrammarStudyView from './views/GrammarStudyView';
import ScenarioResultView from './views/ScenarioResultView';
import UserAgreementView from './views/UserAgreementView';
import PrivacyPolicyView from './views/PrivacyPolicyView';
import AboutView from './views/AboutView';
import { LearningStats } from './types';
import { playClickSound } from './utils/audioUtils';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-full">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
  </div>
);

const AppContent: React.FC = () => {
  const [stats, setStats] = useState<LearningStats>({
    totalPoints: 0,
    streak: 0,
    learningTimeMinutes: 0,
    wordsMastered: 0
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [isLoading, setIsLoading] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const addPoints = async (amount: number) => {
    const newStats = {
      ...stats,
      totalPoints: stats.totalPoints + amount
    };
    setStats(newStats);
    await statsService.updateStats({ totalPoints: newStats.totalPoints });
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleLoginSuccess = () => {
    // Auth service handles session, we just navigate
    // Check if user has set goals -> maybe store in profile too? for now assuming simplified flow
    navigate('/');
  };

  useEffect(() => {
    const initApp = async () => {
      // 🔐 检查超级管理员模式
      const isSuperAdmin = localStorage.getItem('super_admin') === 'true';
      const isLogged = localStorage.getItem('logged') === 'true';

      const publicPaths = ['/onboarding', '/login', '/login-password', '/user-agreement', '/privacy-policy', '/about'];

      // 超级管理员模式：跳过 Supabase 认证
      if (isSuperAdmin && isLogged) {
        // 使用模拟数据
        setStats({
          totalPoints: 9999,
          streak: 99,
          learningTimeMinutes: 999,
          wordsMastered: 999
        });
        setIsLoading(false);
        return;
      }

      // 普通用户模式：检查 Supabase 认证
      const { data: { session } } = await supabase.auth.getSession();

      if (!session && !publicPaths.includes(location.pathname)) {
        // Check if onboarded locally (for UX only)
        const onboarded = localStorage.getItem('onboarded');
        if (!onboarded && location.pathname !== '/onboarding') {
          navigate('/onboarding');
        } else {
          navigate('/login');
        }
      } else if (session) {
        // Load stats
        const loadedStats = await statsService.getStats();
        setStats(loadedStats);
        // Sync word data if needed (optional)
        await wordbookService.syncInitialDataIfNeeded();
      }
      setIsLoading(false);
    };

    initApp();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        const loadedStats = await statsService.getStats();
        setStats(loadedStats);
      } else {
        // Clear sensitive state on logout if needed
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [location.pathname, navigate]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('[data-clickable="true"]')) {
        playClickSound();
      }
    };
    window.addEventListener('mousedown', handleGlobalClick);
    return () => window.removeEventListener('mousedown', handleGlobalClick);
  }, []);

  const noNavPaths = [
    '/onboarding', '/login', '/login-password', '/goal-setting', '/dialogue',
    '/grammar', '/scenarios', '/practice-selection', '/scenario-result',
    '/user-agreement', '/privacy-policy', '/wordbook/edit', '/wordbook/add', '/wordbook/memory', '/about',
    '/phonetics'
  ];
  const showNav = !noNavPaths.some(path => location.pathname.startsWith(path));

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center p-4">
        <div className="w-[375px] h-[812px] flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 transition-colors duration-500 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-200'}`}>
      <div className={`w-[375px] h-[812px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative flex flex-col overflow-hidden transition-all duration-500 border-[8px] rounded-[3rem] ${isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-900 text-gray-900'}`}>
        <div className={`h-8 w-full flex items-center justify-between px-8 shrink-0 transition-colors ${isDarkMode ? 'bg-slate-950 text-slate-400' : 'bg-white text-gray-900'}`}>
          <span className="text-[10px] font-bold">9:41</span>
          <div className="flex gap-1 items-center">
            <span className="material-symbols-outlined !text-[12px]">signal_cellular_4_bar</span>
            <span className="material-symbols-outlined !text-[12px]">wifi</span>
            <span className="material-symbols-outlined !text-[12px]">battery_full</span>
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<HomeView stats={stats} isDarkMode={isDarkMode} />} />
              <Route path="/onboarding" element={<OnboardingView onComplete={() => { localStorage.setItem('onboarded', 'true'); navigate('/login'); }} />} />
              <Route path="/login" element={<LoginView onLogin={handleLoginSuccess} />} />
              <Route path="/login-password" element={<AccountLoginView onLogin={handleLoginSuccess} />} />
              <Route path="/goal-setting" element={<GoalSettingView onComplete={() => { localStorage.setItem('has_set_goals', 'true'); navigate('/'); }} />} />
              <Route path="/scenarios" element={<ScenariosView isDarkMode={isDarkMode} />} />
              <Route path="/scenarios/:categoryId" element={<ScenarioItemsView isDarkMode={isDarkMode} />} />
              <Route path="/scenario-result" element={<ScenarioResultView isDarkMode={isDarkMode} />} />
              <Route path="/practice-selection" element={<PracticeSelectionView isDarkMode={isDarkMode} />} />
              <Route path="/tasks" element={<TasksView stats={stats} onAddPoints={addPoints} isDarkMode={isDarkMode} />} />
              <Route path="/profile" element={<ProfileView stats={stats} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
              <Route path="/dialogue" element={<DialogueView isDarkMode={isDarkMode} />} />
              <Route path="/wordbook" element={<WordbookView isDarkMode={isDarkMode} />} />
              <Route path="/wordbook/memory" element={<WordMemoryView isDarkMode={isDarkMode} />} />
              <Route path="/wordbook/add" element={<WordEditView isDarkMode={isDarkMode} />} />
              <Route path="/wordbook/edit/:wordId" element={<WordEditView isDarkMode={isDarkMode} />} />
              <Route path="/phonetics" element={<PhoneticsView isDarkMode={isDarkMode} />} />
              <Route path="/analysis" element={<DataAnalysisView isDarkMode={isDarkMode} />} />
              <Route path="/grammar" element={<GrammarListView isDarkMode={isDarkMode} />} />
              <Route path="/grammar/topic" element={<GrammarModeSelectionView isDarkMode={isDarkMode} />} />
              <Route path="/grammar/study" element={<GrammarStudyView isDarkMode={isDarkMode} />} />
              <Route path="/grammar/exercise" element={<GrammarExerciseView isDarkMode={isDarkMode} />} />
              <Route path="/user-agreement" element={<UserAgreementView isDarkMode={isDarkMode} />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyView isDarkMode={isDarkMode} />} />
              <Route path="/about" element={<AboutView isDarkMode={isDarkMode} />} />
            </Routes>
          </Suspense>
        </div>

        {showNav && (
          <nav className={`absolute bottom-0 left-0 right-0 w-full backdrop-blur-lg border-t flex justify-around items-center py-4 px-2 z-50 rounded-b-[2.5rem] transition-all ${isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-gray-100'}`}>
            <button onClick={() => navigate('/')} className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/' ? 'text-emerald-500' : isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>
              <span className={`material-symbols-outlined ${location.pathname === '/' ? 'filled-icon' : ''}`}>home</span>
              <span className="text-[10px] font-bold">首页</span>
            </button>
            <button onClick={() => navigate('/scenarios')} className={`flex flex-col items-center gap-1 transition-colors ${location.pathname.startsWith('/scenarios') ? 'text-emerald-500' : isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>
              <span className={`material-symbols-outlined ${location.pathname.startsWith('/scenarios') ? 'filled-icon' : ''}`}>explore</span>
              <span className="text-[10px] font-bold">场景</span>
            </button>
            <button onClick={() => navigate('/tasks')} className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/tasks' ? 'text-emerald-500' : isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>
              <span className={`material-symbols-outlined ${location.pathname === '/tasks' ? 'filled-icon' : ''}`}>check_circle</span>
              <span className="text-[10px] font-bold">任务</span>
            </button>
            <button onClick={() => navigate('/profile')} className={`flex flex-col items-center gap-1 transition-colors ${location.pathname === '/profile' ? 'text-emerald-500' : isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>
              <span className={`material-symbols-outlined ${location.pathname === '/profile' ? 'filled-icon' : ''}`}>person</span>
              <span className="text-[10px] font-bold">个人</span>
            </button>
          </nav>
        )}

        <div className={`h-6 w-full flex justify-center items-center shrink-0 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}>
          <div className={`w-32 h-1 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-gray-200'}`}></div>
        </div>
      </div>
    </div>
  );
};

// 辅助函数验证数据结构
const isValidLearningStats = (data: any): data is LearningStats => {
  return (
    typeof data === 'object' &&
    typeof data.totalPoints === 'number' &&
    typeof data.streak === 'number' &&
    typeof data.learningTimeMinutes === 'number' &&
    typeof data.wordsMastered === 'number'
  );
};

const App: React.FC = () => (
  <HashRouter>
    <AppContent />
  </HashRouter>
);

export default App;// ... existing code ...
const AppContent: React.FC = () => {
  const [stats, setStats] = useState<LearningStats>({
    totalPoints: 0,
    streak: 0,
    learningTimeMinutes: 0,
    wordsMastered: 0
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 添加错误处理
  const handleError = (err: any) => {
    console.error('App Error:', err);
    setError(err.message || '未知错误');
  };

  // ... existing code ...

  useEffect(() => {
    const initApp = async () => {
      try {
        // 🔐 检查超级管理员模式
        const isSuperAdmin = localStorage.getItem('super_admin') === 'true';
        const isLogged = localStorage.getItem('logged') === 'true';

        const publicPaths = ['/onboarding', '/login', '/login-password', '/user-agreement', '/privacy-policy', '/about'];

        // 超级管理员模式：跳过 Supabase 认证
        if (isSuperAdmin && isLogged) {
          // 使用模拟数据
          setStats({
            totalPoints: 9999,
            streak: 99,
            learningTimeMinutes: 999,
            wordsMastered: 999
          });
          setIsLoading(false);
          return;
        }

        // 普通用户模式：检查 Supabase 认证
        const { data: { session } } = await supabase.auth.getSession();

        if (!session && !publicPaths.includes(location.pathname)) {
          // Check if onboarded locally (for UX only)
          const onboarded = localStorage.getItem('onboarded');
          if (!onboarded && location.pathname !== '/onboarding') {
            navigate('/onboarding');
          } else {
            navigate('/login');
          }
        } else if (session) {
          // Load stats
          const loadedStats = await statsService.getStats();
          setStats(loadedStats);
          // Sync word data if needed (optional)
          await wordbookService.syncInitialDataIfNeeded();
        }
        setIsLoading(false);
      } catch (err) {
        handleError(err);
        setIsLoading(false);
      }
    };

    initApp();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      try {
        if (session) {
          const loadedStats = await statsService.getStats();
          setStats(loadedStats);
        } else {
          // Clear sensitive state on logout if needed
        }
      } catch (err) {
        handleError(err);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [location.pathname, navigate]);

  // ... existing code ...

  if (error) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center p-4">
        <div className="w-[375px] h-[812px] flex flex-col items-center justify-center p-6 bg-red-50 rounded-lg">
          <h2 className="text-xl font-bold text-red-600 mb-4">应用错误</h2>
          <p className="text-red-800 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            重新加载
          </button>
        </div>
      </div>
    );
  }

  // ... existing code ...
};
// ... existing code ...