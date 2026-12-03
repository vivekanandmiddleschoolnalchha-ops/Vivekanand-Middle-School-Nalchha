import { useState, type FormEvent } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const digitsOnly = mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!name.trim() || !topic || !message.trim()) {
      setErrorMsg('Please complete all fields before sending your message.');
      return;
    }

    setSubmittedName(name.trim());
    setName('');
    setMobile('');
    setTopic('');
    setMessage('');
  };

  return (
    <section className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section">
      <div className="flex flex-col gap-gutter-sm max-w-prose mb-gutter-lg md:mb-gutter-xl">
        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container w-fit whitespace-nowrap"
        >
          <span className="font-body text-label-sm">School Office · Nalchha</span>
        </span>

        <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
          Get in touch with our school office.
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
          Reach out for Kindergarten to Middle School admissions, campus visits, or general
          inquiries. Our Nalchha office responds within one working day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        {/* Left Column: Direct Contact Cards */}
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          {/* Phone Numbers */}
          <article className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
            <span
              className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0 mt-0.5"
              aria-hidden="true"
            >
              call
            </span>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                Contact Numbers
              </h2>
              <div className="flex flex-wrap md:flex-col gap-gutter-md md:gap-gutter-xs">
                <a
                  href="tel:+919893882609"
                  className="font-mono text-body-md text-light-primary hover:underline tabular-nums"
                >
                  9893882609
                </a>
                <a
                  href="tel:+918718871550"
                  className="font-mono text-body-md text-light-primary hover:underline tabular-nums"
                >
                  8718871550
                </a>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {SCHOOL_INFO.officeHours}
              </p>
            </div>
          </article>

          {/* Email */}
          <article className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
            <span
              className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0 mt-0.5"
              aria-hidden="true"
            >
              mail
            </span>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                Email Address
              </h2>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="font-body text-body-sm md:text-body-md text-light-primary hover:underline break-all"
              >
                {SCHOOL_INFO.email}
              </a>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                For admissions documents, fee inquiries, and parent support
              </p>
            </div>
          </article>

          {/* Instagram */}
          <article className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
            <span
              className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0 mt-0.5"
              aria-hidden="true"
            >
              photo_camera
            </span>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                Instagram
              </h2>
              <a
                href={SCHOOL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-light-primary hover:underline"
              >
                {SCHOOL_INFO.instagramHandle}
              </a>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                School events, student activities, and campus updates
              </p>
            </div>
          </article>

          {/* Campus Address */}
          <article className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
            <span
              className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0 mt-0.5"
              aria-hidden="true"
            >
              location_on
            </span>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <h2 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                Campus Location
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface">
                {SCHOOL_INFO.name}
                <br />
                {SCHOOL_INFO.fullAddress}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                MP Board Affiliated · CBSE Methodology
              </p>
            </div>
          </article>
        </div>

        {/* Right Column: Contact Message Form */}
        <div className="md:col-span-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md md:gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
                Send Us a Message
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Have a question about admissions, transport, or school timings? Write to us below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-body text-label-lg text-light-on-surface">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Sunita Verma"
                  className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-body text-label-lg text-light-on-surface">Mobile Number</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-gutter-md text-light-outline text-title-md pointer-events-none"
                  >
                    call
                  </span>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98938 82609"
                    inputMode="numeric"
                    className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md tabular-nums transition-colors duration-state-change"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-lg text-light-on-surface">Inquiry Topic</span>
              <select
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md transition-colors duration-state-change"
              >
                <option value="">Select a topic</option>
                <option value="admissions">New Admission (Nursery – Class VIII)</option>
                <option value="visit">Schedule a Campus Visit</option>
                <option value="academics">Academics &amp; CBSE Methodology</option>
                <option value="general">General School Office Inquiry</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-body text-label-lg text-light-on-surface">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question or preferred callback time..."
                className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none font-body text-body-md transition-colors duration-state-change"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="p-gutter-md rounded-lg bg-light-error-container text-light-on-error-container font-body text-body-sm"
              >
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Or call us directly on 9893882609 / 8718871550.
              </span>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
              >
                <span className="font-body text-label-lg">Send Message</span>
              </button>
            </div>

            {submittedName && (
              <div
                role="status"
                className="p-gutter-md rounded-lg bg-light-surface-variant text-light-primary font-body text-body-md"
              >
                Thank you, {submittedName}, for contacting Vivekanand Vidhyasagar Middle School. We
                will respond shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
