import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

interface PromoPoster {
  id: string;
  src: string;
  alt: string;
  href: string;
}

const PROMO_POSTERS: PromoPoster[] = [
  {
    id: 'pilot-training',
    src: '/promo-pilot-training.jpg',
    alt: 'DGCA-Certified Drone Pilot Training Year-End Special Offer — Small Class ₹15,000 and Medium Class ₹20,000',
    href: '/courses',
  },
  {
    id: 'instructor-training',
    src: '/promo-instructor-training.jpg',
    alt: 'DGCA-Certified Drone Pilot & Instructor Training Year-End Special Offer — TTT Small Class ₹45,000, TTT Medium Class ₹50,000, Small Category Refresher ₹20,000',
    href: '/courses',
  },
];

/**
 * Tracks whether the promotional popup has been dismissed during the current
 * page load. Resets automatically on browser refresh or reopening the site,
 * while staying dismissed across client-side route navigation.
 */
let hasDismissedPromo = false;

/**
 * Promotional popup displaying both year-end offer posters on the homepage.
 * Opens automatically on initial site load/refresh without blocking page load.
 */
const PromoPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(() => !hasDismissedPromo);

  const handleClose = () => {
    hasDismissedPromo = true;
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Year-End Special Offer Promotional Posters"
      onClick={handleClose}
      className="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 lg:p-8 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl my-auto bg-white rounded-2xl border-2 border-gray-200 shadow-2xl overflow-hidden"
      >
        {/* Top bar with offer title and clearly visible close button */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5 bg-gradient-to-r from-[#0B1F3A] to-[#132F54] border-b border-gray-200">
          <div className="flex items-center gap-2.5 pr-4">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#F15A24] shrink-0" />
            <p className="text-white text-xs sm:text-sm md:text-base font-semibold tracking-wide">
              Special Offers — Click a poster to explore courses
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close promotional popup"
            className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-white text-gray-900 hover:bg-[#F15A24] hover:text-white transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-[#F15A24] focus:ring-offset-2 focus:ring-offset-[#0B1F3A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Posters grid with visible divider line and gap */}
        <div className="p-3 sm:p-5 lg:p-6 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-4 sm:gap-5 lg:gap-6">
            <Link
              to={PROMO_POSTERS[0].href}
              onClick={handleClose}
              aria-label={PROMO_POSTERS[0].alt}
              className="group flex items-center justify-center rounded-xl overflow-hidden bg-white border-2 border-gray-300 shadow-md hover:border-[#F15A24] hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F15A24]"
            >
              <img
                src={PROMO_POSTERS[0].src}
                alt={PROMO_POSTERS[0].alt}
                decoding="async"
                className="w-full h-auto md:max-h-[75vh] object-contain block transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </Link>

            {/* Visible divider line between both posters */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gray-300 md:h-auto md:w-px md:self-stretch"
            />

            <Link
              to={PROMO_POSTERS[1].href}
              onClick={handleClose}
              aria-label={PROMO_POSTERS[1].alt}
              className="group flex items-center justify-center rounded-xl overflow-hidden bg-white border-2 border-gray-300 shadow-md hover:border-[#F15A24] hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F15A24]"
            >
              <img
                src={PROMO_POSTERS[1].src}
                alt={PROMO_POSTERS[1].alt}
                decoding="async"
                className="w-full h-auto md:max-h-[75vh] object-contain block transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoPopup;
