import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon, XIcon, GithubIcon } from 'lucide-react';
const navLinks = [
{
  name: 'About',
  href: '#about'
},
{
  name: 'Skills',
  href: '#skills'
},
{
  name: 'Experience',
  href: '#experience'
},
{
  name: 'Projects',
  href: '#projects'
}];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -60% 0px'
      }
    );
    navLinks.forEach(({ href }) => {
      const element = document.querySelector(href);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-2xl font-heading font-bold text-slate-900 tracking-tight flex items-center gap-1 group">
          
          M.Rahul
          <span className="text-brand-600 group-hover:scale-125 transition-transform inline-block">
            .
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    className={`relative z-10 px-4 py-2 text-sm font-medium transition-colors ${isActive ? 'text-brand-700' : 'text-slate-600 hover:text-slate-900'}`}>
                    
                    {link.name}
                  </a>
                  {isActive &&
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-brand-50 rounded-full -z-10"
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30
                    }} />

                  }
                </li>);

            })}
          </ul>

          <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
            <a
              href="https://github.com/itzrahul002"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-900 transition-colors"
              aria-label="GitHub Profile">
              
              <GithubIcon size={20} />
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-brand-600 transition-colors shadow-sm hover:shadow-md hover:-translate-y-0.5 transform duration-200">
              
              Contact Me
            </a>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-slate-600 hover:text-brand-600 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu">
          
          {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl absolute top-full left-0 right-0">
          
            <ul className="px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <li key={link.name}>
                    <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                    
                      {link.name}
                    </a>
                  </li>);

            })}
              <li className="pt-4 mt-2 border-t border-slate-100 flex items-center gap-4">
                <a
                href="https://github.com/itzrahul002"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-slate-500 hover:text-slate-900 bg-slate-50 rounded-lg transition-colors"
                aria-label="GitHub Profile">
                
                  <GithubIcon size={20} />
                </a>
                <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center px-5 py-3 bg-brand-600 text-white text-base font-medium rounded-lg shadow-sm">
                
                  Contact Me
                </a>
              </li>
            </ul>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}