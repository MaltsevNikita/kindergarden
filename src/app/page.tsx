import Hero from '@/components/home/Hero';
import AboutPreview from '@/components/home/AboutPreview';
import ProgramsGrid from '@/components/home/ProgramsGrid';
import WhyUs from '@/components/home/WhyUs';
import Testimonials from '@/components/home/Testimonials';
import GalleryPreview from '@/components/home/GalleryPreview';
import ContactCta from '@/components/home/ContactCta';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ProgramsGrid />
      <WhyUs />
      <Testimonials />
      <GalleryPreview />
      <ContactCta />
    </>
  );
}
