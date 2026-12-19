// Brevo HTTPS API, suitable for Render's free web service; no SMTP or new dependency.
export function emailConfigured() {
  return Boolean(process.env.BREVO_API_KEY && process.env.BREVO_FROM_EMAIL);
}
export async function sendEmail(to, subject, textContent) {
  if (!emailConfigured()) throw new Error('Email delivery is not configured');
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {'api-key':process.env.BREVO_API_KEY,'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({sender:{name:'MediTrack', email:process.env.BREVO_FROM_EMAIL},to:[{email:to}],subject,textContent}),
    signal:AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('Email provider rejected request ('+response.status+')');
}
export function resetLink(token) {
  const base=new URL(process.env.APP_BASE_URL || 'http://localhost:5173');
  if (base.protocol!=='https:' && !(base.protocol==='http:' && ['localhost','127.0.0.1'].includes(base.hostname))) throw new Error('APP_BASE_URL must be HTTPS except localhost');
  return new URL('/reset-password#token='+encodeURIComponent(token),base).href;
}
