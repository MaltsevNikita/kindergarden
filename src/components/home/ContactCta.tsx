import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function ContactCta() {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-bg-light">
      <Container>
        <div className="bg-gradient-to-r from-primary-orange to-primary-dark rounded-[24px] p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
            Запишитесь на экскурсию
          </h2>
          <p className="text-white/90 text-lg max-w-xl mx-auto mb-8">
            Приходите познакомиться с нашим центром, задать вопросы и увидеть всё своими глазами.
            Экскурсия проводится бесплатно в удобное для вас время.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              as="link"
              href="/contacts"
              className="!bg-white !text-primary-dark hover:!bg-gray-100 !shadow-none"
            >
              Записаться
            </Button>
            <a
              href="tel:+74951234567"
              className="inline-flex items-center justify-center font-button text-base font-semibold border-2 border-white text-white px-7 py-3 rounded-[40px] hover:bg-white hover:text-primary-dark transition-all duration-300 ease-in-out no-underline"
            >
              +7 (495) 123-45-67
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
