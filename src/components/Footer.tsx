interface FooterProps {
  onNavigate: (page: string) => void;
  onContactClick: () => void;
}

export default function Footer({ onNavigate, onContactClick }: FooterProps) {
  return (
    <footer className="bg-[#0F2B5B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-2xl font-bold mb-2">PRESTIGE</div>
            <div className="text-sm text-gray-300 mb-4">Driving School</div>
            <p className="text-sm text-gray-300">
              Uganda's Premier Corporate Driver Training Partner
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#D4AF37]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-sm text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('network')}
                  className="text-sm text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  Branches
                </button>
              </li>
              <li>
                <button
                  onClick={onContactClick}
                  className="text-sm text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#D4AF37]">Contact Info</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>
                <span className="font-semibold">HEAD OFFICE</span><br />
                Plot 69, Spring Road, Bugolobi
              </p>
              <p>Tel: +256 (0) 392 880 190</p>
              <p>Mobile: 0704 789 772</p>
              <p>Email: info@prestigedrivingschool.co.ug</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Prestige Driving School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
