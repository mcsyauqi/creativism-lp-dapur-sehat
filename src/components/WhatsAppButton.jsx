import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/62812NUTRISI?text=Halo%20Dapur%20Nutrisi%2C%20saya%20ingin%20bertanya%20tentang%20program%20catering%20sehat."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat via WhatsApp"
    >
      {/* Pulse Animation */}
      <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25" />

      {/* Button */}
      <div className="relative flex items-center gap-3 pl-4 pr-5 py-3 bg-green-500 rounded-full shadow-xl hover:shadow-2xl hover:bg-green-600 transition-all hover:scale-105">
        <MessageCircle className="w-6 h-6 text-white" />
        <span className="text-white font-semibold hidden sm:block">
          Chat Sekarang
        </span>
      </div>

      {/* Tooltip on hover for mobile */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none sm:hidden">
        <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
          Ada pertanyaan? Chat kami!
        </div>
      </div>
    </a>
  );
}
