import type { ReactNode } from "react";

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.4 10.1 12 12-7.6 1.9-11.1 5.4-12 12-.9-6.600-4.400-10.100-12-12 7.600-1.900 11.100-5.400 12-12z" />
    </svg>
  );
}

export function Chapter({
  id,
  number,
  label,
  title,
  accent,
  className,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  accent: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`relative overflow-hidden px-6 py-28 md:px-20 md:py-36 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gold">
          Chapter {number} · {label}
        </p>
        <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tighter text-ink md:text-7xl">
          {title} <em className="text-rose-deep">{accent}</em>
        </h2>
        {children}
      </div>
    </section>
  );
}
