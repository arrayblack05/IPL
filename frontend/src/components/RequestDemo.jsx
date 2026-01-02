import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { saveDemoRequest } from '../mock';
import { Building2, Mail, Phone, User } from 'lucide-react';

export const RequestDemo = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    complexName: '',
    unitCount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock delay to simulate API call
    setTimeout(() => {
      saveDemoRequest(formData);
      
      toast({
        title: "Demo Request Berhasil!",
        description: "Tim kami akan menghubungi Anda dalam 1x24 jam.",
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        complexName: '',
        unitCount: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="demo" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Request <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Demo Gratis</span>
          </h2>
          <p className="text-lg text-gray-600">
            Isi form di bawah dan tim kami akan menghubungi Anda untuk demo lengkap
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Lengkap *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="pl-10 h-12 bg-white border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="pl-10 h-12 bg-white border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  No. Telepon *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="08123456789"
                    className="pl-10 h-12 bg-white border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Kompleks *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="text"
                    name="complexName"
                    value={formData.complexName}
                    onChange={handleChange}
                    required
                    placeholder="Kompleks ABC"
                    className="pl-10 h-12 bg-white border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Jumlah Unit
              </label>
              <Input
                type="number"
                name="unitCount"
                value={formData.unitCount}
                onChange={handleChange}
                placeholder="100"
                className="h-12 bg-white border-gray-300 focus:border-blue-500"
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pesan Tambahan
              </label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Ceritakan kebutuhan spesifik kompleks Anda..."
                rows={4}
                className="bg-white border-gray-300 focus:border-blue-500 resize-none"
              />
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white py-6 text-lg font-semibold"
            >
              {isSubmitting ? 'Mengirim...' : 'Request Demo Sekarang'}
            </Button>

            <p className="text-sm text-gray-600 text-center mt-4">
              Dengan mengirim form ini, Anda setuju dengan kebijakan privasi kami
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
