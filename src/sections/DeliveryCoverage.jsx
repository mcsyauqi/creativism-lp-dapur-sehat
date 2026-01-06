import { MapPin, Clock, Truck, Bell, CheckCircle, AlertCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function DeliveryCoverage() {
  const coverageAreas = [
    {
      region: 'Jakarta',
      areas: [
        { name: 'Jakarta Pusat', status: 'full' },
        { name: 'Jakarta Selatan', status: 'full' },
        { name: 'Jakarta Barat', status: 'full' },
        { name: 'Jakarta Timur', status: 'partial' },
        { name: 'Jakarta Utara', status: 'partial' },
      ],
    },
    {
      region: 'Bodetabek',
      areas: [
        { name: 'Tangerang & Tangerang Selatan', status: 'full' },
        { name: 'Depok', status: 'full' },
        { name: 'Bekasi', status: 'partial' },
        { name: 'Bogor', status: 'limited' },
      ],
    },
  ];

  const deliveryInfo = [
    {
      icon: Clock,
      title: 'Order Deadline',
      description: 'Order sebelum jam 8 malam untuk delivery besok',
    },
    {
      icon: Truck,
      title: 'Delivery Window',
      description: '06:00 - 09:00 pagi setiap hari',
    },
    {
      icon: MapPin,
      title: 'Specific Time',
      description: 'Bisa request specific time slot (terbatas)',
    },
  ];

  const getStatusBadge = (status) => {
    const configs = {
      full: { label: 'Full Coverage', color: 'bg-primary-100 text-primary-700', icon: CheckCircle },
      partial: { label: 'Sebagian Area', color: 'bg-accent-100 text-accent-700', icon: AlertCircle },
      limited: { label: 'Area Terbatas', color: 'bg-gray-100 text-gray-600', icon: AlertCircle },
    };
    const config = configs[status];
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <config.icon className="w-3 h-3" />
        {config.label}
      </span>
    );
  };

  return (
    <section className="py-20 lg:py-28 bg-primary-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Area Delivery"
          title="Area Delivery"
          subtitle="Free delivery untuk area Jabodetabek"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Map Visual */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Map placeholder - in production, use actual map */}
              <div className="relative h-80 lg:h-full min-h-[400px] bg-gradient-to-br from-primary-100 to-primary-200">
                {/* Simplified Jakarta Map Illustration */}
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 w-full h-full p-8"
                >
                  {/* Background shape representing Jabodetabek */}
                  <path
                    d="M100,150 Q150,100 200,120 Q250,100 300,150 Q320,200 300,250 Q280,300 200,320 Q120,300 100,250 Q80,200 100,150"
                    fill="#dcfce7"
                    stroke="#16a34a"
                    strokeWidth="2"
                  />

                  {/* Jakarta center */}
                  <circle cx="200" cy="180" r="40" fill="#16a34a" opacity="0.8" />
                  <text x="200" y="185" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                    Jakarta
                  </text>

                  {/* Surrounding areas */}
                  <circle cx="140" cy="220" r="25" fill="#22c55e" opacity="0.6" />
                  <text x="140" y="225" textAnchor="middle" fill="white" fontSize="9">
                    Tangsel
                  </text>

                  <circle cx="260" cy="220" r="25" fill="#22c55e" opacity="0.6" />
                  <text x="260" y="225" textAnchor="middle" fill="white" fontSize="9">
                    Bekasi
                  </text>

                  <circle cx="200" cy="280" r="25" fill="#22c55e" opacity="0.6" />
                  <text x="200" y="285" textAnchor="middle" fill="white" fontSize="9">
                    Depok
                  </text>

                  <circle cx="150" cy="150" r="20" fill="#4ade80" opacity="0.5" />
                  <text x="150" y="155" textAnchor="middle" fill="white" fontSize="8">
                    Tangerang
                  </text>

                  <circle cx="200" cy="330" r="18" fill="#86efac" opacity="0.5" />
                  <text x="200" y="335" textAnchor="middle" fill="#166534" fontSize="8">
                    Bogor
                  </text>

                  {/* Delivery routes */}
                  <path
                    d="M200,180 L140,220 M200,180 L260,220 M200,180 L200,280 M200,180 L150,150"
                    stroke="#16a34a"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                    opacity="0.5"
                  />
                </svg>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary-600" />
                      <span className="text-gray-700">Full Coverage</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary-400" />
                      <span className="text-gray-700">Sebagian Area</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary-200" />
                      <span className="text-gray-700">Area Terbatas</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coverage List */}
          <div className="space-y-8">
            {/* Coverage Areas */}
            {coverageAreas.map((region, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-nunito text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  {region.region}
                </h3>
                <div className="space-y-3">
                  {region.areas.map((area, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                    >
                      <span className="text-gray-700">{area.name}</span>
                      {getStatusBadge(area.status)}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Delivery Schedule */}
            <div className="bg-primary-700 rounded-2xl p-6 text-white">
              <h3 className="font-nunito text-xl font-bold mb-4">Jadwal Delivery</h3>
              <div className="space-y-4">
                {deliveryInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <info.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">{info.title}</div>
                      <div className="text-white/70 text-sm">{info.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Waiting List */}
            <div className="bg-accent-50 border border-accent-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-100 flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5 text-accent-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Area Anda tidak tercover?
                  </h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Kami terus expand coverage. Daftar waiting list dan kami akan notify ketika area Anda available.
                  </p>
                  <button className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500 text-white font-semibold rounded-full text-sm hover:bg-accent-600 transition-colors">
                    <Bell className="w-4 h-4" />
                    Daftar Waiting List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
