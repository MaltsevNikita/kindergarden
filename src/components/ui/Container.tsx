import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full px-5`} style={{ maxWidth: '1200px' }}>
      <div className={className}>{children}</div>
    </div>
  );
}
