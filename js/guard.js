async function requireRole(role) {
  const { data: { session } } = await db.auth.getSession();
  if (!session) { location.replace('index.html'); return null; }

  const { data: profile } = await db.from('profiles')
    .select('*').eq('id', session.user.id).single();

  if (!profile || profile.role !== role) {
    location.replace('index.html');
    return null;
  }
  return profile;
}

async function logout() {
  await db.auth.signOut();
  location.replace('index.html');
}