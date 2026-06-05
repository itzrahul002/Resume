import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { BriefcaseIcon, CalendarIcon } from 'lucide-react';
const experiences = [
{
  role: 'Software Engineer',
  company: 'Naethra Technologies Pvt Ltd.',
  period: 'May 2024 - Present',
  highlights: [
  'Developed scalable web applications using PHP (Laravel & CodeIgniter) following MVC architecture and OOPS concepts, including an eCommerce platform with MySQL.',
  'Built and integrated REST APIs, handled data processing, and worked with FileMaker DB.',
  'Implemented payment gateways (Razorpay, Square, Anypay) and developed email systems using SMTP, OAuth, Nodemailer, and Zoho/custom domain mail.',
  'Worked on React frontend and Node.js backend, managed MySQL with complex queries, and generated dynamic PDF/Word documents.',
  'Processed large datasets (10K+ image conversion & ZIP), and ensured security (XSS, CSRF, SQL Injection) with debugging, performance optimization, and Git-based deployment.']

},
{
  role: 'Web Developer',
  company: 'Clouds Dial Pvt Ltd.',
  period: 'April 2023 - May 2024',
  highlights: [
  'Developed and customized web applications using PHP & CodeIgniter, including CRM and eCommerce solutions (rbtbearings.com).',
  'Created and managed websites using WordPress, including page development (astronivarthi.com, cloudsdials.com).',
  'Built responsive UI using HTML, CSS, and Bootstrap.',
  'Worked on bug fixing, customization, and performance improvements for live projects.']

},
{
  role: 'Full Stack Web Development Internship',
  company: 'Acme Infotek',
  period: 'July 2022 - Jan 2023',
  highlights: [
  'Completed internship gaining hands-on experience in HTML, CSS, Bootstrap, JavaScript, PHP, MySQL, and React, contributing to web development projects.']

}];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading title="Work Experience" />

        <div className="relative mt-12">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-slate-200" />

          <div className="space-y-12">
            {experiences.map((exp, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: -20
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
              className="relative pl-8 md:pl-24 group">
              
                {/* Timeline dot */}
                <div className="absolute left-[-5px] md:left-[27px] top-1.5 w-3 h-3 rounded-full bg-slate-300 group-hover:bg-brand-600 ring-4 ring-white transition-colors duration-300 z-10" />

                <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-brand-100/40 group-hover:border-brand-200 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-heading font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-brand-600 font-medium mt-1">
                        <BriefcaseIcon size={16} />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium bg-white px-3 py-1.5 rounded-full border border-slate-200 w-fit">
                      <CalendarIcon size={14} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) =>
                  <li
                    key={i}
                    className="flex items-start gap-3 text-slate-600">
                    
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                  )}
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}