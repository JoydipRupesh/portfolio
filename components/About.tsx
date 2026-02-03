
import React from 'react';
import SectionHeading from './SectionHeading';
import { PERSONAL_INFO } from '../constants';
import { Brain, Database, LineChart, Code } from 'lucide-react';

const About: React.FC = () => {
  const focuses = [
    { title: 'Artificial Intelligence', icon: <Brain />, color: 'text-blue-600' },
    { title: 'Data Analytics', icon: <Database />, color: 'text-indigo-600' },
    { title: 'Machine Learning', icon: <LineChart />, color: 'text-purple-600' },
    { title: 'Software Engineering', icon: <Code />, color: 'text-pink-600' }
  ];

  return (
    <section id="about" className="py-32 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="About My Journey" 
          subtitle="Combining technical excellence with data-driven strategy." 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">
              Bridge between <span className="text-indigo-600">Data</span> and <span className="text-purple-600">Decisions</span>
            </h3>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              {PERSONAL_INFO.about}
            </p>
            <p className="text-lg text-slate-500 dark:text-slate-500 italic">
              "My mission is to build software that doesn't just work, but thinks."
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              {[
                { label: 'Major', value: 'CS & Engineering' },
                { label: 'Current Location', value: 'Chittagong, BD' },
                { label: 'Specialization', value: 'ML / Data Science' },
                { label: 'Experience', value: '30+ Major Projects' }
              ].map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</span>
                  <span className="text-lg font-bold text-slate-900 dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {focuses.map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-indigo-500 transition-all group"
              >
                <div className={`p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm ${item.color} group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <span className="text-xl font-bold text-slate-700 dark:text-slate-200">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
