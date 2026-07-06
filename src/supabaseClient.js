import { createClient } from '@supabase/supabase-js';

// ambil dari .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ganti-dengan-url-supabase-mu.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'ganti-dengan-anon-key-mu';

export const supabase = createClient(supabaseUrl, supabaseKey);
