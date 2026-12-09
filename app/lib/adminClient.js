// Browser-side admin check. It only decides what the pages show; the real
// protection is the database (is_admin() policy) and app/lib/adminAuth.js.
export const ADMIN_EMAILS = ['info@manfredzak.com'];

export function isAdminUser(user) {
  return !!user?.email && !!user.email_confirmed_at && ADMIN_EMAILS.includes(user.email.toLowerCase());
}
