import React from 'react';
import { CheckSquare, Trophy, Briefcase, Zap, Palette, Settings, Shield } from 'lucide-react';

export default function AppDostAbout() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="inline-block px-4 py-2 bg-indigo-100 rounded-full mb-6">
                <span className="text-indigo-600 font-semibold text-sm tracking-wide uppercase">
                  About AppDost
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Your Trusted Partner for{' '}
                <span className="text-indigo-600">
                  Complete Digital Transformation
                </span>
              </h1>
              
              <p className="text-gray-500 text-lg leading-relaxed">
                AppDost is your partner for complete digital transformation. Founded in 2025, 
                we are a full-service IT solutions provider specializing in turning innovative 
                ideas into powerful, market-ready products. Our expertise spans the entire 
                development lifecycle, from intuitive UI/UX design to robust software development.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-xl flex-shrink-0">
                    <Palette className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      User-Centric Design
                    </h3>
                    <p className="text-gray-500">
                      Intuitive UI/UX that guarantees user satisfaction and engagement
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-indigo-100 p-3 rounded-xl flex-shrink-0">
                    <Settings className="w-6 h-6 text-indigo-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Cutting-Edge Technology
                    </h3>
                    <p className="text-gray-500">
                      Latest frameworks and tools for scalable, robust solutions
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 p-3 rounded-xl flex-shrink-0">
                    <Shield className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Client-Focused Approach
                    </h3>
                    <p className="text-gray-500">
                      Your success is our priority, every step of the way
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="group bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3">
              Discover Our Services
              <svg 
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          {/* Right Column - Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:mt-40">
            {/* Client Satisfaction */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="bg-green-100 p-4 rounded-2xl mb-6">
                  <CheckSquare className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-5xl font-bold text-indigo-600 mb-3">100%</h2>
                <p className="text-gray-500 font-medium">Client Satisfaction</p>
              </div>
            </div>

            {/* Projects Delivered */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="bg-yellow-100 p-4 rounded-2xl mb-6">
                  <Trophy className="w-10 h-10 text-yellow-500" />
                </div>
                <h2 className="text-5xl font-bold text-indigo-600 mb-3">15+</h2>
                <p className="text-gray-500 font-medium">Projects Delivered</p>
              </div>
            </div>

            {/* Support Available */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="bg-indigo-100 p-4 rounded-2xl mb-6">
                  <Briefcase className="w-10 h-10 text-indigo-600" />
                </div>
                <h2 className="text-5xl font-bold text-indigo-600 mb-3">24/7</h2>
                <p className="text-gray-500 font-medium">Support Available</p>
              </div>
            </div>

            {/* Turnaround Time */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex flex-col items-center text-center">
                <div className="bg-purple-100 p-4 rounded-2xl mb-6">
                  <Zap className="w-10 h-10 text-purple-500" />
                </div>
                <h2 className="text-5xl font-bold text-indigo-600 mb-3">Fast</h2>
                <p className="text-gray-500 font-medium">Turnaround Time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}