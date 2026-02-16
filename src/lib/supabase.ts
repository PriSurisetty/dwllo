import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fgaqhoflagjxgyoouita.supabase.co';
const supabaseAnonKey = 'sb_publishable_Wl1O6AvOATK66HuBKlw1WA_o_QsMz-J';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);