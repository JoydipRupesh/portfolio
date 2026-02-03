
import React, { useState } from 'react';
import SectionHeading from './SectionHeading';
import { PERSONAL_INFO } from '../constants';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');
  
  // Helper to encode form data for Netlify
  const encode = (data: { [key: string]: string }) => {
    return Object.keys(data)
      .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    const formData = new FormData(e.currentTarget);
    const data: { [key: string]: string } = {};
    formData.forEach((value, key) => { data[key] = value.toString() });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...data })
      });

      if (response.ok) {
        setStatus('SUCCESS');
        // Reset form after 5 seconds
        setTimeout(() => setStatus('IDLE'), 5000);
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus('ERROR');
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Get In Touch" subtitle="Let's build something amazing together" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side: Contact Info */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Contact Information</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Have a project in mind? Reach out and let's discuss how my expertise in AI and Data Science can help you.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="p-4 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Email Me</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{PERSONAL_INFO.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="p-4 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">Location</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all hover:-translate-y-1">
                <Github size={24} />
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all hover:-translate-y-1">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="relative">
            {/* Success/Error Overlays */}
            {status === 'SUCCESS' && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-3xl animate-in fade-in zoom-in duration-300">
                <div className="p-5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full mb-4">
                  <CheckCircle size={56} />
                </div>
                <h4 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Thank you!</h4>
                <p className="text-slate-600 dark:text-slate-400 text-center px-8">Your message has been sent successfully. I'll get back to you soon.</p>
                <button 
                  onClick={() => setStatus('IDLE')}
                  className="mt-8 text-indigo-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            )}

            {status === 'ERROR' && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-3xl">
                <div className="p-5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full mb-4">
                  <AlertCircle size={56} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Oops!</h4>
                <p className="text-slate-600 dark:text-slate-400 text-center px-8">Something went wrong. Please try again or email me directly.</p>
                <button 
                  onClick={() => setStatus('IDLE')}
                  className="mt-8 px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold"
                >
                  Try Again
                </button>
              </div>
            )}

            <form 
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="p-8 md:p-10 bg-slate-50 dark:bg-slate-800/50 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 shadow-xl space-y-6"
            >
              {/* Hidden input for Netlify bot detection */}
              <input type="hidden" name="form-name" value="contact" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Name</label>
                  <input 
                    required
                    name="name"
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email</label>
                  <input 
                    required
                    name="email"
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all shadow-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Message</label>
                <textarea 
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all shadow-sm resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={status === 'SUBMITTING'}
                className="w-full py-5 bg-indigo-600 text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-500/30 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'SUBMITTING' ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
