export interface ContactFormPayload {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactForm(
  payload: ContactFormPayload,
  lang: 'id' | 'en'
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (name.length < 2 || name.length > 80) {
    errors.name =
      lang === 'id'
        ? 'Nama harus 2 hingga 80 karakter.'
        : 'Name must be between 2 and 80 characters.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    errors.email =
      lang === 'id'
        ? 'Masukkan alamat email yang valid.'
        : 'Enter a valid email address.';
  }

  if (message.length < 10 || message.length > 1000) {
    errors.message =
      lang === 'id'
        ? 'Pesan harus 10 hingga 1000 karakter.'
        : 'Message must be between 10 and 1000 characters.';
  }

  return errors;
}

export async function submitContact(
  payload: ContactFormPayload
): Promise<{ ok: boolean }> {
  // Honeypot check: silently succeed without processing spam
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }

  // Simulated frontend-only submission delay
  await new Promise((resolve) => window.setTimeout(resolve, 650));
  return { ok: true };
}
