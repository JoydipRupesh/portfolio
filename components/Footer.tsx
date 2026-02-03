
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-2xl font-bold text-indigo-400 mb-2">Mr.Rupesh</h3>
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
        </div>
        
        <div className="flex gap-8">
          <a href="#about" className="text-slate-300 hover:text-white transition-colors">About</a>
          <a href="#projects" className="text-slate-300 hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="text-slate-300 hover:text-white transition-colors">Contact</a>
        </div>
        
        <div className="text-slate-400 text-sm text-center md:text-right">
          Built with <span className="text-red-500"></span> using React & Tailwind
        </div>
      </div>
    </footer>
  );
};

export default Footer;
