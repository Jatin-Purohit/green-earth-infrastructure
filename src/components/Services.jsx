import {
  Drill,
  TestTube,
  Layers,
  BarChart3,
  MapPin,
  FileText,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Soil Investigation",
      description:
        "Comprehensive subsurface exploration and soil characterization for foundation design and construction planning.",
      features: [
        "Borehole drilling up to 30m depth",
        "Soil sampling and classification",
        "Groundwater level assessment",
        "Geotechnical report preparation",
      ],
    },
    {
      icon: <Drill className="w-8 h-8" />,
      title: "Borehole Drilling",
      description:
        "Professional drilling services using modern equipment for accurate subsurface investigation.",
      features: [
        "Rotary and percussion drilling",
        "Continuous sampling methods",
        "Real-time monitoring",
        "Detailed drilling logs",
      ],
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Plate Load Test",
      description:
        "In-situ bearing capacity determination for shallow foundation design and verification.",
      features: [
        "Static plate load testing",
        "Bearing capacity analysis",
        "Settlement characteristics",
        "Load-settlement curves",
      ],
    },
    {
      icon: <TestTube className="w-8 h-8" />,
      title: "Standard Penetration Test (SPT)",
      description:
        "Field testing to determine soil density, consistency, and bearing capacity parameters.",
      features: [
        "N-value determination",
        "Soil consistency evaluation",
        "Liquefaction potential assessment",
        "Foundation recommendations",
      ],
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Laboratory Testing",
      description:
        "Comprehensive soil testing in our state-of-the-art laboratory facility.",
      features: [
        "CBR and Proctor tests",
        "Atterberg Limits determination",
        "Grain size analysis",
        "Chemical analysis",
      ],
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Site Characterization",
      description:
        "Complete geotechnical site assessment and hazard evaluation for construction projects.",
      features: [
        "Geological mapping",
        "Slope stability analysis",
        "Seismic hazard assessment",
        "Environmental impact evaluation",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive geotechnical investigation and laboratory testing
            services to support your construction and development projects with
            accurate, reliable data.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-900 flex-shrink-0">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-gray-700"
                      >
                        <div className="w-2 h-2 bg-indigo-900 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Site Assessment
              </h3>
              <p className="text-gray-600">
                Initial site visit and project requirement analysis
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Field Investigation
              </h3>
              <p className="text-gray-600">
                Drilling, sampling, and in-situ testing operations
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Laboratory Analysis
              </h3>
              <p className="text-gray-600">
                Comprehensive testing and analysis of samples
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Report Delivery
              </h3>
              <p className="text-gray-600">
                Detailed geotechnical report with recommendations
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-indigo-900 text-white rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-indigo-200 mb-6">
            Contact us today for a consultation and detailed project proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="bg-white text-indigo-900 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Call Now: +91 8627090587
            </a>
            <a
              href="mailto:greenearthinfrastructure01@gmail.com"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-900 transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
