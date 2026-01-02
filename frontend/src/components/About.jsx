import React from 'react';
import { Shield, TrendingUp, Users, Zap } from 'lucide-react';

export const About = () => {
  const benefits = [
    {
      icon: Zap,
      title: 'Otomatis & Efisien',
      description: 'Sistem otomatis mengurangi pekerjaan manual hingga 80%, hemat waktu dan tenaga pengurus.'
    },
    {
      icon: Shield,
      title: 'Aman & Terpercaya',
      description: 'Data terenkripsi dengan standar keamanan internasional, backup otomatis setiap hari.'
    },
    {
      icon: TrendingUp,
      title: 'Laporan Real-Time',
      description: 'Pantau keuangan dan status pembayaran kapan saja, dimana saja dengan dashboard interaktif.'
    },
    {
      icon: Users,
      title: 'Mudah Digunakan',
      description: 'Interface intuitif yang mudah dipahami warga dan pengurus tanpa training khusus.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tentang <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Sistem IPL</span>
          </h2>
          <p className="text-lg text-gray-600">
            Sistem IPL adalah solusi digital modern yang dirancang khusus untuk mempermudah pengelolaan 
            Iuran Pemeliharaan Lingkungan di kompleks perumahan dan apartemen. Dengan teknologi cloud 
            terkini, kami membantu ribuan kompleks di seluruh Indonesia mengelola keuangan mereka 
            dengan lebih transparan dan efisien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-blue-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
