import React from "react";
import FeatureCard from "./FeatureCard";
import { LightningBolt, Smartphone, ShieldCheck } from './icons.jsx';

const FeaturesSection = ({ onExplore, onOrder }) => {
  return (
    <section id="features" className="w-full py-24 relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-15"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h3 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Why We Stand Out
            <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              In The Industry
            </span>
          </h3>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Experience excellence through our commitment to quality, service, and customer satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<LightningBolt />}
            title="Premium Selection"
            description="Handpicked collection of the world's finest vehicles. From timeless classics to next-generation innovation."
            onClick={() => onExplore && onExplore(0)}
          />

          <FeatureCard
            icon={<Smartphone />}
            title="Seamless Experience"
            description="Streamlined reservation process with flexible payment options and white-glove service."
            onClick={() => onOrder && onOrder()}
          />

          <FeatureCard
            icon={<ShieldCheck />}
            title="Full Assurance"
            description="Every vehicle undergoes rigorous testing with complete warranty coverage and premium support."
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
