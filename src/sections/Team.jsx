import { Award, GraduationCap, Users, Video, Quote } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function Team() {
  const teamMembers = [
    {
      name: 'Chef Hendra',
      role: 'Head Chef',
      background: '15 tahun pengalaman di hotel bintang 5',
      quote:
        'Saya buktikan bahwa healthy food tidak harus boring. Setiap menu saya buat dengan standar restoran fine dining.',
      avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80',
      credentials: [
        { icon: Award, text: 'Certified Executive Chef' },
        { icon: GraduationCap, text: 'Le Cordon Bleu Graduate' },
      ],
    },
    {
      name: 'Dr. Anita, RD',
      role: 'Head Nutritionist',
      background: 'Registered Dietitian, S2 Gizi Klinik UI',
      quote:
        'Setiap program kami berbasis evidence-based nutrition. Tidak ada diet fad, hanya prinsip nutrisi yang proven.',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
      credentials: [
        { icon: GraduationCap, text: 'S2 Gizi Klinik UI' },
        { icon: Award, text: 'Registered Dietitian' },
      ],
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Tim Kami"
          title="Tim di Balik Setiap Hidangan"
          subtitle="Profesional berpengalaman yang berkomitmen pada kualitas"
        />

        {/* Main Team */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-32 h-32 rounded-2xl object-cover shadow-lg"
                      loading="lazy"
                    />
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shadow-lg">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="text-center sm:text-left">
                    <h3 className="font-nunito text-2xl font-bold text-gray-900">
                      {member.name}
                    </h3>
                    <p className="text-primary-600 font-semibold mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4">{member.background}</p>

                    {/* Credentials */}
                    <div className="flex flex-wrap gap-2">
                      {member.credentials.map((cred, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white rounded-full text-xs font-medium text-gray-700 shadow-sm"
                        >
                          <cred.icon className="w-3.5 h-3.5 text-primary-600" />
                          {cred.text}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="mt-6 relative">
                  <Quote className="absolute -top-2 left-0 w-8 h-8 text-primary-200" />
                  <p className="text-gray-700 italic pl-6 leading-relaxed">
                    "{member.quote}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Operations Team */}
        <div className="bg-primary-700 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-nunito text-2xl font-bold">Tim Operasional</h3>
              </div>
              <p className="text-white/80 mb-6 leading-relaxed">
                Didukung oleh <span className="font-bold text-white">20+ staff kitchen</span> yang dedicated dan{' '}
                <span className="font-bold text-white">tim delivery</span> yang reliable. Setiap hari, tim kami bekerja mulai jam 4 pagi untuk memastikan makanan Anda fresh dan sampai tepat waktu.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">20+</div>
                  <div className="text-white/60 text-sm">Kitchen Staff</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-white/60 text-sm">Delivery Riders</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">4 AM</div>
                  <div className="text-white/60 text-sm">Start Time</div>
                </div>
              </div>
            </div>

            {/* Kitchen Tour CTA */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                alt="Kitchen"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <a
                  href="#"
                  className="flex items-center gap-3 px-6 py-3 bg-white rounded-full text-gray-900 font-semibold hover:bg-gray-100 transition-colors"
                >
                  <Video className="w-5 h-5 text-primary-600" />
                  Virtual Kitchen Tour
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
