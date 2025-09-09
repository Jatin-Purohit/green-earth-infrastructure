import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Users, Award, Clock } from "lucide-react";

const Homepage = () => {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Certified Professionals",
      description: "Licensed geotechnical engineers with years of experience",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Team",
      description:
        "Skilled technicians and modern equipment for accurate results",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Quality Assured",
      description: "ISO certified lab with standardized testing procedures",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Quick Turnaround",
      description: "Fast and reliable service delivery for your projects",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 to-indigo-800/80 z-10"></div>
        <div className="absolute inset-0 bg-[url('/construction-site-with-drilling-equipment.jpg')] bg-cover bg-center"></div>

        {/* Animated SVG Waves */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden z-20">
          <svg
            className="relative block w-full h-20"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              opacity=".25"
              fill="white"
              className="animate-wave"
            ></path>
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              opacity=".5"
              fill="white"
              className="animate-wave"
              style={{ animationDelay: "-2s" }}
            ></path>
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              fill="white"
              className="animate-wave"
              style={{ animationDelay: "-4s" }}
            ></path>
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-30 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fadeInUp">
            <span className="block">Green Earth</span>
            <span className="block text-indigo-200">Infrastructure </span>
          </h1>
          <p
            className="text-xl md:text-2xl mb-8 text-indigo-100 animate-fadeInUp"
            style={{ animationDelay: "0.2s" }}
          >
            Professional Geotechnical Investigation & Laboratory Testing
            Services
          </p>
          <p
            className="text-lg mb-12 text-indigo-200 max-w-2xl mx-auto animate-fadeInUp"
            style={{ animationDelay: "0.4s" }}
          >
            Providing comprehensive soil analysis, foundation studies, and
            geotechnical solutions for construction projects across the region.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp"
            style={{ animationDelay: "0.6s" }}
          >
            <Link
              to="/services"
              className="bg-white text-indigo-900 px-8 py-4 rounded-lg font-semibold hover:bg-indigo-50 transition-all duration-300 flex items-center justify-center group"
            >
              Our Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-900 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Green Earth Infrastructure?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine advanced technology with experienced professionals to
              deliver accurate, reliable geotechnical solutions for your
              construction projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-900 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive geotechnical solutions for all your construction
              needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-xl hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-bold text-indigo-900 mb-4">
                  Soil Investigation
                </h3>
                <p className="text-gray-700 mb-4">
                  Comprehensive soil analysis and subsurface exploration for
                  foundation design and construction planning.
                </p>
                <Link
                  to="/services"
                  className="text-indigo-900 font-semibold hover:text-indigo-700 flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-xl hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-bold text-indigo-900 mb-4">
                  Laboratory Testing
                </h3>
                <p className="text-gray-700 mb-4">
                  Advanced lab testing including CBR, Proctor, Atterberg Limits,
                  and other geotechnical parameters.
                </p>
                <Link
                  to="/lab-testing"
                  className="text-indigo-900 font-semibold hover:text-indigo-700 flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-xl hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-bold text-indigo-900 mb-4">
                  Field Testing
                </h3>
                <p className="text-gray-700 mb-4">
                  On-site testing services including SPT, plate load tests, and
                  borehole drilling operations.
                </p>
                <Link
                  to="/services"
                  className="text-indigo-900 font-semibold hover:text-indigo-700 flex items-center"
                >
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
