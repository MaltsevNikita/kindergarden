'use client';

import { useState, FormEvent } from 'react';
import Button from '@/components/ui/Button';
import { Send } from 'lucide-react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
      <h3 className="font-heading font-semibold text-2xl text-text-dark mb-6">Свяжитесь с нами</h3>

      {submitted ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">✅</div>
          <p className="text-text-dark font-heading font-semibold text-xl mb-2">Спасибо за заявку!</p>
          <p className="text-text-gray">Мы свяжемся с вами в ближайшее время.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-1.5">
                Ваше имя
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Имя"
                className="w-full px-4 py-3 rounded-[16px] border border-gray-200 bg-bg-light text-text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all placeholder:text-gray-300"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-text-dark mb-1.5">
                Телефон
              </label>
              <input
                id="phone"
                type="tel"
                required
                placeholder="+7 (___) ___-__-__"
                className="w-full px-4 py-3 rounded-[16px] border border-gray-200 bg-bg-light text-text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all placeholder:text-gray-300"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="email@example.com"
              className="w-full px-4 py-3 rounded-[16px] border border-gray-200 bg-bg-light text-text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all placeholder:text-gray-300"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-text-dark mb-1.5">
              Сообщение
            </label>
            <textarea
              id="message"
              rows={4}
              required
              placeholder="Ваше сообщение..."
              className="w-full px-4 py-3 rounded-[16px] border border-gray-200 bg-bg-light text-text-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all placeholder:text-gray-300 resize-none"
            />
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            <Send size={18} className="mr-2" />
            Отправить сообщение
          </Button>
        </form>
      )}
    </div>
  );
}
