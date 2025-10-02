'use client'

import React, { useState } from 'react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white">
      
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
      {/* Logo */}
      <div className="flex-shrink-0 flex items-center">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">ST</span>
        </div>
        <span className="ml-3 text-2xl font-bold text-gray-900">The Savory Table</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex md:items-center md:space-x-8">
        <a href="#services" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
          Services
        </a>
        <a href="#portfolio" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
          Portfolio
        </a>
        <a href="#case-studies" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
          Case Studies
        </a>
        <a href="#insights" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
          Insights
        </a>
        <a href="#about" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
          About
        </a>
        <a href="#contact" className="bg-amber-600 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition-colors font-medium">
          Get Started
        </a>
      </div>

      {/* Mobile Hamburger Button */}
      <div className="md:hidden">
        <button
          className="text-gray-700 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600 rounded-lg p-2"
          onClick={() => document.getElementById('mobile-menu').classList.toggle('hidden')}
        >
          <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>

  {/* Mobile Menu */}
  <div id="mobile-menu" className="hidden md:hidden bg-white border-t border-gray-200">
    <div className="px-4 pt-2 pb-4 space-y-2">
      <a href="#services" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors font-medium">
        Services
      </a>
      <a href="#portfolio" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors font-medium">
        Portfolio
      </a>
      <a href="#case-studies" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors font-medium">
        Case Studies
      </a>
      <a href="#insights" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors font-medium">
        Insights
      </a>
      <a href="#about" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors font-medium">
        About
      </a>
      <a href="#contact" className="block px-3 py-2 mt-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium text-center">
        Get Started
      </a>
    </div>
  </div>
