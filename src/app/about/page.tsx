import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { team } from '@/data/team';
import { Target, Eye, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'О нас — Планета детства',
  description: 'Узнайте о нашем детском образовательном центре, миссии и команде педагогов.',
};

const values = [
  {
    icon: Target,
    title: 'Наша миссия',
    text: 'Создать пространство, где каждый ребёнок чувствует себя счастливым, защищённым и мотивированным к познанию мира. Мы помогаем детям раскрыть свои таланты и подготовиться к успешному будущему.',
  },
  {
    icon: Eye,
    title: 'Наше видение',
    text: 'Стать лучшим детским образовательным центром, где современные методики сочетаются с традиционными ценностями, а каждый ребёнок получает индивидуальный подход.',
  },
  {
    icon: Heart,
    title: 'Наши ценности',
    text: 'Любовь к детям, профессионализм, безопасность, творчество и уважение к личности каждого ребёнка. Мы создаём среду, в которой дети растут уверенными и счастливыми.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Section className="bg-bg-warm pt-8">
        <Container>
          <div className="text-center mb-4">
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">О нас</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight">
              Детский образовательный центр Планета детства
            </h1>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6">
                <div className="w-16 h-16 rounded-[16px] bg-bg-warm flex items-center justify-center mx-auto mb-4">
                  <v.icon size={32} className="text-primary-orange" />
                </div>
                <h2 className="font-heading font-semibold text-xl text-text-dark mb-3">{v.title}</h2>
                <p className="text-text-gray text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-bg-light">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-4">
              Наша команда
            </h2>
            <p className="text-text-gray max-w-2xl mx-auto">
              Опытные педагоги, которые любят своё дело и находят подход к каждому ребёнку.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 ring-2 ring-primary-light">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-heading font-semibold text-lg text-text-dark">{member.name}</h3>
                <p className="text-primary-orange font-medium text-sm mb-3">{member.role}</p>
                <p className="text-text-gray text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
