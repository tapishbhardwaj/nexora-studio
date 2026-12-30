import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  RotateCcw,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { type FormEvent, useMemo, useRef, useState } from 'react'
import { Magnet } from '../components/reactbits/Magnet'
import { SplitText } from '../components/reactbits/SplitText'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SectionLabel } from '../components/ui/SectionLabel'
import { SERVICES } from '../data/services'
import { STUDIO_INFO } from '../data/studio'
import { useStudioClock } from '../hooks/useStudioClock'
import {
  getEmailJsConfig,
  InquirySendError,
  type InquirySendErrorCode,
  sendInquiryEmail,
} from '../lib/emailjs'

interface ContactFormValues {
  name: string
  email: string
  projectType: string
  message: string
}

type FormFieldKey = keyof ContactFormValues
type FormErrors = Partial<Record<FormFieldKey, string>>
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

interface SubmitErrorState {
  code: InquirySendErrorCode
  message: string
}

const PROJECT_TYPE_OPTIONS: string[] = [
  ...SERVICES.map((service) => service.shortTag),
  'FULL ENGAGEMENT',
]

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  projectType: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_MESSAGE_LENGTH = 15
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function validateContactForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.projectType) {
    errors.projectType = 'Please choose a project discipline.'
  }

  if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please share a brief outline (at least ${MIN_MESSAGE_LENGTH} characters).`
  }

  return errors
}

function buildFallbackMailto(
  recipientEmail: string,
  values: ContactFormValues,
): string {
  const subject = `[NEXORA Inquiry] ${values.projectType} — ${values.name.trim()}`
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project Type: ${values.projectType}`,
    '',
    'Message:',
    values.message.trim(),
  ].join('\n')

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Contact Section — Direct Inquiry Submission via EmailJS.
 *
 * Uses client-safe Vite environment variables (`VITE_EMAILJS_*`) and routes all
 * submissions to `thedongamer91@gmail.com` (overridable via env). Includes
 * loading, success, and error states plus a synchronous ref lock to prevent
 * duplicate submissions during an active request.
 */
