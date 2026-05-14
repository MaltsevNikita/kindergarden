export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Главная', href: '/' },
  { label: 'О нас', href: '/about' },
  { label: 'Программы', href: '/programs' },
  { label: 'Новости', href: '/blog' },
  { label: 'Галерея', href: '/gallery' },
  { label: 'Контакты', href: '/contacts' },
];

