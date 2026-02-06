# 慧说英语 - Smart Speak English

一个现代化的英语学习应用，帮助用户通过情景对话、单词记忆、语法练习等多种方式提升英语能力。

## ✨ 功能特性

### 🎯 核心功能
- **情景对话** - AI 驱动的情景英语对话练习
- **单词本** - 智能单词管理和记忆系统
- **语法练习** - 系统化的语法学习和测试
- **音标学习** - 音标识别和发音练习
- **数据分析** - 学习进度可视化

### 🔐 用户系统
- Supabase 认证集成
- 超级管理员快速登录
- 学习数据云端同步

### 🎨 UI/UX
- 现代化的界面设计
- 深色/浅色主题切换
- 移动端友好的响应式设计
- 流畅的动画效果

## 🚀 快速开始

### 前置要求
- Node.js 16+
- npm 或 yarn

### 安装步骤

1. **克隆项目**
```bash
git clone <your-repo-url>
cd smart-speak-english
```

2. **安装依赖**
```bash
npm install
```

3. **配置环境变量**

创建 `.env.local` 文件：
```env
# Gemini API Key (用于 AI 功能)
VITE_GEMINI_API_KEY=your_gemini_api_key

# Supabase 配置
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **设置数据库**

- 在 [Supabase](https://supabase.com) 创建项目
- 在 SQL Editor 中运行 `supabase/migrations/001_init_schema.sql`
- 详见 `supabase/README.md`

5. **启动开发服务器**
```bash
npm run dev
```

访问 http://localhost:3000

## 🔑 超级管理员登录

用于快速测试和开发，无需配置数据库：

**方式一：账号密码登录（推荐）**
- 账号：`admin`
- 密码：`qweasd`

**方式二：手机验证码登录**
- 手机号：`11111111111`
- 验证码：`123456`

详见 `ADMIN_README.md`

## 📁 项目结构

```
smart-speak-english/
├── views/              # 页面组件
├── services/           # Supabase 服务层
├── lib/                # 工具库和配置
├── supabase/           # 数据库迁移和说明
├── utils/              # 工具函数
├── constants.tsx       # 常量定义
├── types.ts            # TypeScript 类型定义
└── App.tsx             # 主应用组件
```

## 🛠️ 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite 6
- **路由**: React Router DOM 7
- **后端服务**: Supabase (Auth + Database)
- **AI 集成**: Google Gemini API
- **样式**: Tailwind CSS
- **图表**: Recharts

## 📦 主要依赖

```json
{
  "react": "^19.2.3",
  "react-router-dom": "^7.13.0",
  "@supabase/supabase-js": "^2.x",
  "@google/genai": "^1.38.0",
  "recharts": "^3.7.0"
}
```

## 🗄️ 数据库架构

### 表结构
- `profiles` - 用户资料和学习统计
- `user_words` - 用户单词本

### 安全性
- Row Level Security (RLS) 已启用
- 用户只能访问自己的数据
- 自动触发器处理时间戳和用户创建

详见 `supabase/README.md`

## 🔧 开发命令

```bash
# 开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## ⚠️ 生产部署注意事项

1. **移除超级管理员功能**
   - 删除或禁用 `LoginView.tsx` 和 `AccountLoginView.tsx` 中的超级管理员登录代码
   - 或通过环境变量控制

2. **保护 API 密钥**
   - 不要将 `.env.local` 提交到 Git
   - 使用环境变量管理敏感信息
   - 考虑使用 Supabase Edge Functions 保护 Gemini API 调用

3. **配置 Supabase**
   - 设置正确的 RLS 策略
   - 配置邮件/短信提供商（如需真实 OTP）
   - 设置生产环境的 URL

## 📝 待办事项

- [ ] 添加更多语法主题
- [ ] 优化 AI 对话体验
- [ ] 添加发音评分功能
- [ ] 支持离线学习
- [ ] 添加社交功能（排行榜等）

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👥 作者

Your Name / Team

---

**快速链接**:
- [Supabase 文档](https://supabase.com/docs)
- [Gemini API 文档](https://ai.google.dev/docs)
- [React 文档](https://react.dev)
- [Vite 文档](https://vitejs.dev)
