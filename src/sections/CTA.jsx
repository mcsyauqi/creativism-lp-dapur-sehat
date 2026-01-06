import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section
      id="order"
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

        {/* Food illustration elements */}
        <svg className="absolute top-10 right-20 w-24 h-24 text-white/10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
        </svg>
        <svg className="absolute bottom-20 left-10 w-20 h-20 text-white/10 rotate-45" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Start your healthy journey today
        </div>

        {/* Headline */}
        <h2 className="font-nunito text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Siap Mulai Perjalanan Sehat Anda?
        </h2>

        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
          Bergabung dengan 5,000+ profesional yang sudah merasakan kemudahan makan sehat bersama Dapur Nutrisi.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          {/* Primary CTA */}
          <a
            href="#harga"
            className="group flex items-center gap-3 px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            Order Sekarang
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Secondary CTA */}
          <a
            href="https://wa.me/62812NUTRISI"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full border-2 border-white/30 hover:bg-white/20 transition-all"
          >
            <Sparkles className="w-5 h-5" />
            Coba Trial 3 Hari - Rp 399.000
          </a>
        </div>

        {/* Trial description */}
        <p className="text-white/70 text-sm mb-8">
          Rasakan dulu sebelum commit. Pilih program dan mulai minggu depan.
        </p>

        {/* Guarantee */}
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-2xl">
          <ShieldCheck className="w-6 h-6 text-accent-400" />
          <span className="text-white font-medium">
            Tidak puas? <span className="text-accent-300">Money back guarantee</span> untuk 3 hari pertama.
          </span>
        </div>
      </div>
    </section>
  );
}
