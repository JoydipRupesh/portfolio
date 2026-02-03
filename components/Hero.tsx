import React, { useState, useEffect } from 'react';
import { Download, ArrowRight, Github, Linkedin, MousePointer2, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = isDeleting ? 50 : 100;

  useEffect(() => {
    const currentFullText = PERSONAL_INFO.taglines[taglineIndex];
    
    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentFullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTaglineIndex((prev) => (prev + 1) % PERSONAL_INFO.taglines.length);
      } else {
        const nextChar = isDeleting 
          ? currentFullText.substring(0, displayText.length - 1)
          : currentFullText.substring(0, displayText.length + 1);
        setDisplayText(nextChar);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, taglineIndex]);

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold text-sm mb-6 border border-indigo-200 dark:border-indigo-800 animate-bounce">
              <MousePointer2 size={14} /> Available for New Projects
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white mb-6 leading-[1.1]">
              Hi, I'm <br />
              <span className="text-gradient drop-shadow-sm">{PERSONAL_INFO.name}</span>
            </h1>
            
            <div className="h-12 md:h-16 mb-8">
              <p className="text-2xl md:text-4xl font-medium text-slate-600 dark:text-slate-300">
                I'm a <span className="text-indigo-600 dark:text-indigo-400 font-bold border-r-4 border-indigo-600 pr-2 animate-pulse">{displayText}</span>
              </p>
            </div>

            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Crafting intelligent systems and turning raw data into strategic assets. Specializing in Deep Learning, NLP, and Predictive Analytics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-10">
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-500/40 hover:-translate-y-1 active:translate-y-0 cursor-pointer"
              >
                Let's Talk
                <ArrowRight size={22} />
              </a>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-white rounded-2xl font-bold text-lg hover:border-indigo-500 transition-all hover:-translate-y-1"
              >
                Resume
                <Download size={20} />
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600 transition-colors">
                <Github size={28} />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600 transition-colors">
                <Linkedin size={28} />
              </a>
              <div className="h-px w-12 bg-slate-300 dark:bg-slate-700 hidden sm:block" />
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Find me on socials</span>
            </div>
          </div>

          <div className="flex-1 relative flex justify-center">
            <div className="relative z-10 w-72 h-72 md:w-[480px] md:h-[480px]">
              <div className="glow-ring" />
              <div className="w-full h-full rounded-[3rem] overflow-hidden border-8 border-white dark:border-slate-900 shadow-2xl transition-all duration-500 hover:scale-[1.02] bg-slate-200 dark:bg-slate-800">
                <img
                  src={PERSONAL_INFO.photoUrl}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover transition-all duration-700"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    // Last resort fallback if Google Drive blocks all hotlinking
                    target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&q=80&w=800";
                  }}
                />
              </div>

              <div className="absolute -bottom-8 -left-8 glass p-6 rounded-3xl shadow-2xl hidden md:block animate-float">
                <span className="block text-2xl font-bold text-indigo-600">BSc. CSE</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Graduated 2024</span>
              </div>
              <div className="absolute top-10 -right-10 glass p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Open for Hire</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600">
        <span className="text-xs font-bold uppercase tracking-widest">Scroll Down</span>
        <a 
          href="#about" 
          onClick={(e) => handleScrollTo(e, 'about')}
          className="animate-bounce p-2 rounded-full border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-indigo-50 transition-colors"
        >
          <ChevronDown size={20} />
        </a>
      </div>
    </section>
  );
};

export default Hero;