import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const info = [
  {
    icon: MapPin,
    title: 'Адрес',
    content: 'Москва, ул. Детская, д. 15',
    description: '5 минут от метро «Детская»',
  },
  {
    icon: Phone,
    title: 'Телефон',
    content: '+7 (495) 123-45-67',
    description: 'Звоните с 8:00 до 19:00',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'info@planetadetstva.center',
    description: 'Ответим в течение дня',
  },
  {
    icon: Clock,
    title: 'Режим работы',
    content: 'Пн–Пт: 8:00 – 19:00',
    description: 'Сб: 10:00 – 16:00, Вс: выходной',
  },
];

export default function ContactInfo() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {info.map((item) => (
        <div
          key={item.title}
          className="bg-bg-warm rounded-[16px] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
        >
          <item.icon size={24} className="text-primary-orange mb-3" />
          <h4 className="font-heading font-semibold text-text-dark mb-1">{item.title}</h4>
          <p className="text-text-dark text-sm font-medium">{item.content}</p>
          <p className="text-text-gray text-xs mt-0.5">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
