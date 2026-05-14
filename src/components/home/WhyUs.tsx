import Container from '@/components/ui/Container';
import { Heart, Shield, Users, BookOpen, Smile, Sparkles } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    title: 'Любовь и забота',
    description: 'Каждый ребёнок окружён вниманием и теплом наших педагогов.',
  },
  {
    icon: Shield,
    title: 'Безопасность',
    description: 'Видеонаблюдение, охрана, безопасные материалы и игровые площадки.',
  },
  {
    icon: Users,
    title: 'Малая наполняемость',
    description: 'До 15 детей в группе — индивидуальный подход к каждому.',
  },
  {
    icon: BookOpen,
    title: 'Авторские методики',
    description: 'Современные образовательные программы от опытных педагогов.',
  },
  {
    icon: Smile,
    title: 'Адаптация без слёз',
    description: 'Мягкое привыкание к саду с поддержкой психолога.',
  },
  {
    icon: Sparkles,
    title: 'Развитие талантов',
    description: 'Творческие студии, спорт, музыка и английский язык.',
  },
];

export default function WhyUs() {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <Container>
        <div className="text-center mb-12">
          <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Почему Планета детства</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-4">
            Почему родители выбирают нас
          </h2>
          <p className="text-text-gray max-w-2xl mx-auto">
            Мы создали пространство, где детям комфортно, безопасно и интересно.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="p-6 rounded-[24px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
            >
              <div className="w-14 h-14 rounded-[16px] bg-bg-warm flex items-center justify-center mb-4">
                <reason.icon size={28} className="text-primary-orange" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-text-dark mb-2">{reason.title}</h3>
              <p className="text-text-gray text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
