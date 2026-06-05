const SUPABASE_URL  = 'https://sjdaoajxodcpvisbigtq.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNq4GFveGp4b2RjcHZpc2JpZ3RxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NzAyNzgsImV4cCI6MjA5NDU0NjI3OH0.SHV3MQoPtI4gBd68hpbejbw3258pV5Nv8l9a76utBxE';

const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_ANON);
