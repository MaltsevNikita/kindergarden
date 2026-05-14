import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import ContactForm from '@/components/contacts/ContactForm';
import ContactInfo from '@/components/contacts/ContactInfo';

export const metadata: Metadata = {
  title: 'Контакты — Планета детства',
  description: 'Свяжитесь с детским образовательным центром Планета детства. Запись на экскурсию, консультация, вопросы.',
};

export default function ContactsPage() {
  return (
    <>
      <Section className="bg-bg-warm pt-8">
        <Container>
          <div className="text-center mb-4">
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Контакты</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-4">
              Свяжитесь с нами
            </h1>
            <p className="text-text-gray max-w-2xl mx-auto">
              Запишитесь на экскурсию, задайте вопросы или просто позвоните нам. Мы всегда рады!
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
            <div className="space-y-6">
              <ContactInfo />
              <div className="rounded-[24px] overflow-hidden h-[250px] bg-bg-light">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.0!2d37.6!3d55.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQyJzAwLjAiTiAzNsKwMzYnMDAuMCJF!5e0!3m2!1sru!2sru!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Планета детства на карте"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
