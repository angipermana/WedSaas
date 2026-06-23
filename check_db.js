async function check() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  const res = await fetch(`${url}/rest/v1/invitations?select=*`, {
    headers: { 'apikey': key, 'Authorization': `Bearer ${key}` }
  });
  console.log('Invitations:', await res.json());

  const res2 = await fetch(`${url}/rest/v1/invitation_couples?select=*`, {
    headers: { 'apikey': key, 'Authorization': `Bearer ${key}` }
  });
  console.log('Couples:', await res2.json());
}
check();