export function Contact() {
  const emailJsConfig = useMemo(() => getEmailJsConfig(), [])
  const recipientEmail = emailJsConfig.recipientEmail

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [submitError, setSubmitError] = useState<SubmitErrorState | null>(null)
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null)
  const [emailCopied, setEmailCopied] = useState(false)

  // Synchronous lock guards against rapid double-click / double-Enter before re-render
  const isSubmittingRef = useRef(false)
  const nameRef = useRef<HTMLInputElement | null>(null)
  const emailRef = useRef<HTMLInputElement | null>(null)
  const firstTypeRef = useRef<HTMLButtonElement | null>(null)
  const messageRef = useRef<HTMLTextAreaElement | null>(null)

  const studioTime = useStudioClock(STUDIO_INFO.timeZone)
  const prefersReduced = useReducedMotion()
  const isSubmitting = status === 'submitting'

  const updateField = <K extends FormFieldKey>(key: K, value: ContactFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
    if (status === 'error') {
      setStatus('idle')
      setSubmitError(null)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipientEmail)
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2200)
    } catch {
      setEmailCopied(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmittingRef.current || status === 'submitting') {
      return
    }

    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) {
        nameRef.current?.focus()
      } else if (nextErrors.email) {
        emailRef.current?.focus()
      } else if (nextErrors.projectType) {
        firstTypeRef.current?.focus()
      } else if (nextErrors.message) {
        messageRef.current?.focus()
      }
      return
    }

    isSubmittingRef.current = true
    setStatus('submitting')
    setSubmitError(null)

    try {
      await sendInquiryEmail(values)
      setSubmittedValues({ ...values })
      setValues(INITIAL_VALUES)
      setStatus('success')
    } catch (error) {
      if (error instanceof InquirySendError) {
        setSubmitError({ code: error.code, message: error.message })
      } else {
        setSubmitError({
          code: 'SEND_FAILED',
          message: 'An unexpected error occurred while sending your inquiry.',
        })
      }
      setStatus('error')
    } finally {
      isSubmittingRef.current = false
    }
  }

  const handleSendAnother = () => {
    setSubmittedValues(null)
    setSubmitError(null)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-charcoal border-t border-hairline scroll-mt-[var(--nav-height)]"
    >
      <div className="editorial-container section-padding">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Invitation Column */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <SectionLabel index="04" label="CONTACT & INQUIRIES" />

              <h2 id="contact-heading" className="type-display">
                <SplitText text="Have a project in mind?" trigger="inView" />
              </h2>

              <p className="type-lead text-ink-secondary max-w-[38ch]">
                Share a brief outline of your project and send it directly to our
                inquiry inbox.
              </p>
            </div>

            {/* Direct Destination Email & Copy Interaction */}
            <div className="space-y-3 border-t border-hairline pt-7">
              <p className="type-meta text-ink-muted">Inquiry Destination</p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${recipientEmail}`}
                  className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink-primary break-all underline underline-offset-[6px] decoration-border-strong transition-colors duration-[200ms] ease-editorial hover:text-accent hover:decoration-accent"
                >
                  {recipientEmail}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    emailCopied
                      ? 'Email address copied'
                      : `Copy ${recipientEmail}`
                  }
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[2px] border border-border-strong px-3 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-secondary transition-colors duration-[200ms] ease-editorial hover:border-accent hover:text-accent"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="sr-only" aria-live="polite">
                {emailCopied ? `${recipientEmail} copied to clipboard.` : ''}
              </p>
            </div>

            {/* Studio Coordinates & Availability */}
            <div className="space-y-2.5 border-t border-hairline pt-6">
              <p className="type-meta inline-flex items-center gap-2 text-ink-secondary">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot shrink-0"
                  aria-hidden="true"
                />
                <span>{STUDIO_INFO.availabilityLabel}</span>
              </p>
              <p className="type-meta text-ink-muted">
                {STUDIO_INFO.cityLabel} <span className="text-border-strong">·</span>{' '}
                <span className="text-ink-secondary">{studioTime}</span>
              </p>
            </div>
          </div>

          {/* Right Underline-Only Inquiry Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <AnimatePresence mode="wait">
                {status === 'success' && submittedValues ? (
                  <motion.div
                    key="contact-success"
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: prefersReduced ? 0.1 : 0.32, ease: EDITORIAL_EASE }}
                    role="status"
                    aria-live="polite"
                    className="border border-hairline bg-void p-6 sm:p-8 space-y-6"
                  >
                    <div className="space-y-2">
                      <p className="type-meta inline-flex items-center gap-2 text-accent">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inquiry Submitted</span>
                      </p>
                      <h3 className="type-title text-ink-primary">
                        Thank you, {submittedValues.name.trim()}.
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        Your message has been delivered via EmailJS to{' '}
                        <span className="text-ink-primary">{recipientEmail}</span>. We
                        will reply to{' '}
                        <span className="text-ink-primary">
                          {submittedValues.email.trim()}
                        </span>
                        .
                      </p>
                    </div>

                    <dl className="divide-y divide-hairline border-y border-hairline text-sm">
                      <div className="grid grid-cols-3 gap-4 py-3">
                        <dt className="type-meta text-ink-muted">Type</dt>
                        <dd className="col-span-2 text-accent font-mono text-xs uppercase tracking-[0.08em]">
                          {submittedValues.projectType}
                        </dd>
                      </div>
                      <div className="grid grid-cols-3 gap-4 py-3">
                        <dt className="type-meta text-ink-muted">Brief</dt>
                        <dd className="col-span-2 text-ink-secondary whitespace-pre-wrap">
                          {submittedValues.message}
                        </dd>
                      </div>
                    </dl>

                    <div className="pt-1">
                      <Button variant="outline" onClick={handleSendAnother}>
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send Another Inquiry</span>
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    noValidate
                    aria-busy={isSubmitting}
                    onSubmit={handleSubmit}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: prefersReduced ? 0.1 : 0.32, ease: EDITORIAL_EASE }}
                    className="space-y-9"
                  >
                    {/* Honest EmailJS configuration indicator */}
                    <p className="type-meta text-ink-muted border border-hairline bg-void/60 px-4 py-3 leading-relaxed">
                      {emailJsConfig.isConfigured ? (
                        <>
                          <span className="text-accent">Direct Send</span>{' '}
                          <span className="text-border-strong">/</span> Delivered via
                          EmailJS to{' '}
                          <span className="text-ink-secondary">{recipientEmail}</span>.
                        </>
                      ) : (
                        <>
                          <span className="text-accent">Setup Required</span>{' '}
                          <span className="text-border-strong">/</span> EmailJS env
                          keys are not yet configured in{' '}
                          <span className="text-ink-secondary">.env.local</span> — live
                          sending is awaiting setup.
                        </>
                      )}
                    </p>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      {/* Name */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="type-meta block text-ink-secondary"
                        >
                          01 · Name <span className="text-accent">*</span>
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          disabled={isSubmitting}
                          placeholder="Your name"
                          value={values.name}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          onChange={(event) => updateField('name', event.target.value)}
                          className={[
                            'w-full bg-transparent py-3 text-[0.98rem] text-ink-primary placeholder:text-ink-muted/70',
                            'border-b rounded-none transition-colors duration-[200ms] ease-editorial',
                            'focus:outline-none disabled:opacity-50',
                            errors.name
                              ? 'border-accent'
                              : 'border-border-strong focus:border-accent',
                          ].join(' ')}
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="text-xs font-mono text-accent"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="type-meta block text-ink-secondary"
                        >
                          02 · Email <span className="text-accent">*</span>
                        </label>
                        <input
                          ref={emailRef}
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          disabled={isSubmitting}
                          placeholder="you@domain.com"
                          value={values.email}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          onChange={(event) => updateField('email', event.target.value)}
                          className={[
                            'w-full bg-transparent py-3 text-[0.98rem] text-ink-primary placeholder:text-ink-muted/70',
                            'border-b rounded-none transition-colors duration-[200ms] ease-editorial',
                            'focus:outline-none disabled:opacity-50',
                            errors.email
                              ? 'border-accent'
                              : 'border-border-strong focus:border-accent',
                          ].join(' ')}
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="text-xs font-mono text-accent"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Project Type */}
                    <fieldset
                      disabled={isSubmitting}
                      className="space-y-3 disabled:opacity-60"
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'contact-type-error' : undefined
                      }
                    >
                      <legend className="type-meta text-ink-secondary">
                        03 · Project Type <span className="text-accent">*</span>
                      </legend>

                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {PROJECT_TYPE_OPTIONS.map((option, index) => {
                          const isSelected = values.projectType === option

                          return (
                            <button
                              key={option}
                              ref={index === 0 ? firstTypeRef : undefined}
                              type="button"
                              disabled={isSubmitting}
                              aria-pressed={isSelected}
                              onClick={() => updateField('projectType', option)}
                              className={[
                                'rounded-[2px] border px-3.5 py-2',
                                'font-mono text-[0.72rem] uppercase tracking-[0.08em]',
                                'transition-colors duration-[200ms] ease-editorial',
                                'disabled:pointer-events-none',
                                isSelected
                                  ? 'border-accent bg-accent-soft text-ink-primary'
                                  : 'border-border-strong bg-transparent text-ink-secondary hover:border-ink-muted hover:text-ink-primary',
                              ].join(' ')}
                            >
                              {option}
                            </button>
                          )
                        })}
                      </div>

                      {errors.projectType ? (
                        <p
                          id="contact-type-error"
                          role="alert"
                          className="text-xs font-mono text-accent"
                        >
                          {errors.projectType}
                        </p>
                      ) : null}
                    </fieldset>

                    {/* Message */}
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <label
                          htmlFor="contact-message"
                          className="type-meta text-ink-secondary"
                        >
                          04 · Message <span className="text-accent">*</span>
                        </label>
                        <span className="type-meta text-ink-muted">
                          {values.message.trim().length} / {MIN_MESSAGE_LENGTH}+ min
                        </span>
                      </div>

                      <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        disabled={isSubmitting}
                        placeholder="Tell us about the scope, timeline, or design goals..."
                        value={values.message}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'contact-message-error' : undefined
                        }
                        onChange={(event) => updateField('message', event.target.value)}
                        className={[
                          'w-full resize-y bg-transparent py-3 text-[0.98rem] leading-relaxed text-ink-primary placeholder:text-ink-muted/70',
                          'border-b rounded-none transition-colors duration-[200ms] ease-editorial',
                          'focus:outline-none disabled:opacity-50',
                          errors.message
                            ? 'border-accent'
                            : 'border-border-strong focus:border-accent',
                        ].join(' ')}
                      />

                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="text-xs font-mono text-accent"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {/* Submission Error Banner */}
                    {status === 'error' && submitError ? (
                      <div
                        role="alert"
                        className="border border-accent/60 bg-accent-soft px-4 py-4 space-y-3"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertCircle
                            className="h-4 w-4 text-accent shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="space-y-1">
                            <p className="type-meta text-accent">
                              {submitError.code === 'NOT_CONFIGURED'
                                ? 'EmailJS Not Configured Yet'
                                : 'Submission Failed'}
                            </p>
                            <p className="text-xs leading-relaxed text-ink-primary">
                              {submitError.code === 'NOT_CONFIGURED'
                                ? submitError.message
                                : `Could not send your inquiry right now (${submitError.message}). Please try again or email ${recipientEmail} directly.`}
                            </p>
                          </div>
                        </div>

                        <div className="pl-6">
                          <a
                            href={buildFallbackMailto(recipientEmail, values)}
                            className="type-meta inline-flex items-center gap-1.5 text-ink-primary underline underline-offset-[5px] decoration-border-strong hover:text-accent hover:decoration-accent transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Fallback: Open email draft to {recipientEmail}</span>
                          </a>
                        </div>
                      </div>
                    ) : null}

                    {/* Submit */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <Magnet strength={0.2} disabled={isSubmitting}>
                        <Button type="submit" variant="primary" disabled={isSubmitting}>
                          {isSubmitting ? (
                            <>
                              <Loader2
                                className="h-3.5 w-3.5 animate-spin"
                                aria-hidden="true"
                              />
                              <span>Sending Inquiry...</span>
                            </>
                          ) : (
                            <>
                              <span>Send Inquiry</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </>
                          )}
                        </Button>
                      </Magnet>

                      <p className="type-meta text-ink-muted">
                        * Required fields
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
