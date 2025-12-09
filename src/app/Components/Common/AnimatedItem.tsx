/**
 * AnimatedItem Component
 *
 * @description Child component to be used within AnimatedSection for staggered animations.
 * Works with parent stagger variant to create cascading entrance effects.
 *
 * @features
 * - Designed to work with parent AnimatedSection stagger variant
 * - Multiple animation variants for individual items
 * - Smooth entrance animations
 *
 * @props
 * - children: React nodes to be animated
 * - variant: Animation type for the item
 * - className: Additional CSS classes
 */

'use client';

import { motion, Variants } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedItemProps {
  children: ReactNode;
  variant?: 'fadeUp' | 'fadeIn' | 'scaleUp';
  className?: string;
  distance?: number;
}

const AnimatedItem = ({
  children,
  variant = 'fadeUp',
  className = '',
  distance = 40,
}: AnimatedItemProps) => {
  const itemVariants: Record<string, Variants> = {
    fadeUp: {
      hidden: {
        opacity: 0,
        y: distance,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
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
          duration: 0.5,
          ease: 'easeInOut',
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
          duration: 0.5,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      },
    },
  };

  return (
    <motion.div variants={itemVariants[variant]} className={className}>
      {children}
    </motion.div>
  );
};

export default AnimatedItem;
