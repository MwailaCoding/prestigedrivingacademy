import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Service } from '../types';

interface ServicesPageProps {
  onContactClick: () => void;
}

export default function ServicesPage({ onContactClick }: ServicesPageProps) {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const services: Service[] = [
    {
      id: 'defensive',
      title: 'Defensive Driving (HGV/LGV)',
      shortDescription: 'Reduce accident rates for your heavy goods vehicle fleet.',
      expandedContent: 'Advanced defensive techniques, hazard perception, and emergency handling. Our comprehensive program covers safe following distances, anticipating road hazards, proper load management, and accident prevention strategies specific to commercial vehicles.',
      iconType: 'steering',
    },
    {
      id: 'vip',
      title: 'VIP Chauffeur & Protocol',
      shortDescription: 'Train drivers in discretion, etiquette, and security.',
      expandedContent: 'Client confidentiality, professional appearance, and advanced driving protocols. Includes executive protection techniques, route planning, security awareness, proper vehicle maintenance, and high-level customer service standards.',
      iconType: 'luxury',
    },
    {
      id: 'assessment',
      title: 'Driver Assessment & Recruitment',
      shortDescription: 'Outsource your driver hiring to our experts.',
      expandedContent: 'Comprehensive vetting, skills testing, and certification services. Our rigorous assessment process includes background checks, practical driving tests, medical examinations, and behavioral evaluations to ensure you hire only qualified professionals.',
      iconType: 'clipboard',
    },
    {
      id: '4x4',
      title: '4x4 & Off-Road Training',
      shortDescription: 'Essential safety for challenging terrains.',
      expandedContent: 'Vehicle recovery, rough terrain navigation, and safety protocols. Learn proper 4x4 techniques for Uganda\'s diverse landscapes, including water crossing, steep inclines, sand driving, and emergency recovery procedures.',
      iconType: 'mountain',
    },
    {
      id: 'compliance',
      title: 'Compliance & Permit Mastery',
      shortDescription: 'Handle all permit processing for your fleet.',
      expandedContent: 'Renewals, international permits, and regulatory compliance. We streamline all documentation processes including driver\'s license renewals, vehicle permits, cross-border documentation, and ensure full compliance with Uganda\'s traffic regulations.',
      iconType: 'document',
    },
  ];

  const getIcon = (type: Service['iconType']) => {
    const baseClass = "w-12 h-12 text-[#D4AF37]";
    switch (type) {
      case 'steering':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" strokeWidth="2"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <line x1="12" y1="3" x2="12" y2="6" strokeWidth="2"/>
            <line x1="12" y1="18" x2="12" y2="21" strokeWidth="2"/>
            <line x1="3" y1="12" x2="6" y2="12" strokeWidth="2"/>
            <line x1="18" y1="12" x2="21" y2="12" strokeWidth="2"/>
          </svg>
        );
      case 'luxury':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M5 12h14M5 12l-2 5h18l-2-5M5 12l1-4h12l1 4M7 17h10" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="8" cy="17" r="2" strokeWidth="2"/>
            <circle cx="16" cy="17" r="2" strokeWidth="2"/>
          </svg>
        );
      case 'clipboard':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeWidth="2"/>
            <path d="M9 12l2 2 4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'mountain':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M3 20l5-7 4 4 6-8 3 4v7H3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'document':
        return (
          <svg className={baseClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeWidth="2" strokeLinecap="round"/>
            <path d="M12 7l5 5" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
    }
  };

  return (
    <div>
      <section className="bg-[#0F2B5B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Corporate Training Solutions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Specialized programs for corporate fleets, NGOs, and logistics providers
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-[#D4AF37] transition-all shadow-md hover:shadow-xl"
              >
                <button
                  onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                  className="w-full p-6 flex items-start gap-6 text-left hover:bg-[#F5F7FA] transition-colors"
                >
                  <div className="flex-shrink-0 w-20 h-20 bg-[#0F2B5B] rounded-lg flex items-center justify-center">
                    {getIcon(service.iconType)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-[#0F2B5B] mb-2">
                        {service.title}
                      </h3>
                      {expandedService === service.id ? (
                        <ChevronUp className="text-[#4A5568] flex-shrink-0" size={24} />
                      ) : (
                        <ChevronDown className="text-[#4A5568] flex-shrink-0" size={24} />
                      )}
                    </div>
                    <p className="text-[#4A5568] text-lg">
                      {service.shortDescription}
                    </p>
                  </div>
                </button>

                {expandedService === service.id && (
                  <div className="px-6 pb-6 pt-2 bg-[#F5F7FA] border-t-2 border-gray-200">
                    <p className="text-[#4A5568] leading-relaxed">
                      {service.expandedContent}
                    </p>
                    <button
                      onClick={onContactClick}
                      className="mt-4 bg-[#D4AF37] text-[#0F2B5B] px-6 py-2 rounded-md font-semibold hover:bg-[#C19B2F] transition-colors"
                    >
                      Request More Information
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0F2B5B] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need a custom training program for your team?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            We can tailor our training programs to meet your specific organizational needs and objectives.
          </p>
          <button
            onClick={onContactClick}
            className="bg-[#D4AF37] text-[#0F2B5B] px-8 py-3 rounded-md font-semibold text-lg hover:bg-[#C19B2F] transition-all shadow-lg"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
