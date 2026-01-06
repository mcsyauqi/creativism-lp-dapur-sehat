import { TrendingDown, Dumbbell, Scale, Settings, Check, ArrowRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function Programs() {
  const programs = [
    {
      id: 'weight-loss',
      icon: TrendingDown,
      name: 'Weight Loss',
      target: 'Untuk Anda yang ingin menurunkan berat badan',
      calories: '1,200 - 1,500 kcal/hari',
      macro: 'High protein, moderate carb, low fat',
      meals: '3 main meals + 2 healthy snacks',
      menuExample: 'Grilled chicken breast, quinoa salad, steamed veggies, greek yogurt parfait',
      price: 'Rp 125.000',
      result: 'Rata-rata turun 3-5 kg dalam bulan pertama',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      popular: false,
    },
    {
      id: 'balanced',
      icon: Scale,
      name: 'Balanced',
      badge: 'Most Popular',
      target: 'Untuk Anda yang ingin makan sehat dan seimbang',
      calories: '1,600 - 2,000 kcal/hari',
      macro: 'Balanced macros untuk energi sepanjang hari',
      meals: '3 main meals + 1 snack',
      menuExample: 'Salmon fillet, sweet potato mash, mixed greens, fresh fruit',
      price: 'Rp 135.000',
      result: 'Energi stabil, tidur lebih baik, produktivitas meningkat',
      color: 'from-primary-500 to-primary-700',
      bgColor: 'bg-primary-50',
      borderColor: 'border-primary-200',
      popular: true,
    },
    {
      id: 'muscle-gain',
      icon: Dumbbell,
      name: 'Muscle Gain',
      target: 'Untuk Anda yang ingin menambah massa otot',
      calories: '2,200 - 2,800 kcal/hari',
      macro: 'Very high protein (2g/kg bodyweight), high carb',
      meals: '4 main meals + 2 protein-rich snacks',
      menuExample: 'Beef steak, brown rice, broccoli, protein smoothie, boiled eggs',
      price: 'Rp 165.000',
      result: 'Support gym routine Anda dengan nutrisi optimal',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      popular: false,
    },
    {
      id: 'custom',
      icon: Settings,
      name: 'Custom',
      target: 'Untuk kebutuhan khusus: diabetes, kolesterol, alergi, dll',
      description: 'Program disesuaikan 100% dengan kondisi kesehatan dan preferensi Anda',
      process: 'Konsultasi 1-on-1 dengan nutritionist kami',
      menuNote: 'Menu dibuat khusus berdasarkan restriction Anda',
      price: 'Custom',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      popular: false,
      isCustom: true,
    },
  ];

  return (
    <section id="program" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Program Kami"
          title="Pilih Program Sesuai Goal Anda"
          subtitle="Konsultasi gratis dengan nutritionist untuk rekomendasi program terbaik"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {programs.map((program) => (
            <div
              key={program.id}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                program.popular
                  ? 'ring-2 ring-primary-500 shadow-xl'
                  : 'shadow-lg border border-gray-100'
              }`}
            >
              {/* Popular Badge */}
              {program.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
                  {program.badge}
                </div>
              )}

              {/* Header */}
              <div className={`p-6 ${program.bgColor}`}>
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <program.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-nunito text-2xl font-bold text-gray-900 mb-2">
                  {program.name}
                </h3>
                <p className="text-gray-600 text-sm">{program.target}</p>
              </div>

              {/* Content */}
              <div className="p-6 bg-white">
                {program.isCustom ? (
                  <div className="space-y-4 mb-6">
                    <p className="text-gray-600 text-sm">{program.description}</p>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{program.process}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{program.menuNote}</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-20 text-gray-500 shrink-0">Kalori:</span>
                      <span className="font-semibold text-gray-800">{program.calories}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <span className="w-20 text-gray-500 shrink-0">Macro:</span>
                      <span className="text-gray-600">{program.macro}</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                      <span className="w-20 text-gray-500 shrink-0">Meals:</span>
                      <span className="text-gray-600">{program.meals}</span>
                    </div>
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500 mb-1">Contoh menu:</p>
                      <p className="text-sm text-gray-600 italic">{program.menuExample}</p>
                    </div>
                    {program.result && (
                      <div className={`p-3 rounded-xl ${program.bgColor}`}>
                        <p className="text-sm font-medium text-gray-700">{program.result}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Price */}
                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm text-gray-500">Mulai</span>
                    <span className="text-2xl font-bold text-gray-900">{program.price}</span>
                    {!program.isCustom && <span className="text-sm text-gray-500">/hari</span>}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={program.isCustom ? 'https://wa.me/62812NUTRISI' : '#harga'}
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition-all ${
                    program.popular
                      ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {program.isCustom ? 'Konsultasi Dulu' : 'Pilih Program Ini'}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
