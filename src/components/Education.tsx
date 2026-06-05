import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { GraduationCapIcon, MapPinIcon } from 'lucide-react';
export function Education() {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading title="Education" />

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
          className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between hover:shadow-md transition-shadow">
          
          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0">
              <GraduationCapIcon size={28} />
            </div>
            <div>
              <h3 className="text-xl font-heading font-bold text-slate-900 mb-2">
                B.Sc Computer Science
              </h3>
              <p className="text-lg text-slate-700 font-medium mb-2">
                Nazareth Margoshies College
              </p>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPinIcon size={14} />
                <span>Pillayanmanai - 628617</span>
              </div>
            </div>
          </div>

          <div className="bg-white px-4 py-2 rounded-full border border-slate-200 text-brand-700 font-bold tracking-wide md:ml-auto">
            2019 - 2022
          </div>
        </motion.div>
      </div>
    </section>);

}