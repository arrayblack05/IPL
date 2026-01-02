import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { faqData } from '../mock';

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pertanyaan <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Yang Sering Ditanyakan</span>
          </h2>
          <p className="text-lg text-gray-600">
            Temukan jawaban untuk pertanyaan umum tentang Sistem IPL
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqData.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-2xl px-6 border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-blue-600 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Masih ada pertanyaan lain?</p>
          <a 
            href="https://wa.me/6287887878797" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block text-blue-600 hover:text-blue-700 font-semibold"
          >
            Hubungi tim support kami →
          </a>
        </div>
      </div>
    </section>
  );
};
