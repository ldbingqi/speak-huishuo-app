import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// 错误边界组件，用于捕获和处理渲染错误
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: undefined };
  }

  static getDerivedStateFromError(error: Error) {
    // 更新 state 使下一次渲染能够显示降级 UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // 记录错误信息以便于错误报告
    console.error('React Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // 渲染降级 UI
      return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-4">
          <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-lg text-center">
            <h1 className="text-xl font-bold text-red-600 mb-4">应用加载失败</h1>
            <p className="text-gray-700 mb-4">
              抱歉，应用程序遇到了错误。请尝试刷新页面或联系技术支持。
            </p>
            <details className="text-left text-sm text-gray-600">
              <summary className="cursor-pointer">错误详情</summary>
              <pre className="mt-2 p-2 bg-gray-100 rounded">
                {this.state.error?.toString()}
              </pre>
            </details>
            <button
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={() => window.location.reload()}
            >
              刷新页面
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// 确保 DOM 元素存在后再渲染应用
const initializeApp = () => {
  const container = document.getElementById('root');

  if (!container) {
    console.error('❌ 找不到 ID 为 "root" 的 DOM 元素');
    // 创建一个备用的 root 元素
    const backupContainer = document.createElement('div');
    backupContainer.id = 'root';
    document.body.appendChild(backupContainer);
    return;
  }

  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
  } catch (error) {
    console.error('❌ React 应用渲染失败:', error);
    container.innerHTML = `
      <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background-color: #f3f4f6; padding: 1rem;">
        <div style="max-width: 24rem; width: 100%; background: white; padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); text-align: center;">
          <h1 style="font-size: 1.25rem; font-weight: 700; color: #dc2626; margin-bottom: 1rem;">渲染错误</h1>
          <p style="color: #374151; margin-bottom: 1rem;">应用程序无法启动。请检查控制台了解详细信息。</p>
          <button onclick="window.location.reload()" style="padding: 0.5rem 1rem; background-color: #3b82f6; color: white; border-radius: 0.25rem; cursor: pointer;">刷新页面</button>
        </div>
      </div>
    `;
  }
};
// ... existing code ...
const initializeApp = () => {
  const container = document.getElementById('root');

  if (!container) {
    console.error('❌ 找不到 ID 为 "root" 的 DOM 元素');
    // 创建一个备用的 root 元素
    const backupContainer = document.createElement('div');
    backupContainer.id = 'root';
    backupContainer.style.minHeight = '100vh';
    backupContainer.style.display = 'flex';
    backupContainer.style.alignItems = 'center';
    backupContainer.style.justifyContent = 'center';
    backupContainer.style.backgroundColor = '#f6f8f6';
    document.body.appendChild(backupContainer);
    backupContainer.innerHTML = `
      <div style="text-align: center; padding: 2rem; background: white; border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
        <h1 style="font-size: 1.5rem; font-weight: bold; color: #ef4444; margin-bottom: 1rem;">DOM 元素未找到</h1>
        <p style="color: #6b7280; margin-bottom: 1rem;">无法找到根容器元素，请检查 HTML 结构。</p>
        <button onclick="window.location.reload()" style="padding: 0.5rem 1rem; background-color: #3b82f6; color: white; border-radius: 0.25rem; cursor: pointer;">刷新页面</button>
      </div>
    `;
    return;
  }

  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
  } catch (error) {
    console.error('❌ React 应用渲染失败:', error);
    container.innerHTML = `
      <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background-color: #f3f4f6; padding: 1rem;">
        <div style="max-width: 24rem; width: 100%; background: white; padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); text-align: center;">
          <h1 style="font-size: 1.25rem; font-weight: 700; color: #dc2626; margin-bottom: 1rem;">渲染错误</h1>
          <p style="color: #374151; margin-bottom: 1rem;">应用程序无法启动。请检查控制台了解详细信息。</p>
          <details style="text-align: left; margin: 1rem 0;">
            <summary style="cursor: pointer; color: #6b7280;">错误详情</summary>
            <pre style="margin-top: 0.5rem; padding: 0.5rem; background: #f9fafb; border-radius: 0.25rem; font-size: 0.875rem; overflow-x: auto;">${error instanceof Error ? error.toString() : '未知错误'}</pre>
          </details>
          <button onclick="window.location.reload()" style="padding: 0.5rem 1rem; background-color: #3b82f6; color: white; border-radius: 0.25rem; cursor: pointer;">刷新页面</button>
        </div>
      </div>
    `;
  }
};
// ... existing code ...
// 等待 DOM 加载完成后再初始化应用
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  // DOM 已经加载完成
  initializeApp();
}

// 导出以供其他模块使用（如果需要）
export {};