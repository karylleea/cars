import React, { useMemo } from "react";
import PrimaryButton from "./PrimaryButton";
import sampleCars from "../data/cars";

const HeroSection = ({ onOrder }) => {
  const featuredCars = useMemo(() => sampleCars.slice(0, 3), []);

  return (
    <section className="w-full py-16 md:py-28 relative overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black leading-tight text-gray-900 mb-4">
            Featured Cars
            <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Premium Selection
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked luxury and performance vehicles to match your lifestyle
          </p>
        </div>

        {/* Featured Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {featuredCars.map((car) => (
            <div key={car.id} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
              {/* Car Image */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={car.img}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                  {car.category}
                </div>
              </div>

              {/* Car Info */}
              <div className="p-6">
                <h3 className="text-xl font-black text-gray-900 mb-2">{car.name}</h3>
                <p className="text-sm text-gray-600 mb-4">Stock: {car.qty} available</p>
                
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    {car.price}
                  </span>
                </div>

                <PrimaryButton 
                  label="Reserve Now" 
                  onClick={() => {
                    window.history.pushState({}, '', `/order?carId=${car.id}`);
                    window.dispatchEvent(new PopStateEvent('popstate'));
                  }}
                  className="w-full"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-8 md:p-12 border-2 border-blue-200">
          <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Browse Our Complete Fleet
          </h3>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            View all premium vehicles and find the perfect match for your needs
          </p>
          <PrimaryButton 
            label="View All Vehicles" 
            onClick={() => {
              window.history.pushState({}, '', '/listing');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
