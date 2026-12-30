import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://teoqdqibagzahtysvncm.supabase.co'
const supabaseKey = 'sb_publishable_A-owyZSMQMVUPZyLPSM9cw_ou5wR9kY'

export const supabase = createClient(supabaseUrl, supabaseKey)