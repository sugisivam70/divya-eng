import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 gradient-blue opacity-95">
          <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Decorative Dots */}
        <div className="absolute top-32 left-10 grid grid-cols-3 gap-2 opacity-30">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-white rounded-full"></div>
          ))}
        </div>

        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white space-y-6 fade-in-up">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                INDUSTRIAL
                <br />
                <span className="text-6xl md:text-8xl">FABRICATION</span>
                <br />
                <span className="text-5xl md:text-7xl">SOLUTIONS</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-xl">
                Expert design and fabrication of critical engineered equipment
                for water treatment, oil & gas, food processing, and industrial
                applications
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/products"
                  className="bg-white text-primary hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-2"
                >
                  View Products
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/contact"
                  className="btn-secondary bg-white/10 border-white text-white hover:bg-white/10"
                >
                  Get a Quote
                </Link>
              </div>
            </div>

            {/* Right Content - Image Circle */}
            <div className="relative scale-in">
              <div className="relative w-full max-w-md mx-auto">
                {/* Decorative Circle */}
                <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl"></div>

                {/* Main Circle with Image */}
                <div className="relative aspect-square rounded-full overflow-hidden border-8 border-white/30 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <img
                    src="/commercial-kitchen.jpg"
                    alt="Commercial Kitchen Equipment"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Decorative Circles */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-light rounded-full opacity-50"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-dark rounded-full opacity-30"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-white" size={32} />
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Quick Overview Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Welcome to{" "}
              <span className="text-primary">DIVYA ENGINEERINGS</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Your trusted partner for industrial fabrication and engineered
              equipment solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 fade-in-up">
              <div className="text-5xl mb-4">⚙️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Expert Fabrication
              </h3>
              <p className="text-gray-600">
                Custom-designed and manufactured equipment for critical
                industrial applications
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 fade-in-up">
              <div className="text-5xl mb-4">🏭</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Quality Materials
              </h3>
              <p className="text-gray-600">
                SS304, SS316, IS2062 and other premium grades for durability and
                reliability
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 fade-in-up">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Complete Support
              </h3>
              <p className="text-gray-600">
                Design, manufacturing, erection, and commissioning services for
                all projects
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="btn-primary inline-flex items-center gap-2"
            >
              Explore Our Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose BPL Section */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Why Choose{" "}
              <span className="text-primary">DIVYA ENGINEERINGS</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Industry-leading heavy fabrication and engineered equipment
              manufacturer with a commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 slide-in-left">
              <h3 className="text-3xl font-bold text-gray-900">
                Comprehensive Fabrication Solutions
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                From pressure vessels and heat exchangers to industrial trolleys
                and custom equipment, we manufacture a complete range of
                engineered products. Our solutions are designed to handle the
                demanding requirements of critical industrial operations.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Whether you're in water treatment, oil & gas, food processing,
                or any manufacturing industry, DIVYA ENGINEERINGS provides
                end-to-end solutions tailored to your specific needs.
              </p>
              <ul className="space-y-3">
                {[
                  "Pressure Vessels & Heat Exchangers",
                  "Reactors & Storage Equipment",
                  "Industrial Trolleys & Racks",
                  "Custom Fabrication Services",
                  "Design & Engineering Consultation",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4 slide-in-right">
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="text-4xl mb-3">🏭</div>
                <h4 className="font-bold text-gray-900 mb-2">
                  Advanced Fabrication
                </h4>
                <p className="text-sm text-gray-600">
                  TIG welding, plasma cutting, and precision manufacturing
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="text-4xl mb-3">🛡️</div>
                <h4 className="font-bold text-gray-900 mb-2">
                  Premium Materials
                </h4>
                <p className="text-sm text-gray-600">
                  SS304, SS316, IS2062 for durability and performance
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="text-4xl mb-3">✅</div>
                <h4 className="font-bold text-gray-900 mb-2">
                  Quality Assured
                </h4>
                <p className="text-sm text-gray-600">
                  All products meet international standards and specifications
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                <div className="text-4xl mb-3">🎯</div>
                <h4 className="font-bold text-gray-900 mb-2">
                  Custom Solutions
                </h4>
                <p className="text-sm text-gray-600">
                  Tailored designs to meet your industry requirements
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative slide-in-left">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/comercial-kitchen-2.jpg"
                  alt="Manufacturing Process"
                  className="w-full h-full object-cover object-bottom"
                />
              </div>
              absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl
              shadow-xl
              <div className="">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm">Years in Business</div>
              </div>
            </div>

            <div className="space-y-6 slide-in-right">
              <h2 className="text-4xl font-bold text-gray-900">
                Manufacturing <span className="text-primary">Excellence</span>
              </h2>
              <div className="h-1 w-24 bg-primary rounded"></div>
              <p className="text-lg text-gray-700 leading-relaxed">
                At DIVYA ENGINEERINGS, we take pride in our state-of-the-art
                manufacturing facility located in Peenya, Bengaluru - India's
                industrial hub. Our production process combines advanced
                fabrication techniques with modern technology to deliver
                superior quality products.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Every piece of equipment undergoes rigorous quality checks at
                multiple stages of production. Our skilled technicians ensure
                that each product meets our exacting standards before it reaches
                your facility.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-gray-600">Quality Tested</div>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-gray-600">
                    Projects Completed
                  </div>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-gray-600">Customer Support</div>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-2xl font-bold text-primary">ISO</div>
                  <div className="text-sm text-gray-600">Certified Quality</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-20 gradient-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Featured <span className="text-primary">Products</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.17 PM.jpeg",
                name: "Pressure Vessel",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.18 PM (1).jpeg",
                name: "Heat Exchanger",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.18 PM (2).jpeg",
                name: "Storage Tank",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.18 PM.jpeg",
                name: "Reactor Vessel",
              },
            ].map((product, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-gray-900">
                    {product.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Work & Projects Section */}
      <section className="py-20 gradient-warm">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">
              Our <span className="text-primary">Work & Projects</span>
            </h2>
            <div className="h-1 w-24 bg-primary rounded mx-auto mb-6"></div>
            <p className="section-subtitle">
              Real-world installations and fabrication projects showcasing our
              expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.19 PM.jpeg",
                title: "Industrial Installation",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.20 PM.jpeg",
                title: "Vessel Assembly",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.21 PM.jpeg",
                title: "Equipment Fabrication",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.23 PM (3).jpeg",
                title: "Quality Testing",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.23 PM.jpeg",
                title: "Precision Engineering",
              },
              {
                img: "/divya-engfile/home/WhatsApp Image 2026-07-08 at 12.07.24 PM.jpeg",
                title: "Custom Solutions",
              },
            ].map((work, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={work.img}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <h3 className="text-white font-semibold text-lg">
                    {work.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Our expert team is ready to design and fabricate custom solutions
              tailored to your industrial needs. Contact us today to discuss
              your requirements.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Request a Quote
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Infrastructure & Facilities Section */}
      <section className="py-20 gradient-blue text-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our{" "}
              <span className="text-white">Infrastructure & Facilities</span>
            </h2>
            <div className="h-1 w-24 bg-white rounded mx-auto mb-6"></div>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              State-of-the-art manufacturing facility with cutting-edge
              equipment and skilled workforce
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.20 PM (2).jpeg"
                  alt="Manufacturing Facility"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">
                  Main Manufacturing Floor
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.20 PM (3).jpeg"
                  alt="Welding Equipment"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">
                  Advanced Welding Station
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.22 PM (2).jpeg"
                  alt="Quality Testing"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">Quality Testing Lab</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.23 PM (2).jpeg"
                  alt="Precision Machinery"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">Precision Machinery</p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="aspect-video overflow-hidden">
                <img
                  src="/divya-engfile/infrastructure/WhatsApp Image 2026-07-08 at 12.07.26 PM (2).jpeg"
                  alt="Heavy Equipment"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold">
                  Heavy Lifting Equipment
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/15 transition-colors">
              <div className="text-4xl mb-3">🏗️</div>
              <h3 className="text-xl font-bold mb-2">TIG Welding Machines</h3>
              <p className="text-white/80 text-sm">
                Advanced TIG welding equipment for precise and high-quality
                joints on stainless steel and specialized alloys
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/15 transition-colors">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-bold mb-2">Plasma Cutting</h3>
              <p className="text-white/80 text-sm">
                High-precision plasma cutting systems for clean and accurate
                cutting of various materials and thicknesses
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/15 transition-colors">
              <div className="text-4xl mb-3">🔧</div>
              <h3 className="text-xl font-bold mb-2">Rolling Machines</h3>
              <p className="text-white/80 text-sm">
                Industrial-grade rolling and bending equipment for forming and
                shaping large diameter vessels and pipes
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
