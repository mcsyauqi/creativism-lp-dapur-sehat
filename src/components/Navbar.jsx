import { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#program', label: 'Program' },
    { href: '#menu', label: 'Menu' },
    { href: '#cara-kerja', label: 'Cara Kerja' },
    { href: '#harga', label: 'Harga' },
    { href: '#testimoni', label: 'Testimoni' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-600/30 transition-shadow">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-nunito font-bold text-lg text-primary-700 leading-tight">
                Dapur Nutrisi
              </span>
              <span className="text-xs text-gray-500 hidden sm:block">
                Makan Sehat Tanpa Ribet
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-primary-600 font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary-600 hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/62812NUTRISI"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
            >
              Konsultasi
            </a>
            <a
              href="#order"
              className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-primary-600/30 transition-all hover:-translate-y-0.5"
            >
              Order Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-primary-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-96 pb-4' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-2 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-gray-100">
              <a
                href="https://wa.me/62812NUTRISI"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-center text-primary-600 font-semibold border border-primary-600 rounded-full hover:bg-primary-50 transition-colors"
              >
                Konsultasi Gratis
              </a>
              <a
                href="#order"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-center bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-full"
              >
                Order Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
