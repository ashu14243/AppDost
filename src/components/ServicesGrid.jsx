import React from 'react';
import { Check } from 'lucide-react';

export default function ServicesGrid() {
  const services = [
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="40" rx="4" fill="#4F46E5" />
          <rect x="12" y="12" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="21" y="12" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="30" y="12" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="12" y="21" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="21" y="21" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="30" y="21" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="12" y="30" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="21" y="30" width="6" height="6" rx="1" fill="#60A5FA" />
          <rect x="30" y="30" width="6" height="6" rx="1" fill="#60A5FA" />
        </svg>
      ),
      title: 'Android App Development',
      description: 'Custom Android applications built with the latest technologies to bring your ideas to life.',
      features: [
        'Native & Hybrid Apps',
        'Play Store Deployment',
        'Maintenance & Support'
      ]
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="18" fill="#60A5FA" />
          <path d="M24 10 L24 38 M10 24 L38 24 M16 16 L32 32 M32 16 L16 32" stroke="white" strokeWidth="2" />
          <circle cx="24" cy="24" r="4" fill="white" />
        </svg>
      ),
      title: 'Web Development',
      description: 'Responsive and scalable web applications tailored to your business needs.',
      features: [
        'Responsive Design',
        'E-commerce Solutions',
        'Progressive Web Apps'
      ]
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="18" fill="#EC4899" />
          <circle cx="18" cy="20" r="4" fill="#FCD34D" />
          <circle cx="30" cy="18" r="3" fill="#60A5FA" />
          <circle cx="28" cy="28" r="5" fill="#34D399" />
          <path d="M18 24 L28 28 M22 20 L28 18" stroke="white" strokeWidth="1.5" />
        </svg>
      ),
      title: 'UI/UX Development',
      description: 'Beautiful, intuitive user interfaces that enhance user experience and engagement.',
      features: [
        'User Research',
        'Wireframing',
        'Brand Identity'
      ]
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="10" y="14" width="28" height="20" rx="2" fill="#8B5CF6" />
          <rect x="14" y="18" width="8" height="3" rx="1" fill="white" />
          <rect x="14" y="23" width="12" height="3" rx="1" fill="white" />
          <rect x="14" y="28" width="6" height="3" rx="1" fill="white" />
          <path d="M24 34 L24 38 M18 38 L30 38" stroke="#8B5CF6" strokeWidth="2" />
        </svg>
      ),
      title: 'CRM Software',
      description: 'Comprehensive CRM solutions to manage customer relationships and boost productivity.',
      features: [
        'Custom Development',
        'Integration Services',
        'Training & Support'
      ]
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <ellipse cx="24" cy="20" rx="14" ry="8" fill="#93C5FD" />
          <ellipse cx="24" cy="20" rx="14" ry="8" fill="#60A5FA" opacity="0.7" />
          <path d="M10 20 L10 28 Q10 32 24 34 Q38 32 38 28 L38 20" fill="#93C5FD" />
          <ellipse cx="24" cy="28" rx="14" ry="6" fill="#60A5FA" />
        </svg>
      ),
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for modern businesses.',
      features: [
        'AWS, Azure, GCP',
        'Migration Services',
        'Performance Tuning'
      ]
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
          <rect x="14" y="10" width="20" height="28" rx="3" fill="#F59E0B" />
          <rect x="18" y="22" width="12" height="12" rx="2" fill="#FCD34D" />
          <circle cx="24" cy="28" r="3" fill="#F59E0B" />
          <rect x="22" y="28" width="4" height="6" fill="#F59E0B" />
        </svg>
      ),
      title: 'Cybersecurity',
      description: 'Protect your business with robust security solutions and best practices.',
      features: [
        'Security Audits',
        'Penetration Testing',
        'Compliance'
      ]
    }
  ];

  return (
   <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    
    {/* Heading */}
    <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-gray-900 text-center mb-12">
      Services <span className="text-emerald-500">Provided</span>
    </h2>
    
    {/* Service Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          {/* Icon */}
          <div className="flex justify-center mb-6">
            {service.icon}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 text-center mb-4">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-gray-500 text-center text-sm leading-relaxed mb-6">
            {service.description}
          </p>

          {/* Features List */}
          <div className="space-y-3">
            {service.features.map((feature, featureIndex) => (
              <div
                key={featureIndex}
                className="flex items-center gap-3"
              >
                <div className="flex-shrink-0 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                <span className="text-gray-600 text-sm">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

  );
}