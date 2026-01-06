import { Check, Shield, Leaf, Heart, Droplet, Award } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function NutritionTransparency() {
  const nutritionItems = [
    { label: 'Kalori', unit: 'kcal', icon: '🔥' },
    { label: 'Protein', unit: 'gram', icon: '💪' },
    { label: 'Karbohidrat', unit: 'gram', icon: '🌾' },
    { label: 'Lemak', unit: 'gram', icon: '🥑' },
    { label: 'Serat', unit: 'gram', icon: '🥬' },
    { label: 'Sodium', unit: 'mg', icon: '🧂' },
    { label: 'Gula', unit: 'gram', icon: '🍯' },
  ];

  const commitments = [
    {
      icon: Shield,
      text: 'Tidak ada MSG atau pengawet buatan',
    },
    {
      icon: Leaf,
      text: 'Gula tambahan minimal, mostly from natural sources',
    },
    {
      icon: Heart,
      text: 'Sodium terkontrol untuk kesehatan jantung',
    },
    {
      icon: Droplet,
      text: 'Bahan lokal dan seasonal diprioritaskan',
    },
    {
      icon: Award,
      text: 'Minyak yang digunakan: olive oil dan coconut oil',
    },
  ];

  const certifications = [
    {
      name: 'BPOM',
      description: 'Terdaftar di BPOM',
      color: 'bg-blue-500',
    },
    {
      name: 'Halal MUI',
      description: 'Sertifikasi Halal MUI',
      color: 'bg-primary-500',
    },
    {
      name: 'Organic',
      description: 'Kerjasama dengan supplier organik',
      color: 'bg-green-600',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-primary-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Transparansi"
          title="100% Transparansi Nutrisi"
          subtitle="Kami percaya Anda berhak tahu apa yang Anda makan"
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Nutrition Label */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-primary-700 text-white p-6">
                <h3 className="font-nunito text-xl font-bold mb-1">Nutrition Facts</h3>
                <p className="text-primary-200 text-sm">Per Serving (Contoh: Grilled Chicken Bowl)</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="border-b-8 border-gray-900 pb-2 mb-3">
                  <div className="flex justify-between items-end">
                    <span className="text-4xl font-bold">450</span>
                    <span className="text-gray-600">Calories</span>
                  </div>
                </div>

                <div className="text-right text-sm text-gray-500 mb-2 border-b border-gray-200 pb-2">
                  % Daily Value*
                </div>

                {/* Nutrition Rows */}
                <div className="space-y-2">
                  {[
                    { label: 'Total Fat', value: '12g', daily: '15%', bold: true },
                    { label: 'Saturated Fat', value: '3g', daily: '15%', indent: true },
                    { label: 'Cholesterol', value: '85mg', daily: '28%', bold: true },
                    { label: 'Sodium', value: '580mg', daily: '25%', bold: true },
                    { label: 'Total Carbs', value: '50g', daily: '18%', bold: true },
                    { label: 'Dietary Fiber', value: '8g', daily: '29%', indent: true },
                    { label: 'Total Sugars', value: '6g', daily: '', indent: true },
                    { label: 'Protein', value: '35g', daily: '70%', bold: true },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`flex justify-between py-1 border-b border-gray-100 ${
                        item.indent ? 'pl-4' : ''
                      }`}
                    >
                      <span className={item.bold ? 'font-bold' : 'text-gray-600'}>
                        {item.label} {item.value}
                      </span>
                      <span className={item.bold ? 'font-bold' : 'text-gray-600'}>
                        {item.daily}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    * Percent Daily Values are based on a 2,000 calorie diet.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - What We Track & Commitments */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* What We Track */}
            <div>
              <h3 className="font-nunito text-2xl font-bold text-gray-900 mb-6">
                Apa yang Kami Hitung
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {nutritionItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-900">{item.label}</div>
                      <div className="text-xs text-gray-500">{item.unit}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Commitments */}
            <div>
              <h3 className="font-nunito text-2xl font-bold text-gray-900 mb-6">
                Komitmen Kami
              </h3>
              <div className="space-y-3">
                {commitments.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <span className="text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-nunito text-2xl font-bold text-gray-900 mb-6">
                Sertifikasi
              </h3>
              <div className="flex flex-wrap gap-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl ${cert.color} flex items-center justify-center`}
                    >
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{cert.name}</div>
                      <div className="text-xs text-gray-500">{cert.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
