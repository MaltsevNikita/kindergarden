'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import { testimonials } from '@/data/testimonials';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-bg-warm">
      <Container>
        <div className="text-center mb-12">
          <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Отзывы</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-4">
            Что говорят родители
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.08)] text-center relative">
            <div className="text-5xl text-primary-orange/20 font-heading leading-none mb-4">&ldquo;</div>
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={18} className="text-accent-yellow fill-accent-yellow" />
              ))}
            </div>
            <p className="text-text-dark text-lg leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
            <div>
              <p className="font-heading font-semibold text-text-dark">{t.name}</p>
              <p className="text-text-gray text-sm">{t.role}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-text-dark hover:text-primary-orange hover:border-primary-orange transition-colors"
              aria-label="Предыдущий отзыв"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? 'bg-primary-orange w-6' : 'bg-gray-300'
                  }`}
                  aria-label={`Отзыв ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-text-dark hover:text-primary-orange hover:border-primary-orange transition-colors"
              aria-label="Следующий отзыв"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
