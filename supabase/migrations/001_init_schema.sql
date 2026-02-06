-- =============================================
-- 初始化数据库架构
-- 创建时间: 2026-02-07
-- 版本: 001
-- =============================================

-- 启用 UUID 扩展（如果尚未启用）
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- 用户资料表 (profiles)
-- =============================================
CREATE TABLE IF NOT EXISTS profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  username text UNIQUE,
  avatar_url text,
  website text,
  total_points integer DEFAULT 0,
  streak integer DEFAULT 0,
  learning_time_minutes integer DEFAULT 0,
  words_mastered integer DEFAULT 0,

  CONSTRAINT username_length CHECK (char_length(username) >= 3)
);

-- 为 profiles 表启用 RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles 表的 RLS 策略
CREATE POLICY "用户可查看所有资料" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "用户可创建自己的资料" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "用户只能更新自己的资料" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- =============================================
-- 用户单词表 (user_words)
-- =============================================
CREATE TABLE IF NOT EXISTS user_words (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  spelling text NOT NULL,
  phonetic text,
  meaning text,
  part_of_speech text,
  status text DEFAULT 'new', -- 'mastered', 'review', 'new', 'wrong', 'skipped'
  category text DEFAULT '全部',
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 为 user_words 表创建索引以提升查询性能
CREATE INDEX IF NOT EXISTS idx_user_words_user_id ON user_words(user_id);
CREATE INDEX IF NOT EXISTS idx_user_words_status ON user_words(status);
CREATE INDEX IF NOT EXISTS idx_user_words_category ON user_words(category);

-- 为 user_words 表启用 RLS
ALTER TABLE user_words ENABLE ROW LEVEL SECURITY;

-- User_words 表的 RLS 策略
CREATE POLICY "用户只能查看自己的单词" ON user_words
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "用户可添加自己的单词" ON user_words
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "用户只能更新自己的单词" ON user_words
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "用户只能删除自己的单词" ON user_words
  FOR DELETE USING (auth.uid() = user_id);

-- =============================================
-- 触发器：自动创建用户资料
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 触发器：当新用户注册时自动创建资料
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- 触发器：自动更新 updated_at 时间戳
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
  new.updated_at = timezone('utc'::text, now());
  RETURN new;
END;
$$ LANGUAGE plpgsql;

-- 为 profiles 表添加 updated_at 触发器
DROP TRIGGER IF EXISTS set_updated_at_profiles ON profiles;
CREATE TRIGGER set_updated_at_profiles
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 为 user_words 表添加 updated_at 触发器
DROP TRIGGER IF EXISTS set_updated_at_user_words ON user_words;
CREATE TRIGGER set_updated_at_user_words
  BEFORE UPDATE ON user_words
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
