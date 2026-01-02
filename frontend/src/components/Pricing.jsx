import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './ui/button';

export const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '2.000.000',
      period: 'per bulan',
      description: 'Cocok untuk kompleks kecil hingga menengah',
      features: [
        'Pengelolaan iuran otomatis',
        'Notifikasi pembayaran via WhatsApp',
        'Laporan keuangan dasar',
        'Manajemen hingga 100 unit',
        'Support email',
        'Database warga',
        '1 Admin user'
      ],
      popular: false,
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Premium',
      price: '3.000.000',
      period: 'per bulan',
      description: 'Solusi lengkap untuk kompleks besar',
      features: [
        'Semua fitur Basic',
        'Notifikasi via WhatsApp & Email',
        'Laporan keuangan advanced',
        'Manajemen unlimited unit',
        'Support prioritas 24/7',
        'Multiple kompleks',
        'Unlimited admin users',
        'Custom branding',
        'API integration',
        'Training & onboarding'
      ],
      popular: true,
      gradient: 'from-green-500 to-blue-600'
    }
  ];

  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Harga <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Berlangganan</span>
          </h2>
          <p className="text-lg text-gray-600">
            Pilih paket yang sesuai dengan kebutuhan kompleks Anda. Tanpa biaya tersembunyi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.popular 
                  ? 'bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-500 shadow-2xl scale-105' 
                  : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Paling Populer
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-gray-600 text-lg">Rp</span>
                  <span className={`text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">{plan.period}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <Check className="text-green-600" size={20} />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={scrollToDemo}
                className={`w-full py-6 text-lg font-semibold ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white'
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                }`}
              >
                Pilih {plan.name}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Butuh paket khusus untuk kebutuhan enterprise? {' '}
            <a href="https://wa.me/6287887878797" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-semibold">
              Hubungi kami
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
