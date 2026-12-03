import { AdmissionForm } from '../components/AdmissionForm';
import { SCHOOL_INFO } from '../data/schoolData';

export function AdmissionsPage() {
  return (
    <>
      {/* Admissions Hero */}
      <section className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg min-w-0">
            <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container whitespace-nowrap"
              >
                <span className="font-body text-label-sm">Admissions Starting 1st April 2027</span>
              </span>

              <span
                role="status"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary whitespace-nowrap"
              >
                <span className="font-body text-label-sm">Nursery – Class VIII (K–8)</span>
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Admissions 2027–28 begin 1st April 2027.
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              We welcome applications for Kindergarten through Middle School (Nursery to Class VIII)
              at our Nalchha campus. Visit the school office in person for complete fee structure
              details and grade counseling.
            </p>
          </div>

          <div className="md:col-span-5">
            {/* Fee Structure Campus Visit Card */}
            <article className="flex flex-col gap-gutter-sm md:gap-gutter-md p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm"
                  aria-hidden="true"
                >
                  account_balance
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Fee Structure Details
                </h2>
              </div>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                For complete fee details across Nursery to Class VIII, please visit the school
                campus in Nalchha. Our office team will walk you through annual, tuition, and
                sibling options in person.
              </p>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-body text-label-lg text-light-on-surface">
                  School Office Timings
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {SCHOOL_INFO.officeHours}
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-gutter-xs">
                  Call:{' '}
                  <a href="tel:+919893882609" className="hover:underline">
                    9893882609
                  </a>{' '}
                  ·{' '}
                  <a href="tel:+918718871550" className="hover:underline">
                    8718871550
                  </a>
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Admission Process & Required Documents */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: 3-Step Admission Process */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Admission Process
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                A simple three-step enrollment process starting 1st April 2027.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
              <div className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5">
                  01
                </span>
                <div>
                  <h3 className="font-body text-title-md text-light-on-surface">
                    Visit the Nalchha Campus
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Collect the admission form, tour classrooms, and review fee details at the
                    office.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5">
                  02
                </span>
                <div>
                  <h3 className="font-body text-title-md text-light-on-surface">
                    Student Interaction
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    A friendly readiness conversation with our teachers to confirm class placement.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5">
                  03
                </span>
                <div>
                  <h3 className="font-body text-title-md text-light-on-surface">
                    Document Submission &amp; Seat Confirmation
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Submit required documents to complete registration for the 2027–28 session.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Required Documents */}
          <div className="md:col-span-6 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Documents Required
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                Please bring originals for verification along with one photocopy set.
              </p>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div>
                  <p className="font-body text-title-md text-light-on-surface">Birth Certificate</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Issued by Municipal Corporation or Gram Panchayat (required for Nursery – Class
                    I)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div>
                  <p className="font-body text-title-md text-light-on-surface">
                    Transfer Certificate (TC) &amp; Report Card
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    From the previous school for students seeking admission to Classes II – VIII
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div>
                  <p className="font-body text-title-md text-light-on-surface">
                    Student &amp; Parent Photographs
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    2 recent passport-size photographs of the student and 1 of parent/guardian
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div>
                  <p className="font-body text-title-md text-light-on-surface">
                    Aadhaar Card &amp; Samagra ID
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Copy of student Aadhaar Card and Madhya Pradesh Samagra ID for MP Board records
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Admission Inquiry Form */}
      <section
        id="inquiry-form"
        className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section"
      >
        <div className="max-w-3xl mx-auto">
          <AdmissionForm variant="admissions" idPrefix="admissions-page" />
        </div>
      </section>
    </>
  );
}
