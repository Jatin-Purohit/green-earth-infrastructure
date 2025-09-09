"use client";

import { useState } from "react";
import { X, ZoomIn, Calendar, MapPin, Building } from "lucide-react";

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      image: "/1.png",
      title: "Commercial Complex Foundation",
      category: "commercial",
      location: "Mumbai, Maharashtra",
      date: "2024",
      description:
        "Comprehensive geotechnical investigation for a 15-story commercial complex including soil analysis and foundation recommendations.",
    },
    {
      id: 2,
      image: "/2.jpg",
      title: "Highway Bridge Construction",
      category: "infrastructure",
      location: "Pune, Maharashtra",
      date: "2024",
      description:
        "Detailed soil investigation and pile foundation design for highway bridge construction project.",
    },
    {
      id: 3,
      image: "/3.jpg",
      title: "Residential Township",
      category: "residential",
      location: "Nashik, Maharashtra",
      date: "2023",
      description:
        "Site characterization and foundation studies for large-scale residential township development.",
    },
    {
      id: 4,
      image: "/4.jpg",
      title: "Industrial Plant Setup",
      category: "industrial",
      location: "Aurangabad, Maharashtra",
      date: "2023",
      description:
        "Geotechnical assessment for heavy industrial plant foundation and ground improvement recommendations.",
    },
    {
      id: 5,
      image: "/construction-site-soil-testing.jpg",
      title: "Metro Station Foundation",
      category: "infrastructure",
      location: "Delhi, NCR",
      date: "2024",
      description:
        "Deep excavation analysis and foundation design for underground metro station construction.",
    },
    {
      id: 6,
      image: "/residential-building-construction.jpg",
      title: "High-Rise Apartment",
      category: "residential",
      location: "Bangalore, Karnataka",
      date: "2023",
      description:
        "Soil investigation and pile foundation design for 25-story residential high-rise building.",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "commercial", name: "Commercial" },
    { id: "residential", name: "Residential" },
    { id: "infrastructure", name: "Infrastructure" },
    { id: "industrial", name: "Industrial" },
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
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                filter === category.id
                  ? "bg-indigo-900 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-900 shadow-md"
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
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    size={32}
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-indigo-900 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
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
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-indigo-900" />
              </div>
              <div className="text-3xl font-bold text-indigo-900 mb-2">
                150+
              </div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-indigo-900" />
              </div>
              <div className="text-3xl font-bold text-indigo-900 mb-2">25+</div>
              <div className="text-gray-600">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-indigo-900" />
              </div>
              <div className="text-3xl font-bold text-indigo-900 mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-indigo-900" />
              </div>
              <div className="text-3xl font-bold text-indigo-900 mb-2">
                100%
              </div>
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
                  <span className="bg-indigo-100 text-indigo-900 px-3 py-1 rounded-full text-sm font-medium capitalize">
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
