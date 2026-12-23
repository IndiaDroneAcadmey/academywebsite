// CoursesPage.tsx
import React, { useState } from 'react';
import { ArrowRight, Filter, Users, Clock, Award, MapPin, Percent, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DownloadBrochureForm from '../components/DownloadBrochureForm';
import { coursesData } from '../data/coursesData';
import { courses, type Course } from '../data/courseCatalog';


const CoursesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDownloadAll, setIsDownloadAll] = useState(false);
  const navigate = useNavigate();

  const filters = ['All', 'DGCA Certified', 'Special Courses', 'Women Programs', 'Bundles', 'Online Training'];




  const filteredCourses = activeFilter === 'All'
    ? courses
    : courses.filter(course => course.Class === activeFilter);

  const handleCourseClick = (link: string) => {
    navigate(link);
  };

  const handleApplyClick = () => {
    navigate('/apply');
  };

  const handleContactClick = () => {
    navigate('/contact');
  };

  const openModal = (course: Course | null = null) => {
    setSelectedCourse(course);
    setIsDownloadAll(!course); // Set to true if no course is passed (Download All)
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
    setIsDownloadAll(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Spacer */}

      {/* Page Header */}
      <section className="pt-10 pb-10 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Comprehensive Drone Training Programs
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
              Students enrolled in the DGCA Drone Pilot Certification at India Drone Academy
              can now boost their expertise with additional drone training programs.
              Explore specialized courses from mapping to cinematography, tailored for your career path.
              Limited-Time Offer: Get 20% Off on Any Add-On Course with DGCA Enrollment.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm">
              <div className="flex items-center text-gray-600">
                <Award className="w-5 h-5 mr-1 text-[#26A65B]" />
                <span>DGCA Approved</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="w-5 h-5 mr-1 text-[#26A65B]" />
                <span>24+ Course Options</span>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-1 text-[#26A65B]" />
                <span>Multiple Locations</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Percent className="w-5 h-5 mr-1 text-[#26A65B]" />
                <span>Combo Discount</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Download All Button */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center">
              <Filter className="w-5 h-5 mr-2 text-gray-600" />
              <span className="text-gray-700 font-medium">Filter by Class:</span>
            </div>

            <div className="flex gap-2 flex-wrap">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${activeFilter === filter
                    ? 'bg-[#F15A24] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {filter}
                </button>
              ))}

              {/* Download All Button - Added beside filters */}
              <button
                onClick={() => openModal(null)}
                className="inline-flex items-center bg-[#26A65B] hover:bg-[#1e894b] text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Download className="w-4 h-4 mr-2" />
                Download All
              </button>
            </div>
          </div>

          <div className="mt-2 text-gray-600">
            Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
            {activeFilter !== 'All' && ` in ${activeFilter}`}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => {
              const slug = course.link.replace('/courses/', '');
              const originalPrice = course.originalPrice ?? coursesData[slug]?.originalPrice;

              return (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group cursor-pointer flex flex-col"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => handleCourseClick(course.link)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className={`absolute top-4 left-4 ${course.badgeColor} text-white px-2 py-1 rounded-full text-sm font-medium`}>
                      {course.badge}
                    </div>
                    <div className="absolute top-4 right-4 bg-white bg-opacity-90 p-2 rounded-full">
                      <course.icon className="w-5 h-5 text-[#26A65B]" />
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white bg-opacity-95 px-3 py-1.5 rounded-xl shadow-sm text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {originalPrice && (
                          <span className="text-gray-400 line-through text-xs font-medium">
                            {originalPrice}
                          </span>
                        )}
                        <span className="text-[#F15A24] font-bold text-sm">{course.price}</span>
                      </div>
                      <div className="text-gray-600 text-[11px] leading-tight">{course.gst}</div>
                    </div>
                  </div>

                  <div className="p-4 flex-1">
                    <div className="text-xs text-[#F15A24] font-bold mb-2">{course.Class}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Award className="w-4 h-4 mr-1" />
                        <span>{course.level}</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex gap-2 flex-wrap">
                        {course.features.slice(0, 3).map((feature, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {feature}
                          </span>
                        ))}
                        {course.features.length > 3 && (
                          <span className="text-gray-500 text-xs">+{course.features.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 p-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCourseClick(course.link);
                      }}
                      className="flex-1 bg-[#F15A24] hover:bg-[#D64A1A] text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center group"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(course);
                      }}
                      className="flex-1 bg-white border border-[#F15A24] text-[#F15A24] hover:bg-[#F15A24] hover:text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Brochure
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredCourses.length === 0 && (
              <div className="text-center py-12 col-span-full">
                <Filter className="w-16 h-16 mx-auto text-gray-400" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No courses found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filter or browse all courses.</p>
                <button
                  onClick={() => setActiveFilter('All')}
                  className="bg-[#F15A24] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#D64A1A] transition-colors duration-200"
                >
                  Show All Courses
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={closeModal}
          />

          <div className="fixed inset-0 z-50 overflow-y-auto px-4 py-10">
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md sm:max-w-lg mx-auto p-4 sm:p-5 mt-24">
              <button
                onClick={closeModal}
                className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl font-bold"
              >
                &times;
              </button>

              <DownloadBrochureForm
                course={selectedCourse || {
                  title: "All Course Brochures",
                  brochureLink: "https://drive.google.com/uc?export=download&id=11W0xyL1fqKaq__Dvt63K0Gcy6sHDafPc"
                }}
                isDownloadAll={isDownloadAll}
                onClose={closeModal}
              />
            </div>
          </div>
        </>
      )}

      {/* Bottom CTA Section */}
      <section className="py-6 lg:py-10 bg-gradient-to-br from-orange-600 to-orange-400 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">Ready to Start Your Drone Career?</h2>
          <p className="text-lg sm:text-xl text-orange-100 mb-4 max-w-2xl mx-auto">
            Join thousands of successful pilots who started their journey with India Drone Academy.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <button
              onClick={handleApplyClick}
              className="bg-white text-[#F15A24] font-bold px-4 py-2 rounded-lg hover:bg-gray-100 hover:shadow-lg transition-all duration-200"
            >
              Apply Now
            </button>
            <button
              onClick={handleContactClick}
              className="bg-transparent border-2 border-white text-white font-bold px-4 py-2 rounded-lg hover:bg-white hover:text-[#F15A24] transition-all duration-200"
            >
              Talk to Counselor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;