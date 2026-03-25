import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Book, MessageSquare, ExternalLink, Award } from 'lucide-react';

const ResearchAndKaggle = () => {
  const kaggleData = {
    rank: 'Expert',
    points: '1,250+',
    medals: { gold: 0, silver: 3, bronze: 5 },
    achievements: [
      'Top 5% in National Level Data Hackathon 2023.',
      'Active contributor to ML datasets and notebooks.',
      'Ranked among the top performers in regression-based competitions.'
    ]
  };

  const researchPapers = [
    {
      title: 'Predictive Modeling in Healthcare: A Comparative Study',
      venue: 'IEEE Regional Conference on Advanced Computing',
      year: '2024',
      link: '#',
      desc: 'Explored various machine learning algorithms to predict patient readmission rates using electronic health records.'
    }
  ];

  const blogs = [
    {
      title: 'Understanding DAX in Power BI',
      date: 'Aug 2025',
      link: '#',
      tags: ['Power BI', 'Data Analytics']
    },
    {
      title: 'JWT Authentication Guide for Node.js',
      date: 'Sep 2025',
      link: '#',
      tags: ['Backend', 'Security']
    }
  ];

  return (
    <section id="research" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Research, <span className="gradient-text">Kaggle</span> & Writing
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Kaggle Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-effect p-8 rounded-2xl card-hover flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400">
                <Trophy size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Kaggle & Hackathons</h3>
            </div>
            
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Rank</p>
                <p className="text-2xl font-black text-teal-600 dark:text-teal-400">{kaggleData.rank}</p>
              </div>
              <div className="flex gap-2">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-slate-100">
                    {kaggleData.medals.silver}
                  </div>
                  <span className="text-[10px] mt-1 text-slate-400">Silver</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-orange-300 dark:bg-orange-800/50 flex items-center justify-center text-xs font-bold text-orange-900 dark:text-orange-200">
                    {kaggleData.medals.bronze}
                  </div>
                  <span className="text-[10px] mt-1 text-slate-400">Bronze</span>
                </div>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {kaggleData.achievements.map((ach, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                  <Award size={16} className="text-teal-500 shrink-0 mt-0.5" />
                  {ach}
                </li>
              ))}
            </ul>

            <a href="https://kaggle.com/Goldisinghyadav" target="_blank" rel="noopener noreferrer" 
               className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              View Kaggle Profile <ExternalLink size={14} />
            </a>
          </motion.div>

          {/* Research Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-effect p-8 rounded-2xl card-hover flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-600 dark:text-purple-400">
                <Book size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Publications</h3>
            </div>

            <div className="space-y-6 flex-grow">
              {researchPapers.map((paper, i) => (
                <div key={i} className="border-b border-slate-100 dark:border-slate-800 pb-4 last:border-0">
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-snug mb-2">{paper.title}</h4>
                  <p className="text-xs text-teal-600 dark:text-teal-400 font-bold mb-2">{paper.venue} · {paper.year}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">{paper.desc}</p>
                </div>
              ))}
            </div>

            <a href="#" className="mt-8 w-full py-3 rounded-xl bg-slate-800 text-white flex items-center justify-center gap-2 text-sm font-bold hover:bg-slate-700 transition-colors">
              See All Papers
            </a>
          </motion.div>

          {/* Blogs Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-effect p-8 rounded-2xl card-hover flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-teal-500/10 rounded-xl text-teal-600 dark:text-teal-400">
                <MessageSquare size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Technical Writing</h3>
            </div>

            <div className="space-y-6 flex-grow">
              {blogs.map((blog, i) => (
                <div key={i} className="group cursor-pointer">
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm group-hover:text-teal-500 transition-colors mb-2">{blog.title}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-slate-400">{blog.date}</span>
                    <div className="flex gap-1">
                      {blog.tags.map(tag => (
                        <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 text-center font-medium">Coming soon: More deep dives into Data Science & AI trends.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResearchAndKaggle;
