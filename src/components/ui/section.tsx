import type { ReactNode } from 'react';
import { Container } from './container';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  firstAfterHeader?: boolean;
}

export function Section({
  children,
  className = '',
  containerClassName = '',
  id,
  firstAfterHeader = false,
}: SectionProps) {
  const padding = firstAfterHeader
    ? 'pt-4 pb-6 md:pt-5 md:pb-8'
    : 'py-6 md:py-8';

  return (
    <section id={id} className={`${padding} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
