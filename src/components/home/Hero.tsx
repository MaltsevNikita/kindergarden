'use client';

import { useState, useEffect, useCallback } from 'react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

const slides = [
  { src: '/images/team/elena.jpg', title: 'Счастливое детство', subtitle: 'начинается здесь' },
  { src: '/images/team/olga.jpg', title: 'Профессиональные педагоги', subtitle: 'с опытом и любовью' },
  { src: '/images/team/marina.jpg', title: 'Индивидуальный подход', subtitle: 'к каждому ребёнку' },
  { src: '/images/gallery/play-2.jpg', title: 'Игры и развитие', subtitle: 'в уютной атмосфере' },
  { src: '/images/team/ekaterina.jpg', title: 'Английский язык', subtitle: 'с ранних лет' },
  { src: '/images/gallery/class-1.jpg', title: 'Подготовка к школе', subtitle: 'успешный старт' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="bg-bg-warm py-12 md:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary-orange font-semibold text-sm sm:text-base lg:text-lg mb-2 font-heading">
              Добро пожаловать в Планета детства
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-4 sm:mb-6">
              Место, где каждый{' '}
              <span className="text-primary-orange">ребёнок</span>{' '}
              раскрывает свой потенциал
            </h1>
            <p className="text-text-gray text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Современный детский образовательный центр с индивидуальным подходом к каждому ребёнку.
              Развитие, творчество и счастливое детство под присмотром опытных педагогов.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button as="link" href="/contacts">Записаться на экскурсию</Button>
              <Button variant="secondary" as="link" href="/programs">Наши программы</Button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg">
            <div className="relative w-full aspect-square rounded-[24px] overflow-hidden">
              {slides.map((slide, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    i === current ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              ))}
              <div className="absolute bottom-6 left-6 text-white z-10">
                <p className="font-heading font-semibold text-xl">{slides[current].title}</p>
                <p className="text-white/80 text-sm">{slides[current].subtitle}</p>
              </div>
              <div className="absolute bottom-6 right-6 flex gap-2 z-10">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === current ? 'bg-white w-5' : 'bg-white/50'
                    }`}
                    aria-label={`Слайд ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
