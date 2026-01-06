import { ClipboardList, SlidersHorizontal, Truck, UtensilsCrossed, ArrowRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function HowItWorks() {
  const steps = [
    {
      icon: ClipboardList,
      time: '2 menit',
      title: 'Pilih Program & Durasi',
      description:
        'Pilih program sesuai goal Anda. Tersedia paket harian, mingguan, atau bulanan. Tidak yakin? Chat nutritionist kami untuk rekomendasi gratis.',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: SlidersHorizontal,
      time: '3 menit',
      title: 'Set Preferensi Anda',
      description:
        'Beri tahu kami tentang alergi, makanan yang tidak disukai, atau preferensi lain. Kami akan adjust menu Anda.',
      color: 'from-accent-500 to-accent-600',
    },
    {
      icon: Truck,
      time: 'Setiap pagi',
      title: 'Fresh Delivery Setiap Hari',
      description:
        'Makanan diantar fresh setiap pagi antara jam 6-9 pagi. Dikemas dalam cooler bag untuk menjaga kesegaran. Gratis ongkir untuk area Jabodetabek.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: UtensilsCrossed,
      time: '3 menit prep',
      title: 'Tinggal Hangatkan & Nikmati',
      description:
        'Untuk menu yang perlu dihangatkan, cukup microwave 2-3 menit. Beberapa menu seperti salad bisa langsung dinikmati dingin.',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <section id="cara-kerja" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Cara Kerja"
          title="Semudah 1-2-3"
          subtitle="Dari order sampai makan, semuanya praktis"
        />

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Connection Line */}
          <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-accent-200 via-blue-200 to-purple-200" />

          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-primary-500 flex items-center justify-center text-sm font-bold text-primary-600 z-10">
                  {index + 1}
                </div>

                {/* Card */}
                <div className="pt-12 text-center">
                  {/* Icon */}
                  <div
                    className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl mb-6`}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Time Badge */}
                  <div className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-sm font-semibold text-gray-600 mb-4">
                    {step.time}
                  </div>

                  {/* Title */}
                  <h3 className="font-nunito text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className="absolute top-24 -right-4 z-10">
                    <ArrowRight className="w-8 h-8 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="relative flex gap-6">
              {/* Left Side - Line */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg shrink-0`}
                >
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-gray-200 to-gray-100 mt-4" />
                )}
              </div>

              {/* Right Side - Content */}
              <div className="flex-1 pb-8">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-600">
                    {index + 1}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">
                    {step.time}
                  </span>
                </div>
                <h3 className="font-nunito text-lg font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#order"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-primary-600/30 transition-all hover:-translate-y-1"
          >
            Mulai Sekarang
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
