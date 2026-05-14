import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { Heart, Shield, Users, Star } from 'lucide-react';

const stats = [
  { icon: Heart, value: '10+', label: 'Лет опыта' },
  { icon: Users, value: '500+', label: 'Выпускников' },
  { icon: Shield, value: '15', label: 'Педагогов' },
  { icon: Star, value: '98%', label: 'Довольных родителей' },
];

export default function AboutPreview() {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden">
              <img
                src="/images/gallery/play-2.jpg"
                alt="Воспитатель и ребёнок в детском саду"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-heading font-semibold text-xl">Уютная атмосфера</p>
                <p className="text-white/80 text-sm">и современные условия</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">О нас</p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-6">
              Создаём пространство для{' '}
              <span className="text-secondary-teal">развития и радости</span>
            </h2>
            <p className="text-text-gray leading-relaxed mb-6">
              Планета детства — это не просто детский сад. Это образовательный центр, где каждый ребёнок
              получает внимание, заботу и качественное развитие. Наши программы сочетают
              современные педагогические методики с индивидуальным подходом.
            </p>
            <p className="text-text-gray leading-relaxed mb-8">
              Мы верим, что каждый ребёнок уникален и талантлив. Наша задача — помочь раскрыть
              эти таланты и подготовить детей к успешному будущему.
            </p>
            <Button variant="secondary" as="link" href="/about">
              Узнать больше о нас
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-[24px] bg-bg-warm">
              <stat.icon size={32} className="text-primary-orange mx-auto mb-3" />
              <div className="text-3xl font-bold text-text-dark font-heading">{stat.value}</div>
              <div className="text-text-gray text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
