const TEMP_MAIL_DOMAINS = [
  'tempmail.com',
  'guerrillamail.com',
  'mailinator.com',
  '10minutemail.com',
  'yopmail.com',
  'throwaway.email',
  'temp-mail.org',
  'fakeinbox.com',
  'trashmail.com',
  'getnada.com',
  'maildrop.cc',
  'mintemail.com',
  'tempail.com',
  'tempmailaddress.com',
  'throwawaymail.com',
  'fakeinbox.org',
  'tempinbox.com',
  'dispostable.com',
  'mailnesia.com',
  'mailcatch.com',
  'mailsac.com',
  'tempr.email',
  'discard.email',
  '33mail.com',
  'sharklasers.com',
  'grr.la',
  'guerrillamail.info',
  'guerrillamail.biz',
  'guerrillamail.de',
  'guerrillamail.net',
  'guerrillamail.org',
  'spam4.me',
  'temp-mail.io',
  'temp-mail.ar',
  'tmpmail.org',
  'tmpmail.net',
];

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || '';

export function isAdminEmail(email: string): boolean {
  if (!ADMIN_EMAIL) return false;
  return email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export function checkTempMail(email: string): boolean {
  const domain = email.toLowerCase().split('@')[1];
  if (!domain) return false;
  return TEMP_MAIL_DOMAINS.some(tempDomain => 
    domain === tempDomain || domain.endsWith('.' + tempDomain)
  );
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}