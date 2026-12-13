import { supabase, unwrap } from '@/lib/supabase';

export async function ringkasan() {
  return unwrap(await supabase.rpc('dashboard_ringkasan'));
}
