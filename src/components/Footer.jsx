import React, { useState } from "react";

const Footer = ({ onExplore, onOrder }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitStatus('Message sent successfully! We will contact you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitStatus(''), 5000);
    } else {
      setSubmitStatus('Please fill in all required fields.');
    }
  };
  return (
    <footer id="footer" className="w-full bg-gradient-to-b from-gray-900 to-black text-gray-300">
      {/* Mobile Navigation - Only visible on mobile/tablet */}
      <div className="lg:hidden border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <nav className="flex justify-around items-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (onExplore) onExplore(0);
                else { window.history.pushState({}, '', '/listing'); window.dispatchEvent(new PopStateEvent('popstate')); }
              }}
              className="flex flex-col items-center space-y-1 text-gray-400 hover:text-blue-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-xs font-medium">Shop</span>
            </a>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (onOrder) onOrder();
                else { window.history.pushState({}, '', '/order'); window.dispatchEvent(new PopStateEvent('popstate')); }
              }}
              className="flex flex-col items-center space-y-1 text-gray-400 hover:text-purple-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="text-xs font-medium">Orders</span>
            </a>

            <a
              href="#contact"
              className="flex flex-col items-center space-y-1 text-gray-400 hover:text-orange-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-xs font-medium">Support</span>
            </a>
          </nav>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="bg-gray-800 py-12 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Email</h4>
                  <p className="text-gray-300">support@autohub.com</p>
                  <p className="text-gray-400 text-sm">We respond within 24 hours</p>
                </div>
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Phone</h4>
                  <p className="text-gray-300">+1 (555) 123-4567</p>
                  <p className="text-gray-400 text-sm">Mon-Fri: 9AM - 6PM EST</p>
                </div>
                <div>
                  <h4 className="text-blue-400 font-semibold mb-2">Address</h4>
                  <p className="text-gray-300">123 Auto Street</p>
                  <p className="text-gray-300">New York, NY 10001</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your inquiry..."
                    rows="4"
                    className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:outline-none transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                >
                  Send Message
                </button>
                {submitStatus && (
                  <p className={`text-sm text-center ${submitStatus.includes('successfully') ? 'text-green-400' : 'text-red-400'}`}>
                    {submitStatus}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">AutoHub</h4>
              <p className="text-sm text-gray-400">Premium technology products for everyone.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition">Shop</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Orders</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <p className="text-sm text-gray-400">support@autohub.example</p>
              <p className="text-sm text-gray-400">+1 (555) 123-4567</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            <p>© 2025 AutoHub. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
