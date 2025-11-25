import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kzmrylaglkfdrkraatss.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt6bXJ5bGFnbGtmZHJrcmFhdHNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzNzk2NTUsImV4cCI6MjA3ODk1NTY1NX0.pREIYnyoXi1OtFA8aFpc70fhD5dZATJKOZiwhh-0v8U';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
