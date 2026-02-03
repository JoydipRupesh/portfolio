
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Goals from './components/Goals';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BookOpen } from 'lucide-react';
import SectionHeading from './components/SectionHeading';
import { PUBLICATION_PLACEHOLDER } from './constants';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        
        {/* Goals & Publications Section */}
        <div className="bg-slate-50 dark:bg-slate-950">
          <Goals />
          
          <section className="pb-24 px-4">
            <div className="max-w-5xl mx-auto p-10 bg-indigo-600 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                 <BookOpen size={120} />
               </div>
               <SectionHeading title="Publications" center={false} />
               <div className="flex items-start gap-4 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                 <BookOpen className="shrink-0 mt-1" />
                 <p className="text-xl font-medium italic">
                   "{PUBLICATION_PLACEHOLDER}"
                 </p>
               </div>
            </div>
          </section>
        </div>
        
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
