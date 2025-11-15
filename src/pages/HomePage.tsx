import { Shield, Award, MapPin } from 'lucide-react';

interface HomePageProps {
  onContactClick: () => void;
  onNavigate: (page: string) => void;
}

export default function HomePage({ onContactClick, onNavigate }: HomePageProps) {
  return (
    <div>
      <section className="bg-[#0F2B5B] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Uganda's Premier Corporate Driver Training Partner
              </h1>
              <p className="text-lg text-gray-300 mb-8">
                Mitigate risk, ensure compliance, and build a professional fleet with our certified training programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onContactClick}
                  className="bg-[#D4AF37] text-[#0F2B5B] px-8 py-3 rounded-md font-semibold text-lg hover:bg-[#C19B2F] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Request a Corporate Proposal
                </button>
                <button
                  onClick={() => onNavigate('services')}
                  className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold text-lg hover:bg-white hover:text-[#0F2B5B] transition-all"
                >
                  View Our Services
                </button>
              </div>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-[#00A859] opacity-20"></div>
              <img
                src="https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional driver with corporate vehicle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#0F2B5B] mb-12">
            Trusted by Industry Leaders
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
            {['TELECOM', 'LOGISTICS', 'NGOs', 'HOSPITALITY', 'MANUFACTURING'].map((company) => (
              <div key={company} className="text-center">
                <div className="w-32 h-20 bg-[#F5F7FA] rounded-lg flex items-center justify-center mb-2">
                  <span className="text-[#4A5568] font-bold text-sm">{company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#0F2B5B] rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-[#D4AF37]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#0F2B5B] mb-4">
                Risk & Compliance
              </h3>
              <p className="text-[#4A5568] leading-relaxed">
                Comprehensive training to reduce accidents and ensure full legal compliance across your fleet operations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#0F2B5B] rounded-lg flex items-center justify-center mb-6">
                <Award className="text-[#D4AF37]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#0F2B5B] mb-4">
                Professional Standards
              </h3>
              <p className="text-[#4A5568] leading-relaxed">
                Elevate your brand's image with VIP chauffeur and customer care training programs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#0F2B5B] rounded-lg flex items-center justify-center mb-6">
                <MapPin className="text-[#D4AF37]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#0F2B5B] mb-4">
                Nationwide Coverage
              </h3>
              <p className="text-[#4A5568] leading-relaxed">
                Standardized training delivered across Uganda at our 30+ branches with consistent quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#00A859] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Fleet?
          </h2>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto">
            Join Uganda's leading companies who trust Prestige Driving School for their driver training needs.
          </p>
          <button
            onClick={onContactClick}
            className="bg-white text-[#00A859] px-8 py-3 rounded-md font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
