import React from 'react';
import DownloadBrochureForm from './DownloadBrochureForm';
import { ALL_BROCHURES } from '../data/brochures';

interface Props {
  course?: { title: string; brochureLink: string }; // all courses when omitted
  onClose: () => void;
}

const BrochureModal: React.FC<Props> = ({ course, onClose }) => (
  <>
    <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
    <div className="fixed inset-0 z-50 overflow-y-auto px-4 py-10 pointer-events-none">
      <div role="dialog" aria-modal="true" aria-label="Download brochure" className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto p-4 sm:p-5 mt-16 pointer-events-auto">
        <button onClick={onClose} aria-label="Close" className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl font-bold">
          &times;
        </button>
        <DownloadBrochureForm course={course ?? ALL_BROCHURES} isDownloadAll={!course} onClose={onClose} />
      </div>
    </div>
  </>
);

export default BrochureModal;
