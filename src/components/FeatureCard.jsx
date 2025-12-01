import React from 'react';

export default function FeatureCard({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative bg-white border border-gray-200 p-8 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer text-left w-full overflow-hidden"
      aria-label={title}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-teal-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-teal-500/5 group-hover:to-blue-500/5 transition-all duration-300"></div>

      <div className="relative z-10">
        <div className="text-5xl mb-4 bg-gradient-to-r from-blue-600 to-teal-600 group-hover:to-blue-500 transition-all duration-300" aria-hidden>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-teal-600 group-hover:bg-clip-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-all duration-300">
          {description}
        </p>
      </div>
    </button>
  );
}
