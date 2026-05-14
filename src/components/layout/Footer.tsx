import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Camera, MessageCircle, PlayCircle } from 'lucide-react';
import Container from '@/components/ui/Container';
import { navItems } from '@/data/nav';

export default function Footer() {
  return (
    <footer className="bg-accent-dark text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-primary-orange text-3xl">✦</span>
              <span className="font-heading font-bold text-2xl text-white">Планета детства</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Детский образовательный центр. Создаём счастливое детство и готовим детей к успешному будущему.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-orange transition-colors" aria-label="Instagram">
                <Camera size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-orange transition-colors" aria-label="Facebook">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-orange transition-colors" aria-label="YouTube">
                <PlayCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-lg mb-4">Навигация</h4>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-300 hover:text-primary-orange transition-colors text-sm no-underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-lg mb-4">Контакты</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+74951234567" className="flex items-center gap-2 text-gray-300 hover:text-primary-orange transition-colors text-sm no-underline">
                <Phone size={16} className="text-primary-orange flex-shrink-0" />
                +7 (495) 123-45-67
              </a>
              <a href="mailto:info@kiddy.center" className="flex items-center gap-2 text-gray-300 hover:text-primary-orange transition-colors text-sm no-underline">
                <Mail size={16} className="text-primary-orange flex-shrink-0" />
info@planetadetstva.center
              </a>
              <div className="flex items-start gap-2 text-gray-300 text-sm">
                <MapPin size={16} className="text-primary-orange flex-shrink-0 mt-0.5" />
                Москва, ул. Детская, 15
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-lg mb-4">Часы работы</h4>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Clock size={16} className="text-primary-orange flex-shrink-0" />
                Пн–Пт: 8:00 – 19:00
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Clock size={16} className="text-primary-orange flex-shrink-0" />
                Сб: 10:00 – 16:00
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <Clock size={16} className="text-primary-orange flex-shrink-0" />
                Вс: выходной
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Планета детства — Детский образовательный центр. Все права защищены.
        </div>
      </Container>
    </footer>
  );
}
