import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onContactClick: () => void;
}

export default function Navigation({ currentPage, onNavigate, onContactClick }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'network', label: 'Our Network' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="text-[#0F2B5B]">
              <div className="text-2xl font-bold tracking-tight">PRESTIGE</div>
              <div className="text-sm font-medium text-[#4A5568]">Driving School</div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => item.id === 'contact' ? onContactClick() : onNavigate(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-[#0F2B5B] border-b-2 border-[#D4AF37] pb-1'
                    : 'text-[#4A5568] hover:text-[#0F2B5B]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onContactClick}
              className="bg-[#D4AF37] text-[#0F2B5B] px-6 py-2.5 rounded-md font-semibold text-sm hover:bg-[#C19B2F] transition-colors shadow-md"
            >
              Get Proposal
            </button>
          </div>

          <button
            className="md:hidden text-[#0F2B5B]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'contact') {
                    onContactClick();
                  } else {
                    onNavigate(item.id);
                  }
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 text-sm font-medium ${
                  currentPage === item.id
                    ? 'text-[#0F2B5B] bg-[#F5F7FA]'
                    : 'text-[#4A5568] hover:bg-[#F5F7FA]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onContactClick();
                setIsMobileMenuOpen(false);
              }}
              className="w-full mt-2 bg-[#D4AF37] text-[#0F2B5B] px-6 py-2.5 rounded-md font-semibold text-sm hover:bg-[#C19B2F] transition-colors"
            >
              Get Proposal
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
