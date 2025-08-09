import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://owyucmmgvcvkzqdmlihd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93eXVjbW1ndmN2a3pxZG1saWhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4MjY0MTksImV4cCI6MjA2OTQwMjQxOX0.DBpgT5WNCRDjWZMk8D0z4Rm0RqutSrxSq5yMI9N_KTQ'
export const supabase = createClient(supabaseUrl, supabaseKey)