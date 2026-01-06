import { Leaf, Mail, Phone, MapPin, Instagram, Clock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const menuLinks = [
    { label: 'Program Weight Loss', href: '#program' },
    { label: 'Program Muscle Gain', href: '#program' },
    { label: 'Program Balanced', href: '#program' },
    { label: 'Custom Program', href: '#program' },
    { label: 'Sample Menu', href: '#menu' },
  ];

  const infoLinks = [
    { label: 'Tentang Kami', href: '#' },
    { label: 'Tim Kami', href: '#' },
    { label: 'Coverage Area', href: '#' },
    { label: 'Karir', href: '#' },
    { label: 'Blog Nutrisi', href: '#' },
  ];

  return (
    <footer className="bg-primary-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-400" />
              </div>
              <div>
                <span className="font-nunito font-bold text-xl text-white">
                  Dapur Nutrisi
                </span>
              </div>
            </a>
            <p className="text-primary-200 text-sm mb-6">
              Makan Sehat Tanpa Ribet
            </p>

            {/* Certifications */}
            <div className="flex items-center gap-3">
              <div className="px-3 py-2 bg-white/10 rounded-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary-400" />
                <span className="text-sm font-medium">BPOM</span>
              </div>
              <div className="px-3 py-2 bg-white/10 rounded-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary-400" />
                <span className="text-sm font-medium">Halal MUI</span>
              </div>
            </div>
          </div>

          {/* Menu Column */}
          <div>
            <h3 className="font-nunito font-bold text-lg mb-4">Menu</h3>
            <ul className="space-y-3">
              {menuLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-200 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Column */}
          <div>
            <h3 className="font-nunito font-bold text-lg mb-4">Info</h3>
            <ul className="space-y-3">
              {infoLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-primary-200 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-nunito font-bold text-lg mb-4">Kontak</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/62812NUTRISI"
                  className="flex items-center gap-3 text-primary-200 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary-400" />
                  <span className="text-sm">0812-NUTRISI</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:order@dapurnutrisi.id"
                  className="flex items-center gap-3 text-primary-200 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary-400" />
                  <span className="text-sm">order@dapurnutrisi.id</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/dapurnutrisi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-200 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5 text-primary-400" />
                  <span className="text-sm">@dapurnutrisi</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-primary-200">
                <Clock className="w-5 h-5 text-primary-400" />
                <span className="text-sm">CS: 08:00 - 20:00 setiap hari</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-300">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <span>&copy; 2024 Dapur Nutrisi</span>
              <span className="hidden sm:inline">•</span>
              <span>Created by <a href="#" className="text-primary-200 hover:text-white">Creativism</a></span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors">
                Kebijakan Privasi
              </a>
              <span>|</span>
              <a href="#" className="hover:text-white transition-colors">
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
