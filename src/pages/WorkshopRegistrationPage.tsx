// WorkshopRegistrationPage.tsx
import React from 'react';
import Header from '../components/Header'; // Assuming Header component exists
import Footer from '../components/Footer'; // Assuming Footer component exists
import {
  Phone,
  GraduationCap,
  Award,
  Users,
  Target,
  CheckCircle,
  ArrowRight,
  Download,
  Star,
  Briefcase,
  Shield
} from 'lucide-react';

const WorkshopRegistrationPage: React.FC = () => {
  const benefits = [
    {
      icon: Award,
      title: 'Industry-Recognized Certification',
      description: 'Get certified by India\'s leading drone training academy',
      color: 'text-[#26A65B]',
      bgColor: 'bg-green-50'
    },
    {
      icon: Target,
      title: 'Hands-On Drone Experience',
      description: 'Work with real drones and cutting-edge technology',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Briefcase,
      title: 'Career Development',
      description: 'Build skills for future drone industry opportunities',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Users,
      title: 'Mentorship Program',
      description: 'Learn from industry experts and experienced pilots',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Star,
      title: 'Networking Opportunities',
      description: 'Connect with professionals and fellow drone enthusiasts',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    }
  ];


  return (
    <div className="min-h-screen bg-white">
      {/* Header Spacer - adjust if your Header has a fixed height */}
      <div className="h-10"></div>

      {/* Hero Section - Simplified for Workshop */}
      <section className="pt-4 pb-16 lg:pt-6 lg:pb-20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 bg-[#F15A24] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#26A65B] rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Register for Our{' '}
                <span className="text-[#F15A24]">Drone Workshop</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Secure your spot in our upcoming workshop and dive into the world of drones.
              </p>
              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-600 mb-8">
                <div className="flex items-center">
                  <Award className="w-4 h-4 mr-2 text-[#26A65B]" />
                  <span>DGCA Approved</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2 text-[#26A65B]" />
                  <span>500+ Participants</span>
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-[#26A65B]" />
                  <span>Industry Recognized</span>
                </div>
              </div>
              {/* CTA */}
              <button
                onClick={() =>
                  document.getElementById('internship-form')?.scrollIntoView({ behavior: 'smooth' }) // Changed ID to match InternshipPage
                }
                className="bg-[#F15A24] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#D64A1A] hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center"
              >
                Register Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            {/* Hero Image - Placeholder or relevant image */}
            <div className="relative">
              <div className="relative bg-gradient-to-br from-[#F15A24] to-[#D64A1A] rounded-2xl p-8 shadow-2xl">
                <img
                  src="/workshop1.jpg" // Replace with your actual image path
                  alt="Drone Workshop"
                  className="w-full h-80 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-4">
                <div className="text-2xl font-bold text-[#26A65B]">500+</div>
                <div className="text-sm text-gray-600">Workshop Attendees</div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-lg shadow-lg p-4">
                <div className="text-2xl font-bold text-[#F15A24]">10+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section - Kept exactly from InternshipPage.tsx */}
      <section className="pt-8 pb-0 lg:pt-10 lg:pb-0 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-0">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              What You'll Gain From This Workshop
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Practical knowledge and skills to kickstart your journey in the drone industry.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className={`w-10 h-10 ${benefit.bgColor} rounded-xl flex items-center justify-center mb-3`}>
                    <IconComponent className={`w-5 h-5 ${benefit.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internship Models - Kept exactly from InternshipPage.tsx but with adjusted titles/descriptions */}
      <section className="py-10 lg:py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Workshop Opportunities
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Flexible workshop options designed to match your academic background and career goals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Student Workshop</h3>
              <p className="text-gray-600 mb-4">For current students looking to gain practical experience alongside their studies.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  3-6 months duration
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Academic credit support
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Certificate of completion
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Graduate Workshop</h3>
              <p className="text-gray-600 mb-4">For recent graduates seeking industry experience before full-time employment.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  6-12 months duration
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Potential for full-time role
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Industry mentorship
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Research Workshop</h3>
              <p className="text-gray-600 mb-4">For students and graduates interested in drone technology research and development.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Project-based learning
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Publication opportunities
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-[#26A65B] mr-2" />
                  Advanced technology access
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

       {/* Special Pricing Banner - Kept exactly from InternshipPage.tsx but adjusted text */}
      <section className="py-6 lg:py-10 bg-gradient-to-br from-orange-600 to-orange-400 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Workshop Fee & Registration
          </h2>
          <p className="text-base sm:text-lg text-orange-100 mb-4 max-w-3xl mx-auto">
            Early bird discounts available! Secure your seat today.
          </p>
          <p className="text-sm sm:text-base text-orange-100 mb-6">
            Includes workshop materials, certificate, and lunch.
          </p>
          <button
            onClick={() => {
                 // TODO: Implement brochure download logic or link
                 alert("Brochure download link would go here.");
            }}
            className="bg-white text-[#F15A24] font-semibold text-sm sm:text-base px-6 py-3 rounded-md hover:bg-gray-100 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Workshop Brochure
          </button>
        </div>
      </section>

      {/* Registration: there is no online endpoint yet, so send people to someone who can register them */}
      <section id="internship-form" className="py-16 lg:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Register for a workshop</h2>
          <p className="text-gray-700 mb-8">
            Online registration is not available at the moment. Message or call us and our team will register you.
            Please do not send your Aadhaar number in chat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919188883344?text=I%20want%20to%20register%20for%20a%20drone%20workshop"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F15A24] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#D64A1A] transition-colors duration-200"
            >
              Register on WhatsApp
            </a>
            <a href="tel:+919188883344" className="border-2 border-gray-300 text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              Call +91 91888 83344
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA - Similar to Internship Page */}
      <section className="py-6 -mt-4 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            Have Questions About Our Workshop?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6">
            Our team is here to help you with any queries regarding the workshop.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+919188883344"
              className="bg-[#F15A24] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg hover:bg-[#D64A1A] hover:shadow-md transition-all duration-200 flex items-center justify-center"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call +91 9188883344
            </a>
            <a
              href="https://wa.me/919188883344?text=Hi, I'm interested in the drone workshop at IDA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-lg hover:bg-[#20B954] transition-all duration-200 flex items-center justify-center"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default WorkshopRegistrationPage;