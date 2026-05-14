import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import GalleryGrid from '@/components/gallery/GalleryGrid';

export const metadata: Metadata = {
  title: 'Галерея — Планета детства',
  description: 'Фотогалерея детского образовательного центра Планета детства.',
};

export default function GalleryPage() {
  return (
    <>
      <Section className="bg-bg-warm pt-8">
        <Container>
          <div className="text-center mb-4">
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Галерея</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-4">
              Наша жизнь в фотографиях
            </h1>
            <p className="text-text-gray max-w-2xl mx-auto">
              Загляните в повседневную жизнь нашего центра: игры, занятия, праздники и будни.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <GalleryGrid />
        </Container>
      </Section>
    </>
  );
}
