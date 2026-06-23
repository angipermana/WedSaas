import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
async function run() {
  const { data: invs } = await supabase.from('invitations').select('*');
  console.log('Invitations:', invs);
  const { data: couples } = await supabase.from('invitation_couples').select('*');
  console.log('Couples:', couples);
  process.exit(0);
}
run();
