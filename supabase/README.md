# Supabase 数据库配置

此文件夹包含应用程序的 Supabase 数据库配置和迁移文件。

## 📁 文件结构

```
supabase/
├── migrations/
│   └── 001_init_schema.sql   # 初始数据库架构
├── seed.sql                   # 种子数据（可选）
└── README.md                  # 本文件
```

## 🚀 快速开始

### 1. 运行数据库迁移

在 [Supabase Dashboard](https://supabase.com/dashboard) 中：

1. 选择您的项目
2. 点击左侧菜单的 **SQL Editor** (图标: `>_`)
3. 点击 **New Query** 创建新查询
4. 复制 `migrations/001_init_schema.sql` 的全部内容
5. 粘贴到编辑器中
6. 点击 **Run** 执行

✅ 看到 "Success. No rows returned" 表示执行成功！

### 2. 验证数据库

执行完迁移后，在 **Table Editor** 中应该可以看到：

- ✅ `profiles` 表 - 用户资料
- ✅ `user_words` 表 - 用户单词

### 3. 测试 RLS 策略

Row Level Security (RLS) 已自动配置，确保：
- 用户只能访问自己的数据
- 防止未授权访问

## 📊 数据库架构说明

### `profiles` 表
存储用户学习统计数据：
- `total_points` - 总积分
- `streak` - 连续学习天数
- `learning_time_minutes` - 学习时长（分钟）
- `words_mastered` - 已掌握单词数

### `user_words` 表
存储用户的单词本：
- `spelling` - 单词拼写
- `phonetic` - 音标
- `meaning` - 中文释义
- `status` - 学习状态 (`new`, `review`, `mastered`, `wrong`, `skipped`)
- `category` - 分类标签

## 🔄 触发器

已配置以下自动触发器：

1. **自动创建用户资料** - 当新用户注册时，自动在 `profiles` 表创建记录
2. **自动更新时间戳** - 更新记录时自动设置 `updated_at`

## 🔐 安全性

- ✅ 启用了 Row Level Security (RLS)
- ✅ 用户只能访问自己的数据
- ✅ 防止 SQL 注入（使用 Supabase 客户端）

## 🆘 常见问题

### Q: "No rows returned" 是错误吗？
A: 不是！这是正常的。CREATE 和 ALTER 语句不返回数据行，只要看到 "Success" 就表示成功。

### Q: 如何查看是否创建成功？
A: 在 Supabase Dashboard 的 **Table Editor** 中检查是否有 `profiles` 和 `user_words` 表。

### Q: 需要运行 seed.sql 吗？
A: 不需要。`seed.sql` 是可选的测试数据，真实数据会通过应用程序自动创建。

## 📝 开发建议

- 如需修改数据库结构，创建新的迁移文件（例如 `002_add_feature.sql`）
- 保持迁移文件的顺序编号，便于追踪变更历史
- 在生产环境应用迁移前，建议先在测试环境验证
