import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { ExternalLinkIcon, GithubIcon, FolderGit2Icon } from 'lucide-react';
const projects = [
{
  title: 'eCommerce Platform',
  description:
  'A scalable eCommerce platform built with MVC architecture, featuring secure payment gateway integrations (Razorpay, Square, Anypay) and comprehensive email systems.',
  tags: ['PHP', 'Laravel', 'MySQL', 'REST API', 'React'],
  type: 'Professional'
},
{
  title: 'CRM & eCommerce Solutions',
  description:
  'Customized web applications for client management and online sales, including full development and deployment for rbtbearings.com.',
  tags: ['PHP', 'CodeIgniter', 'Bootstrap', 'MySQL'],
  link: 'rbtbearings.com',
  type: 'Professional'
},
{
  title: 'Corporate WordPress Sites',
  description:
  'Created and managed responsive, high-performance WordPress websites with custom page development and UI implementations.',
  tags: ['WordPress', 'HTML/CSS', 'PHP'],
  link: 'astronivarthi.com',
  type: 'Professional'
},
{
  title: 'Bus Ticket Booking App',
  description:
  'Full-stack web application for booking bus tickets online, featuring user authentication, route selection, and booking management.',
  tags: ['HTML/CSS', 'PHP', 'MySQL', 'JavaScript'],
  type: 'Academic Project'
}];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of professional and academic projects demonstrating my full-stack capabilities." />
        

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, index) =>
          <motion.div
            key={index}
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
            className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-brand-100/40 hover:border-brand-200 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
            
              {/* Decorative top border accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <FolderGit2Icon size={24} />
                </div>
                <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase bg-slate-100 px-3 py-1 rounded-full">
                  {project.type}
                </span>
              </div>

              <h3 className="text-2xl font-heading font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) =>
                <span
                  key={tag}
                  className="text-sm font-medium text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md">
                  
                      {tag}
                    </span>
                )}
                </div>

                {project.link &&
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors cursor-pointer">
                      <ExternalLinkIcon size={16} />
                      {project.link}
                    </span>
                  </div>
              }
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}