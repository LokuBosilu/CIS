export const CONTACT_RECIPIENT_EMAIL = 'ieeecis@iit.ac.lk';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionPayload {
  to: string;
  name: string;
  email: string;
  replyTo: string;
  subject: string;
  message: string;
  body: string;
}

export type ContactValidationResult =
  | { valid: true; data: ContactFormInput }
  | { valid: false; error: string };

export interface ContactSubmissionResult {
  status: 'success' | 'error';
  delivery: 'validation' | 'endpoint' | 'mailto' | 'mailto-fallback';
  recipient: string;
  text: string;
  mailtoHref?: string;
}

export function validateContactInput(
  input: ContactFormInput
): ContactValidationResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (!name || !email || !subject || !message) {
    return {
      valid: false,
      error: 'Please complete your name, email address, subject, and message.',
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      valid: false,
      error: 'Please enter a valid email address.',
    };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
  };
}

export function buildContactBody(data: ContactFormInput): string {
  return [
    `YOUR NAME: ${data.name}`,
    `YOUR EMAIL: ${data.email}`,
    `SUBJECT: ${data.subject}`,
    '',
    'MESSAGE:',
    data.message,
  ].join('\n');
}

export function buildContactPayload(
  data: ContactFormInput,
  recipient: string = CONTACT_RECIPIENT_EMAIL
): ContactSubmissionPayload {
  return {
    to: recipient,
    name: data.name,
    email: data.email,
    replyTo: data.email,
    subject: data.subject,
    message: data.message,
    body: buildContactBody(data),
  };
}

export function buildMailtoHref(
  data: ContactFormInput,
  recipient: string = CONTACT_RECIPIENT_EMAIL
): string {
  const subjectParam = encodeURIComponent(data.subject);
  const bodyParam = encodeURIComponent(buildContactBody(data));
  return `mailto:${recipient}?subject=${subjectParam}&body=${bodyParam}`;
}

export interface SubmitContactOptions {
  input: ContactFormInput;
  recipient?: string;
  endpoint?: string;
  fetchImpl?: typeof fetch;
  openMailto?: (href: string) => boolean;
}

export function isGoogleAppsScriptEndpoint(endpoint: string): boolean {
  try {
    const parsed = new URL(endpoint.trim());
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'script.google.com' ||
        parsed.hostname === 'script.googleusercontent.com') &&
      parsed.pathname.startsWith('/macros/')
    );
  } catch {
    return false;
  }
}

export async function submitContactInquiry({
  input,
  recipient = CONTACT_RECIPIENT_EMAIL,
  endpoint = '',
  fetchImpl = typeof fetch !== 'undefined' ? fetch : undefined,
  openMailto,
}: SubmitContactOptions): Promise<ContactSubmissionResult> {
  const validation = validateContactInput(input);
  if (!validation.valid) {
    return {
      status: 'error',
      delivery: 'validation',
      recipient,
      text: validation.error,
    };
  }

  const { data } = validation;
  const payload = buildContactPayload(data, recipient);
  const mailtoHref = buildMailtoHref(data, recipient);
  const trimmedEndpoint = endpoint.trim();

  if (trimmedEndpoint && fetchImpl) {
    try {
      const useAppsScriptMode = isGoogleAppsScriptEndpoint(trimmedEndpoint);
      const requestInit: RequestInit = useAppsScriptMode
        ? {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload),
          }
        : {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          };

      const response = await fetchImpl(trimmedEndpoint, requestInit);

      const isAcceptedOpaque = useAppsScriptMode && response.type === 'opaque';
      if (!response.ok && !isAcceptedOpaque) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      return {
        status: 'success',
        delivery: 'endpoint',
        recipient,
        mailtoHref,
        text: `Thank you, ${data.name}. Your message "${data.subject}" has been sent to ${recipient}.`,
      };
    } catch {
      const triggered = openMailto ? openMailto(mailtoHref) : false;
      return {
        status: 'error',
        delivery: 'mailto-fallback',
        recipient,
        mailtoHref,
        text: triggered
          ? `Direct form endpoint could not be reached. We prepared an email draft to ${recipient} in your mail client—or click below to open it.`
          : `Direct form endpoint could not be reached. Please send your pre-filled inquiry to ${recipient} using the email link below.`,
      };
    }
  }

  const opened = openMailto ? openMailto(mailtoHref) : true;
  if (!opened) {
    return {
      status: 'error',
      delivery: 'mailto-fallback',
      recipient,
      mailtoHref,
      text: `Unable to open your email client automatically. Click below to send "${data.subject}" directly to ${recipient}.`,
    };
  }

  return {
    status: 'success',
    delivery: 'mailto',
    recipient,
    mailtoHref,
    text: `Thank you, ${data.name}. Your message "${data.subject}" is ready to send to ${recipient}.`,
  };
}
