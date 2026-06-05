import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  MapPinIcon,
  MailIcon,
  LinkedinIcon,
  ArrowRightIcon,
  GithubIcon,
  BriefcaseIcon,
  Code2Icon,
  LayersIcon } from
'lucide-react';
export function Hero() {
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
      {/* Crisp Geometric Decorative Elements (Solid colors, no gradients) */}
      <div className="absolute top-24 right-[10%] w-64 h-64 bg-brand-100 rounded-full -z-10 opacity-60" />
      <div className="absolute top-64 right-[5%] w-32 h-32 bg-slate-200 rounded-2xl rotate-12 -z-10 opacity-50" />
      <div className="absolute -bottom-20 left-[5%] w-96 h-96 bg-brand-50 rounded-full -z-10 opacity-80" />
      <div className="absolute top-40 left-[15%] w-16 h-16 bg-brand-200 rounded-full -z-10 opacity-40" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl relative z-10 order-2 lg:order-1">
            
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 mb-6">
              
              <span className="px-3 py-1 text-xs font-bold tracking-wider text-brand-700 uppercase bg-brand-100 rounded-full border border-brand-200">
                Available for work
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-500 font-medium bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                <MapPinIcon size={14} className="text-brand-600" /> Chennai -
                600005
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-heading font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              
              Hi, I'm <span className="text-brand-600">M. Rahul</span>
              <br />
              <span className="text-slate-400">Software Engineer.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
              
              Full Stack Developer building scalable web applications,
              high-performance REST APIs, and robust database architectures.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 mb-12">
              
              <a
                href="#projects"
                className="px-6 py-3.5 bg-brand-600 text-white font-medium rounded-full hover:bg-brand-700 transition-all shadow-sm shadow-brand-200 flex items-center gap-2 group hover:-translate-y-0.5">
                
                View My Work
                <ArrowRightIcon
                  size={18}
                  className="group-hover:translate-x-1 transition-transform" />
                
              </a>
              <a
                href="#contact"
                className="px-6 py-3.5 bg-white text-slate-700 font-medium rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all hover:-translate-y-0.5 shadow-sm">
                
                Contact Me
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 text-slate-500 mb-16">
              
              <a
                href="mailto:msrahul7823@gmail.com"
                className="hover:text-brand-600 transition-colors flex items-center gap-2"
                aria-label="Email">
                
                <MailIcon size={20} />
                <span className="text-sm font-medium hidden sm:inline">
                  msrahul7823@gmail.com
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/rahul-m-666b70243"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-600 transition-colors flex items-center gap-2"
                aria-label="LinkedIn">
                
                <LinkedinIcon size={20} />
                <span className="text-sm font-medium hidden sm:inline">
                  LinkedIn
                </span>
              </a>
              <a
                href="https://github.com/itzrahul002"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-600 transition-colors flex items-center gap-2"
                aria-label="GitHub">
                
                <GithubIcon size={20} />
                <span className="text-sm font-medium hidden sm:inline">
                  GitHub
                </span>
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-slate-200 max-w-2xl">
              
              <div>
                <div className="text-3xl font-heading font-extrabold text-slate-900 mb-1">
                  3+
                </div>
                <div className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                  <BriefcaseIcon size={14} className="text-brand-500" /> Years
                  Exp.
                </div>
              </div>
              <div>
                <div className="text-3xl font-heading font-extrabold text-slate-900 mb-1">
                  10+
                </div>
                <div className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                  <LayersIcon size={14} className="text-brand-500" /> Projects
                </div>
              </div>
              <div className="hidden md:block">
                <div className="text-3xl font-heading font-extrabold text-slate-900 mb-1">
                  15+
                </div>
                <div className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                  <Code2Icon size={14} className="text-brand-500" />{' '}
                  Technologies
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: 'easeOut'
            }}
            className="order-1 lg:order-2 relative mx-auto lg:mx-0">
            
            {/* Decorative offset block behind photo (solid color, no gradient) */}
            <div className="absolute -inset-3 bg-brand-600 rounded-[2rem] rotate-6 -z-10" />
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl bg-slate-100">
              {/* PLACEHOLDER PHOTO — replace the src below with M. Rahul's uploaded photo */}
              <img
                src="Rahul.jpeg"
                alt="Portrait of M. Rahul, Software Engineer"
                className="w-full h-full object-cover" />
              
            </div>
            {/* Small accent badge */}
            <div className="absolute -bottom-3 -right-3 bg-white rounded-full px-4 py-2 shadow-lg border border-slate-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-sm font-semibold text-slate-700">
                Open to work
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}