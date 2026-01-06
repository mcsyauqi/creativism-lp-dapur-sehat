import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Berapa lama makanan bisa bertahan?',
      answer:
        'Makanan kami fresh tanpa pengawet, best consumed di hari yang sama. Tapi bisa disimpan di kulkas sampai 24 jam. Untuk freeze, beberapa menu bisa bertahan hingga 3 hari - kami akan beri label mana yang freezer-safe.',
    },
    {
      question: 'Bagaimana jika saya punya alergi makanan?',
      answer:
        'Saat order, Anda bisa specify semua alergi dan makanan yang tidak disukai. Tim kami akan adjust menu atau substitute ingredients. Untuk alergi severe, kami rekomendasikan konsultasi dengan nutritionist kami dulu.',
    },
    {
      question: 'Apakah bisa skip hari tertentu?',
      answer:
        'Untuk paket mingguan dan bulanan, Anda bisa skip maksimal 2 hari per minggu dengan notice minimal 2 hari sebelumnya. Hari yang di-skip akan dicompensate di minggu berikutnya.',
    },
    {
      question: 'Apakah porsinya cukup mengenyangkan?',
      answer:
        'Porsi kami dihitung untuk membuat kenyang sesuai target kalori masing-masing program. Jika merasa kurang, kami bisa adjust di order berikutnya. Kebanyakan customer bilang porsinya pas bahkan lebih dari expected.',
    },
    {
      question: 'Bagaimana cara cancel subscription?',
      answer:
        'Untuk paket bulanan, bisa cancel dengan notice 7 hari sebelum renewal. Refund pro-rata untuk hari yang belum terdeliver. Tidak ada penalty fee. Kami percaya hasil kerja kami yang akan membuat Anda stay.',
    },
    {
      question: 'Apakah menu halal?',
      answer:
        'Ya, semua menu kami sudah bersertifikasi Halal MUI. Kami juga terdaftar di BPOM untuk menjamin keamanan dan kualitas makanan.',
    },
    {
      question: 'Bagaimana jika makanan tidak sampai atau rusak?',
      answer:
        'Jika makanan tidak sampai atau sampai dalam kondisi rusak, kami akan mengganti 100% di delivery berikutnya atau refund penuh untuk hari tersebut. Cukup kirim foto bukti via WhatsApp kami.',
    },
    {
      question: 'Apakah bisa pesan untuk weekend?',
      answer:
        'Untuk paket bulanan, default hanya weekdays (Senin-Jumat). Tapi kami juga menyediakan add-on weekend dengan biaya tambahan. Untuk paket harian dan mingguan, bisa termasuk weekend.',
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="FAQ"
          title="Pertanyaan Umum"
          subtitle="Jawaban untuk pertanyaan yang sering ditanyakan"
        />

        {/* FAQ Accordion */}
        <div className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? 'border-primary-200 shadow-lg'
                  : 'border-gray-200 hover:border-primary-100'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="flex items-center justify-between w-full p-6 text-left"
              >
                <span className="font-nunito font-bold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-primary-600 rotate-180'
                      : 'bg-gray-100'
                  }`}
                >
                  <ChevronDown
                    className={`w-5 h-5 transition-colors ${
                      openIndex === index ? 'text-white' : 'text-gray-600'
                    }`}
                  />
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="bg-primary-50 rounded-3xl p-8 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-100 flex items-center justify-center mb-4">
            <MessageCircle className="w-8 h-8 text-primary-600" />
          </div>
          <h3 className="font-nunito text-xl font-bold text-gray-900 mb-2">
            Masih ada pertanyaan?
          </h3>
          <p className="text-gray-600 mb-6">
            Tim customer service kami siap membantu Anda setiap hari dari jam 08:00 - 20:00
          </p>
          <a
            href="https://wa.me/62812NUTRISI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Chat via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
