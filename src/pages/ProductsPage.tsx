import React from "react";

const products = [
  {
    name: "Product 1",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.22 PM.jpeg",
  },
  {
    name: "Product 2",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.24 PM (2).jpeg",
  },
  {
    name: "Product 3",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.25 PM (3).jpeg",
  },
  {
    name: "Product 4",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.29 PM (3).jpeg",
  },
  {
    name: "Product 5",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.31 PM (2).jpeg",
  },
  {
    name: "Product 6",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.34 PM (2).jpeg",
  },
  {
    name: "Product 7",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.30 PM.jpeg",
  },
  {
    name: "Product 8",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.32 PM (2).jpeg",
  },
  {
    name: "Product 9",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.33 PM (3).jpeg",
  },
  {
    name: "Product 10",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.27 PM.jpeg",
  },
  {
    name: "Product 11",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.28 PM (2).jpeg",
  },
  {
    name: "Product 12",
    img: "/divya-engfile/WhatsApp Image 2026-07-08 at 12.07.25 PM.jpeg",
  },
];

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-10">
      <section className="py-16 md:py-24 gradient-blue text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6">
            Our Products
          </h1>
          <p className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto">
            We provide a wide range of commercial kitchen equipment and
            solutions.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
