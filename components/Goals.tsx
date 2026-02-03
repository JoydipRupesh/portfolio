
import React from 'react';
import SectionHeading from './SectionHeading';
import { GOALS } from '../constants';
import { Target } from 'lucide-react';

const Goals: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Future Goals" subtitle="What drives me forward" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GOALS.map((goal, idx) => (
            <div key={idx} className="relative p-8 rounded-3xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-600/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
              <Target size={40} className="text-indigo-600 mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{goal.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Goals;
