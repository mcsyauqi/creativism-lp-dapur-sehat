import { Laptop, ShoppingCart, Frown, ArrowDown } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function ProblemSolution() {
  const problems = [
    {
      icon: Laptop,
      problem: 'Sibuk Kerja, Tidak Ada Waktu Masak',
      solution:
        'Menu sudah jadi, tinggal hangatkan 3 menit. Atau langsung makan dingin untuk salad. Praktis untuk di kantor atau di rumah.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
    },
    {
      icon: ShoppingCart,
      problem: 'Bingung Hitung Kalori & Nutrisi',
      solution:
        'Setiap menu sudah dihitung detail: kalori, protein, carbs, fat, fiber. Tinggal pilih sesuai goal Anda - deficit, maintenance, atau surplus.',
      image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=600&q=80',
    },
    {
      icon: Frown,
      problem: 'Diet Food Itu Hambar & Membosankan',
      solution:
        'Chef kami membuktikan sebaliknya. 50+ variasi menu yang rotate setiap minggu. Rasa restoran, nutrisi terjaga. Tidak akan bosan!',
      image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-primary-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Kami Memahami Anda"
          title="Makan Sehat Itu Susah? Kami Paham."
          subtitle="Tantangan sehari-hari yang kami bantu selesaikan"
        />

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {problems.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.problem}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white">
                    <item.icon className="w-6 h-6" />
                    <span className="font-semibold">Masalah</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Problem */}
                <div className="mb-4">
                  <div className="inline-block px-3 py-1 bg-red-50 text-red-600 text-xs font-semibold rounded-full mb-2">
                    Tantangan
                  </div>
                  <h3 className="font-nunito text-xl font-bold text-gray-900">
                    {item.problem}
                  </h3>
                </div>

                {/* Arrow */}
                <div className="flex justify-center my-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <ArrowDown className="w-5 h-5 text-primary-600" />
                  </div>
                </div>

                {/* Solution */}
                <div>
                  <div className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs font-semibold rounded-full mb-2">
                    Solusi Kami
                  </div>
                  <p className="text-gray-600 leading-relaxed">{item.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transition CTA */}
        <div className="text-center mt-12">
          <a
            href="#cara-kerja"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
          >
            Lihat bagaimana Dapur Nutrisi bekerja
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
