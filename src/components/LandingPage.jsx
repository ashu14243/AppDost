import React from 'react';
import { ArrowRight, Check, Shield, Clock, Monitor, Smartphone, Target, Rocket } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-pink-50 to-blue-300">
      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-24 pt-12 pb-32 sm:pb-40 lg:pb-48">
        {/* Badge */}
        <div className="flex justify-start mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-lg">
            <span className="text-2xl">🚀</span>
            <span className="text-gray-700 text-sm sm:text-base font-medium">
              Complete IT Solution Provider Since 2025
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              Transform Your{' '}
              <span className="text-indigo-600">Ideas</span> Into{' '}
              <span className="text-indigo-600">Digital Reality</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl">
              Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, we bring innovation and excellence to every project with our expert team of developers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-indigo-600 hover:bg-indigo-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                Explore Our Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white hover:bg-gray-50 text-indigo-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg">
                Get Free Consultation
              </button>
            </div>

            {/* Features */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 pt-4">
              <div className="flex items-center gap-2 text-gray-700">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-sm sm:text-base">100% Client Satisfaction</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Shield className="w-5 h-5 text-indigo-500" />
                <span className="text-sm sm:text-base">Secure & Scalable</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="text-sm sm:text-base">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="relative hidden lg:block">
            <div className="space-y-6">
              {/* Web Development Card */}
            

              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-xs transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <Monitor className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Web Development</h3>
                    <p className="text-indigo-600 font-bold text-lg">+10 Projects</p>
                  </div>
                </div>
              </div>

              {/* Mobile Apps Card */}
              <div className="bg-white rounded-2xl shadow-xl p-6 ml-auto max-w-xs mr-0 transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-xl">
                    <Smartphone className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Mobile Apps</h3>
                    <p className="text-indigo-600 font-bold text-lg">+4 Apps</p>
                  </div>
                </div>
              </div>

              {/* Fast Delivery Card */}
              <div className="bg-white rounded-2xl shadow-xl p-6 max-w-xs transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-xl">
                    <span className="text-3xl">⚡</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Fast Delivery</h3>
                    <p className="text-indigo-600 font-bold text-lg">On Time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar - Overlapping */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-32 relative -mt-20 sm:-mt-24 lg:-mt-28">
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
            {/* Web Projects */}
            <div className="text-center space-y-3 sm:space-y-4">
              <div className="flex justify-center">
                <div className="bg-blue-100 p-3 sm:p-4 rounded-2xl">
                  <Monitor className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
                </div>
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-indigo-600">10+</div>
              <div className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">
                Web Projects
              </div>
            </div>

            {/* Android Apps */}
            <div className="text-center space-y-3 sm:space-y-4">
              <div className="flex justify-center">
                <div className="bg-purple-100 p-3 sm:p-4 rounded-2xl">
                  <Smartphone className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600" />
                </div>
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-indigo-600">4+</div>
              <div className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">
                Android Apps
              </div>
            </div>

            {/* CRM Project */}
            <div className="text-center space-y-3 sm:space-y-4">
              <div className="flex justify-center">
                <div className="bg-pink-100 p-3 sm:p-4 rounded-2xl">
                  <Target className="w-8 h-8 sm:w-10 sm:h-10 text-pink-600" />
                </div>
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-indigo-600">1</div>
              <div className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">
                CRM Project
              </div>
            </div>

            {/* Founded Year */}
            <div className="text-center space-y-3 sm:space-y-4">
              <div className="flex justify-center">
                <div className="bg-red-100 p-3 sm:p-4 rounded-2xl">
                  <Rocket className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" />
                </div>
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-indigo-600">2025</div>
              <div className="text-gray-600 font-semibold text-xs sm:text-sm uppercase tracking-wider">
                Founded Year
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Spacing */}
      <div className="h-20 sm:h-24 lg:h-32"></div>
    </div>
  );
}