import { Star, Quote, Play, TrendingDown, Dumbbell, Zap, Users, Repeat, Award } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rina',
      age: 32,
      profession: 'Marketing Manager',
      program: 'Weight Loss - 3 bulan',
      result: 'Turun 12 kg, dari 75 kg ke 63 kg',
      quote:
        'Awalnya skeptis makanan diet bisa enak. Tapi Dapur Nutrisi beda! Menu variatif, porsi cukup, dan yang penting hasil terasa. Tanpa olahraga ekstrem, cuma jalan kaki 30 menit sehari. Now I feel more confident than ever.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      icon: TrendingDown,
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Budi',
      age: 35,
      profession: 'Software Engineer',
      program: 'Muscle Gain - 4 bulan',
      result: 'Naik 6 kg lean mass, body fat turun 5%',
      quote:
        'Kerja dari rumah bikin malas masak tapi butuh protein tinggi buat support gym. Dapur Nutrisi solusinya. Meal prep done for me, tinggal fokus lifting. Hasilnya lebih bagus dari waktu meal prep sendiri.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      icon: Dumbbell,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      name: 'Sarah',
      age: 28,
      profession: 'Entrepreneur',
      program: 'Balanced - ongoing 8 bulan',
      result: 'Lifestyle change',
      quote:
        'Bukan soal diet lagi, ini udah jadi lifestyle. Energi lebih stabil, tidak ngantuk setelah makan siang, tidur lebih nyenyak. Worth every rupiah karena produktivitas naik.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      icon: Zap,
      color: 'from-primary-500 to-primary-700',
    },
  ];

  const stats = [
    { icon: Users, value: '5,000+', label: 'pelanggan aktif' },
    { icon: TrendingDown, value: '4 kg', label: 'rata-rata turun dalam bulan pertama (weight loss)' },
    { icon: Repeat, value: '92%', label: 'pelanggan memperpanjang setelah trial' },
  ];

  return (
    <section id="testimoni" className="py-20 lg:py-28 bg-gradient-to-b from-white to-primary-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Testimoni"
          title="Hasil Nyata dari Pelanggan Kami"
          subtitle="Bukan janji, tapi bukti"
        />

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Header with gradient */}
              <div className={`bg-gradient-to-r ${testimonial.color} p-6 text-white`}>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-3 border-white/30"
                      loading="lazy"
                    />
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <testimonial.icon className="w-4 h-4 text-gray-800" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-nunito font-bold text-lg">
                      {testimonial.name}, {testimonial.age} tahun
                    </h3>
                    <p className="text-white/80 text-sm">{testimonial.profession}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Program Badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">
                    {testimonial.program}
                  </span>
                </div>

                {/* Result */}
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-accent-500" />
                  <span className="font-bold text-gray-900">{testimonial.result}</span>
                </div>

                {/* Quote */}
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary-100" />
                  <p className="text-gray-600 leading-relaxed pl-4 italic">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 mt-4 pt-4 border-t border-gray-100">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-accent-500 fill-accent-500"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Testimonial Placeholder */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-16">
          <div className="grid lg:grid-cols-2">
            {/* Video Thumbnail */}
            <div className="relative aspect-video lg:aspect-auto bg-gray-900">
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
                alt="Video testimonial"
                className="w-full h-full object-cover opacity-70"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-xl hover:bg-white hover:scale-110 transition-all">
                  <Play className="w-8 h-8 text-primary-600 ml-1" />
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block px-3 py-1 bg-white/90 rounded-full text-sm font-semibold text-gray-800">
                  Video Testimonial
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="font-nunito text-2xl font-bold text-gray-900 mb-4">
                Dengar Langsung dari Mereka
              </h3>
              <p className="text-gray-600 mb-6">
                Kami percaya transparansi. Dengarkan langsung pengalaman pelanggan kami dalam video testimonial berikut. Tidak ada script, hanya cerita nyata.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700"
              >
                <Play className="w-5 h-5" />
                Tonton Video (3:45)
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-primary-100 flex items-center justify-center mb-4">
                <stat.icon className="w-7 h-7 text-primary-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
