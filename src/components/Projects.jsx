"use client";

import { useState } from "react";
import { X, ZoomIn, Calendar, MapPin, Building } from "lucide-react";

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");
  const galleryImages = [
    {
      src: "/images/gallery1.jpg",
      alt: "Drilling Rig in Operation",
    },
    {
      src: "/images/gallery2.jpg",
      alt: "Soil Testing at Site",
    },
    {
      src: "/images/gallery3.jpg",
      alt: "Lab Equipment",
    },
    {
      src: "/images/gallery4.jpg",
      alt: "Field Technician at Work",
    },
    {
      src: "/images/gallery5.jpg",
      alt: "Borehole Drilling",
    },
    // {
    //   src: "/images/gallery6.jpg",
    //   alt: "Core Sample Inspection",
    // },
  ];

  const projects = [
    {
      id: 1,
      image: "/1.png",
      title: "UPGRADATION OF ISMAILABAD-AMBALA SECTION",
      category: "completed",
      location: "Ambala, Haryana",
      date: "2024",
      description:
        "A 4-lane access-controlled stretch under Bharatmala Pariyojana in Haryana.",
    },
    {
      id: 2,
      image: "/2.jpg",
      title: "PANIPAT-JALANDHAR SECTION",
      category: "completed",
      location: "Panipat, Haryana",
      date: "2024",
      description:
        "Drainage rectification and other works on NH-44 in Haryana and Punjab.",
    },
    {
      id: 3,
      image: "/3.jpg",
      title: "NH-731B DEVELOPMENT",
      category: "completed",
      location: "Bhadohi, Uttar Pradesh",
      date: "2023",
      description: "Includes Bhadohi bypass in Uttar Pradesh",
    },
    {
      id: 4,
      image: "/4.jpg",
      title: "FOUR-LANING OF ABOHAR-FAZILKA:",
      category: "completed",
      location: "Abohar, Punjab",
      date: "2023",
      description:
        "Greenfield highway development in Punjab under Bharatmala Pariyojana.",
    },
    {
      id: 5,
      image: "/construction-site-soil-testing.jpg",
      title: "NH-49 BALANCE WORK",
      category: "completed",
      location: "Odisha",
      date: "2024",
      description:
        "Construction of underpasses and a foot overbridge in Odisha.",
    },
    {
      id: 6,
      image: "/residential-building-construction.jpg",
      title: "NH-44 DEVELOPMENT",
      category: "completed",
      location: "Uttar Pradesh",
      date: "2023",
      description:
        "Reconstruction of bridges and construction of vehicular underpasses in Uttar Pradesh and Madhya Pradesh.",
    },
    {
      id: 7,
      image: "/residential-building-construction.jpg",
      title: "PATTAN BYPASS",
      category: "completed",
      location: "Jammu and Kashmir",
      date: "2023",
      description:
        "Greenfield bypass construction in Jammu & Kashmir under the Border Roads Organization.",
    },
    {
      id: 8,
      image: "/residential-building-construction.jpg",
      title: "NH-147 ELEVATED CORRIDOR",
      category: "completed",
      location: "Gujrat",
      date: "2023",
      description: "Elevated road construction in Gujarat.",
    },
    {
      id: 10,
      image: "/residential-building-construction.jpg",
      title: "FOUR-LANING IN ASSAM",
      category: "completed",
      location: "Assam",
      date: "2023",
      description: "NH-37 improvements under Bharatmala Pariyojana.",
    },
    {
      id: 11,
      image: "/residential-building-construction.jpg",
      title: "BILASIPURA-GUWAHATI ROAD",
      category: "completed",
      location: "Guwahti, Assam",
      date: "2023",
      description: "Road widening and improvement in Assam.",
    },
    {
      id: 12,
      image: "/residential-building-construction.jpg",
      title: "NH-227A DEVELOPMENT",
      category: "completed",
      location: "Bihar",
      date: "2023",
      description: "Four-lane paved shoulder configuration in Bihar.",
    },
    {
      id: 13,
      image: "/residential-building-construction.jpg",
      title: "NH-7 (SPUR):",
      category: "completed",
      location: "Rishikesh, Uttarakhand",
      date: "2023",
      description:
        "Four/six-laning of Bhaniyawala-Rishikesh section in Uttarakhand.",
    },
    {
      id: 14,
      image: "/residential-building-construction.jpg",
      title: "BLACK SPOT RECTIFICATION",
      category: "completed",
      location: "Bihar",
      date: "2023",
      description: "Permanent rectification works on NH-27 in Bihar.",
    },
    {
      id: 15,
      image: "/residential-building-construction.jpg",
      title: "IMPHAL RING ROAD",
      category: "completed",
      location: "Manipur",
      date: "2023",
      description: "Two/four-lane project in Manipur.",
    },
    {
      id: 16,
      image: "/residential-building-construction.jpg",
      title: "NH-65 EXPANSION",
      category: "completed",
      location: "Telangana",
      date: "2023",
      description: "Six-laning of the Pune-Hyderabad section in Telangana.",
    },
    {
      id: 17,
      image: "/residential-building-construction.jpg",
      title: "NH-848 DEVELOPMENT",
      category: "completed",
      location: "Maharashtra",
      date: "2023",
      description: "Six-laning from Gonde to Pimpri-Sadoo in Maharashtra.",
    },
    {
      id: 18,
      image: "/residential-building-construction.jpg",
      title: "DELHI-AMRITSAR-KATRA EXPRESSWAY",
      category: "completed",
      location: "Amritsar, Punjab",
      date: "2023",
      description: "NH-37 improvements under Bharatmala Pariyojana.",
    },
    {
      id: 19,
      image: "/residential-building-construction.jpg",
      title: "NH-965DD",
      category: "completed",
      location: "Maharashtra",
      date: "2023",
      description:
        "Rehabilitation and widening of the Lonand-Shirval section in Maharashtra.",
    },
    {
      id: 21,
      image: "/residential-building-construction.jpg",
      title: "NH-65 IMPROVEMENT",
      category: "completed",
      location: "Telangana",
      date: "2023",
      description:
        "Black spot rectification and junction removal in Telangana.",
    },
    {
      id: 22,
      image: "/residential-building-construction.jpg",
      title: "BARAMULLA BYPASS",
      category: "completed",
      location: "Jammu & Kashmir",
      date: "2023",
      description: "Greenfield bypass in Jammu & Kashmir.",
    },
    {
      id: 23,
      image: "/residential-building-construction.jpg",
      title: "SAFETY STRUCTURES",
      category: "completed",
      location: "Jammu & Kashmir",
      date: "2023",
      description: "Standalone safety structure development in Maharashtra.",
    },
    {
      id: 24,
      image: "/residential-building-construction.jpg",
      title: "UPGRADING OF NH-205",
      category: "completed",
      location: "Himachal Pradesh",
      description:
        "Rehabilitation and upgrading of NH-205 in Himachal Pradesh.",
    },
    {
      id: 25,
      image: "/residential-building-construction.jpg",
      title: "SAFETY STRUCTURES",
      category: "completed",
      location: "Jammu & Kashmir",
      date: "2023",
      description: "Widening of NH-373 in Karnataka.",
    },
    {
      id: 26,
      image: "/residential-building-construction.jpg",
      title:
        "Geotechnical investigation along the Vijayawada-Gudur railway line.",
      category: "completed",
      // location: "Jammu & Kashmir",
      // date: "2023",
      // description:
      //   "Standalone safety structure development in Maharashtra.",
    },
    {
      id: 27,
      image: "/residential-building-construction.jpg",
      title: "Highway tunnel construction in Sikkim.",
      category: "completed",
      location: "Sikkim",
      // date: "2023",
      // description:
      //   "Standalone safety structure development in Maharashtra.",
    },
    {
      id: 28,
      image: "/residential-building-construction.jpg",
      title: "EXPRESSWAY CONNECTOR",
      category: "completed",
      location: "Maharashtra",
      date: "2023",
      description:
        "Expressway connector construction for Samrudhi Mahamarg in Maharashtra.",
    },
    {
      id: 29,
      image: "/residential-building-construction.jpg",
      title:
        "CONSTRUCTION OF NEW BROAD GAUGE LINE BETWEEN CHAINAGE 25.400 & CHAINAGE 66.400 (41.000 KM) INCLUDING ELECTRICAL, SIGNAL & TELECOMMUNICATION, WORKS BETWEEN THIMMARAJANAHALLI (EXCL.) & TAVAREKERE (INCL.) STATIONS IN TUMKUR-CHITRADURGA-DAVANGERE.",
      category: "ongoing",
      location: "Tumkar, Karnataka",
      date: "2025",
      description: "Standalone safety structure development in Maharashtra.",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "completed", name: "Completed" },
    { id: "ongoing", name: "Ongoing" },
    // { id: "infrastructure", name: "Infrastructure" },
    // { id: "industrial", name: "Industrial" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const openLightbox = (project) => {
    setSelectedImage(project);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-green-900 mb-4">
                Our Work Gallery
              </h2>
              <p className="text-lg text-gray-600">
                A glimpse of our field operations, lab testing, and team in
                action.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="group overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="bg-white p-3 text-center text-green-900 font-medium">
                    {image.alt}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful geotechnical investigation and
            testing projects across various sectors and locations.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-3xl font-medium transition-all duration-300 ${
                filter === category.id
                  ? "bg-green-900 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-green-50 hover:text-green-900 shadow-md"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-fadeInUp cursor-pointer group"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(project)}
            >
              <div className="relative overflow-hidden">
                {/* <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                /> */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    size={32}
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-green-900 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{project.location}</span>
                </div>
                <div className="flex items-center text-gray-600 mb-4">
                  <Calendar size={16} className="mr-2" />
                  <span className="text-sm">{project.date}</span>
                </div>
                <p className="text-gray-700 text-sm line-clamp-3">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Project Statistics
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-green-900" />
              </div>
              <div className="text-3xl font-bold text-green-900 mb-2">150+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-green-900" />
              </div>
              <div className="text-3xl font-bold text-green-900 mb-2">25+</div>
              <div className="text-gray-600">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-green-900" />
              </div>
              <div className="text-3xl font-bold text-green-900 mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-green-900" />
              </div>
              <div className="text-3xl font-bold text-green-900 mb-2">100%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X size={32} />
            </button>

            <div className="bg-white rounded-xl overflow-hidden">
              <img
                src={selectedImage.image || "/placeholder.svg"}
                alt={selectedImage.title}
                className="w-full h-96 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedImage.title}
                  </h3>
                  <span className="bg-green-100 text-green-900 px-3 py-1 rounded-full text-sm font-medium capitalize">
                    {selectedImage.category}
                  </span>
                </div>
                <div className="flex items-center text-gray-600 mb-4 space-x-4">
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2" />
                    <span>{selectedImage.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    <span>{selectedImage.date}</span>
                  </div>
                </div>
                <p className="text-gray-700">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
