import { useState } from 'react';
import { Search, Phone, MapPin } from 'lucide-react';
import type { Branch } from '../types';

interface NetworkPageProps {
  onContactClick: () => void;
}

export default function NetworkPage({ onContactClick }: NetworkPageProps) {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const branches: Branch[] = [
    {
      id: '1',
      name: 'Bugolobi (HEAD OFFICE)',
      phone: '0704 789 772',
      region: 'Kampala Central',
      address: 'Plot 69, Spring Road',
      coordinates: { x: 50, y: 50 },
    },
    {
      id: '2',
      name: 'Gulu Branch',
      phone: '0704 789 778',
      region: 'Northern',
      address: 'Main Street, Gulu',
      coordinates: { x: 48, y: 20 },
    },
    {
      id: '3',
      name: 'Mbale Branch',
      phone: '0704 789 779',
      region: 'Eastern',
      address: 'Republic Street, Mbale',
      coordinates: { x: 70, y: 45 },
    },
    {
      id: '4',
      name: 'Arua Branch',
      phone: '0704 789 780',
      region: 'Northern',
      address: 'Enyau Road, Arua',
      coordinates: { x: 35, y: 15 },
    },
    {
      id: '5',
      name: 'Mbarara Branch',
      phone: '0704 789 781',
      region: 'Western',
      address: 'High Street, Mbarara',
      coordinates: { x: 40, y: 70 },
    },
    {
      id: '6',
      name: 'Jinja Branch',
      phone: '0704 789 782',
      region: 'Eastern',
      address: 'Nile Avenue, Jinja',
      coordinates: { x: 65, y: 48 },
    },
    {
      id: '7',
      name: 'Masaka Branch',
      phone: '0704 789 783',
      region: 'Central',
      address: 'Elgin Road, Masaka',
      coordinates: { x: 45, y: 60 },
    },
    {
      id: '8',
      name: 'Lira Branch',
      phone: '0704 789 784',
      region: 'Northern',
      address: 'Oyite Ojok Road, Lira',
      coordinates: { x: 55, y: 30 },
    },
  ];

  const filteredBranches = branches.filter((branch) =>
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const regions = Array.from(new Set(branches.map(b => b.region)));

  return (
    <div>
      <section className="bg-[#0F2B5B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            A Strategic Nationwide Presence
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Standardized training delivered across Uganda at 30+ locations
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-[#F5F7FA] rounded-lg p-8 relative" style={{ height: '500px' }}>
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M20,10 Q50,5 80,15 L85,40 Q60,60 50,85 Q40,60 15,40 Z"
                    fill="#E5E7EB"
                    stroke="#0F2B5B"
                    strokeWidth="0.5"
                  />

                  {branches.map((branch) => (
                    <g key={branch.id}>
                      <circle
                        cx={branch.coordinates!.x}
                        cy={branch.coordinates!.y}
                        r="2"
                        fill={selectedBranch?.id === branch.id ? '#D4AF37' : '#00A859'}
                        className="cursor-pointer hover:scale-110 transition-transform"
                        onClick={() => setSelectedBranch(branch)}
                      />
                      <circle
                        cx={branch.coordinates!.x}
                        cy={branch.coordinates!.y}
                        r="3"
                        fill="transparent"
                        stroke={selectedBranch?.id === branch.id ? '#D4AF37' : '#00A859'}
                        strokeWidth="0.5"
                        opacity="0.5"
                        className="cursor-pointer"
                        onClick={() => setSelectedBranch(branch)}
                      >
                        <animate
                          attributeName="r"
                          from="3"
                          to="5"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          from="0.5"
                          to="0"
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </g>
                  ))}
                </svg>

                <div className="absolute top-4 left-4 bg-white p-2 rounded shadow-md">
                  <p className="text-xs font-semibold text-[#0F2B5B]">UGANDA</p>
                  <p className="text-xs text-[#4A5568]">30+ Branches Nationwide</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-[#4A5568]" size={20} />
                <input
                  type="text"
                  placeholder="Search for a branch..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              {selectedBranch && (
                <div className="bg-[#F5F7FA] p-6 rounded-lg border-2 border-[#D4AF37]">
                  <h3 className="text-xl font-bold text-[#0F2B5B] mb-4">
                    {selectedBranch.name}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Phone className="text-[#00A859] flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm font-semibold text-[#4A5568]">Phone</p>
                        <p className="text-[#0F2B5B]">{selectedBranch.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="text-[#00A859] flex-shrink-0 mt-1" size={20} />
                      <div>
                        <p className="text-sm font-semibold text-[#4A5568]">Address</p>
                        <p className="text-[#0F2B5B]">{selectedBranch.address}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#4A5568]">Region</p>
                      <p className="text-[#0F2B5B]">{selectedBranch.region}</p>
                    </div>
                  </div>
                  <button
                    onClick={onContactClick}
                    className="mt-4 w-full bg-[#D4AF37] text-[#0F2B5B] px-4 py-2 rounded-md font-semibold hover:bg-[#C19B2F] transition-colors"
                  >
                    Contact This Branch
                  </button>
                </div>
              )}

              <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-[#0F2B5B] mb-3">Major Regions</h4>
                <div className="space-y-2">
                  {regions.map((region) => (
                    <div
                      key={region}
                      className="text-sm text-[#4A5568] py-2 px-3 bg-[#F5F7FA] rounded hover:bg-[#D4AF37] hover:text-[#0F2B5B] transition-colors cursor-pointer"
                    >
                      {region}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0F2B5B] mb-6">All Branches</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#0F2B5B] text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Branch Name</th>
                    <th className="px-6 py-4 text-left font-semibold">Phone Number</th>
                    <th className="px-6 py-4 text-left font-semibold">Region</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBranches.map((branch, index) => (
                    <tr
                      key={branch.id}
                      className={`${
                        index % 2 === 0 ? 'bg-white' : 'bg-[#F5F7FA]'
                      } hover:bg-[#D4AF37] hover:bg-opacity-10 cursor-pointer transition-colors`}
                      onClick={() => setSelectedBranch(branch)}
                    >
                      <td className="px-6 py-4 font-medium text-[#0F2B5B]">{branch.name}</td>
                      <td className="px-6 py-4 text-[#4A5568]">{branch.phone}</td>
                      <td className="px-6 py-4 text-[#4A5568]">{branch.region}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
