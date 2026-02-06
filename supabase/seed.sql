-- =============================================
-- 种子数据 (Seed Data)
-- 用于测试和开发环境的示例数据
-- =============================================

-- 注意：此文件是可选的，仅用于本地开发测试
-- 在生产环境中，真实用户数据将通过应用程序添加

-- =============================================
-- 测试用户配置说明
-- =============================================
-- 您需要先在 Supabase 仪表板中创建测试用户，或通过应用程序注册
-- 然后可以使用该用户的 ID 来插入测试数据

-- 示例：为测试用户添加一些单词（请替换 'YOUR_USER_ID' 为实际的用户 UUID）
/*
INSERT INTO user_words (user_id, spelling, phonetic, meaning, part_of_speech, status, category) VALUES
  ('YOUR_USER_ID', 'hello', '/həˈloʊ/', '你好', 'interj.', 'mastered', '日常交流'),
  ('YOUR_USER_ID', 'world', '/wɜːrld/', '世界', 'n.', 'review', '日常交流'),
  ('YOUR_USER_ID', 'computer', '/kəmˈpjuːtər/', '计算机', 'n.', 'new', '科技');
*/

-- 提示：要获取您的用户 ID，可以：
-- 1. 在应用中注册/登录
-- 2. 在 Supabase 仪表板 -> Table Editor -> auth.users 中查看
-- 3. 或者使用以下 SQL 查询：SELECT id, email FROM auth.users;
