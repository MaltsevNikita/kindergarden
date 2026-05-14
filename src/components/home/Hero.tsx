import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function Hero() {
  return (
    <section className="bg-bg-warm" style={{ padding: '80px 0' }}>
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">
              Добро пожаловать в KIDDY
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-6">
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
              <img
                src="/images/team/elena.jpg"
                alt="Воспитатель с светлой кожей в детском саду"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-heading font-semibold text-xl">Счастливое детство</p>
                <p className="text-white/80 text-sm">начинается здесь</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
