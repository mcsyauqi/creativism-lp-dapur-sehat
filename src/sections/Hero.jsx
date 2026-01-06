import { ArrowRight, Calculator, Clock, Truck, Star, ShieldCheck } from 'lucide-react';
import { Button, ButtonGroup } from '../components/Button';

export default function Hero() {
  const valuePropItems = [
    { icon: Calculator, text: 'Nutrisi Terhitung' },
    { icon: Clock, text: 'Fresh Setiap Hari' },
    { icon: Truck, text: 'Antar Gratis' },
  ];

  return (
    <section className="relative min-h-screen pt-20 lg:pt-0 overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-50/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-accent-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-100/40 rounded-full blur-2xl" />

        {/* Leaf patterns */}
        <svg className="absolute top-20 left-10 w-16 h-16 text-primary-200 opacity-50" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
        </svg>
        <svg className="absolute bottom-32 right-20 w-20 h-20 text-primary-200 opacity-40 rotate-45" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-12 lg:py-0">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md mb-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-primary-400 to-primary-600"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">
                Trusted by <span className="text-primary-600 font-bold">5,000+</span> Professionals di Jabodetabek
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-nunito text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Makan Sehat Setiap Hari,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-700">
                Tanpa Harus Masak
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Catering makanan sehat dengan menu yang dihitung nutrisinya, dimasak fresh setiap pagi, dan diantar langsung ke rumah atau kantor Anda. Cocok untuk diet, meal prep, atau siapapun yang ingin hidup lebih sehat.
            </p>

            {/* Value Props */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              {valuePropItems.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-primary-100"
                >
                  <item.icon className="w-5 h-5 text-primary-600" />
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <ButtonGroup className="justify-center lg:justify-start mb-8">
              <Button href="#menu" size="lg">
                Lihat Menu & Harga
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="https://wa.me/62812NUTRISI" variant="secondary" size="lg">
                Konsultasi Gratis
              </Button>
            </ButtonGroup>

            {/* Trust Elements */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 text-accent-500 fill-accent-500" />
                <span className="font-semibold">4.9/5</span>
                <span className="text-gray-400">dari 2,500+ reviews</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-primary-600" />
                <span>Sertifikasi BPOM & Halal MUI</span>
              </div>
            </div>
          </div>

          {/* Food Collage */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Bowl */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
                    alt="Healthy salad bowl"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating Food Items */}
              <div className="absolute top-0 right-0 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shadow-xl border-4 border-white animate-float">
                <img
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80"
                  alt="Healthy breakfast"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white animate-float" style={{ animationDelay: '1s' }}>
                <img
                  src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80"
                  alt="Grilled salmon"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="absolute top-1/4 -left-4 w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shadow-xl border-4 border-white animate-float" style={{ animationDelay: '0.5s' }}>
                <img
                  src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80"
                  alt="Smoothie bowl"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Calorie Badge */}
              <div className="absolute bottom-8 right-0 bg-white rounded-2xl shadow-xl px-4 py-3 border border-primary-100">
                <div className="text-xs text-gray-500 mb-1">Daily Calories</div>
                <div className="text-2xl font-bold text-primary-600">1,350 kcal</div>
                <div className="text-xs text-gray-500">Perfectly balanced</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-gray-400">
        <span className="text-sm">Scroll untuk explore</span>
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gray-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
