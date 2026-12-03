import { SCHOOL_IMAGES, SCHOOL_INFO, type RoutePage } from '../data/schoolData';
import { SchoolImage } from './SchoolImage';

interface FooterProps {
  onNavigate: (page: RoutePage, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-gutter-xl md:py-section">
      {/* Desktop / Tablet Footer */}
      <div className="hidden md:grid max-w-[1200px] mx-auto px-page-margin grid-cols-12 gap-gutter-xl">
        <div className="col-span-6 flex items-start gap-gutter-md">
          <SchoolImage
            src={SCHOOL_IMAGES.emblem}
            alt="Vivekanand Vidhyasagar Middle School Emblem"
            className="w-14 h-14 rounded-full object-cover border border-light-outline shrink-0"
            isAvatar
          />
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-headline text-headline-sm text-light-inverse-on-surface">
              {SCHOOL_INFO.name}
            </span>
            <p className="font-body text-body-sm text-light-outline-variant">
              {SCHOOL_INFO.fullAddress}
            </p>
            <p className="font-body text-body-sm text-light-outline-variant">
              {SCHOOL_INFO.affiliation}
            </p>
          </div>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm items-start">
          <span className="font-body text-label-lg text-light-inverse-on-surface">Explore</span>
          <button
            type="button"
            onClick={() => onNavigate('academics')}
            className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface cursor-pointer text-left"
          >
            Academic Stages (K–8)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('academics', 'methodology')}
            className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface cursor-pointer text-left"
          >
            CBSE Methodology
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admissions')}
            className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface cursor-pointer text-left"
          >
            Admissions 2027–28
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface cursor-pointer text-left"
          >
            Contact Us
          </button>
        </div>

        <div className="col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-body text-label-lg text-light-inverse-on-surface">School Office</span>
          <span className="font-body text-body-sm text-light-outline-variant">
            {SCHOOL_INFO.officeHoursShort}
          </span>
          <span className="font-body text-body-sm text-light-outline-variant tabular-nums">
            <a href="tel:+919893882609" className="hover:text-light-inverse-on-surface">
              9893882609
            </a>{' '}
            ·{' '}
            <a href="tel:+918718871550" className="hover:text-light-inverse-on-surface">
              8718871550
            </a>
          </span>
          <a
            href={`mailto:${SCHOOL_INFO.email}`}
            className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface break-all"
          >
            {SCHOOL_INFO.email}
          </a>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="md:hidden px-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <SchoolImage
            src={SCHOOL_IMAGES.emblem}
            alt="School Emblem"
            className="w-12 h-12 rounded-full object-cover border border-light-outline shrink-0"
            isAvatar
          />
          <div className="min-w-0">
            <p className="font-headline text-title-lg text-light-inverse-on-surface">
              {SCHOOL_INFO.name}
            </p>
            <p className="font-body text-body-sm text-light-outline-variant">
              Nalchha, Dist. Dhar, Madhya Pradesh
            </p>
          </div>
        </div>
        <p className="font-body text-body-sm text-light-outline-variant">
          {SCHOOL_INFO.affiliation}
        </p>
        <p className="font-body text-body-sm text-light-outline-variant tabular-nums">
          {SCHOOL_INFO.officeHoursShort} ·{' '}
          <a href="tel:+919893882609" className="underline">
            9893882609
          </a>{' '}
          ·{' '}
          <a href="tel:+918718871550" className="underline">
            8718871550
          </a>
        </p>
      </div>
    </footer>
  );
}
