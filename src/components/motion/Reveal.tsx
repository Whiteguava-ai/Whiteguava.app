'use client';

import { createElement, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useInView } from './useInView';

/** Fade-and-rise block. Visible without JS via the <noscript> style in the layout. */
export default function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'article' | 'span' | 'p';
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(
    as,
    { ref, className: cn('fade-up', inView && 'is-in', className), style: { ...style, '--d': `${delay}s` } as CSSProperties },
    children,
  );
}
