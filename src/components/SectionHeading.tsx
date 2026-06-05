import React from 'react';
import { motion } from 'framer-motion';
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}
export function SectionHeading({
  title,
  subtitle,
  centered = false
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 md:mb-16 ${centered ? 'text-center flex flex-col items-center' : ''}`}>
      
      <motion.h2
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        className="text-3xl md:text-4xl font-heading font-bold text-slate-900 tracking-tight">
        
        {title}
      </motion.h2>
      <motion.div
        initial={{
          opacity: 0,
          scaleX: 0
        }}
        whileInView={{
          opacity: 1,
          scaleX: 1
        }}
        viewport={{
          once: true
        }}
        transition={{
          delay: 0.2,
          duration: 0.5
        }}
        className={`h-1.5 bg-brand-600 mt-4 rounded-full ${centered ? 'w-24' : 'w-20 origin-left'}`} />
      
      {subtitle &&
      <motion.p
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          delay: 0.3
        }}
        className="mt-6 text-lg text-slate-600 max-w-2xl">
        
          {subtitle}
        </motion.p>
      }
    </div>);

}