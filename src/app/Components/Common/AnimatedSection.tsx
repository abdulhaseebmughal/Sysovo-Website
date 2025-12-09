/**
 * AnimatedSection Component
 *
 * @description Reusable wrapper component that provides smooth scroll-triggered animations
 * using Framer Motion. Detects when elements enter the viewport and animates them in.
 *
 * @features
 * - Scroll-triggered animations with viewport detection
 * - Multiple animation variants (fadeUp, fadeIn, slideLeft, slideRight, scaleUp)
 * - Customizable animation duration, delay, and distance
 * - Performance optimized with once prop to animate only on first view
 * - Stagger animations for child elements
 *
 * @props
 * - children: React nodes to be animated
 * - variant: Animation type ('fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleUp')
 * - delay: Animation delay in seconds (default: 0)
 * - duration: Animation duration in seconds (default: 0.6)
 * - distance: Distance for slide/fade animations in pixels (default: 50)
 * - once: Whether to animate only once (default: true)
 * - className: Additional CSS classes
 * - staggerChildren: Delay between animating child elements (default: 0.1)
 */

'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  variant?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleUp' | 'stagger';
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  className?: string;
  staggerChildren?: number;
  viewport?: { once?: boolean; amount?: number };
}

const AnimatedSection = ({
  children,
  variant = 'fadeUp',
  delay = 0,
  duration = 0.6,
  distance = 50,
  once = true,
  className = '',
  staggerChildren = 0.1,
  viewport,
}: AnimatedSectionProps) => {
  const ref = useRef(null);

  // Detect when element is in viewport
  const isInView = useInView(ref, {
    once: viewport?.once ?? once,
    amount: viewport?.amount ?? 0.2,
  });

  // Animation variants based on type
  const variants: Record<string, Variants> = {
    fadeUp: {
      hidden: {
        opacity: 0,
        y: distance,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      },
    },
    fadeIn: {
      hidden: {
        opacity: 0,
      },
      visible: {
        opacity: 1,
        transition: {
          duration,
          delay,
          ease: 'easeInOut',
        },
      },
    },
    slideLeft: {
      hidden: {
        opacity: 0,
        x: -distance,
      },
      visible: {
        opacity: 1,
        x: 0,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      },
    },
    slideRight: {
      hidden: {
        opacity: 0,
        x: distance,
      },
      visible: {
        opacity: 1,
        x: 0,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      },
    },
    scaleUp: {
      hidden: {
        opacity: 0,
        scale: 0.9,
      },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      },
    },
    stagger: {
      hidden: {
        opacity: 0,
      },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren,
          delayChildren: delay,
        },
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[variant]}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
