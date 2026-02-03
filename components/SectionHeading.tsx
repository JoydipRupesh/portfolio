
import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
  center?: boolean;
}

const SectionHeading: React.FC<Props> = ({ title, subtitle, center = true }) => {
  return (
    <div className={`mb-12 ${center ? 'text-center' : 'text-left'}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={`h-1 w-20 bg-indigo-600 rounded-full mt-4 ${center ? 'mx-auto' : ''}`} />
    </div>
  );
};

export default SectionHeading;
