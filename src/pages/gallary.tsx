import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Gallery: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Gallery Content */}
      <main className="flex-1 pt-20">
        <div className="container-custom py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Our Gallery
            </h1>
            <p className="text-xl text-gray-600">
              Showcase of our premium equipment and installations
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Gallery items will go here */}
            <div className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center">
              <span className="text-gray-500">Gallery Item</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
