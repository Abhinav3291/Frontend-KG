import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { contact } from '../lib/content';
import { COURSES } from '../data/courses';
import { registrationAPI } from '../services/api';
import { MultiSelect, Select, type SelectGroup, type SelectOption } from './ui/Dropdown';

type ExperienceStatus = 'Fresher' | 'Working Professional';

interface FormData {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  qualification: string;
  otherQualification: string;
  institution: string;
  startYear: string;
  endYear: string;
  currentlyPursuing: boolean;
  status: ExperienceStatus;
  preferredLocation: string;
  workExperience: string;
  currentCompany: string;
  jobRole: string;
  courses: string[];
  comment: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const TOTAL_STEPS = 5;

const STEP_TITLES = [
  'Your Contact Details',
  'City & Address',
  'Education Background',
  'Experience & Preferences',
  'Select Courses & Review',
];

const QUALIFICATION_GROUPS: SelectGroup[] = [
  {
    label: 'School',
    options: [
      { value: '10th', label: '10th' },
      { value: '12th', label: '12th' },
    ],
  },
  {
    label: 'Diploma',
    options: [
      { value: 'ITI', label: 'ITI' },
      { value: 'Diploma / Polytechnic', label: 'Diploma / Polytechnic' },
    ],
  },
  {
    label: 'Undergraduate',
    options: [
      { value: 'BA', label: 'BA' },
      { value: 'B.Com', label: 'B.Com' },
      { value: 'BBA', label: 'BBA' },
      { value: 'BCA', label: 'BCA' },
      { value: 'B.Sc', label: 'B.Sc' },
      { value: 'B.Tech / BE', label: 'B.Tech / BE' },
      { value: 'B.Ed', label: 'B.Ed' },
      { value: 'B.Pharm', label: 'B.Pharm' },
      { value: 'LLB', label: 'LLB' },
    ],
  },
  {
    label: 'Postgraduate',
    options: [
      { value: 'MA', label: 'MA' },
      { value: 'M.Com', label: 'M.Com' },
      { value: 'MBA / PGDM', label: 'MBA / PGDM' },
      { value: 'MCA', label: 'MCA' },
      { value: 'M.Sc', label: 'M.Sc' },
      { value: 'M.Tech / ME', label: 'M.Tech / ME' },
      { value: 'LLM', label: 'LLM' },
    ],
  },
  {
    label: 'Other',
    options: [
      { value: 'CA / CS / CMA', label: 'CA / CS / CMA' },
      { value: 'PhD', label: 'PhD' },
      { value: 'Other', label: 'Other' },
    ],
  },
];

const EXPERIENCE_OPTIONS: SelectOption[] = [
  { value: '0-1 years', label: '0–1 years' },
  { value: '1-3 years', label: '1–3 years' },
  { value: '3+ years', label: '3+ years' },
];

const COURSE_OPTIONS: SelectOption[] = COURSES.map((c) => ({
  value: c.title,
  label: c.title,
}));

const INITIAL_DATA: FormData = {
  name: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  qualification: '',
  otherQualification: '',
  institution: '',
  startYear: '',
  endYear: '',
  currentlyPursuing: false,
  status: 'Fresher',
  preferredLocation: '',
  workExperience: '',
  currentCompany: '',
  jobRole: '',
  courses: [],
  comment: '',
};

export default function Registration() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReduced = useReducedMotion();

  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const currentYear = new Date().getFullYear();

  const startYearOptions = useMemo<SelectOption[]>(() => {
    const list: SelectOption[] = [];
    for (let y = currentYear; y >= currentYear - 30; y--) {
      list.push({ value: String(y), label: String(y) });
    }
    return list;
  }, [currentYear]);

  const endYearOptions = useMemo<SelectOption[]>(() => {
    const minYear = formData.startYear ? Number(formData.startYear) : currentYear - 30;
    const list: SelectOption[] = [];
    for (let y = currentYear; y >= minYear; y--) {
      list.push({ value: String(y), label: String(y) });
    }
    return list;
  }, [currentYear, formData.startYear]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError('');
  };

  const resolvedQualification =
    formData.qualification === 'Other'
      ? formData.otherQualification.trim()
      : formData.qualification;

