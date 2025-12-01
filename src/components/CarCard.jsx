import React from 'react';

export default function CarCard({ image, name, quantity, price, category, onClick }) {
  const fallback = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';

  return (
    <div
      className="group relative h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2 border border-gray-100"
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        <img
          src={image || fallback}
          alt={name}
          onError={(e) => { e.currentTarget.src = fallback; }}
          loading="lazy"
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category Badge */}
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold rounded-full">
            {category}
          </span>
        </div>

        {/* Stock indicator */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
            quantity > 0 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            {quantity > 0 ? `${quantity} In Stock` : 'Out of Stock'}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col h-full">
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
            {name}
          </h3>
        </div>

        {/* Footer with price and action */}
        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Starting at</p>
            <p className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {price}
            </p>
          </div>
          <button className="p-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all group/btn">
            <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
