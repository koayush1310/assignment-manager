import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hslowxjxupmoprmcwoeg.supabase.co";
const supabaseKey = "sb_publishable_4sPSFzAvZVqHgtTdE_iVrA_q67XP3Bm";

export const supabase = createClient(supabaseUrl, supabaseKey);