import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar } from 'lucide-react';

const certs = [
  {
    title: 'Build Gen AI Apps & Solutions with No-Code Tools',
    issuer: 'Udemy',
    date: 'Aug 2025',
    link: 'https://drive.google.com/drive/u/0/folders/1Eebe93-ZJYhgfLXPUCpdtLhxbgEUumiI',
    icon: '🤖',
    color: 'from-purple-500 to-violet-600',
  },
  {
    title: 'ChatGPT-4 Prompt Engineering: ChatGPT, Gen AI & LLM',
    issuer: 'Infosys',
    date: 'Aug 2025',
    link: 'https://drive.google.com/drive/u/0/folders/1Eebe93-ZJYhgfLXPUCpdtLhxbgEUumiI',
    icon: '🧠',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'Master Gen AI & Gen AI Tools',
    issuer: 'Udemy',
    date: 'Sep 2025',
    link: 'https://drive.google.com/drive/u/0/folders/1Eebe93-ZJYhgfLXPUCpdtLhxbgEUumiI',
    icon: '⚡',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp (FCC)',
    date: '2025',
    link: 'https://drive.google.com/drive/u/0/folders/1Eebe93-ZJYhgfLXPUCpdtLhxbgEUumiI',
    icon: '🌐',
    color: 'from-green-500 to-teal-500',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Certifications & <span className="gradient-text">Courses</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Continuously upskilling in Generative AI, web development, and emerging technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-effect p-6 rounded-2xl card-hover flex flex-col items-center text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${c.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300 text-3xl`}>
                {c.icon}
              </div>
              <h3 className="text-sm font-bold mb-1 text-slate-800 dark:text-slate-100 group-hover:text-teal-500 transition-colors leading-snug">{c.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-4">{c.issuer}</p>
              <div className="mt-auto pt-4 w-full flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
                  <Calendar size={13} /> {c.date}
                </span>
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-teal-600 dark:text-teal-400 text-xs font-bold hover:underline">
                  View Certificate <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra note about DSA training */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 glass-effect p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <div className="text-3xl">📜</div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Data Structures & Algorithms Training Certificate</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Cipher Schools · Jun 2025 – Jul 2025</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 font-light">
              Completed DSA training with a hands-on C++ social-network project using OOP, STL maps &amp; sets.
            </p>
          </div>
          <a href="https://drive.google.com/drive/u/0/folders/1Eebe93-ZJYhgfLXPUCpdtLhxbgEUumiI" target="_blank" rel="noopener noreferrer" className="ml-auto flex-shrink-0 flex items-center gap-1 text-teal-600 dark:text-teal-400 text-sm font-bold hover:underline">
            View Certificate <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
