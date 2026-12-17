import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dxqytsfclzxsaqnwuomj.supabase.co'
const supabaseKey = 'sb_publishable_p4u-x0MRhMDRKv-NQ2n6DQ_haqccXAP'

export const supabase = createClient(supabaseUrl, supabaseKey)
