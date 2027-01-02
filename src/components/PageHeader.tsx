import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="dots border-b border-slate-100 bg-white px-4 py-4 text-center sm:px-6 md:py-5 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink md:text-[36px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 truncate text-sm text-slate-600 md:text-base">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-3">{children}</div>}
      </div>
    </section>
  );
}
