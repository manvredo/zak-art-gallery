// Customers can register accounts too, so "logged in" is not enough for admin
// actions: only these confirmed addresses count. Override with ADMIN_EMAILS
// (comma separated) in the environment.

const DEFAULT_ADMINS = 'info@manfredzak.com';

export async function getAdmin(supabase, request) {
  const token = request.headers.get('authorization')?.replace(/^Bearer /, '');
  if (!token) return null;
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user?.email || !user.email_confirmed_at) return null;
  const admins = (process.env.ADMIN_EMAILS || DEFAULT_ADMINS).toLowerCase().split(',').map((e) => e.trim());
  return admins.includes(user.email.toLowerCase()) ? user : null;
}
