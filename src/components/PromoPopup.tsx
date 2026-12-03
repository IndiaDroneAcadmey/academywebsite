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
      className="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl my-auto bg-white rounded-2xl shadow-2xl p-3 pt-12 sm:p-5 sm:pt-12"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close promotional popup"
          className="absolute top-2.5 right-2.5 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-gray-900 text-white hover:bg-[#F15A24] transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-[#F15A24] focus:ring-offset-2"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {PROMO_POSTERS.map((poster) => (
            <Link
              key={poster.id}
              to={poster.href}
              onClick={handleClose}
              aria-label={poster.alt}
              className="group block rounded-xl overflow-hidden bg-gray-50 ring-1 ring-black/10 hover:ring-2 hover:ring-[#F15A24] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F15A24]"
            >
              <img
                src={poster.src}
                alt={poster.alt}
                decoding="async"
                className="w-full h-auto max-h-none md:max-h-[78vh] object-contain mx-auto block transition-transform duration-200 group-hover:scale-[1.01]"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromoPopup;
