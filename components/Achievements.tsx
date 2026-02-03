
import React from 'react';
import SectionHeading from './SectionHeading';
import { ACHIEVEMENTS } from '../constants';
import { Award, CheckCircle2 } from 'lucide-react';

const Achievements: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Certifications" subtitle="Continuous learning and professional growth" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => (
            <div key={idx} className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 transition-all hover:border-indigo-500">
              <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Award size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{ach.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium mb-1">{ach.issuer}</p>
                <span className="text-sm font-bold text-indigo-500">{ach.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
