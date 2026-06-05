import React from 'react';
import {
  MailIcon,
  PhoneIcon,
  LinkedinIcon,
  MapPinIcon,
  GithubIcon } from
'lucide-react';
export function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Let's build something together.
            </h2>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
              I'm currently available for new opportunities. Whether you have a
              question or just want to say hi, I'll try my best to get back to
              you!
            </p>
            <a
              href="mailto:msrahul7823@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-600 text-white font-medium rounded-full hover:bg-brand-500 transition-colors">
              
              <MailIcon size={18} />
              Say Hello
            </a>
          </div>

          <div className="flex flex-col gap-6 md:ml-auto">
            <h3 className="text-lg font-heading font-semibold text-white">
              Contact Details
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:msrahul7823@gmail.com"
                  className="flex items-center gap-3 hover:text-brand-400 transition-colors">
                  
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400">
                    <MailIcon size={18} />
                  </div>
                  <span>msrahul7823@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:8870657823"
                  className="flex items-center gap-3 hover:text-brand-400 transition-colors">
                  
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400">
                    <PhoneIcon size={18} />
                  </div>
                  <span>+91 8870657823</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/rahul-m-666b70243"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-brand-400 transition-colors">
                  
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400">
                    <LinkedinIcon size={18} />
                  </div>
                  <span>linkedin.com/in/rahul-m-666b70243</span>
                  
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/itzrahul002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-brand-400 transition-colors">
                  
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400">
                    <GithubIcon size={18} />
                  </div>
                  <span>github.com/itzrahul002</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-brand-400">
                  <MapPinIcon size={18} />
                </div>
                <span>Chennai - 600005</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} M. Rahul. All rights reserved.</p>
          <p>Designed & Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>);

}