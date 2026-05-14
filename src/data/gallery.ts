export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  { id: '1', src: '/images/gallery/play-1.jpg', alt: 'Дети играют в игровой комнате', category: 'Игры' },
  { id: '2', src: '/images/gallery/art-1.jpg', alt: 'Занятие творчеством', category: 'Творчество' },
  { id: '3', src: '/images/gallery/sports-1.jpg', alt: 'Физкультурное занятие', category: 'Спорт' },
  { id: '4', src: '/images/gallery/music-1.jpg', alt: 'Музыкальное занятие', category: 'Музыка' },
  { id: '5', src: '/images/gallery/play-2.jpg', alt: 'Прогулка на площадке', category: 'Игры' },
  { id: '6', src: '/images/gallery/art-2.jpg', alt: 'Выставка детских рисунков', category: 'Творчество' },
  { id: '7', src: '/images/gallery/class-1.jpg', alt: 'Занятие по подготовке к школе', category: 'Обучение' },
  { id: '8', src: '/images/gallery/party-1.jpg', alt: 'Праздник осени', category: 'Праздники' },
  { id: '9', src: '/images/gallery/sports-2.jpg', alt: 'Весёлые старты', category: 'Спорт' },
  { id: '10', src: '/images/gallery/class-2.jpg', alt: 'Занятие английским языком', category: 'Обучение' },
  { id: '11', src: '/images/gallery/party-2.jpg', alt: 'Новогодний утренник', category: 'Праздники' },
  { id: '12', src: '/images/gallery/music-2.jpg', alt: 'Детский оркестр', category: 'Музыка' },
];

