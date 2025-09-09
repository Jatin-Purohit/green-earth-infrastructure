"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const LabTesting = () => {
  const [activeTab, setActiveTab] = useState("cbr");

  const testData = {
    cbr: {
      title: "California Bearing Ratio (CBR)",
      description:
        "Measures the strength of soil subgrade and base course materials for pavement design.",
      procedure: [
        "Sample preparation and compaction",
        "Soaking for 4 days (if required)",
        "Penetration test at standard rate",
        "Load measurement and calculation",
      ],
      sampleResults: {
        soakedCBR: "8.5%",
        unsoakedCBR: "12.3%",
        optimumMoisture: "14.2%",
        maximumDryDensity: "1.85 g/cm³",
      },
      applications: [
        "Pavement design",
        "Subgrade evaluation",
        "Road construction",
        "Airport runway design",
      ],
    },
    proctor: {
      title: "Standard Proctor Test",
      description:
        "Determines the optimum moisture content and maximum dry density of soil for compaction.",
      procedure: [
        "Soil preparation and sieving",
        "Moisture content variation",
        "Compaction in three layers",
        "Density determination",
      ],
      sampleResults: {
        optimumMoisture: "16.8%",
        maximumDryDensity: "1.78 g/cm³",
        specificGravity: "2.68",
        compactionEnergy: "Standard",
      },
      applications: [
        "Earthwork compaction",
        "Foundation preparation",
        "Embankment construction",
        "Quality control",
      ],
    },
    atterberg: {
      title: "Atterberg Limits",
      description:
        "Determines the liquid limit, plastic limit, and plasticity index of fine-grained soils.",
      procedure: [
        "Sample preparation (<425μm)",
        "Liquid limit determination",
        "Plastic limit testing",
        "Plasticity index calculation",
      ],
      sampleResults: {
        liquidLimit: "42%",
        plasticLimit: "18%",
        plasticityIndex: "24%",
        soilClassification: "CI (Inorganic Clay)",
      },
      applications: [
        "Soil classification",
        "Foundation design",
        "Slope stability",
        "Excavation planning",
      ],
    },
    grainSize: {
      title: "Grain Size Analysis",
      description:
        "Determines the particle size distribution of soil samples using sieve and hydrometer analysis.",
      procedure: [
        "Sample preparation and washing",
        "Sieve analysis for coarse fraction",
        "Hydrometer analysis for fine fraction",
        "Gradation curve plotting",
      ],
      sampleResults: {
        gravel: "15%",
        sand: "45%",
        silt: "25%",
        clay: "15%",
        uniformityCoefficient: "8.5",
        coefficientOfCurvature: "1.2",
      },
      applications: [
        "Soil classification",
        "Filter design",
        "Permeability estimation",
        "Foundation analysis",
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Laboratory Testing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our state-of-the-art laboratory provides comprehensive soil testing
            services with accurate results and detailed analysis for your
            geotechnical projects.
          </p>
        </div>

        {/* Lab Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
              src="/modern-soil-testing-laboratory-equipment.jpg"
              alt="Laboratory Equipment"
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold">
                Modern Testing Equipment
              </h3>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
              src="/soil-sample-preparation-laboratory.jpg"
              alt="Sample Preparation"
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold">Sample Preparation</h3>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <img
              src="/geotechnical-testing-analysis-laboratory.jpg"
              alt="Testing Analysis"
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold">Precision Analysis</h3>
            </div>
          </div>
        </div>

        {/* Testing Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
              <TabsTrigger value="cbr">CBR Test</TabsTrigger>
              <TabsTrigger value="proctor">Proctor Test</TabsTrigger>
              <TabsTrigger value="atterberg">Atterberg Limits</TabsTrigger>
              <TabsTrigger value="grainSize">Grain Size</TabsTrigger>
            </TabsList>

            {Object.entries(testData).map(([key, test]) => (
              <TabsContent key={key} value={key} className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {test.title}
                  </h2>
                  <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    {test.description}
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Test Procedure */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-indigo-900 font-bold">1</span>
                        </div>
                        Test Procedure
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ol className="space-y-3">
                        {test.procedure.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="bg-indigo-900 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              {index + 1}
                            </span>
                            <span className="text-gray-700">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </CardContent>
                  </Card>

                  {/* Sample Results */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-green-900 font-bold">✓</span>
                        </div>
                        Sample Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(test.sampleResults).map(
                          ([parameter, value]) => (
                            <div
                              key={parameter}
                              className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                            >
                              <span className="font-medium text-gray-700 capitalize">
                                {parameter.replace(/([A-Z])/g, " $1").trim()}
                              </span>
                              <Badge
                                variant="secondary"
                                className="bg-indigo-100 text-indigo-900"
                              >
                                {value}
                              </Badge>
                            </div>
                          )
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Applications */}
                <Card>
                  <CardHeader>
                    <CardTitle>Applications & Uses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {test.applications.map((application, index) => (
                        <div
                          key={index}
                          className="bg-indigo-50 p-4 rounded-lg text-center"
                        >
                          <span className="text-indigo-900 font-medium">
                            {application}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Accreditation Section */}
        <div className="mt-16 bg-indigo-900 text-white rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Certified & Accredited Laboratory
          </h2>
          <p className="text-xl text-indigo-200 mb-6">
            Our laboratory is ISO 17025 accredited and follows international
            testing standards for accurate and reliable results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-white text-indigo-900 px-4 py-2 text-sm">
              ISO 17025 Certified
            </Badge>
            <Badge className="bg-white text-indigo-900 px-4 py-2 text-sm">
              ASTM Standards
            </Badge>
            <Badge className="bg-white text-indigo-900 px-4 py-2 text-sm">
              IS Code Compliant
            </Badge>
            <Badge className="bg-white text-indigo-900 px-4 py-2 text-sm">
              Quality Assured
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabTesting;
