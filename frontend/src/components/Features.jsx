import React from 'react';
import { CreditCard, Bell, FileText, Users } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      icon: CreditCard,
      title: 'Pengelolaan Iuran Otomatis',
      description: 'Sistem mencatat dan mengelola pembayaran iuran secara otomatis. Terintegrasi dengan berbagai metode pembayaran digital.',
      highlights: ['Auto-record pembayaran', 'Multiple payment gateway', 'Riwayat transaksi lengkap']
    },
    {
      icon: Bell,
      title: 'Notifikasi Pembayaran',
      description: 'Kirim pengingat otomatis ke warga via WhatsApp atau email. Customizable sesuai kebutuhan kompleks Anda.',
      highlights: ['WhatsApp & Email notification', 'Jadwal pengingat otomatis', 'Template pesan custom']
    },
    {
      icon: FileText,
      title: 'Laporan Keuangan',
      description: 'Generate laporan keuangan lengkap dengan satu klik. Export ke Excel atau PDF untuk keperluan rapat atau audit.',
      highlights: ['Dashboard real-time', 'Export Excel & PDF', 'Grafik & visualisasi data']
    },
    {
      icon: Users,
      title: 'Manajemen Warga',
      description: 'Database warga terpusat dengan informasi lengkap. Mudah update data dan pantau status pembayaran setiap unit.',
      highlights: ['Database terpusat', 'Status pembayaran per unit', 'Import/export data warga']
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Fitur <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Unggulan</span>
          </h2>
          <p className="text-lg text-gray-600">
            Semua yang Anda butuhkan untuk mengelola IPL kompleks dalam satu platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-white" size={32} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
