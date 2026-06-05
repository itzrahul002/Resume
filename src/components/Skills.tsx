import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import {
  LayoutIcon,
  ServerIcon,
  DatabaseIcon,
  NetworkIcon,
  WebhookIcon,
  ShieldCheckIcon } from
'lucide-react';
const skillCategories = [
{
  title: 'Frontend',
  icon: <LayoutIcon size={20} />,
  skills: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'AJAX', 'React.js']
},
{
  title: 'Backend',
  icon: <ServerIcon size={20} />,
  skills: ['PHP', 'Laravel', 'CodeIgniter', 'Node.js']
},
{
  title: 'Database & CMS',
  icon: <DatabaseIcon size={20} />,
  skills: ['MySQL', 'WordPress', 'FileMaker DB']
},
{
  title: 'Architecture',
  icon: <NetworkIcon size={20} />,
  skills: ['MVC', 'OOP', 'Routing', 'Middleware', 'Microservices']
},
{
  title: 'API & Tools',
  icon: <WebhookIcon size={20} />,
  skills: ['REST APIs', 'API Integration', 'JSON', 'Git', 'Composer']
},
{
  title: 'Security & Performance',
  icon: <ShieldCheckIcon size={20} />,
  skills: [
  'SQL Injection Prevention',
  'XSS',
  'CSRF',
  'Debugging',
  'Performance Optimization']

}];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Technical Skills"
          subtitle="A comprehensive overview of my technical expertise and the tools I use to build robust applications."
          centered />
        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {skillCategories.map((category, index) =>
          <motion.div
            key={category.title}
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
              delay: index * 0.1
            }}
            className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-brand-100/50 hover:border-brand-200 hover:-translate-y-1 transition-all duration-300">
            
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold text-slate-900">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) =>
              <span
                key={skill}
                className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-200 group-hover:border-brand-100 transition-colors">
                
                    {skill}
                  </span>
              )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}