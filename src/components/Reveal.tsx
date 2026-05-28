import type { ReactNode } from 'react';

// CSS-driven entrance. Content is never gated on JS/IntersectionObserver, so it
// can never get stuck invisible — it just plays a one-shot fade-up on paint.
export default function Reveal({
  children,
  delay = 0,
  className = ''
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
