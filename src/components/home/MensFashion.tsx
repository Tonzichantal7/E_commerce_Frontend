import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import ProductCard from "../ProductCard";

const MensFashion = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const categories = [
    "Wallets",
    "T-Shirts",
    "Shirts",
    "Jeans",
    "Jackets & Coats",
  ];

  const products = [
    {
      id: 1,
      name: "Men Hooded Navy Blue T-Shirt",
      price: "70.00",
      originalPrice: "95.00",
      discount: 19,
      isFeatured: true,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    },
    {
      id: 2,
      name: "Men Navy & Red Check Shirt",
      price: "99.00",
      originalPrice: "124.00",
      discount: 20,
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
    },
    {
      id: 3,
      name: "Light Blue Solid Low Rise Jeans",
      price: "89.00",
      originalPrice: "96.00",
      discount: 7,
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
    },
    {
      id: 4,
      name: "Men Blue Skinny Fit Stretch Jeans",
      price: "120.00",
      isFeatured: true,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
    },
    {
      id: 5,
      name: "Men Khaki Solid Bomber Jacket",
      price: "124.00",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    },
    {
      id: 6,
      name: "Men Navy Blue & Grey Checked Shirt",
      price: "105.00",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
    },
  ];

  const bannerImage = "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&h=700&fit=crop";

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 2);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 2) % 2);
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Men' Fashion</h3>
              <ul className="space-y-3">
                {categories.map((category, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition-colors block py-1"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Badge */}
            <div className="mt-6 relative">
              <div className="bg-green-500 rounded-full w-32 h-32 flex items-center justify-center shadow-lg">
                <div className="text-center text-white">
                  <div className="text-sm">$</div>
                  <div className="text-5xl font-bold">39</div>
                </div>
                <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-400 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Banner */}
              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[400px] rounded-lg overflow-hidden group">
                  <img
                    src={bannerImage}
                    alt="Men's Accessories Sale"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h2 className="text-4xl font-bold mb-2">MEN'S ACCESSORIES</h2>
                    <p className="text-3xl font-bold">
                      SALE <span className="text-yellow-400">30% OFF</span>
                    </p>
                  </div>

                  {/* Carousel Indicators */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    <button
                      onClick={() => setCurrentSlide(0)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentSlide === 0 ? "bg-white w-8" : "bg-white/50"
                      }`}
                    ></button>
                    <button
                      onClick={() => setCurrentSlide(1)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentSlide === 1 ? "bg-blue-500 w-8" : "bg-white/50"
                      }`}
                    ></button>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className="lg:col-span-7 relative">
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-600" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-gray-600" />
                </button>

                {/* Products */}
                <div className="overflow-hidden">
                  <div
                    className="grid grid-cols-2 md:grid-cols-3 gap-4 transition-transform duration-300"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {products.map((product) => (
                      <div key={product.id}>
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MensFashion;
