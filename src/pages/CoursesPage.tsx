// CoursesPage.tsx
import React, { useState } from 'react';
import { ArrowRight, Filter, Plane, Wheat, Users, Clock, Award, MapPin, Percent, Calendar, Settings, Download, Camera, Wrench, Monitor, Target, Zap, Building } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DownloadBrochureForm from '../components/DownloadBrochureForm';
import { coursesData } from '../data/coursesData';

// Define Course Interface
interface Course {
  id: number;
  title: string;
  Class: string;
  badge: string;
  badgeColor: string;
  description: string;
  duration: string;
  price: string;
  originalPrice?: string;
  gst: string;
  level: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  link: string;
  features: string[];
  locations?: string[];
  brochureLink: string;
}

const CoursesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDownloadAll, setIsDownloadAll] = useState(false);
  const navigate = useNavigate();

  const filters = ['All', 'DGCA Certified', 'Special Courses', 'Women Programs', 'Bundles', 'Online Training'];

  // === 🔗 BROCHURE LINKS (Direct download format) ===
  const brochureLinks = [
    "https://drive.google.com/uc?export=download&id=1tGU67V52WKHxVKL9Fn0419RDbos8U2ig",
    "https://drive.google.com/uc?export=download&id=1yBsX1YWUfObmbTVMNKUCoPNiA7p-CXXD",
    "https://drive.google.com/uc?export=download&id=1-M9MjR5wevWnbl6cOgNjkAJaWJOQt4A0",
    "https://drive.google.com/uc?export=download&id=1AgyhgmsTfvtFkS4WECPSUSal-k2JJPpp",
    "https://drive.google.com/uc?export=download&id=1awStKoK6DFuSaxzDyNRzZi4VKkTA9pSc",
    "https://drive.google.com/uc?export=download&id=1CCqB2R1CRQTyh4CaHqcmaU8899JCfo4L",
    "https://drive.google.com/uc?export=download&id=18YCwCqp1ijeMWiCth9yUTZneBoT9iI_a",
    "https://drive.google.com/uc?export=download&id=10fBEsj61Xoco8_LifKASP3GCcXAkQvhN",
    "https://drive.google.com/uc?export=download&id=1JU6quAZEtBEJji7OOsmpKC2zgLrkV0C8",
    "https://drive.google.com/uc?export=download&id=1YfQBUrolKtkBVjPKLRUIiIQuSX_plzNy",
    "https://drive.google.com/uc?export=download&id=1SGBRoB5TKL5cumk-HayZco3Y3qyId7QH",
    "https://drive.google.com/uc?export=download&id=1JtPG1aRrFMwcjrsJ0TOsoJsSGf9IXhut",
    "https://drive.google.com/uc?export=download&id=1JMLwhJj3I3x4gqjy__ukhyXTsuuM5MO-",//gis
    "https://drive.google.com/uc?export=download&id=1PJohMsBEY8YSXvs1aQnuoB2gTSI_AHiA",//simulator
    "https://drive.google.com/uc?export=download&id=1OwwgLedEObXhlRphzXnwHWdmNJUJzq6U",//fpv basic
    "https://drive.google.com/uc?export=download&id=1OlAiHXm1Qci3yZ7t6zn-7wQJdiphePgQ",//fpv advace
    "https://drive.google.com/uc?export=download&id=10oAj_X_eGwyNMjGYkn3kFFOYbbhAyDcM",//basic drone assesmbly
    "https://drive.google.com/uc?export=download&id=1rKeD4rrbo-Ey9eknFcbPvOGx592kCjB-",//advace
    "https://drive.google.com/uc?export=download&id=1smRr950x59nawtcBBmEacrOsdDjJctNK",//arial
    "https://drive.google.com/uc?export=download&id=1HIqy78DRcJ3WubUX2D3R6bTn2XMnwRCV",//custom training
    "https://drive.google.com/uc?export=download&id=1_gD-dMhpq5T4oaPh1XOTyGg10Mustw4i"//online drone piolot,
    // "https://drive.google.com/uc?export=download&id=1tes2CDy8V0cRFBeOeK3f5Mp_UGNA7KSk",
    // "https://drive.google.com/uc?export=download&id=1k_pdtpoZAE1SQYrSZ0pudo17DiJrtkw3",
    // "https://drive.google.com/uc?export=download&id=1S8vtX65OtnZhV-BGo67YqnT1xV0rXipx"dgaca +3d,
    // "https://drive.google.com/uc?export=download&id=19r0FucXz10jJc6oTFDQFqr7j7OsypA7K"ultimate pro bundle,
    // "https://drive.google.com/uc?export=download&id=1gGJlRqtC4O9M3okEuwvQkP8sAUaJx14h"materdrone,
    // "https://drive.google.com/uc?export=download&id=1BK_GTGIlpbZa5BkzRdeaSio6242lDdyr"advaced drone,



    // "https://drive.google.com/uc?export=download&id=1OoCn7RNNgZdqKti27FkBd8X3w3r8nR2-"drone awareness for school
  ];

  const courses: Course[] = [
    {
      id: 22,
      title: 'TTT Training Course (Small Class)',
      Class: 'DGCA Certified',
      badge: 'Instructor Training',
      badgeColor: 'bg-[#F15A24]',
      description: 'Train the Trainer (TTT) programme for Small Class drones (2kg to 25kg) to certify aspiring drone instructors.',
      duration: '4 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Award,
      image: '/dgca-small.jpg',
      link: '/courses/ttt-small',
      features: ['Instructor Certification', 'Pedagogy & Mentorship', 'Flight Instruction', 'RPTO Readiness'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[0],
    },
    {
      id: 23,
      title: 'TTT Training Course (Medium Class)',
      Class: 'DGCA Certified',
      badge: 'Instructor Training',
      badgeColor: 'bg-blue-600',
      description: 'Train the Trainer (TTT) programme for Medium Class drones (26kg to 50kg) for commercial and industrial training.',
      duration: '4 Days',
      price: '₹50,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Award,
      image: '/dgca-medium.jpg',
      link: '/courses/ttt-medium',
      features: ['Medium Class Instructor', 'Instructor Certification', 'Pedagogy & Mentorship', 'Flight Instruction', 'RPTO Readiness', 'Flight Instruction', 'RPTO Readiness'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[2],
    },
    {
      id: 24,
      title: 'Refresher Course',
      Class: 'DGCA Certified',
      badge: 'Refresher',
      badgeColor: 'bg-[#26A65B]',
      description: 'Small Class Refresher Training to upgrade your flying skills, regulatory knowledge, and emergency handling.',
      duration: '4 Days',
      price: '₹20,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Plane,
      image: '/simulator.png',
      link: '/courses/refresher-course',
      features: ['Technical Knowledge Recap', 'Hands On Simulator & Practical Flying'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[13],
    },
    {
      id: 1,
      title: 'DGCA Small Class',
      Class: 'DGCA Certified',
      badge: 'Most Popular',
      badgeColor: 'bg-[#26A65B]',
      description: 'Government-certified training for small Class drones (up to 25kg) with complete theory and practical sessions.',
      duration: '5 Days',
      price: '₹15,000',
      gst: '+ 18% GST',
      level: 'Beginner to Intermediate',
      icon: Plane,
      image: '/dgca-small.jpg',
      link: '/courses/dgca-small',
      features: ['DGCA Certification', 'Theory & Practical', 'Job Assistance', 'Small Drone Operations'],
      brochureLink: brochureLinks[0],
    },
    {
      id: 2,
      title: 'Drone-Didi Agri Program DGCA Small Class',
      Class: 'Women Programs',
      badge: 'Women Empowerment',
      badgeColor: 'bg-green-500',
      description: 'Specialized agriculture program for rural and urban women focusing on precision farming.',
      duration: '15 Days',
      price: '₹25,000',
      gst: '+ 18% GST',
      level: 'Beginner Friendly',
      icon: Wheat,
      image: '/whyida4.jpg',
      link: '/courses/drone-didi-agri',
      features: ['Women-Focused', 'Agriculture Training', 'Rural Empowerment', 'Practical Skills'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[1],
    },
    {
      id: 3,
      title: 'DGCA Medium Class',
      Class: 'DGCA Certified',
      badge: 'Professional',
      badgeColor: 'bg-blue-600',
      description: 'Advanced certification for medium Class drones more than 25kg up to 50kg for commercial operations.',
      duration: '5 Days',
      price: '₹20,000',
      gst: '+ 18% GST',
      level: 'Intermediate to Advanced',
      icon: Plane,
      image: '/dgca-medium.jpg',
      link: '/courses/dgca-medium',
      features: ['Medium Drone Ops', 'Advanced Training', 'Commercial License', 'Higher Payload'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[2],
    },
    {
      id: 4,
      title: 'Medium Upgrade',
      Class: 'DGCA Certified',
      badge: 'Upgrade Course',
      badgeColor: 'bg-purple-600',
      description: 'Upgrade from Small to Medium Class certification in just 3 days.',
      duration: '3 Days',
      price: '₹35,000',
      gst: '+ 18% GST',
      level: 'Intermediate',
      icon: Award,
      image: '/medium-upgrade.jpg',
      link: '/courses/medium-upgrade',
      features: ['Quick Upgrade', 'Medium Class', 'Advanced Operations', 'Commercial Ready'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[3],
    },
    {
      id: 5,
      title: 'DGCA Small + Medium Combined',
      Class: 'DGCA Certified',
      badge: 'Best Value',
      badgeColor: 'bg-[#F15A24]',
      description: 'Complete certification package for both small and medium categories in one comprehensive course.',
      duration: '8 Days',
      price: '₹60,000',
      gst: '+ 18% GST',
      level: 'Beginner to Advanced',
      icon: Award,
      image: '/small-medium.jpg',
      link: '/courses/dgca-combined',
      features: ['Dual Certification', 'Complete Training', 'Best Value', 'All Categories'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[4],
    },
    {
      id: 6,
      title: '2D Survey and Mapping',
      Class: 'Special Courses',
      badge: 'Survey',
      badgeColor: 'bg-blue-600',
      description: 'Comprehensive course focusing on 2D mapping techniques and survey data analysis.',
      duration: '5 Days',
      price: '₹35,000',
      gst: '+ 18% GST',
      level: 'Intermediate',
      icon: Target,
      image: '/2dmapping.jpg',
      link: '/courses/2d-mapping',
      features: ['2D Mapping', 'Survey Techniques', 'Mapping Software', 'Professional Skills'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[5],
    },
    {
      id: 7,
      title: '3D Survey and Mapping',
      Class: 'Special Courses',
      badge: 'Mapping',
      badgeColor: 'bg-blue-600',
      description: 'Specialized course focused on 3D mapping techniques and survey analysis.',
      duration: '5 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Target,
      image: '/3dmapping.jpg',
      link: '/courses/3d-mapping',
      features: ['3D Mapping', 'Survey Techniques', 'Mapping Software', 'Professional Skills'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[6],
    },
    {
      id: 8,
      title: 'Site Inspection & Asset Mapping',
      Class: 'Special Courses',
      badge: 'Infrastructure',
      badgeColor: 'bg-blue-600',
      description: 'Inspection and mapping of roads, railways, telecom, and industrial infrastructure using drones.',
      duration: '5 Days',
      price: '₹35,000',
      gst: '+ 18% GST',
      level: 'Intermediate',
      icon: Target,
      image: '/site-asset.jpg',
      link: '/courses/site-asset-inspection',
      features: ['Infrastructure Mapping', 'Utilities Inspection', 'Survey Tools', 'Road & Rail Monitoring'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[7],
    },
    {
      id: 9,
      title: 'Mining Excavation Volumetric Analysis',
      Class: 'Special Courses',
      badge: 'Mining',
      badgeColor: 'bg-gray-700',
      description: 'Analyze and calculate volumes for mining excavation projects using aerial survey techniques.',
      duration: '5 Days',
      price: '₹35,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Target,
      image: '/mining.webp',
      link: '/courses/mining-excavation',
      features: ['Volumetric Analysis', 'Mining Monitoring', '3D Modeling', 'Drone Mapping'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[8],
    },
    {
      id: 10,
      title: 'Agriculture Crop Monitoring & Precision Farming (Multi-Spectral)',
      Class: 'Special Courses',
      badge: 'For Farmers',
      badgeColor: 'bg-green-600',
      description: 'Precision spraying techniques for crop protection and optimized agriculture operations using multi-spectral data.',
      duration: '5 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Intermediate',
      icon: Wheat,
      image: '/agricrop-monitor.webp',
      link: '/courses/agriculture-precision',
      features: ['Spraying Techniques', 'Crop Monitoring', 'Agri Mapping', 'Flight Demos'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[9],
    },
    {
      id: 11,
      title: 'Data Processing (2D + 3D Data)',
      Class: 'Special Courses',
      badge: 'Technical',
      badgeColor: 'bg-indigo-600',
      description: 'Post-processing and analytics of drone survey data for agriculture and mapping use cases.',
      duration: '5 Days',
      price: '₹25,000',
      gst: '+ 18% GST',
      level: 'Intermediate',
      icon: Monitor,
      image: '/dataprocessing.png',
      link: '/courses/data-processing',
      features: ['Orthomosaics', 'DEM/DSM', '3D Models', 'QGIS Export'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[10],
    },
    {
      id: 12,
      title: 'Thermal, LiDAR / Industrial, Pipeline / Corridor Inspections',
      Class: 'Special Courses',
      badge: 'Industrial',
      badgeColor: 'bg-red-600',
      description: 'Advanced training for using thermal and LiDAR sensors for industrial, pipeline, and corridor inspections.',
      duration: '5 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Plane,
      image: '/thermal.jpg',
      link: '/courses/thermal-lidar',
      features: ['Thermal Imaging', 'LiDAR Mapping', 'Pipeline Inspection', 'Survey Techniques'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[11],
    },
    {
      id: 13,
      title: 'Engineering GIS Analytics using Drone Data',
      Class: 'Special Courses',
      badge: 'Engineering',
      badgeColor: 'bg-green-600',
      description: 'Post-process drone data for engineering analytics, GIS modeling, and infrastructure monitoring.',
      duration: '5 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Intermediate to Advanced',
      icon: Monitor,
      image: '/gis.png',
      link: '/courses/gis-analytics',
      features: ['CAD+GIS', 'Contours/TIN', 'X-Section Analysis', 'Alignment Modeling'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[12],
    },
    {
      id: 14,
      title: 'Simulator Refresher',
      Class: 'Online Training',
      badge: 'Skill Enhancement',
      badgeColor: 'bg-blue-500',
      description: 'Enhance your skills with 50 hours of simulator practice and emergency scenarios.',
      duration: '50 Hours',
      price: '₹15,000',
      gst: '+ 18% GST',
      level: 'All Levels',
      icon: Monitor,
      image: '/simulator.png',
      link: '/courses/simulator-refresher',
      features: ['50 Hours Practice', 'Skill Enhancement', 'Emergency Scenarios', 'Flexible Schedule'],
      locations: ['Online + Center Access'],
      brochureLink: brochureLinks[13],
    },
    {
      id: 15,
      title: 'FPV Drone Training (Basic)',
      Class: 'Special Courses',
      badge: 'Racing',
      badgeColor: 'bg-pink-600',
      description: 'FPV drone flight training for beginners focusing on racing and freestyle maneuvers.',
      duration: '3 Days',
      price: '₹25,000',
      gst: '+ 18% GST',
      level: 'Beginner',
      icon: Zap,
      image: '/fpv-basic.png',
      link: '/courses/fpv-basic',
      features: ['Line of Sight', 'Simulator Flying', 'Basic FPV Kit', 'Safety Protocols'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[14],
    },
    {
      id: 16,
      title: 'FPV Drone Training (Advanced)',
      Class: 'Special Courses',
      badge: 'Professional Racing',
      badgeColor: 'bg-red-600',
      description: 'Advanced FPV racing techniques and competition preparation.',
      duration: '5 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Zap,
      image: '/fpv-advanced.png',
      link: '/courses/fpv-advanced',
      features: ['Advanced Racing', 'Competition Prep', 'Professional Techniques', 'Performance Tuning'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[15],
    },
    {
      id: 17,
      title: 'Drone Assembly & Repair (Basic)',
      Class: 'Special Courses',
      badge: 'Basic Repair',
      badgeColor: 'bg-green-600',
      description: 'Learn essential repairs, soldering, and maintenance for drones.',
      duration: '5 Days',
      price: '₹30,000',
      gst: '+ 18% GST',
      level: 'Beginner',
      icon: Wrench,
      image: '/repair-basic.jpg',
      link: '/courses/assembly-basic',
      features: ['Basic Soldering', 'Motor Setup', 'ESC Troubleshooting', 'Flight Performance Tuning'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[16],
    },
    {
      id: 18,
      title: 'Drone Assembly & Repair (Advanced)',
      Class: 'Special Courses',
      badge: 'Advanced Repair',
      badgeColor: 'bg-red-600',
      description: 'Master advanced repairs, calibration, soldering and maintenance for drone fleets.',
      duration: '5 Days',
      price: '₹45,000',
      gst: '+ 18% GST',
      level: 'Advanced',
      icon: Wrench,
      image: '/repair-advanced.jpg',
      link: '/courses/assembly-advanced',
      features: ['Advanced Soldering', 'ESC Tuning', 'IMU Calibration', 'Motor Testing'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[17],
    },
    {
      id: 19,
      title: 'Aerial Cinematography',
      Class: 'Special Courses',
      badge: 'Creative',
      badgeColor: 'bg-purple-600',
      description: 'Learn professional aerial photography and cinematic drone shots for media projects.',
      duration: '3 Days',
      price: '₹25,000',
      gst: '+ 18% GST',
      level: 'Intermediate',
      icon: Camera,
      image: '/aerial.avif',
      link: '/courses/aerial-cinematography',
      features: ['Cinematic Shots', 'Camera Gimbal Use', 'Creative Angles', 'Footage Editing'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[18],
    },
    {
      id: 20,
      title: 'Custom Training / Workshop for Educational Institutes',
      Class: 'Special Courses',
      badge: 'Institutional',
      badgeColor: 'bg-orange-500',
      description: 'Tailored drone workshops for universities and government agencies.',
      duration: '3 Days',
      price: '₹25,000',
      gst: '+ 18% GST',
      level: 'Customized',
      icon: Building,
      image: '/workshop1.jpg',
      link: '/courses/custom-training',
      features: ['Curriculum Design', 'Field Training', 'Certification', 'Project Work'],
      locations: ['Hyderabad'],
      brochureLink: brochureLinks[19],
    },
    {
      id: 21,
      title: 'Online Theory Crash Course',
      Class: 'Online Training',
      badge: 'Online Learning',
      badgeColor: 'bg-green-500',
      description: 'Complete drone pilot theory course delivered online with interactive sessions.',
      duration: 'Self-Paced',
      price: '₹15,000',
      gst: '+ 18% GST',
      level: 'Beginner',
      icon: Monitor,
      image: '/online-class.png',
      link: '/courses/online-theory',
      features: ['Online Learning', 'Interactive Sessions', 'Self-Paced', 'Theory Foundation'],
      locations: ['Online'],
      brochureLink: brochureLinks[20],
    }
  ];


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