  const validateStep = (currentStep: number): boolean => {
    const nextErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (currentStep === 1) {
      if (!formData.name.trim() || formData.name.trim().length < 2) {
        nextErrors.name = 'Please enter your full name (at least 2 characters).';
      }
      if (!phoneRegex.test(formData.phone.trim())) {
        nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
      }
      if (!emailRegex.test(formData.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    if (currentStep === 2) {
      if (!formData.city.trim()) {
        nextErrors.city = 'Please enter your city.';
      }
      if (!formData.address.trim() || formData.address.trim().length < 5) {
        nextErrors.address = 'Please enter your address (at least 5 characters).';
      }
    }

    if (currentStep === 3) {
      if (!formData.qualification) {
        nextErrors.qualification = 'Please select your highest qualification.';
      } else if (
        formData.qualification === 'Other' &&
        !formData.otherQualification.trim()
      ) {
        nextErrors.otherQualification = 'Please specify your qualification.';
      }
      if (!formData.institution.trim()) {
        nextErrors.institution = 'Please enter your school or college name.';
      }
      if (!formData.startYear) {
        nextErrors.startYear = 'Please select your start year.';
      }
      if (!formData.currentlyPursuing && !formData.endYear) {
        nextErrors.endYear = 'Please select your end year.';
      }
    }

    if (currentStep === 4) {
      if (formData.status === 'Working Professional') {
        if (!formData.workExperience) {
          nextErrors.workExperience = 'Please select your work experience.';
        }
        if (!formData.currentCompany.trim()) {
          nextErrors.currentCompany = 'Please enter your current or past company.';
        }
        if (!formData.jobRole.trim()) {
          nextErrors.jobRole = 'Please enter your job role.';
        }
      }
    }

    if (currentStep === 5) {
      if (formData.courses.length === 0) {
        nextErrors.courses = 'Please select at least one course.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setDirection(1);
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleExplicitSubmit = async () => {
    if (isSubmitting || step !== TOTAL_STEPS) return;
    if (!validateStep(5)) return;

    setIsSubmitting(true);
    setSubmitError('');

    const endYearDisplay = formData.currentlyPursuing ? 'Present' : formData.endYear;

    try {
      const messageDetail = [
        `Courses: ${formData.courses.join(', ')}`,
        `City: ${formData.city}`,
        `Address: ${formData.address}`,
        `Qualification: ${resolvedQualification}`,
        `Institution: ${formData.institution}`,
        `Duration: ${formData.startYear} - ${endYearDisplay}`,
        `Currently Pursuing: ${formData.currentlyPursuing ? 'Yes' : 'No'}`,
        `Status: ${formData.status}`,
        formData.preferredLocation ? `Preferred Job Location: ${formData.preferredLocation}` : '',
        formData.status === 'Working Professional'
          ? `Work Experience: ${formData.workExperience}\nCompany: ${formData.currentCompany}\nRole: ${formData.jobRole}`
          : '',
        formData.comment ? `Comments: ${formData.comment}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await registrationAPI.create({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        address: formData.address.trim(),
        qualification: resolvedQualification,
        institution: formData.institution.trim(),
        startYear: formData.startYear,
        endYear: formData.currentlyPursuing ? undefined : formData.endYear,
        currentlyPursuing: formData.currentlyPursuing,
        graduationStartDate: `${formData.startYear} - ${endYearDisplay}`,
        status: formData.status,
        preferredLocation: formData.preferredLocation.trim(),
        workExperience: formData.workExperience.trim(),
        currentCompany: formData.currentCompany.trim(),
        jobRole: formData.jobRole.trim(),
        courses: formData.courses,
        course: formData.courses.join(', '),
        comment: formData.comment.trim(),
        message: messageDetail,
      });

      if (!response.success) {
        setSubmitError(
          response.message || 'Could not submit your registration. Please try again.'
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError('Network error while submitting. Please try again or message us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('input, textarea, button, a, label, [role="listbox"], [role="option"]')) {
      swipeStart.current = null;
      return;
    }
    const touch = e.touches[0];
    swipeStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!swipeStart.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - swipeStart.current.x;
    const dy = touch.clientY - swipeStart.current.y;
    swipeStart.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && step < TOTAL_STEPS) {
        goNext();
      } else if (dx > 0 && step > 1) {
        goBack();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    const target = e.target as HTMLElement;
    const isField = target.matches('input, textarea, [role="listbox"], [role="option"]');
    if (e.key === 'Enter' && target.matches('input')) {
      e.preventDefault();
      return;
    }
    if (e.key === 'Enter' && !isField && step < TOTAL_STEPS) {
      e.preventDefault();
      goNext();
    }
    if (!isField && e.key === 'ArrowRight' && step < TOTAL_STEPS) {
      e.preventDefault();
      goNext();
    }
    if (!isField && e.key === 'ArrowLeft' && step > 1) {
      e.preventDefault();
      goBack();
    }
  };

  const inputClass = (hasError?: string) =>
    `mt-1.5 min-h-[52px] w-full rounded-[14px] border px-4 py-3 text-base text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-brand/25 ${
      hasError
        ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
        : 'border-slate-200 bg-soft/40 focus:border-brand focus:bg-white'
    }`;

  const remainingCards = TOTAL_STEPS - step;

  return (
    <section id="registration-form" className="scroll-mt-[64px] bg-white py-6 md:py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">
            Free Demo Class &amp; Admission
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Register <span className="text-brand">With KG</span>
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Complete the 5 quick steps below — swipe or use Next &amp; Back.
          </p>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-soft text-brand">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-5 text-2xl font-extrabold text-ink">
              Application Received!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Thank you, <strong className="text-ink">{formData.name}</strong>. Our team will reach out shortly with Free Demo Class details for{' '}
              <strong className="text-brand">{formData.courses.join(', ')}</strong>.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setFormData(INITIAL_DATA);
                  setStep(1);
                  setSubmitted(false);
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-ink hover:border-brand hover:text-brand"
              >
                Submit another response
              </button>
            </div>
          </div>
        ) : (
          <div
            className="relative mt-8 pb-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Playing-card deck peek layers */}
            {remainingCards >= 2 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-0 top-5 rounded-3xl border border-brand/15 bg-white/70 shadow-sm"
              />
            )}
            {remainingCards >= 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-2.5 top-2.5 rounded-3xl border border-brand/20 bg-white/90 shadow-md"
              />
            )}

            <form
              onSubmit={(e) => e.preventDefault()}
              onKeyDown={handleKeyDown}
              className="relative touch-pan-y overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            >
              {/* Step Header & Progress */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand">
                    Step {step} of {TOTAL_STEPS}
                  </span>
                  <h3 className="mt-0.5 text-lg font-extrabold text-ink sm:text-xl">
                    {STEP_TITLES[step - 1]}
                  </h3>
                </div>
                <div className="flex gap-1.5" aria-hidden="true">
                  {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 rounded-full transition-all ${
                        idx + 1 === step
                          ? 'w-7 bg-brand'
                          : idx + 1 < step
                          ? 'w-2.5 bg-brand/50'
                          : 'w-2.5 bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {submitError && (
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-rose-50 p-3.5 text-sm font-medium text-rose-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, x: direction * 28 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, x: direction * -28 }
                  }
                  transition={{ duration: 0.2 }}
                  className="mt-6 space-y-4"
                >
                  {step === 1 && (
                    <>
                      <div>
                        <label htmlFor="reg-name" className="block text-sm font-bold text-ink">
                          Full Name *
                        </label>
                        <input
                          id="reg-name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={inputClass(errors.name)}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="reg-phone" className="block text-sm font-bold text-ink">
                            Mobile Number *
                          </label>
                          <input
                            id="reg-phone"
                            name="phone"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="10-digit mobile number"
                            className={inputClass(errors.phone)}
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs font-medium text-rose-600">{errors.phone}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="reg-email" className="block text-sm font-bold text-ink">
                            Email Address *
                          </label>
                          <input
                            id="reg-email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className={inputClass(errors.email)}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div>
                        <label htmlFor="reg-city" className="block text-sm font-bold text-ink">
                          City / Town *
                        </label>
                        <input
                          id="reg-city"
                          name="city"
                          type="text"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="e.g. Bathinda, Mansa, Barnala"
                          className={inputClass(errors.city)}
                        />
                        {errors.city && (
                          <p className="mt-1 text-xs font-medium text-rose-600">{errors.city}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="reg-address" className="block text-sm font-bold text-ink">
                          Full Address *
                        </label>
                        <textarea
                          id="reg-address"
                          name="address"
                          rows={3}
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="House/Street, Locality, District"
                          className={`${inputClass(errors.address)} resize-none`}
                        />
                        {errors.address && (
                          <p className="mt-1 text-xs font-medium text-rose-600">{errors.address}</p>
                        )}
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div>
                        <label htmlFor="reg-qual" className="block text-sm font-bold text-ink">
                          Highest Qualification *
                        </label>
                        <Select
                          id="reg-qual"
                          value={formData.qualification}
                          onChange={(val) => {
                            setFormData((prev) => ({
                              ...prev,
                              qualification: val,
                              otherQualification: val === 'Other' ? prev.otherQualification : '',
                            }));
                            setErrors((prev) => ({
                              ...prev,
                              qualification: undefined,
                              otherQualification: undefined,
                            }));
                          }}
                          groups={QUALIFICATION_GROUPS}
                          searchable
                          placeholder="Select your highest qualification"
                          hasError={Boolean(errors.qualification)}
                        />
                        {errors.qualification && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.qualification}
                          </p>
                        )}
                      </div>

                      {formData.qualification === 'Other' && (
                        <div>
                          <label
                            htmlFor="reg-other-qual"
                            className="block text-sm font-bold text-ink"
                          >
                            Specify Qualification *
                          </label>
                          <input
                            id="reg-other-qual"
                            name="otherQualification"
                            type="text"
                            value={formData.otherQualification}
                            onChange={handleChange}
                            placeholder="Enter your qualification"
                            className={inputClass(errors.otherQualification)}
                          />
                          {errors.otherQualification && (
                            <p className="mt-1 text-xs font-medium text-rose-600">
                              {errors.otherQualification}
                            </p>
                          )}
                        </div>
                      )}

                      <div>
                        <label htmlFor="reg-inst" className="block text-sm font-bold text-ink">
                          College / School Name *
                        </label>
                        <input
                          id="reg-inst"
                          name="institution"
                          type="text"
                          value={formData.institution}
                          onChange={handleChange}
                          placeholder="Your college or school"
                          className={inputClass(errors.institution)}
                        />
                        {errors.institution && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {errors.institution}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="reg-start-year" className="block text-sm font-bold text-ink">
                            Start Year *
                          </label>
                          <Select
                            id="reg-start-year"
                            value={formData.startYear}
                            onChange={(val) => {
                              setFormData((prev) => {
                                const shouldClearEnd =
                                  prev.endYear && Number(prev.endYear) < Number(val);
                                return {
                                  ...prev,
                                  startYear: val,
                                  endYear: shouldClearEnd ? '' : prev.endYear,
                                };
                              });
                              setErrors((prev) => ({
                                ...prev,
                                startYear: undefined,
                              }));
                            }}
                            options={startYearOptions}
                            placeholder="Select start year"
                            hasError={Boolean(errors.startYear)}
                          />
                          {errors.startYear && (
                            <p className="mt-1 text-xs font-medium text-rose-600">
                              {errors.startYear}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="reg-end-year" className="block text-sm font-bold text-ink">
                            End Year {formData.currentlyPursuing ? '' : '*'}
                          </label>
                          {formData.currentlyPursuing ? (
                            <div
                              id="reg-end-year"
                              aria-disabled="true"
                              className="mt-1.5 flex min-h-[52px] w-full cursor-not-allowed items-center rounded-[14px] border border-slate-200 bg-slate-100 px-4 text-base font-semibold text-slate-500"
                            >
                              Present
                            </div>
                          ) : (
                            <Select
                              id="reg-end-year"
                              value={formData.endYear}
                              onChange={(val) => {
                                setFormData((prev) => ({ ...prev, endYear: val }));
                                setErrors((prev) => ({ ...prev, endYear: undefined }));
                              }}
                              options={endYearOptions}
                              placeholder="Select end year"
                              hasError={Boolean(errors.endYear)}
                            />
                          )}
                          {errors.endYear && !formData.currentlyPursuing && (
                            <p className="mt-1 text-xs font-medium text-rose-600">
                              {errors.endYear}
                            </p>
                          )}
                        </div>
                      </div>

                      <label className="inline-flex cursor-pointer items-center gap-2.5 pt-1 text-sm font-semibold text-ink">
                        <input
                          type="checkbox"
                          checked={formData.currentlyPursuing}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setFormData((prev) => ({
                              ...prev,
                              currentlyPursuing: checked,
                              endYear: checked ? '' : prev.endYear,
                            }));
                            if (checked) {
                              setErrors((prev) => ({ ...prev, endYear: undefined }));
                            }
                          }}
                          className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
                        />
                        Currently pursuing
                      </label>
                    </>
                  )}

                  {step === 4 && (
                    <>
                      <div>
                        <span className="block text-sm font-bold text-ink">
                          Current Status *
                        </span>
                        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {(['Fresher', 'Working Professional'] as ExperienceStatus[]).map(
                            (option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  setFormData((prev) => ({ ...prev, status: option }))
                                }
                                className={`min-h-[48px] rounded-[14px] border px-4 py-3 text-sm font-bold transition-colors ${
                                  formData.status === option
                                    ? 'border-brand bg-brand text-white shadow-sm'
                                    : 'border-slate-200 bg-soft/50 text-ink hover:border-brand'
                                }`}
                              >
                                {option}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      {formData.status === 'Working Professional' && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div>
                            <label htmlFor="reg-exp" className="block text-sm font-bold text-ink">
                              Experience *
                            </label>
                            <Select
                              id="reg-exp"
                              value={formData.workExperience}
                              onChange={(val) => {
                                setFormData((prev) => ({ ...prev, workExperience: val }));
                                setErrors((prev) => ({ ...prev, workExperience: undefined }));
                              }}
                              options={EXPERIENCE_OPTIONS}
                              placeholder="Select"
                              hasError={Boolean(errors.workExperience)}
                            />
                            {errors.workExperience && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.workExperience}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="reg-comp" className="block text-sm font-bold text-ink">
                              Company *
                            </label>
                            <input
                              id="reg-comp"
                              name="currentCompany"
                              type="text"
                              value={formData.currentCompany}
                              onChange={handleChange}
                              placeholder="Company name"
                              className={inputClass(errors.currentCompany)}
                            />
                            {errors.currentCompany && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.currentCompany}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="reg-role" className="block text-sm font-bold text-ink">
                              Job Role *
                            </label>
                            <input
                              id="reg-role"
                              name="jobRole"
                              type="text"
                              value={formData.jobRole}
                              onChange={handleChange}
                              placeholder="Your role"
                              className={inputClass(errors.jobRole)}
                            />
                            {errors.jobRole && (
                              <p className="mt-1 text-xs font-medium text-rose-600">
                                {errors.jobRole}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      <div>
                        <label htmlFor="reg-loc" className="block text-sm font-bold text-ink">
                          Preferred Job Location (Optional)
                        </label>
                        <input
                          id="reg-loc"
                          name="preferredLocation"
                          type="text"
                          value={formData.preferredLocation}
                          onChange={handleChange}
                          placeholder="e.g. Bathinda, Chandigarh, Mohali"
                          className={inputClass()}
                        />
                      </div>
                    </>
                  )}

                  {step === 5 && (
                    <>
                      <div>
                        <label htmlFor="reg-courses" className="block text-sm font-bold text-ink">
                          Select Course(s) *
                        </label>
                        <MultiSelect
                          id="reg-courses"
                          value={formData.courses}
                          onChange={(vals) => {
                            setFormData((prev) => ({ ...prev, courses: vals }));
                            if (vals.length > 0) {
                              setErrors((prev) => ({ ...prev, courses: undefined }));
                            }
                          }}
                          options={COURSE_OPTIONS}
                          placeholder="Choose one or more courses"
                          hasError={Boolean(errors.courses)}
                        />
                        {errors.courses && (
                          <p className="mt-1 text-xs font-medium text-rose-600">{errors.courses}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="reg-comment" className="block text-sm font-bold text-ink">
                          Questions or Notes (Optional)
                        </label>
                        <textarea
                          id="reg-comment"
                          name="comment"
                          rows={2}
                          value={formData.comment}
                          onChange={handleChange}
                          placeholder="Any questions for our counselor?"
                          className={`${inputClass()} resize-none`}
                        />
                      </div>

                      {/* Review Summary */}
                      <div className="rounded-2xl bg-soft p-4 text-xs text-slate-700 sm:text-sm">
                        <div className="font-bold text-ink">Quick Review</div>
                        <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          <div><strong className="text-ink">Name:</strong> {formData.name}</div>
                          <div><strong className="text-ink">Phone:</strong> {formData.phone}</div>
                          <div><strong className="text-ink">Email:</strong> {formData.email}</div>
                          <div><strong className="text-ink">City:</strong> {formData.city}</div>
                          <div>
                            <strong className="text-ink">Education:</strong> {resolvedQualification} ({formData.startYear}–{formData.currentlyPursuing ? 'Present' : formData.endYear})
                          </div>
                          <div><strong className="text-ink">Status:</strong> {formData.status}</div>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 1 || isSubmitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>

                {step < TOTAL_STEPS ? (
                  <button
                    key="next-step-btn"
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-7 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    key="submit-app-btn"
                    type="button"
                    onClick={handleExplicitSubmit}
                    disabled={isSubmitting}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand px-7 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Application
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
