import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from './PrimaryButton';

const Navbar = ({ onExplore, onOrder, onHome, onOpenModal, onOpenSidePanel }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between py-5">
          {/* Left: logo */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 focus:outline-none hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-black text-lg">🚗</span>
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent hidden sm:inline">
              AutoHub
            </span>
          </button>

          {/* Center: nav links - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/listing');
              }}
              className="text-gray-700 hover:text-blue-600 font-semibold transition-colors relative group"
            >
              Inventory
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </a>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate('/order');
              }}
              className="text-gray-700 hover:text-teal-600 font-semibold transition-colors relative group"
            >
              Order
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300" />
            </a>

            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                const contactSection = document.getElementById('footer');
                if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
              }} 
              className="text-gray-700 hover:text-blue-600 font-semibold transition-colors relative group"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
            </a>
          </div>

          {/* Right: CTA Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/listing')}
              className="hidden md:block px-5 py-2.5 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-all font-semibold"
            >
              Browse
            </button>
            <PrimaryButton label="Get Started" onClick={() => navigate('/')} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
