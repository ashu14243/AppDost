import React from 'react';

export default function DevelopmentProcess() {
  const processes = [
    {
      number: '1',
      title: 'Discovery & Planning',
      description: 'We deep dive into your requirements, understand your business goals, analyze competitors, and create a comprehensive project roadmap with clear milestones.'
    },
    {
      number: '2',
      title: 'Design & Prototype',
      description: 'Our design team creates intuitive wireframes, stunning UI mockups, and interactive prototypes that bring your vision to life before development begins.'
    },
    {
      number: '3',
      title: 'Development & Testing',
      description: 'Expert developers write clean, scalable code while our QA team performs rigorous testing to ensure flawless functionality across all devices and platforms.'
    },
    {
      number: '4',
      title: 'Deployment & Support',
      description: 'We handle the complete deployment process and provide ongoing maintenance, updates, and 24/7 technical support to keep your solution running smoothly.'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 py-16 sm:mx-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our Development Process
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-indigo-100 text-lg">
            A proven methodology that ensures quality, efficiency, and client satisfaction
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-6">
          {processes.map((process, index) => (
            <div key={index} className="flex items-start gap-6">
              {/* Number Badge */}
              <div className="flex-shrink-0 relative">
                <div className="w-14 h-14 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">
                    {process.number}
                  </span>
                </div>
                {/* Connecting Line */}
                {index < processes.length - 1 && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-14 w-0.5 h-6 bg-cyan-400 opacity-50"></div>
                )}
              </div>

              {/* Content Card */}
              <div className="flex-1 bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {process.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {process.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}