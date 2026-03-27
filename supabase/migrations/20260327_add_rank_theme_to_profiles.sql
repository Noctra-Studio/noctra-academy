ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS rank_theme TEXT
CHECK (rank_theme IN ('greek', 'latin', 'persian', 'egyptian', 'roman'))
DEFAULT 'greek';
