-- ==========================================
-- FinTrack PostgreSQL Schema & RLS Policies
-- ==========================================

-- Enable the pgcrypto extension for UUID generation if not already enabled
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==========================================
-- TABLES
-- ==========================================

-- 1. Profiles Table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Accounts Table
CREATE TABLE IF NOT EXISTS public.accounts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    plaid_account_id TEXT,
    plaid_item_id TEXT,
    name TEXT NOT NULL,
    official_name TEXT,
    type TEXT NOT NULL CHECK (type IN ('checking', 'savings', 'credit', 'investment', 'other')),
    subtype TEXT,
    current_balance DECIMAL NOT NULL DEFAULT 0,
    available_balance DECIMAL,
    currency_code TEXT NOT NULL DEFAULT 'USD',
    mask TEXT,
    last_synced_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE, -- NULL means system category
    name TEXT NOT NULL,
    icon TEXT NOT NULL,
    color TEXT NOT NULL,
    budget_type TEXT NOT NULL CHECK (budget_type IN ('needs', 'wants', 'savings')),
    is_system BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Budgets Table
CREATE TABLE IF NOT EXISTS public.budgets (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL NOT NULL,
    period TEXT NOT NULL CHECK (period IN ('monthly', 'weekly', 'yearly')),
    month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
    year INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, category_id, month, year)
);

-- 5. Transactions Table
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    account_id UUID REFERENCES public.accounts(id) ON DELETE SET NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    plaid_transaction_id TEXT UNIQUE,
    name TEXT NOT NULL,
    merchant_name TEXT,
    amount DECIMAL NOT NULL,
    currency_code TEXT NOT NULL DEFAULT 'USD',
    date DATE NOT NULL,
    pending BOOLEAN NOT NULL DEFAULT false,
    payment_channel TEXT,
    plaid_categories TEXT[],
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Plaid Items Table
CREATE TABLE IF NOT EXISTS public.plaid_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    plaid_item_id TEXT NOT NULL UNIQUE,
    access_token TEXT NOT NULL,
    institution_id TEXT,
    institution_name TEXT,
    cursor TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'error', 'disconnected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. AI Conversations Table
CREATE TABLE IF NOT EXISTS public.ai_conversations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    messages JSONB NOT NULL DEFAULT '[]'::jsonb,
    summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plaid_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;

-- 1. Profiles Policies
CREATE POLICY "users_own_profile" ON public.profiles FOR ALL USING (auth.uid() = id);

-- 2. Accounts Policies
CREATE POLICY "users_own_accounts" ON public.accounts FOR ALL USING (auth.uid() = user_id);

-- 3. Categories Policies
CREATE POLICY "users_read_categories" ON public.categories FOR SELECT USING (auth.uid() = user_id OR is_system = true);
CREATE POLICY "users_manage_categories" ON public.categories FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users_update_categories" ON public.categories FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "users_delete_categories" ON public.categories FOR DELETE USING (auth.uid() = user_id);

-- 4. Budgets Policies
CREATE POLICY "users_own_budgets" ON public.budgets FOR ALL USING (auth.uid() = user_id);

-- 5. Transactions Policies
CREATE POLICY "users_own_transactions" ON public.transactions FOR ALL USING (auth.uid() = user_id);

-- 6. Plaid Items Policies
-- Note: access_token should only be selected server-side using service_role key.
CREATE POLICY "users_own_plaid_items" ON public.plaid_items FOR ALL USING (auth.uid() = user_id);

-- 7. AI Conversations Policies
CREATE POLICY "users_own_conversations" ON public.ai_conversations FOR ALL USING (auth.uid() = user_id);


-- ==========================================
-- TRIGGERS
-- ==========================================

-- Trigger function to update the updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = timezone('utc'::text, now());
   RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_budgets_updated_at BEFORE UPDATE ON public.budgets FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON public.transactions FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_plaid_items_updated_at BEFORE UPDATE ON public.plaid_items FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_ai_conversations_updated_at BEFORE UPDATE ON public.ai_conversations FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Trigger to automatically create a profile for new users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- ==========================================
-- SEED DATA
-- ==========================================

-- Seed default system categories
INSERT INTO public.categories (name, icon, color, budget_type, is_system) VALUES
('Housing', 'home', '#3b82f6', 'needs', true),
('Groceries', 'shopping-cart', '#10b981', 'needs', true),
('Utilities', 'zap', '#f59e0b', 'needs', true),
('Transportation', 'car', '#6366f1', 'needs', true),
('Insurance', 'shield', '#ef4444', 'needs', true),
('Dining Out', 'utensils', '#f43f5e', 'wants', true),
('Entertainment', 'film', '#8b5cf6', 'wants', true),
('Shopping', 'shopping-bag', '#ec4899', 'wants', true),
('Travel', 'plane', '#0ea5e9', 'wants', true),
('Emergency Fund', 'piggy-bank', '#14b8a6', 'savings', true),
('Retirement', 'trending-up', '#84cc16', 'savings', true),
('Investments', 'bar-chart-3', '#22c55e', 'savings', true)
ON CONFLICT DO NOTHING;
