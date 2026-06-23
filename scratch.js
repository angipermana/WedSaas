import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function checkData() {
  const { data: inv } = await supabase.from('invitations').select('*');
  console.log('Invitations:', inv);
  const { data: couples } = await supabase.from('invitation_couples').select('*');
  console.log('Couples:', couples);
}
checkData();
