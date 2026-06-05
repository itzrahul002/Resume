import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Code2Icon, DatabaseIcon, RocketIcon } from 'lucide-react';
export function About() {
  const highlights = [
  {
    icon: <Code2Icon size={24} />,
    title: 'Full Stack Development',
    description:
    'Building end-to-end scalable web applications using PHP (Laravel, CodeIgniter) and React.js.'
  },
  {
    icon: <DatabaseIcon size={24} />,
    title: 'Architecture & APIs',
    description:
    'Strong expertise in REST API development, database design, and MVC architecture.'
  },
  {
    icon: <RocketIcon size={24} />,
    title: 'Performance & Security',
    description:
    'Proven ability to deliver secure, high-performance applications including eCommerce and CRM systems.'
  }];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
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
            className="prose prose-lg prose-slate">
            
            <p className="text-slate-600 leading-relaxed text-lg">
              I am a Full Stack Developer with over 3 years of experience in
              building scalable web applications. My journey in software
              development has equipped me with a deep understanding of both
              frontend and backend technologies, allowing me to bridge the gap
              between user experience and robust server-side logic.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg mt-4">
              I specialize in PHP frameworks like Laravel and CodeIgniter,
              paired with modern frontend libraries like React.js. I have a
              strong track record of delivering secure, high-performance
              applications, particularly in the eCommerce and CRM domains.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {highlights.map((item, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: 20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: index * 0.1
              }}
              className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-200 hover:shadow-md transition-all group">
              
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}