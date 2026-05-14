'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '@/data/gallery';

const categories = ['Все', ...Array.from(new Set(galleryImages.map((img) => img.category)))];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'Все'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevLightbox = () => {
    if (lightboxIndex !== null) {
      const total = filtered.length;
      setLightboxIndex((lightboxIndex - 1 + total) % total);
    }
  };

  const nextLightbox = () => {
    if (lightboxIndex !== null) {
      const total = filtered.length;
      setLightboxIndex((lightboxIndex + 1) % total);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-[40px] font-button text-sm font-semibold transition-all duration-300 ${
              activeCategory === cat
                ? 'bg-primary-orange text-white shadow-[0_4px_12px_rgba(244,162,97,0.3)]'
                : 'bg-bg-light text-text-gray hover:bg-primary-light hover:text-text-dark'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => openLightbox(idx)}
            className="aspect-square rounded-[16px] overflow-hidden cursor-pointer group relative"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end p-3">
              <span className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                {img.alt}
              </span>
            </div>
          </div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-primary-orange transition-colors z-10"
            aria-label="Закрыть"
          >
            <X size={32} />
          </button>

          <button
            onClick={prevLightbox}
            className="absolute left-2 sm:left-4 text-white hover:text-primary-orange transition-colors z-10"
            aria-label="Предыдущее"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="relative max-w-3xl w-full aspect-square">
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="absolute inset-0 w-full h-full object-contain"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
              <p className="text-white font-heading font-semibold text-lg">{filtered[lightboxIndex].alt}</p>
              <p className="text-white/60 text-sm">{filtered[lightboxIndex].category}</p>
            </div>
          </div>

          <button
            onClick={nextLightbox}
            className="absolute right-2 sm:right-4 text-white hover:text-primary-orange transition-colors z-10"
            aria-label="Следующее"
          >
            <ChevronRight size={28} />
          </button>

          <div className="absolute bottom-4 right-4 text-white/60 text-sm z-10">
            {lightboxIndex + 1} / {filtered.length}
          </div>
        </div>
      )}
    </div>
  );
}
