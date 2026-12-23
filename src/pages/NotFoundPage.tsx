import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => (
  <section className="max-w-2xl mx-auto px-4 py-24 text-center">
    <h1 className="text-3xl font-bold text-gray-900 mb-4">Page not found</h1>
    <p className="text-gray-700 mb-8">The page you are looking for does not exist or has moved.</p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Link to="/courses" className="bg-[#F15A24] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#D64A1A] transition-colors duration-200">View courses</Link>
      <Link to="/contact" className="border-2 border-gray-300 text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200">Contact us</Link>
    </div>
  </section>
);

export default NotFoundPage;
