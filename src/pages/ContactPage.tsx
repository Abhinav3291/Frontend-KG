import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contact } from '../lib/content';
import { COURSES } from '../data/courses';
import { contactAPI } from '../services/api';
import { PageHeader } from '../components/PageHeader';
import { Section } from '../components/ui/section';
import { MultiSelect, type SelectOption } from '../components/ui/Dropdown';

interface FormData {
  name: string;
  email: string;
  phone: string;
  topics: string[];
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  topics?: string;
  message?: string;
}

const TOPIC_OPTIONS: SelectOption[] = [
  { value: 'Free Demo Class', label: 'Free Demo Class' },
  ...COURSES.map((c) => ({ value: c.title, label: c.title })),
  { value: 'Corporate Partnership', label: 'Corporate Partnership' },
];

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    topics: ['Free Demo Class'],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    document.title = `Contact | ${contact.companyName}`;
  }, []);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address';
    }
    if (formData.phone && !/^[0-9]{10}$/.test(formData.phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (formData.topics.length === 0) {
      nextErrors.topics = 'Please select at least one topic';
    }
    if (!formData.message.trim()) nextErrors.message = 'Message is required';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await contactAPI.send({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        topics: formData.topics,
        subject: formData.topics.join(', '),
        message: formData.message.trim(),
      });

      if (response.success === false) {
        setStatus({
          type: 'error',
          message: response.message || 'Could not send your message. Please try WhatsApp or email.',
        });
      } else {
        setStatus({
          type: 'success',
          message: 'Thank you! Your inquiry has been received. Our team will reach out shortly.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          topics: ['Free Demo Class'],
          message: '',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong while sending. Please message us on WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHeader
        title={
          <>
            Contact <span className="text-brand">KG Training &amp; Placements</span>
          </>
        }
        subtitle="Book a Free Demo Class, ask about batches, or connect for corporate hiring."
      />

      <Section firstAfterHeader className="bg-white">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[20px] border border-brand/15 bg-soft p-6 text-ink shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-brand">Bathinda Office</h2>
              <p className="mt-2 text-sm text-slate-600">
                Reach out by phone, email, or WhatsApp for quick answers.
              </p>

              <div className="mt-6 space-y-4 text-sm text-ink">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <span>{contact.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0 text-brand" />
                  <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:underline">
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 flex-shrink-0 text-brand" />
                  <a href={`mailto:${contact.email}`} className="break-all hover:underline">
                    {contact.email}
                  </a>
                </div>
              </div>

              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-2xl font-extrabold text-ink">Send an Inquiry</h2>
              <p className="mt-1 text-sm text-slate-600">
                Fill out the form below and our team will respond shortly.
              </p>

              {status && (
                <div
                  className={`mt-5 flex items-start gap-2.5 rounded-2xl p-4 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'bg-rose-50 text-rose-800'
                  }`}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-bold text-ink">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1.5 min-h-[52px] w-full rounded-[14px] border border-slate-200 bg-soft/40 px-4 py-3 text-base focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/25"
                    placeholder="Your name"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-bold text-ink">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1.5 min-h-[52px] w-full rounded-[14px] border border-slate-200 bg-soft/40 px-4 py-3 text-base focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/25"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-bold text-ink">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-1.5 min-h-[52px] w-full rounded-[14px] border border-slate-200 bg-soft/40 px-4 py-3 text-base focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/25"
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="contact-topics" className="block text-sm font-bold text-ink">
                    Topic *
                  </label>
                  <MultiSelect
                    id="contact-topics"
                    value={formData.topics}
                    onChange={(vals) => {
                      setFormData((prev) => ({ ...prev, topics: vals }));
                      if (vals.length > 0) {
                        setErrors((prev) => ({ ...prev, topics: undefined }));
                      }
                    }}
                    options={TOPIC_OPTIONS}
                    placeholder="Select one or more topics"
                    hasError={Boolean(errors.topics)}
                  />
                  {errors.topics && <p className="mt-1 text-xs text-rose-600">{errors.topics}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-bold text-ink">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1.5 w-full resize-none rounded-[14px] border border-slate-200 bg-soft/40 px-4 py-3 text-base focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/25"
                  placeholder="Tell us what you are looking for..."
                />
                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ContactPage;
