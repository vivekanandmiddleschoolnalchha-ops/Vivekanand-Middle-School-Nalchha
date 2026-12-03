import { useState } from 'react';
import { SCHOOL_IMAGES, SCHOOL_INFO, type RoutePage } from '../data/schoolData';
import { SchoolImage } from './SchoolImage';

interface HeaderProps {
  currentPage: RoutePage;
  onNavigate: (page: RoutePage, hash?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: RoutePage, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      {/* Desktop & Tablet Header */}
      <div className="hidden md:flex max-w-[1200px] mx-auto px-page-margin py-gutter-md items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'top')}
          className="flex items-center gap-gutter-md min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md cursor-pointer"
        >
          <SchoolImage
            src={SCHOOL_IMAGES.emblem}
            alt="Vivekanand Vidhyasagar Middle School Emblem"
            className="w-12 h-12 rounded-full object-cover border border-light-outline-variant shrink-0"
            isAvatar
          />
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-lg text-light-on-surface leading-tight truncate">
              {SCHOOL_INFO.name}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant truncate">
              {SCHOOL_INFO.locationDesktop}
            </span>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-gutter-xl shrink-0">
          <ul className="flex items-center gap-gutter-lg">
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('academics')}
                aria-current={currentPage === 'academics' ? 'page' : undefined}
                className={`font-body text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                  currentPage === 'academics'
                    ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Academics
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('academics', 'methodology')}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
              >
                CBSE Methodology
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('admissions')}
                aria-current={currentPage === 'admissions' ? 'page' : undefined}
                className={`font-body text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                  currentPage === 'admissions'
                    ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Admissions
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                aria-current={currentPage === 'contact' ? 'page' : undefined}
                className={`font-body text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                  currentPage === 'contact'
                    ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Contact
              </button>
            </li>
          </ul>

          <button
            type="button"
            onClick={() =>
              handleLinkClick(
                currentPage === 'admissions' ? 'admissions' : 'admissions',
                'inquiry-form'
              )
            }
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="font-body text-label-lg">Apply for Admission</span>
          </button>
        </nav>
      </div>

      {/* Mobile Compact Header */}
      <div className="md:hidden px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'top')}
          className="flex items-center gap-gutter-sm min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
        >
          <SchoolImage
            src={SCHOOL_IMAGES.emblem}
            alt="Vivekanand Vidhyasagar Middle School Emblem"
            className="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0"
            isAvatar
          />
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-light-on-surface leading-tight truncate">
              {SCHOOL_INFO.shortName}
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant truncate">
              {SCHOOL_INFO.locationMobile}
            </span>
          </div>
        </button>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('admissions', 'inquiry-form')}
            className="inline-flex items-center justify-center px-gutter-md py-gutter-xs min-h-[40px] rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container whitespace-nowrap cursor-pointer"
          >
            <span className="font-body text-label-lg">Apply</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden px-gutter-md pb-gutter-md border-t border-light-outline-variant bg-light-surface-container-lowest"
        >
          <ul className="flex flex-col gap-gutter-xs pt-gutter-sm">
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('home', 'top')}
                aria-current={currentPage === 'home' ? 'page' : undefined}
                className={`w-full text-left block py-gutter-sm font-body text-label-lg cursor-pointer ${
                  currentPage === 'home' ? 'text-light-primary' : 'text-light-on-surface'
                }`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('academics')}
                aria-current={currentPage === 'academics' ? 'page' : undefined}
                className={`w-full text-left block py-gutter-sm font-body text-label-lg cursor-pointer ${
                  currentPage === 'academics' ? 'text-light-primary' : 'text-light-on-surface'
                }`}
              >
                Academic Stages (K–8)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('academics', 'methodology')}
                className="w-full text-left block py-gutter-sm font-body text-label-lg text-light-on-surface cursor-pointer"
              >
                CBSE Methodology
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('admissions')}
                aria-current={currentPage === 'admissions' ? 'page' : undefined}
                className={`w-full text-left block py-gutter-sm font-body text-label-lg cursor-pointer ${
                  currentPage === 'admissions' ? 'text-light-primary' : 'text-light-on-surface'
                }`}
              >
                Admissions 2027–28
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                aria-current={currentPage === 'contact' ? 'page' : undefined}
                className={`w-full text-left block py-gutter-sm font-body text-label-lg cursor-pointer ${
                  currentPage === 'contact' ? 'text-light-primary' : 'text-light-on-surface'
                }`}
              >
                Contact Us
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
