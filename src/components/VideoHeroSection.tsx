import React, { useState } from 'react';
import { Award, Users, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DownloadBrochureForm from './DownloadBrochureForm';
import { ALL_BROCHURES } from '../data/brochures';

const VideoHeroSection: React.FC = () => {
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const navigate = useNavigate();

  const handleApplyNow = () => {
    navigate('/apply');
  };

  return (
    <>
      <section className="relative min-h-[560px] h-[87vh] w-full overflow-hidden">
        {/* Background Video - covers full container at any aspect ratio or zoom */}
        <div className="absolute inset-0 z-0 overflow-hidden [container-type:size]">
          <iframe
            src="https://www.youtube.com/embed/eud60W_tjOQ?autoplay=1&mute=1&controls=0&loop=1&playlist=eud60W_tjOQ&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&playsinline=1"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100cqw,calc(100cqh*16/9))] h-[max(100cqh,calc(100cqw*9/16))] max-w-none"
            title="Drone Background Video"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>

          {/* Subtle gradients for text readability without blacking out the video */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full h-full mx-auto px-4 sm:px-8 lg:px-14 xl:px-20 flex items-end pb-[6vh]">
          <div className="max-w-2xl text-white">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 text-white px-3 py-1.5 rounded-full text-xs font-medium mb-8">
              <Award className="w-4 h-4 mr-2" />
              India’s Premier Drone Training Institute
            </div>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-snug">
              India's Leading<br />
              <span className="text-[#F15A24]">DGCA-<br />Certified</span><br />
              Drone Academy
            </h1>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm text-gray-300 mb-8">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2 text-[#26A65B]" />
                2500+ Careers Launched
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-[#26A65B]" />
                100% Success Rate
              </div>
              <div className="w-full flex items-center">
                <Award className="w-4 h-4 mr-2 text-[#26A65B]" />
                Hands-on Drone Training
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 mt-4">
              <button
                onClick={handleApplyNow}
                className="bg-[#F15A24] text-white text-sm font-semibold px-5 py-2 rounded-md hover:bg-[#D64A1A] transition"
              >
                Apply Now
              </button>
              <button
                onClick={() => setShowBrochureModal(true)}
                className="bg-white text-[#F15A24] text-sm font-semibold px-5 py-2 rounded-md hover:bg-gray-100 transition"
              >
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>





      {/* Brochure Modal: the same form the courses page uses, which sends the lead and the file */}
      {showBrochureModal && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowBrochureModal(false)} />
          <div className="fixed inset-0 z-50 overflow-y-auto px-4 py-10 pointer-events-none">
            <div role="dialog" aria-modal="true" aria-label="Download brochure" className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto p-4 sm:p-5 mt-16 pointer-events-auto">
              <button
                onClick={() => setShowBrochureModal(false)}
                aria-label="Close"
                className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
              >
                &times;
              </button>
              <DownloadBrochureForm course={ALL_BROCHURES} isDownloadAll onClose={() => setShowBrochureModal(false)} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default VideoHeroSection;