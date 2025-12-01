import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/HeroSection";
import FeaturesSection from "../../components/FeaturesSection";
import CTASection from "../../components/CTASection";
import Footer from "../../components/Footer";
import Modal from "../../components/Modal";
import SidePanel from "../../components/SidePanel";

const LandingPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  const handleExplore = (index) => {
    if (typeof index === "number") {
      if (index === 0) {
        window.history.pushState({}, '', '/listing');
        window.dispatchEvent(new PopStateEvent('popstate'));
        return;
      }
    }
    const el = document.getElementById("features");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleOrder = () => {
    window.history.pushState({}, '', '/order');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-teal-50 min-h-screen w-full overflow-x-hidden">
      <Navbar 
        onExplore={handleExplore} 
        onOrder={handleOrder}
        onOpenModal={() => setIsModalOpen(true)}
        onOpenSidePanel={() => setIsSidePanelOpen(true)}
      />
      
      <div className="max-w-7xl mx-auto px-4">
        <HeroSection onOrder={handleOrder} />
        <FeaturesSection onExplore={handleExplore} onOrder={handleOrder} />
        <CTASection onExplore={handleExplore} />
      </div>
      
      <Footer onExplore={handleExplore} onOrder={handleOrder} />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Welcome to AutoHub"
      >
        <p>Discover premium luxury and performance vehicles with exclusive deals.</p>
        <p className="mt-4">Browse our curated collection of the finest automobiles.</p>
      </Modal>

      <SidePanel 
        isOpen={isSidePanelOpen} 
        onClose={() => setIsSidePanelOpen(false)}
        title="Quick Menu"
      >
        <p>Navigate through our vehicle collections effortlessly.</p>
        <p className="mt-4">Find your perfect car with our advanced filtering options.</p>
      </SidePanel>
    </div>
  );
};

export default LandingPage;
