import { Check, Sparkles, CreditCard, Wallet, Building2 } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function Pricing() {
  const packages = [
    {
      id: 'daily',
      name: 'Paket Harian',
      flexibility: 'Order kapan saja',
      minimum: 'Minimum order: 3 hari',
      bestFor: 'Coba-coba dulu',
      prices: {
        weightLoss: { price: 135000, label: 'Weight Loss' },
        balanced: { price: 145000, label: 'Balanced' },
        muscleGain: { price: 175000, label: 'Muscle Gain' },
      },
      popular: false,
    },
    {
      id: 'weekly',
      name: 'Paket Mingguan',
      flexibility: 'Commitment 1 minggu',
      savings: 'Hemat 7%',
      bestFor: 'Starting your journey',
      prices: {
        weightLoss: { price: 125000, total: 875000, label: 'Weight Loss' },
        balanced: { price: 135000, total: 945000, label: 'Balanced' },
        muscleGain: { price: 165000, total: 1155000, label: 'Muscle Gain' },
      },
      popular: false,
    },
    {
      id: 'monthly',
      name: 'Paket Bulanan',
      badge: 'Best Value',
      flexibility: 'Commitment 1 bulan (weekdays only = 22 hari)',
      savings: 'Hemat 18%',
      bonus: 'Free nutrition consultation setiap bulan',
      bestFor: 'Serious about transformation',
      prices: {
        weightLoss: { price: 110000, total: 2420000, label: 'Weight Loss' },
        balanced: { price: 120000, total: 2640000, label: 'Balanced' },
        muscleGain: { price: 150000, total: 3300000, label: 'Muscle Gain' },
      },
      popular: true,
    },
  ];

  const paymentMethods = [
    { icon: Building2, name: 'Transfer Bank', items: ['BCA', 'Mandiri', 'BNI'] },
    { icon: Wallet, name: 'E-Wallet', items: ['GoPay', 'OVO', 'Dana'] },
    { icon: CreditCard, name: 'Credit Card', items: ['Cicilan 0% tersedia'] },
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  return (
    <section id="harga" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Harga"
          title="Harga Transparan, Tanpa Biaya Tersembunyi"
          subtitle="Semakin panjang commitment, semakin hemat"
        />

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                pkg.popular
                  ? 'ring-2 ring-primary-500 shadow-xl scale-105'
                  : 'shadow-lg border border-gray-100'
              }`}
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-center text-sm font-bold py-2">
                  <Sparkles className="w-4 h-4 inline mr-1" />
                  {pkg.badge}
                </div>
              )}

              {/* Header */}
              <div className={`p-6 ${pkg.badge ? 'pt-12' : ''} bg-gray-50`}>
                <h3 className="font-nunito text-2xl font-bold text-gray-900 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{pkg.flexibility}</p>
                {pkg.savings && (
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full">
                    {pkg.savings}
                  </span>
                )}
              </div>

              {/* Prices */}
              <div className="p-6 bg-white">
                <div className="space-y-4 mb-6">
                  {Object.entries(pkg.prices).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                    >
                      <span className="text-gray-600">{value.label}</span>
                      <div className="text-right">
                        <span className="font-bold text-gray-900">
                          Rp {formatPrice(value.price)}
                        </span>
                        <span className="text-gray-500 text-sm">/hari</span>
                        {value.total && (
                          <div className="text-xs text-gray-400">
                            (Rp {formatPrice(value.total)})
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {pkg.minimum && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-primary-500" />
                      {pkg.minimum}
                    </div>
                  )}
                  {pkg.bonus && (
                    <div className="flex items-center gap-2 text-sm text-primary-600 font-medium">
                      <Sparkles className="w-4 h-4 text-primary-500" />
                      {pkg.bonus}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-primary-500" />
                    Best for: {pkg.bestFor}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#order"
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Pilih Paket Ini
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="bg-primary-50 rounded-2xl p-6 mb-12">
          <p className="text-center text-gray-700">
            <span className="font-semibold">Note:</span> Semua harga sudah termasuk delivery untuk area Jabodetabek. Area luar Jabodetabek, hubungi kami untuk cek coverage.
          </p>
        </div>

        {/* Payment Methods */}
        <div className="text-center">
          <h3 className="font-nunito text-xl font-bold text-gray-900 mb-6">
            Metode Pembayaran
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {paymentMethods.map((method, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-xl px-5 py-3 shadow-sm border border-gray-100"
              >
                <method.icon className="w-6 h-6 text-primary-600" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">{method.name}</div>
                  <div className="text-xs text-gray-500">{method.items.join(', ')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
