import React from 'react';
import { Globe, ExternalLink } from 'lucide-react';

export default function FeaturedProjects() {
  const projects = [
    {
      image: (
        <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 rounded-t-2xl flex items-center justify-center">
          <div className="relative">
            <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-xl">
              <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none">
                <path d="M30 70 L60 85 L90 70 L60 55 Z" fill="#2563EB" />
                <path d="M60 55 L60 30 L70 25 L60 20 L50 25 L60 30 Z" fill="#1E40AF" />
                <circle cx="70" cy="30" r="4" fill="#FCD34D" />
                <rect x="35" y="75" width="50" height="20" rx="2" fill="#2563EB" />
                <path d="M40 78 Q60 72 80 78" stroke="white" strokeWidth="2" fill="none" />
                <path d="M40 83 Q60 77 80 83" stroke="white" strokeWidth="2" fill="none" />
                <path d="M40 88 Q60 82 80 88" stroke="white" strokeWidth="2" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      ),
      category: 'AI-Powered Educational Platform',
      categoryColor: 'bg-blue-100 text-blue-700',
      title: 'BEU Mate - Bihar Engineering',
      description: 'An AI-powered study companion for B.Tech students offering personalized learning, career guidance, and placement prepara...',
      technologies: ['React Native', 'Node.js', 'AI/ML'],
      buttons: [
        { text: 'Play Store', icon: '📱', color: 'bg-green-600 hover:bg-green-700', link: '#' },
        { text: 'Website', icon: <Globe className="w-4 h-4" />, color: 'bg-indigo-600 hover:bg-indigo-700', link: '#' }
      ]
    },
    {
      image: (
        <div className="h-48 bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 rounded-t-2xl flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-6xl font-bold mb-2">{'</>'}</div>
            <div className="text-xl font-semibold">Devskillquest</div>
          </div>
        </div>
      ),
      category: 'Educational Platform',
      categoryColor: 'bg-indigo-100 text-indigo-700',
      title: 'Devskillquest',
      description: 'An interactive learning platform designed for aspiring developers to master coding skills through hands-on projects, cod...',
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
      buttons: [
        { text: 'Website', icon: <Globe className="w-4 h-4" />, color: 'bg-indigo-600 hover:bg-indigo-700', link: '#' }
      ]
    },
    {
      image: (
        <div className="h-48 bg-gradient-to-br from-red-800 to-red-900 rounded-t-2xl flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-16 h-16 border-4 border-yellow-500 rounded-full"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-4 border-yellow-500 rounded-full"></div>
          </div>
          <div className="relative">
            <div className="text-yellow-400 text-7xl font-bold" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.3)' }}>
              TWC
            </div>
            <div className="absolute -top-2 right-0 w-8 h-8 bg-red-600 rounded-full border-4 border-white"></div>
          </div>
        </div>
      ),
      category: 'Wedding Planning Portal',
      categoryColor: 'bg-purple-100 text-purple-700',
      title: 'The Weddings Chapter',
      description: 'A premium wedding planning platform connecting couples with top vendors, venues, and services. Features vendor...',
      technologies: ['PHP', 'Laravel', 'MySQL'],
      buttons: [
        { text: 'Website', icon: <Globe className="w-4 h-4" />, color: 'bg-indigo-600 hover:bg-indigo-700', link: '#' }
      ]
    }
  ];

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-gray-500 text-lg">
            Real solutions for real businesses - explore our successful projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Project Image */}
              {project.image}

              {/* Project Content */}
              <div className="p-6">
                {/* Category Badge */}
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${project.categoryColor}`}>
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {project.buttons.map((button, buttonIndex) => (
                    <button
                      key={buttonIndex}
                      className={`flex-1 ${button.color} text-white py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg`}
                    >
                      {typeof button.icon === 'string' ? button.icon : button.icon}
                      {button.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 text-lg">
            View All Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}