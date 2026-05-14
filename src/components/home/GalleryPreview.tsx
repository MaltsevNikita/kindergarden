import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { galleryImages } from '@/data/gallery';

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 4);

  return (
    <section className="py-16 md:py-20 lg:py-24">
      <Container>
        <div className="text-center mb-12">
          <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Галерея</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark leading-tight mb-4">
            Наш день в фотографиях
          </h2>
          <p className="text-text-gray max-w-2xl mx-auto">
            Загляните в нашу жизнь — как мы играем, учимся и растём.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {preview.map((img) => (
            <div
              key={img.id}
              className="aspect-square rounded-[16px] overflow-hidden relative group cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium text-sm px-4 text-center">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="secondary" as="link" href="/gallery">
            Смотреть все фото
          </Button>
        </div>
      </Container>
    </section>
  );
}
