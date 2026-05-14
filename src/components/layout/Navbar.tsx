'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/nav';
import Container from '@/components/ui/Container';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm py-4 md:py-5">
      <Container>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 font-heading font-bold text-xl sm:text-2xl text-primary-dark no-underline">
            <span className="text-primary-orange text-3xl">✦</span>
            Планета детства
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-body font-medium text-base transition-colors duration-300 no-underline ${
                  pathname === item.href
                    ? 'text-primary-orange'
                    : 'text-text-dark hover:text-primary-orange'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="lg:hidden p-2 text-text-dark hover:text-primary-orange transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Меню"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`font-body font-medium text-base py-2 no-underline transition-colors ${
                  pathname === item.href
                    ? 'text-primary-orange'
                    : 'text-text-dark hover:text-primary-orange'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