</nav>
      
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 overflow-hidden">
  {/* Decorative Background Elements */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
    <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
  </div>

  {/* Subtle Pattern Overlay */}
  <div className="absolute inset-0 opacity-5" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-32 lg:pb-24">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      
      {/* Left Content */}
      <div className="text-center lg:text-left space-y-8 z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-orange-100">
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-medium text-orange-900">Farm-to-Table Excellence Since 2018</span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="block text-gray-900">Where Every</span>
            <span className="block bg-gradient-to-r from-orange-600 via-rose-600 to-amber-600 bg-clip-text text-transparent">Meal Tells</span>
            <span className="block text-gray-900">A Story</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Experience culinary artistry at <span className="font-semibold text-orange-700">The Savory Table</span>, where seasonal ingredients meet innovative techniques. Join us for an unforgettable dining journey that celebrates local flavors and timeless traditions.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-orange-600 to-rose-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Reserve Your Table
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button className="px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-900 font-semibold rounded-full shadow-lg hover:shadow-xl border-2 border-orange-200 hover:border-orange-400 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            View Menu
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-rose-400 border-2 border-white shadow-md"></div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 text-amber-500 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-gray-600 font-medium">2,500+ Happy Diners</p>
          </div>
        </div>
      </div>

      {/* Right Visual */}
      <div className="relative lg:h-[600px] z-10">
        {/* Main Image Card */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
          <div className="aspect-[4/5] bg-gradient-to-br from-orange-300 via-rose-300 to-amber-300">
            {/* Placeholder for actual image */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400/20 to-rose-400/20 backdrop-blur-sm">
              <svg className="w-32 h-32 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          
          {/* Floating Info Card */}
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Today's Special</p>
                <p className="text-xl font-bold text-gray-900">Herb-Crusted Salmon</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-orange-600">$38</p>
                <p className="text-xs text-gray-500">Limited Time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Accent Cards */}
        <div className="hidden lg:block absolute -top-8 -right-8 bg-white rounded-2xl p-4 shadow-xl border border-orange-100 animate-bounce">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-600">100% Organic</p>
              <p className="font-bold text-gray-900">Ingredients</p>
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute -bottom-6 -left-6 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-4 shadow-xl text-white">
          <p className="text-3xl font-bold">4.9★</p>
          <p className="text-sm opacity-90">Michelin Rated</p>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom Wave Decoration */}
  <div className="absolute bottom-0 left-0 right-0">
    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.5"/>
    </svg>
  </div>
</section>
      
      {/* Services Section */}
      <section className="bg-gradient-to-b from-white to-amber-50 py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        The Savory Table Services
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Elevating your brand through exceptional culinary experiences and strategic food marketing solutions
      </p>
    </div>

    {/* Service Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
      {/* Card 1 */}
      <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-8 border-t-4 border-amber-600">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Seasonal Menu Marketing</h3>
        <p className="text-gray-600 mb-4">
          The Savory Table showcases locally-sourced, seasonal ingredients through compelling brand storytelling and visual content that drives customer engagement.
        </p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-amber-600 mr-2">✓</span>
            <span>Farm-to-table brand positioning</span>
          </li>
          <li className="flex items-start">
            <span className="text-amber-600 mr-2">✓</span>
            <span>Seasonal campaign strategies</span>
          </li>
        </ul>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-8 border-t-4 border-emerald-600">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Digital Experience Optimization</h3>
        <p className="text-gray-600 mb-4">
          The Savory Table delivers seamless online ordering, delivery tracking, and real-time reservation systems with conversion-focused UX design.
        </p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-emerald-600 mr-2">✓</span>
            <span>Mobile-first ordering platform</span>
          </li>
          <li className="flex items-start">
            <span className="text-emerald-600 mr-2">✓</span>
            <span>Real-time availability marketing</span>
          </li>
        </ul>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-8 border-t-4 border-purple-600">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Corporate Event Marketing</h3>
        <p className="text-gray-600 mb-4">
          The Savory Table specializes in private dining and catering experiences that create memorable brand moments for corporate clients and special events.
        </p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-purple-600 mr-2">✓</span>
            <span>B2B partnership programs</span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-600 mr-2">✓</span>
            <span>Event branding & promotion</span>
          </li>
        </ul>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-8 border-t-4 border-rose-600">
        <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Award-Winning Brand Authority</h3>
        <p className="text-gray-600 mb-4">
          The Savory Table leverages culinary excellence and dietary inclusivity to build trust, authority, and market differentiation in competitive landscapes.
        </p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-rose-600 mr-2">✓</span>
            <span>Chef-driven content marketing</span>
          </li>
          <li className="flex items-start">
            <span className="text-rose-600 mr-2">✓</span>
            <span>Inclusive menu positioning</span>
          </li>
        </ul>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="text-center bg-gray-900 rounded-2xl p-12 shadow-xl">
      <h3 className="text-3xl font-bold text-white mb-4">
        Ready to Transform Your Culinary Brand?
      </h3>
      <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
        The Savory Table combines gastronomic excellence with strategic marketing to create unforgettable dining experiences that drive business growth.
      </p>
      <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
        Schedule a Consultation
      </button>
    </div>
  </div>
</section>
      
      {/* Testimonials Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        What Our Clients Say
      </h2>
      <p className="text-xl text-gray-600">
        Trusted by marketing professionals nationwide
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Testimonial 1 */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center mb-6">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
            alt="Sarah Mitchell"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Sarah Mitchell</h3>
            <p className="text-gray-600 text-sm">CMO, BrandVision Agency</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed">
          "The Savory Table transformed our client events completely. Their catering elevated our brand presentations and gave us that premium edge we needed. Our clients are always impressed!"
        </p>
      </div>

      {/* Testimonial 2 */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center mb-6">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
            alt="Marcus Chen"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Marcus Chen</h3>
            <p className="text-gray-600 text-sm">Director of Marketing, TechFlow Solutions</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed">
          "We've used The Savory Table for three major product launches now. Their attention to detail and ability to match our brand aesthetic is unmatched. They're part of our marketing strategy!"
        </p>
      </div>

      {/* Testimonial 3 */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center mb-6">
          <img
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
            alt="Jennifer Rodriguez"
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Jennifer Rodriguez</h3>
            <p className="text-gray-600 text-sm">VP of Events, Momentum Marketing Group</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-700 leading-relaxed">
          "The Savory Table understands that food is part of the experience. Their service at our annual marketing summit was flawless. They helped us create memorable moments that attendees still talk about."
        </p>
      </div>
    </div>
  </div>
</section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Company Info */}
      <div className="col-span-1 md:col-span-2">
        <h3 className="text-2xl font-bold text-white mb-4">The Savory Table</h3>
        <p className="text-gray-400 mb-4">
          Crafting compelling culinary stories and marketing strategies that bring food brands to life.
        </p>
        <div className="space-y-2">
          <p className="flex items-center">
            <span className="mr-2">📧</span>
            <a href="mailto:hello@thesavorytable.com" className="hover:text-white transition-colors">
              hello@thesavorytable.com
            </a>
          </p>
          <p className="flex items-center">
            <span className="mr-2">📞</span>
            <a href="tel:+15551234567" className="hover:text-white transition-colors">
              (555) 123-4567
            </a>
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-white font-semibold mb-4">Services</h4>
        <ul className="space-y-2">
          <li><a href="#" className="hover:text-white transition-colors">Brand Strategy</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Content Marketing</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Social Media</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Food Photography</a></li>
        </ul>
      </div>

      {/* Social Media */}
      <div>
        <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
        <div className="flex space-x-4">
          <a href="https://facebook.com" className="hover:text-white transition-colors" aria-label="Facebook">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="https://instagram.com" className="hover:text-white transition-colors" aria-label="Instagram">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="https://linkedin.com" className="hover:text-white transition-colors" aria-label="LinkedIn">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a href="https://twitter.com" className="hover:text-white transition-colors" aria-label="Twitter">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
      <p>&copy; {new Date().getFullYear()} The Savory Table. All rights reserved.</p>
    </div>
  </div>
</footer>
    </main>
  )
}