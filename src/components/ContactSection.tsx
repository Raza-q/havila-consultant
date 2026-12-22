import {useEffect, useRef, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {BRAND, PROPERTY} from '../data/property';

interface ContactSectionProps {
  prefilledSubject: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function generateSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ContactSection({prefilledSubject}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string>(prefilledSubject || PROPERTY.defaultSubject);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');
  const [submissionId, setSubmissionId] = useState<string>(generateSubmissionId);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = trimmedPhone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 7 || trimmedPhone.length > 30) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent accidental double submissions
    if (inFlightRef.current || submitState === 'submitting') {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('idle');
      setFeedback('');
      return;
    }

    setErrors({});
    setSubmitState('submitting');
    setFeedback('');
    inFlightRef.current = true;

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
          submissionId,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitState('error');
        setFeedback(
          data.error ||
            'Your enquiry could not be delivered right now. Please try again or contact us on WhatsApp at 081435000041.',
        );
        return;
      }

      setSubmitState('success');
      setFeedback(
        data.message ||
          'Thank you for your enquiry. Your message has been sent to Havila Consultant.',
      );
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setSubject(PROPERTY.defaultSubject);
      setSubmissionId(generateSubmissionId());
    } catch {
      setSubmitState('error');
      setFeedback(
        'A network error prevented your enquiry from being sent. Please check your connection or contact us directly on WhatsApp or by phone.',
      );
    } finally {
      inFlightRef.current = false;
    }
  };

  const inputBase =
    'w-full px-4 py-3 text-sm text-[#173D30] bg-[#FFFFFF] border rounded-lg transition-colors placeholder:text-[#173D30]/40 focus:outline-none focus:ring-2 focus:ring-[#F5B900] focus:border-[#075B43]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left direct contact column */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-sm font-semibold text-[#075B43] tracking-wide mb-2">
              Contact &amp; Enquiries
            </p>
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#173D30] leading-[1.15]"
            >
              Let&apos;s Help You Find Your Dream Property.
            </h2>
            <p className="mt-4 text-base text-[#173D30]/78 leading-relaxed">
              Send an enquiry about the {PROPERTY.title} at {PROPERTY.location}, or reach{' '}
              {BRAND.name} directly by WhatsApp or phone.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#173D30]/10">
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#075B43] hover:bg-[#173D30] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B900]"
            >
              <MessageCircle className="w-5 h-5 text-[#F5B900]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={BRAND.telHref}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#173D30] bg-[#F6F7F4] hover:bg-[#ECEEE9] border border-[#173D30]/12 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B43]"
            >
              <Phone className="w-4 h-4 text-[#075B43]" aria-hidden="true" />
              <span className="tabular-nums">Call {BRAND.phoneDisplay}</span>
            </a>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#173D30]/10 text-sm text-[#173D30]/80">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#075B43] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#173D30]">Property Location</p>
                <p className="mt-0.5">{PROPERTY.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#075B43] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#173D30]">Telephone &amp; WhatsApp</p>
                <a
                  href={BRAND.telHref}
                  className="mt-0.5 inline-block hover:text-[#075B43] underline underline-offset-4 decoration-[#F5B900] tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right enquiry form */}
        <div className="lg:col-span-7 bg-[#F6F7F4] border border-[#173D30]/10 rounded-2xl p-6 sm:p-9">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot input hidden from assistive tech and human visitors */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="enquiry-website">Website</label>
              <input
                id="enquiry-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="enquiry-full-name"
                  className="block text-sm font-medium text-[#173D30] mb-1.5"
                >
                  Full Name <span className="text-[#075B43]">*</span>
                </label>
                <input
                  id="enquiry-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({...prev, fullName: undefined}));
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                  placeholder="Enter your full name"
                  className={`${inputBase} ${
                    errors.fullName ? 'border-red-600' : 'border-[#173D30]/18'
                  }`}
                />
                {errors.fullName && (
                  <p id="error-full-name" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-sm font-medium text-[#173D30] mb-1.5"
                >
                  Phone Number <span className="text-[#075B43]">*</span>
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  placeholder="e.g. 081435000041"
                  className={`${inputBase} tabular-nums ${
                    errors.phone ? 'border-red-600' : 'border-[#173D30]/18'
                  }`}
                />
                {errors.phone && (
                  <p id="error-phone" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-sm font-medium text-[#173D30] mb-1.5"
                >
                  Email Address <span className="text-[#075B43]">*</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@example.com"
                  className={`${inputBase} ${
                    errors.email ? 'border-red-600' : 'border-[#173D30]/18'
                  }`}
                />
                {errors.email && (
                  <p id="error-email" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-subject"
                  className="block text-sm font-medium text-[#173D30] mb-1.5"
                >
                  Subject of Enquiry
                </label>
                <input
                  id="enquiry-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Property inspection or payment details"
                  className={`${inputBase} border-[#173D30]/18`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-sm font-medium text-[#173D30] mb-1.5"
              >
                Message <span className="text-[#075B43]">*</span>
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({...prev, message: undefined}));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Tell us how we can assist with your enquiry about the 5-bedroom duplex at Richard City..."
                className={`${inputBase} resize-y ${
                  errors.message ? 'border-red-600' : 'border-[#173D30]/18'
                }`}
              />
              {errors.message && (
                <p id="error-message" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            {submitState === 'success' && feedback && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 p-4 rounded-lg bg-[#075B43]/10 border border-[#075B43]/25 text-sm text-[#173D30]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#075B43] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#075B43]">Enquiry Sent</p>
                  <p className="mt-0.5 text-[#173D30]/85">{feedback}</p>
                </div>
              </div>
            )}

            {submitState === 'error' && feedback && (
              <div
                role="alert"
                aria-live="assertive"
                className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-red-800">Message Not Delivered</p>
                  <p className="mt-0.5 text-red-900/90">{feedback}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitState === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B43]"
            >
              {submitState === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Enquiry</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
