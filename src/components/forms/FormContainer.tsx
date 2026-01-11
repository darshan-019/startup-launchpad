import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FormContainerProps {
  children: ReactNode;
  className?: string;
}

export function FormContainer({ children, className }: FormContainerProps) {
  return (
    <div
      className={cn(
        'bg-card rounded-2xl shadow-large border border-border',
        'p-6 md:p-8 lg:p-10',
        'max-w-3xl mx-auto',
        'animate-fade-in-scale',
        className
      )}
    >
      {children}
    </div>
  );
}
