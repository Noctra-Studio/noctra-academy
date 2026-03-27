-- Add experience_level and weekly_hours to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS experience_level TEXT CHECK (experience_level IN ('beginner', 'intermediate', 'advanced')),
ADD COLUMN IF NOT EXISTS weekly_hours INTEGER DEFAULT 20;

-- Optional: update existing rows to a default if needed
-- UPDATE public.profiles SET experience_level = 'beginner' WHERE experience_level IS NULL;
