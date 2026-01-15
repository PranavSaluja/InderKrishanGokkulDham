"use client"
import React, { useState } from 'react';
import { Menu, X, Phone, MapPin, Mail, ChevronDown } from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Name */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <img 
                  src="/Shortlogo.png" 
                  alt="Inderkrishan Gokkul Dham Logo" 
                  className="w-32 h-32 sm:w-40 sm:h-40 object-contain"
                  width={100}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-xl font-bold text-amber-900">Inderkrishan</span>
                <span className="text-xs sm:text-lg text-amber-800">Gokkul Dham</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">Home</a>
              <a href="#about" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">About</a>
              <a href="#mission" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">Mission</a>
              <a href="#contact" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">Contact</a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-amber-900"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-3">
                <a href="#home" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">Home</a>
                <a href="#about" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">About</a>
                <a href="#mission" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">Mission</a>
                <a href="#contact" className="text-amber-900 hover:text-orange-600 transition-colors font-medium">Contact</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 sm:pt-32 pb-12 sm:pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-block mb-6 sm:mb-8 p-6 sm:p-8 bg-white rounded-2xl sm:rounded-3xl shadow-lg w-full max-w-2xl">
              <div className="w-50 h-50  bg-gradient-to-br   flex items-center justify-center mx-auto ">
              <img 
                  src="/logo.jpg" 
                  alt="Inderkrishan Gokkul Dham Logo" 
                  className="w-32 h-32 sm:w-40 sm:h-40 object-contain"
                  width={100}
                />
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-amber-900 mb-3 sm:mb-4 px-2">
                Inderkrishan Gokkul Dham
              </h1>
              <p className="text-base sm:text-xl text-amber-800 mb-2 px-2">गौ-अर्थव्यवस्था अनुसंधान केंद्र</p>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 px-2">Indigenous Cow Based Economy Research & Development Institute</p>
            </div>
            
            <p className="mt-8 sm:mt-12 text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
              Dedicated to preserving traditional wisdom and promoting sustainable living through indigenous cow-based economy and holistic development
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-amber-900 mb-8 sm:mb-16">Our Vision</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-gradient-to-br from-green-50 to-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl sm:text-3xl">🌱</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-900 mb-3 sm:mb-4">Sustainable Living</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Promoting eco-friendly practices rooted in ancient wisdom for a harmonious relationship with nature</p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl sm:text-3xl">🐄</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-900 mb-3 sm:mb-4">Cow-Based Economy</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Research and development of indigenous cow-based sustainable economic models for rural prosperity</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl sm:text-3xl">📚</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-900 mb-3 sm:mb-4">Traditional Knowledge</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">Preserving and sharing time-honored practices for holistic development and community well-being</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-12 sm:py-20 px-4 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-amber-900 mb-8 sm:mb-12">Our Mission</h2>
          <div className="bg-white p-6 sm:p-10 rounded-2xl sm:rounded-3xl shadow-lg">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
              At Inderkrishan Gokkul Dham, we are committed to reviving and promoting the indigenous cow-based economy as a foundation for sustainable development. Our research and development initiatives focus on creating self-reliant communities that honor traditional wisdom while embracing practical solutions for modern challenges.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              We believe in the holistic integration of agriculture, animal husbandry, environmental conservation, and spiritual well-being. Through education, research, and community engagement, we strive to demonstrate the viability and benefits of a cow-centric economic model that nurtures both people and planet.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-amber-900 mb-8 sm:mb-16">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-orange-600" size={20} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-amber-900 mb-2">Address</h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    Chaura Mundogarhi Road<br />
                    Opposite PHC Chaura<br />
                    Gharaunda, Haryana, India
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-green-600" size={20} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-amber-900 mb-2">Phone</h3>
                  <p className="text-sm sm:text-base text-gray-700">72065 00454</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-900 mb-3 sm:mb-4">Visit Us</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 sm:mb-6">
                We welcome visitors who share our vision of sustainable living and wish to learn more about our initiatives. Please contact us to schedule a visit or to learn more about our programs.
              </p>
              <a 
                href="tel:7206500454" 
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full transition-colors text-sm sm:text-base"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg sm:text-xl font-semibold mb-2">Inderkrishan Gokkul Dham</p>
          <p className="text-sm sm:text-base text-amber-200 mb-3 sm:mb-4">गौ-अर्थव्यवस्था अनुसंधान केंद्र</p>
          <p className="text-amber-300 text-xs sm:text-sm">
            © 2026 Inderkrishan Gokkul Dham. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}