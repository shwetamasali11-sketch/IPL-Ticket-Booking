import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://strssodwxafnbwahjylp.supabase.co";

const supabaseKey = "sb_publishable_pQSUhhPjXlQuUt_hpXUBaA_ascDHA5J";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);