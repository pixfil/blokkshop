'use client';

import clsx from 'clsx';
import { useScrollAnimation } from 'lib/hooks/use-scroll-animation';
import type { ReactNode } from 'react';

type Animation = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right';

const animationClasses: Record<Animation, { hidden: string; visible: string }> = {
  'fade-up': {
    hidden: 'translate-y-8 opacity-0',
    visible: 'translate-y-0 opacity-100',
  },
  'fade-in': {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
  'slide-left': {
    hidden: '-translate-x-8 opacity-0',
    visible: 'translate-x-0 opacity-100',
  },
  'slide-right': {
    hidden: 'translate-x-8 opacity-0',
    visible: 'translate-x-0 opacity-100',
  },
};

export function AnimateOnScroll({
  children,
  animation = 'fade-up',
  delay = 0,
  className,
}: {
  children: ReactNode;
  animation?: Animation;
  delay?: number;
  className?: string;
}) {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const classes = animationClasses[animation];

  return (
    <div
      ref={ref}
      className={clsx(
        'transition-all duration-700 ease-out',
        isVisible ? classes.visible : classes.hidden,
        className,
      )}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
