import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Database } from 'lucide-react';

const GithubIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);
const LinkedinIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden py-20">
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center gap-12 w-full">
        {/* Text Content */}
        <div className="w-full md:w-3/5 text-center md:text-left z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 text-sm font-semibold mb-6 border border-teal-500/20">
              <Database size={16} /> CSE Student · Full-Stack &amp; Data Enthusiast
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] text-slate-900 dark:text-white">
              Hi, I'm <br />
              <span className="gradient-text">Goldi Singh Yadav</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl font-light leading-relaxed">
              Building data-driven dashboards, full-stack web apps, and ML models — turning ideas into working solutions with clean code and creative thinking.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-10">
              <a href="/Goldi_CV.doc" download="Goldi_CV.doc"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-bg font-semibold shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:-translate-y-1 transition-all duration-300 text-white">
                <FileText size={20} /> Download Resume
              </a>
              <a href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass-effect font-semibold text-slate-700 dark:text-slate-200 hover:-translate-y-1 transition-all duration-300 group">
                View Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <a href="https://github.com/Goldisinghyadav" target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl glass-effect text-slate-600 dark:text-slate-300 hover:text-teal-500 hover:-translate-y-1 transition-all duration-300">
                <GithubIcon size={22} />
              </a>
              <a href="https://www.linkedin.com/in/goldisinghyadav/" target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl glass-effect text-slate-600 dark:text-slate-300 hover:text-teal-500 hover:-translate-y-1 transition-all duration-300">
                <LinkedinIcon size={22} />
              </a>
              <a href="mailto:goldisinghyadav2005@gmail.com"
                className="p-3 rounded-xl glass-effect text-slate-600 dark:text-slate-300 hover:text-teal-500 hover:-translate-y-1 transition-all duration-300 font-black text-base flex items-center justify-center w-[46px] h-[46px]">
                @
              </a>
            </div>
          </motion.div>
        </div>

        {/* Profile Image */}
        <div className="w-full md:w-2/5 flex justify-center z-10">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-500 rounded-full opacity-20 blur-2xl animate-pulse"></div>
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-teal-500/30 shadow-2xl">
              <img
                src="/profile.jpeg"
                alt="Goldi Singh Yadav"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-white font-bold text-sm">Goldi Singh Yadav</p>
                <p className="text-teal-300 text-xs font-medium text-bold">B.Tech CSE · LPU Punjab</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
