import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { programs } from '@/data/programs';
import ProgramCard from '@/components/programs/ProgramCard';

export default function ProgramsGrid() {
  const featured = programs.slice(0, 3);

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-bg-light">
      <Container>
        <div className="text-center mb-12">
          <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Наши программы</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-4">
            Образовательные программы
          </h2>
          <p className="text-text-gray max-w-2xl mx-auto">
            Мы предлагаем разнообразные программы развития для детей от 1.5 до 7 лет,
            разработанные опытными педагогами и психологами.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Button as="link" href="/programs">
            Все программы
          </Button>
        </div>
      </Container>
    </section>
  );
}
