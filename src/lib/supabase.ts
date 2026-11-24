import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rmpsfhvrtihaajzryvkp.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJtcHNmaHZydGloYWFqenJ5dmtwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MTQzMjUsImV4cCI6MjA3NDE5MDMyNX0.WeeQ_DtV3gssB6Q3Bz75kQ0PoZn03gtjCmzHcoFPaeU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
