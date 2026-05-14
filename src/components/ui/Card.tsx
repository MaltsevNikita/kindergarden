import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] ${
        hover ? 'transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
