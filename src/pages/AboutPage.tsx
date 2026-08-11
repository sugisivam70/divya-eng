import React from "react";
import { Target, Eye } from "lucide-react";

const AboutPage: React.FC = () => {
  const missions = [
    {
      title: "Mission 1",
      description:
        '"To deliver high-quality, reliable, and innovative engineered equipment solutions that empower industrial clients to operate efficiently, safely, and sustainably. We are committed to excellence in design, manufacturing, and service, ensuring customer satisfaction and long-term value in every product we fabricate."',
    },
    {
      title: "Mission 2",
      description:
        '"To be a trusted partner for industrial manufacturers by providing superior-quality fabricated equipment that enhances productivity, ensures operational reliability, and supports the evolving needs of multiple industries. Through innovation, customization, and exceptional service, we aim to build lasting relationships with our clients."',
    },
  ];

  const visions = [
    {
      title: "Vision 01",
      description:
        '"To be a leading provider of world-class engineered fabrication solutions, setting benchmarks in quality, innovation, and customer satisfaction, while contributing to the growth of industrial manufacturing across India."',
    },
    {
      title: "Vision 02",
      description:
        '"To transform industrial manufacturing spaces with smart, efficient, and reliable equipment by consistently delivering cutting-edge fabrication and exceptional service, becoming the preferred choice for industrial professionals across multiple sectors."',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 gradient-blue text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
            <p className="text-xl md:text-2xl text-white/90">
              Leading provider of heavy fabrication and engineered equipment
              solutions for industrial applications
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative slide-in-left">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src="/comercial-kitchen-3.jpg"
                  alt="BPL Equipment"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative Dots */}
              <div className="absolute top-10 right-10 grid grid-cols-3 gap-2 opacity-40">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-primary rounded-full"
                  ></div>
                ))}
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-6 slide-in-right">
              <h2 className="text-5xl font-bold text-gray-900">
                ABOUT <span className="text-primary">COMPANY</span>
              </h2>
              <div className="h-1 w-24 bg-primary rounded"></div>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>DIVYA ENGINEERINGS</strong> is a leading heavy
                fabrication company specializing in the design and manufacture
                of critical engineered products for water treatment plants, oil
                and gas industries, resin plants, edible oil industries,
                bio-diesel plants, and other manufacturing sectors.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                DIVYA ENGINEERINGS specializes in designing, manufacturing, and
                supplying a comprehensive range of durable, reliable, and
                custom-engineered solutions including pressure vessels, heat
                exchangers, reactors, storage vessels, and heavy structures for
                professional industrial use.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-primary mb-2">
                    2021+
                  </div>
                  <p className="text-gray-600 font-medium">Est. Year</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <div className="text-4xl font-bold text-primary mb-2">
                    500+
                  </div>
                  <p className="text-gray-600 font-medium">Satisfied Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Our <span className="text-primary">Expertise</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Specialized experience in heavy fabrication and engineered
              equipment manufacturing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🏭</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Fabrication Expertise
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our modern fabrication shop in Peenya is equipped with TIG
                welding machines, plasma cutting, rolling machines, and grinding
                equipment. We maintain strict quality control at every stage of
                production.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🔬</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Material Excellence
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We work with premium-grade materials including SS304, SS316,
                SS321, IS2062 and other specialized alloys. Every material is
                tested and certified to meet international standards for
                reliability and durability.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Custom Design & Engineering
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We specialize in custom-designed equipment tailored to your
                specific requirements. Our engineering team provides complete
                design, fabrication, erection, and commissioning services.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">
                  Industry Applications
                </h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  We serve multiple industries with specialized equipment
                  solutions. From water treatment plants to oil & gas, food
                  processing to chemical industries, our expertise spans various
                  critical sectors requiring precision engineering and reliable
                  fabrication.
                </p>
                <ul className="space-y-3">
                  {[
                    "Water Treatment Plants",
                    "Oil & Gas Industries",
                    "Food Processing",
                    "Resin & Chemical Plants",
                    "Bio-Diesel Plants",
                    "Manufacturing Industries",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">1000+</div>
                  <div className="text-sm text-white/80">
                    Equipment Installed
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm text-white/80">
                    Customer Satisfaction
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-sm text-white/80">Product Variants</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                  <div className="text-4xl font-bold mb-2">15+</div>
                  <div className="text-sm text-white/80">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold text-gray-900 mb-4">MISSION</h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {missions.map((mission, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="text-white" size={32} />
                    <h3 className="text-2xl font-bold text-white">
                      {mission.title}
                    </h3>
                  </div>
                  <p className="text-white/90 leading-relaxed text-justify">
                    {mission.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold text-gray-900 mb-4">VISION</h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {visions.map((vision, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Eye className="text-primary" size={32} />
                    <h3 className="text-2xl font-bold text-primary">
                      {vision.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-justify">
                    {vision.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Our <span className="text-primary">Values</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: "💎",
                title: "Quality",
                desc: "Excellence in every product",
              },
              {
                icon: "🤝",
                title: "Trust",
                desc: "Building lasting relationships",
              },
              {
                icon: "💡",
                title: "Innovation",
                desc: "Cutting-edge solutions",
              },
              {
                icon: "🌱",
                title: "Sustainability",
                desc: "Eco-friendly practices",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-xl hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Infrastructure Section */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Our{" "}
              <span className="text-primary">Infrastructure & Facilities</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              World-class manufacturing facility equipped with state-of-the-art
              technology and modern equipment
            </p>
          </div>

          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">
                  Manufacturing Excellence Through Modern Facilities
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  DIVYA ENGINEERINGS operates a modern, fully-equipped
                  fabrication facility in Peenya, Bengaluru. Our
                  state-of-the-art manufacturing center is designed to handle
                  complex fabrication projects with precision and consistency.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Our facility is equipped with advanced machinery including TIG
                  welding systems, plasma cutting equipment, industrial rolling
                  machines, and comprehensive quality testing laboratories. This
                  ensures every product meets international standards and
                  customer specifications.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="text-3xl font-bold text-primary mb-1">
                      20,000+
                    </div>
                    <p className="text-sm text-gray-600">Sq.Ft. Facility</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="text-3xl font-bold text-primary mb-1">
                      50+
                    </div>
                    <p className="text-sm text-gray-600">Skilled Engineers</p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.20 PM (2).jpeg"
                    alt="Manufacturing Facility Overview"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Infrastructure Gallery */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.20 PM (3).jpeg"
                    alt="Welding Department"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-semibold">
                    Advanced Welding Department
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.22 PM (2).jpeg"
                    alt="Quality Testing Lab"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-semibold">
                    Quality Testing Laboratory
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.23 PM (2).jpeg"
                    alt="Precision Equipment"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-semibold">
                    Precision Manufacturing Equipment
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.26 PM (2).jpeg"
                    alt="Heavy Lifting Equipment"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-semibold">
                    Heavy Lifting & Material Handling
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Equipment Highlights */}
          <div className="bg-gradient-to-br from-primary/10 to-primary-dark/10 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Key Facility Capabilities
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">🔥</div>
                <h4 className="font-bold text-gray-900 mb-2">TIG Welding</h4>
                <p className="text-sm text-gray-600">
                  Advanced TIG welding for precision work on stainless steel and
                  specialized alloys
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">⚡</div>
                <h4 className="font-bold text-gray-900 mb-2">Plasma Cutting</h4>
                <p className="text-sm text-gray-600">
                  High-precision plasma cutting for clean and accurate material
                  processing
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">🔧</div>
                <h4 className="font-bold text-gray-900 mb-2">
                  Rolling Machines
                </h4>
                <p className="text-sm text-gray-600">
                  Industrial rolling equipment for forming and shaping large
                  diameter vessels
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">✅</div>
                <h4 className="font-bold text-gray-900 mb-2">
                  Quality Testing
                </h4>
                <p className="text-sm text-gray-600">
                  Comprehensive testing labs ensuring all products meet
                  international standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
