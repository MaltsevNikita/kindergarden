import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
  className?: string;
  as?: 'button' | 'link';
  href?: string;
}

export default function Button({
  variant = 'primary',
  children,
  className = '',
  as = 'button',
  href,
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center font-button text-base font-semibold transition-all duration-300 ease-in-out cursor-pointer';

  const variantClasses = {
    primary:
      'bg-primary-orange text-white px-7 py-3 rounded-[40px] shadow-[0_4px_12px_rgba(244,162,97,0.3)] hover:bg-primary-dark hover:scale-[1.05]',
    secondary:
      'bg-transparent text-secondary-teal border-2 border-secondary-teal px-[26px] py-[10px] rounded-[40px] hover:bg-secondary-teal hover:text-white hover:scale-[1.05]',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (as === 'link' && href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
