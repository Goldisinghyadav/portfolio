import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cpu, Wrench, Server } from 'lucide-react';

const ChartBar = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500">
    <rect x="18" y="3" width="4" height="18" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="2" y="13" width="4" height="8" rx="1"/>
  </svg>
);

const Skills = () => {
  const cats = [
    {
      title: 'Programming Languages',
      icon: <Code className="text-blue-500" size={24} />,
      skills: [
        { name: 'JavaScript', level: 85 },
        { name: 'C++', level: 80 },
        { name: 'Python', level: 75 },
        { name: 'Java / C', level: 70 },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Cpu className="text-purple-500" size={24} />,
      skills: [
        { name: 'Node.js / Express.js', level: 85 },
        { name: 'ReactJS', level: 78 },
        { name: 'HTML & CSS', level: 90 },
        { name: 'EJS (Templating)', level: 80 },
      ],
    },
    {
      title: 'Databases & Storage',
      icon: <Database className="text-teal-500" size={24} />,
      skills: [
        { name: 'MongoDB (Mongoose)', level: 82 },
        { name: 'MySQL', level: 78 },
        { name: 'REST API Design', level: 85 },
        { name: 'JWT & Session Auth', level: 80 },
      ],
    },
    {
      title: 'Data Analytics & BI',
      icon: <ChartBar />,
      skills: [
        { name: 'Power BI / DAX', level: 80 },
        { name: 'Python (Pandas, NumPy)', level: 75 },
        { name: 'Power Query', level: 78 },
        { name: 'Excel / Spreadsheets', level: 85 },
      ],
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench className="text-slate-500" size={24} />,
      skills: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'VS Code / Jupyter', level: 92 },
        { name: 'Postman (API Testing)', level: 78 },
        { name: 'Multer / File Uploads', level: 75 },
      ],
    },
    {
      title: 'Core Skills',
      icon: <Server className="text-green-500" size={24} />,
      skills: [
        { name: 'Problem Solving', level: 88 },
        { name: 'Adaptability', level: 90 },
        { name: 'Team Collaboration', level: 85 },
        { name: 'Time Management', level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Skills & <span className="gradient-text">Tools</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A well-rounded toolkit spanning full-stack development, data analytics, databases, and core CS fundamentals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cats.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-effect p-6 rounded-2xl card-hover"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">{cat.icon}</div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 + idx * 0.08 }}
                        className="h-2 rounded-full bg-gradient-to-r from-teal-500 to-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
