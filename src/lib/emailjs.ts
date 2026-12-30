import emailjs from '@emailjs/browser'

export const DEFAULT_INQUIRY_RECIPIENT = 'thedongamer91@gmail.com'

export interface InquiryEmailPayload {
  name: string
  email: string
  projectType: string
  message: string
}

export interface EmailJsConfig {
  serviceId: string
  templateId: string
  publicKey: string
  recipientEmail: string
  isConfigured: boolean
}

const PLACEHOLDER_VALUES = new Set([
  'your_service_id_here',
  'your_template_id_here',
  'your_public_key_here',
])

function readCleanEnv(value: string | undefined): string {
  const trimmed = value?.trim() ?? ''
  if (!trimmed || PLACEHOLDER_VALUES.has(trimmed)) {
    return ''
  }
  return trimmed
}

/**
 * Reads only public, browser-safe EmailJS configuration from Vite env vars.
 * Never place EmailJS private keys or access tokens in frontend code or VITE_* vars.
 */
export function getEmailJsConfig(): EmailJsConfig {
  const serviceId = readCleanEnv(import.meta.env.VITE_EMAILJS_SERVICE_ID)
  const templateId = readCleanEnv(import.meta.env.VITE_EMAILJS_TEMPLATE_ID)
  const publicKey = readCleanEnv(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
  const recipientEmail =
    readCleanEnv(import.meta.env.VITE_CONTACT_RECIPIENT_EMAIL) ||
    DEFAULT_INQUIRY_RECIPIENT

  return {
    serviceId,
    templateId,
    publicKey,
    recipientEmail,
    isConfigured: Boolean(serviceId && templateId && publicKey),
  }
}

export type InquirySendErrorCode = 'NOT_CONFIGURED' | 'SEND_FAILED'

export class InquirySendError extends Error {
  readonly code: InquirySendErrorCode

  constructor(code: InquirySendErrorCode, message: string) {
    super(message)
    this.name = 'InquirySendError'
    this.code = code
  }
}

/**
 * Sends a contact inquiry via EmailJS directly from the browser.
 * Template variables expected inside your EmailJS template:
 * - {{to_email}}     -> destination inbox (thedongamer91@gmail.com)
 * - {{from_name}}    -> visitor name
 * - {{from_email}}   -> visitor email
 * - {{reply_to}}     -> visitor email (recommended for Reply-To header)
 * - {{project_type}} -> selected project discipline
 * - {{message}}      -> inquiry message body
 */
export async function sendInquiryEmail(
  payload: InquiryEmailPayload,
): Promise<void> {
  const config = getEmailJsConfig()

  if (!config.isConfigured) {
    throw new InquirySendError(
      'NOT_CONFIGURED',
      'EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to .env.local.',
    )
  }

  try {
    await emailjs.send(
      config.serviceId,
      config.templateId,
      {
        to_email: config.recipientEmail,
        from_name: payload.name.trim(),
        from_email: payload.email.trim(),
        reply_to: payload.email.trim(),
        project_type: payload.projectType,
        message: payload.message.trim(),
      },
      { publicKey: config.publicKey },
    )
  } catch (error) {
    const detail =
      error && typeof error === 'object' && 'text' in error && typeof error.text === 'string'
        ? error.text
        : error instanceof Error
          ? error.message
          : 'Unable to send inquiry right now.'

    throw new InquirySendError('SEND_FAILED', detail)
  }
}
