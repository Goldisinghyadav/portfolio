import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Code } from 'lucide-react';

const experiences = [
  {
    role: 'Data Structures & Algorithms Training',
    org: 'Cipher Schools',
    duration: 'Jun 2025 – Jul 2025',
    location: 'Online / Certificate',
    desc: 'Built a mini social-network system in C++ using Object-Oriented Programming (OOP) concepts with structured user profiles and friendship mappings. Implemented features: adding users, managing friendships, and displaying full user–network relationships using STL containers (maps, sets). Demonstrated strong skills in C++, OOP design, STL, and data structures.',
    tools: ['C++', 'OOP', 'STL (map, set)', 'Data Structures', 'Algorithms'],
    color: 'bg-teal-500',
    badge: 'Training',
  },
  {
    role: 'Volunteer — Community Education',
    org: 'Pragati Janhit Kalyan Sewa Samiti (NGO)',
    duration: 'Jun 2025 – Jul 2024',
    location: 'Prayagraj, Uttar Pradesh',
    desc: 'Contributed to community-based assessment by providing education to underprivileged kids. Participated in structured sessions to improve access to basic literacy and academic fundamentals for children in underserved communities.',
    tools: ['Community Outreach', 'Education', 'Teamwork', 'Communication'],
    color: 'bg-orange-500',
    badge: 'NGO Volunteer',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Training & <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* vertical line */}
          <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Dot */}
                <div className={`absolute left-[26px] md:left-1/2 md:-translate-x-1/2 top-6 w-5 h-5 rounded-full ${exp.color} border-4 border-white dark:border-slate-900 z-10 shadow-lg`}></div>

                {/* Spacer */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* Card */}
                <div className="pl-16 md:pl-0 md:w-1/2">
                  <div className={`glass-effect p-8 rounded-2xl card-hover ${idx % 2 !== 0 ? 'md:mr-10' : 'md:ml-10'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full text-white ${exp.color}`}>{exp.badge}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">{exp.role}</h3>
                    <div className="text-teal-600 dark:text-teal-400 font-semibold flex items-center gap-2 mb-4">
                      <Briefcase size={16} /> {exp.org}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium">
                      <span className="flex items-center gap-1"><Calendar size={14} /> {exp.duration}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mb-5 leading-relaxed font-light text-sm">{exp.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      <Code size={14} className="text-slate-400 mt-0.5" />
                      {exp.tools.map((t) => (
                        <span key={t} className="text-xs font-semibold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
