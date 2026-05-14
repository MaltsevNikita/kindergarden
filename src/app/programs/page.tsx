import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { programs } from '@/data/programs';
import ProgramCard from '@/components/programs/ProgramCard';

export const metadata: Metadata = {
  title: 'Программы — Планета детства',
  description: 'Образовательные программы для детей от 1.5 до 7 лет: раннее развитие, подготовка к школе, творчество, спорт, английский язык.',
};

export default function ProgramsPage() {
  return (
    <>
      <Section className="bg-bg-warm pt-8">
        <Container>
          <div className="text-center mb-4">
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Программы</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-4">
              Наши образовательные программы
            </h1>
            <p className="text-text-gray max-w-2xl mx-auto">
              Мы предлагаем комплексные программы развития для детей разных возрастов.
              Каждая программа разработана с учётом возрастных особенностей и современных методик.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
