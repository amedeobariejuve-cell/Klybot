import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://czqdzycvporxoxxxentc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_qSBtOogWEIy6w88YQJ1dBg_GHr54K4N';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
