import { useRef, useState, type KeyboardEvent } from 'react';
import { AdmissionForm } from '../components/AdmissionForm';
import { SchoolImage } from '../components/SchoolImage';
import {
  ACADEMIC_STAGES,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
  type AcademicStageData,
  type RoutePage,
} from '../data/schoolData';

interface HomePageProps {
  onNavigate: (page: RoutePage, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeStageId, setActiveStageId] = useState<AcademicStageData['id']>('kindergarten');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStage =
    ACADEMIC_STAGES.find((stage) => stage.id === activeStageId) ?? ACADEMIC_STAGES[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % ACADEMIC_STAGES.length;
    if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + ACADEMIC_STAGES.length) % ACADEMIC_STAGES.length;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = ACADEMIC_STAGES.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveStageId(ACADEMIC_STAGES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <>
      {/* Concise Editorial Hero */}
      <section className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="md:col-span-6 flex flex-col items-start gap-gutter-md md:gap-gutter-lg min-w-0">
            <div className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container whitespace-nowrap"
              >
                <span className="font-body text-label-sm">Admissions Open 2027–28</span>
              </span>

              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary whitespace-nowrap"
              >
                <span className="font-body text-label-sm">MP Board · CBSE Methodology</span>
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Rooted in values, built for curious young minds.
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Serving families across Nalchha and District Dhar from Kindergarten to Middle School.
              We pair Madhya Pradesh Board recognition with concept-first CBSE classroom
              methodology.
            </p>

            {/* Desktop CTAs */}
            <div className="hidden md:flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('home', 'admissions')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="font-body text-label-lg">Apply for Admission</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home', 'academics')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="font-body text-label-lg">Explore Stages</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-6">
            <figure className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <SchoolImage
                src={SCHOOL_IMAGES.campusCourtyard}
                alt="Covered courtyard and painted educational murals at Vivekanand Vidhyasagar Middle School in Nalchha"
                className="w-full aspect-[16/10] object-cover"
                fallbackLabel="Nalchha Campus Courtyard"
              />
              <figcaption className="px-gutter-md md:px-gutter-lg py-gutter-sm md:py-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Nalchha Campus · Kindergarten to Middle School
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap">
                  Nursery – Class VIII
                </span>
              </figcaption>
            </figure>

            {/* Mobile CTAs below image */}
            <div className="md:hidden grid grid-cols-2 gap-gutter-sm mt-gutter-lg">
              <button
                type="button"
                onClick={() => onNavigate('home', 'admissions')}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container whitespace-nowrap cursor-pointer"
              >
                <span className="font-body text-label-lg">Apply Now</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home', 'academics')}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low whitespace-nowrap cursor-pointer"
              >
                <span className="font-body text-label-lg">Explore Stages</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Facts Strip */}
        <div className="mt-gutter-lg md:mt-section pt-gutter-md md:pt-gutter-xl border-t border-light-outline-variant grid grid-cols-2 md:grid-cols-4 gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-sm md:text-headline-md text-light-primary tabular-nums">
              K – 8
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Kindergarten through Middle School under one roof
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-sm md:text-headline-md text-light-primary">
              MP Board
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Affiliated to Madhya Pradesh Board of Education
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-sm md:text-headline-md text-light-primary">
              CBSE Method
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              NCERT-aligned concept clarity &amp; activity labs
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-headline-sm md:text-headline-md text-light-primary">
              Nalchha
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Safe, accessible campus in District Dhar, M.P.
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Grade Explorer */}
      <section
        id="academics"
        className="bg-light-surface-container-low border-y border-light-outline-variant py-gutter-xl md:py-section"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm max-w-prose">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Academic stages from Kindergarten to Middle School
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Select a stage below to view grade levels, core subjects, and how our CBSE
                methodology supports steady growth.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="self-start md:self-auto font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Curriculum →
            </button>
          </div>

          <div className="flex flex-col gap-gutter-md md:gap-gutter-lg">
            <div
              role="tablist"
              aria-label="Academic stages"
              className="grid grid-cols-3 md:inline-flex md:flex-wrap gap-gutter-xs p-gutter-xs rounded-lg bg-light-surface-container-lowest border border-light-outline-variant md:w-fit"
            >
              {ACADEMIC_STAGES.map((stage, idx) => {
                const isSelected = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`tab-${stage.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${stage.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveStageId(stage.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`px-gutter-xs md:px-gutter-lg py-gutter-sm rounded-md transition-colors duration-state-change cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <span className="hidden md:inline font-body text-label-lg">
                      {stage.tabLabelDesktop}
                    </span>
                    <span className="md:hidden font-body text-label-lg">
                      {stage.tabLabelMobile}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              tabIndex={0}
              className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-center p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <div className="md:col-span-7 flex flex-col gap-gutter-md min-w-0 order-2 md:order-1">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-secondary">
                    {activeStage.kicker}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface text-balance">
                  {activeStage.headlineDesktop}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                  {activeStage.descriptionDesktop}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
                  {activeStage.highlights.map((highlight) => (
                    <div
                      key={highlight.title}
                      className="p-gutter-md rounded-lg bg-light-surface-container-low min-w-0"
                    >
                      <p className="font-body text-title-md text-light-on-surface">
                        {highlight.title}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {highlight.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 order-1 md:order-2">
                <SchoolImage
                  src={activeStage.image}
                  alt={activeStage.imageAlt}
                  className="w-full aspect-[4/3] object-cover rounded-lg border border-light-outline-variant"
                  fallbackLabel={activeStage.wingTitle}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CBSE Methodology & Campus Values */}
      <section
        id="methodology"
        className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md items-start">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              MP Board recognition, taught the CBSE way.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Instead of rote memorization, our classrooms emphasize understanding why things
              work—combining the stability of Madhya Pradesh Board of Education affiliation with
              national-standard CBSE pedagogy.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('academics', 'methodology')}
              className="font-body text-label-lg text-light-primary hover:underline cursor-pointer"
            >
              Explore CBSE Methodology →
            </button>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 gap-gutter-md">
            <article className="flex items-center gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0"
                aria-hidden="true"
              >
                menu_book
              </span>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h3 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                  Concept-First NCERT Framework
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  Structured lesson plans and bilingual support ensure every student grasps core
                  Mathematics, Science, and Language fundamentals before moving ahead.
                </p>
              </div>
            </article>

            <article className="flex items-center gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0"
                aria-hidden="true"
              >
                science
              </span>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h3 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                  Activity-Based Labs &amp; Projects
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  Hands-on experiments, charts, and group projects help students apply classroom
                  knowledge to real-world questions.
                </p>
              </div>
            </article>

            <article className="flex items-center gap-gutter-md p-gutter-md md:p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg md:text-headline-sm shrink-0"
                aria-hidden="true"
              >
                diversity_3
              </span>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h3 className="font-body text-title-md md:text-title-lg text-light-on-surface">
                  Character Inspired by Swami Vivekananda
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  Discipline, respect, sports, and community values sit alongside academics so
                  students grow with confidence and humility.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Admissions Inquiry Section */}
      <section
        id="admissions"
        className="bg-light-surface-container-low border-t border-light-outline-variant py-gutter-xl md:py-section"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm items-start">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Admissions 2027–28
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Applications are open for Nursery through Class VIII. Share your details to schedule
                a campus visit in Nalchha or speak with our admissions desk.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="font-body text-label-lg text-light-primary hover:underline cursor-pointer"
              >
                View Admission Process &amp; Fee Info →
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
              <div className="flex items-start gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5">
                  01
                </span>
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface">
                    Submit Inquiry or Visit Campus
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Office open {SCHOOL_INFO.officeHours}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5">
                  02
                </span>
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface">
                    Student Interaction &amp; Grade Placement
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Friendly readiness check for the appropriate class
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5">
                  03
                </span>
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface">
                    Document Verification &amp; Enrollment
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Birth certificate, Transfer Certificate (if applicable), and 2 photos
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <AdmissionForm variant="homepage" idPrefix="home-admission" />
          </div>
        </div>
      </section>
    </>
  );
}
