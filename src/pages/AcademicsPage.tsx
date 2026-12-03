import { SchoolImage } from '../components/SchoolImage';
import { ACADEMIC_STAGES, SCHOOL_IMAGES, type RoutePage } from '../data/schoolData';

interface AcademicsPageProps {
  onNavigate: (page: RoutePage, hash?: string) => void;
}

export function AcademicsPage({ onNavigate }: AcademicsPageProps) {
  return (
    <>
      {/* Academics Page Hero */}
      <section className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <div className="md:col-span-7 flex flex-col items-start gap-gutter-md md:gap-gutter-lg min-w-0">
            <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container whitespace-nowrap"
              >
                <span className="font-body text-label-sm">Nursery – Class VIII (K–8)</span>
              </span>
              <span
                role="status"
                className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary whitespace-nowrap"
              >
                <span className="font-body text-label-sm">MP Board · CBSE Methodology</span>
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Concept-first learning from Nursery to Class VIII.
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Our curriculum blends Madhya Pradesh Board of Education recognition with CBSE
              pedagogy—focusing on reading fluency, mathematical reasoning, hands-on science, and
              character.
            </p>
          </div>

          <div className="md:col-span-5">
            <figure className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <SchoolImage
                src={SCHOOL_IMAGES.classroomCbse}
                alt="Students performing a guided science activity in a sunlit classroom"
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Activity-Based Classrooms"
              />
              <figcaption className="px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md border-t border-light-outline-variant">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Activity-Based Classrooms
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                  NCERT Aligned
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Three Academic Wings (K–8) */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Three progressive stages of growth
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Each wing builds naturally on the previous one, keeping class sizes attentive and
              parent communication regular.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {ACADEMIC_STAGES.map((stage) => (
              <article
                key={stage.id}
                className="h-full flex flex-col justify-between gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <div className="flex flex-col gap-gutter-md">
                  <SchoolImage
                    src={stage.image}
                    alt={stage.imageAlt}
                    className="w-full aspect-[4/3] object-cover rounded-lg border border-light-outline-variant"
                    fallbackLabel={stage.wingTitle}
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-mono-sm text-light-secondary">
                      {stage.kicker}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {stage.wingTitle}
                    </h3>
                    <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                      {stage.wingSummaryDesktop}
                    </p>
                  </div>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {stage.wingFocus}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CBSE Methodology Pillars */}
      <section
        id="methodology"
        className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              CBSE methodology
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              While affiliated to the Madhya Pradesh Board of Education, every classroom follows
              CBSE teaching principles so students learn by understanding rather than memorization.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
            <div className="p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm"
                aria-hidden="true"
              >
                menu_book
              </span>
              <h3 className="font-body text-title-md text-light-on-surface">
                NCERT Concept Clarity
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Structured textbooks and visual aids that build step-by-step mastery.
              </p>
            </div>

            <div className="p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm"
                aria-hidden="true"
              >
                science
              </span>
              <h3 className="font-body text-title-md text-light-on-surface">Hands-On Projects</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Weekly science demonstrations, charts, and group problem-solving.
              </p>
            </div>

            <div className="p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm"
                aria-hidden="true"
              >
                fact_check
              </span>
              <h3 className="font-body text-title-md text-light-on-surface">
                Continuous Assessment
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Regular unit checks and parent-teacher meetings to support every child.
              </p>
            </div>

            <div className="p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm"
                aria-hidden="true"
              >
                diversity_3
              </span>
              <h3 className="font-body text-title-md text-light-on-surface">
                Cultural &amp; Moral Values
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Excursions, annual functions, and discipline inspired by Swami Vivekananda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions 2027-28 Banner */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs max-w-prose">
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">
                Admissions Open for 2027–28 (Nursery – Class VIII)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Visit our Nalchha campus Monday to Saturday (09:00 am – 04:00 pm) or submit an
                inquiry online.
              </p>
            </div>
            <div className="grid grid-cols-2 md:flex md:flex-wrap items-center gap-gutter-sm md:gap-gutter-md w-full md:w-auto shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('admissions', 'inquiry-form')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="font-body text-label-lg">Apply for Admission</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="font-body text-label-lg">Contact Office</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
