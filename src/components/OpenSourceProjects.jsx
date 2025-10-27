import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function OpenSourceProjects() {
  const projects = [
    {
      gradient: 'from-indigo-500 to-purple-600',
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="10" y="14" width="28" height="20" rx="2" fill="#4F46E5" />
          <circle cx="16" cy="20" r="2" fill="#60A5FA" />
          <circle cx="24" cy="20" r="2" fill="#60A5FA" />
          <circle cx="32" cy="20" r="2" fill="#60A5FA" />
          <path d="M14 26 Q24 30 34 26" stroke="#60A5FA" strokeWidth="2" fill="none" />
        </svg>
      ),
      title: 'DeepFake Detection',
      subtitle: 'AI/ML Summer Internship Project',
      tags: ['AI/ML', 'Jupyter'],
      tagColors: ['bg-blue-100 text-blue-700', 'bg-yellow-100 text-yellow-700'],
      description: 'Advanced deep learning model for detecting manipulated media using computer vision and neural networks. Summer internship research project.',
      buttonGradient: 'from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
    },
    {
      gradient: 'from-emerald-500 to-teal-500',
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="12" fill="#10B981" />
          <path d="M20 24 L22 26 L28 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 12 L24 18 M24 30 L24 36 M12 24 L18 24 M30 24 L36 24" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      title: 'NooBot',
      subtitle: 'Intelligent Python Automation Bot',
      tags: ['Python', 'Automation'],
      tagColors: ['bg-teal-100 text-teal-700', 'bg-green-100 text-green-700'],
      description: 'Smart automation tool built with Python for task scheduling, data processing, and intelligent workflow automation.',
      buttonGradient: 'from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600'
    },
    {
      gradient: 'from-pink-500 to-rose-500',
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="12" y="12" width="24" height="24" rx="2" fill="#EC4899" />
          <rect x="16" y="16" width="7" height="7" fill="#FCD34D" />
          <rect x="25" y="16" width="7" height="7" fill="#60A5FA" />
          <rect x="16" y="25" width="7" height="7" fill="#34D399" />
          <rect x="25" y="25" width="7" height="7" fill="#F472B6" />
        </svg>
      ),
      title: 'EduTools',
      subtitle: 'Educational Web Platform',
      tags: ['HTML/CSS', 'Education'],
      tagColors: ['bg-pink-100 text-pink-700', 'bg-purple-100 text-purple-700'],
      description: 'Collection of educational tools and utilities for students and teachers. Interactive learning resources and study aids.',
      buttonGradient: 'from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'
    },
    {
      gradient: 'from-purple-400 via-pink-300 to-cyan-400',
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="10" fill="white" stroke="#A78BFA" strokeWidth="2" />
          <path d="M20 22 L22 24 L28 18" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 24 Q12 20 12 14 M30 24 Q36 20 36 14 M24 30 Q28 36 34 36 M24 30 Q20 36 14 36" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
        </svg>
      ),
      title: 'DialogFlow Chatbot',
      subtitle: 'Conversational AI Assistant',
      tags: ['DialogFlow', 'NLP'],
      tagColors: ['bg-purple-100 text-purple-700', 'bg-cyan-100 text-cyan-700'],
      description: 'Intelligent chatbot using Google\'s DialogFlow ES for natural language processing and automated customer support.',
      buttonGradient: 'from-purple-400 via-pink-400 to-cyan-400 hover:from-purple-500 hover:via-pink-500 hover:to-cyan-500'
    }
  ];

  return (
    <div className="bg-white py-16  px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-blue-600 mb-4">
            Open Source & Innovation Projects
          </h2>
          <p className="text-gray-500 text-lg">
            Explore our contributions to AI, automation, and educational technology
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Gradient Header */}
              <div className={`bg-gradient-to-br ${project.gradient} p-8 text-center text-white relative`}>
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                    {project.icon}
                  </div>
                </div>
                {/* Title */}
                <h3 className="text-2xl font-bold mb-2">
                  {project.title}
                </h3>
                {/* Subtitle */}
                <p className="text-white/90 text-sm">
                  {project.subtitle}
                </p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${project.tagColors[tagIndex]}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Button */}
                <button
                  className={`w-full bg-gradient-to-r ${project.buttonGradient} text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
                >
                  View on GitHub
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}