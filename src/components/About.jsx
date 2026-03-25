import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, BookOpen, BrainCircuit } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: 'B.Tech — Computer Science and Engineering',
      school: 'Lovely Professional University',
      location: 'Punjab, India',
      period: 'Aug 2023 – Present',
      detail: 'CGPA: 6.69',
      color: 'bg-teal-500',
    },
    {
      degree: 'Intermediate (PCM)',
      school: 'Kendriya Vidyalaya New Cantt',
      location: 'Prayagraj, Uttar Pradesh',
      period: 'Apr 2020 – Mar 2022',
      detail: 'Percentage: 82%',
      color: 'bg-blue-500',
    },
    {
      degree: 'Matriculation',
      school: 'Kendriya Vidyalaya CRPF Camp',
      location: 'Prayagraj, Uttar Pradesh',
      period: 'Apr 2018 – Mar 2020',
      detail: 'Percentage: 81%',
      color: 'bg-slate-400',
    },
  ];

  const interests = [
    'Full-Stack Development', 'Data Analytics', 'Machine Learning',
    'Problem Solving', 'Creative Thinking', 'Team Collaboration',
  ];

  const achievements = [
    'Built a Career Path Analytics Dashboard in Power BI analyzing GPA, skills & career outcomes with DAX measures and drill-through pages.',
    'Developed Pixgram (Mini Instagram Clone) — full-stack app with JWT auth, bcrypt hashing, server-side pagination & photo CRUD.',
    'Volunteered at Pragati Janhit Kalyan Sewa Samiti NGO providing education to underprivileged kids (Jun 2025 – Jul 2025).',
    'Completed DSA training at Cipher Schools: built a C++ social-network system using OOP, STL maps, sets & structured user profiles.',
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Objective & Interests */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="glass-effect p-8 rounded-2xl card-hover h-full">
              <h3 className="text-2xl font-bold mb-5 flex items-center gap-2 text-slate-800 dark:text-slate-100">
                <BrainCircuit className="text-teal-500" size={26} /> About Me
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-light">
                I'm <span className="font-semibold text-slate-800 dark:text-slate-100">Goldi Singh Yadav</span>, a B.Tech CSE student at Lovely Professional University
                passionate about building practical, full-stack applications and data-driven dashboards. I enjoy bridging
                the gap between raw data and real insights — whether through Power BI analytics, Node.js backends, or
                C++ algorithmic solutions. I'm a team player who thrives on creative problem-solving and adaptability.
              </p>
              <h4 className="font-bold text-base mb-4 text-slate-700 dark:text-slate-200">Areas of Interest</h4>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/5 text-teal-700 dark:text-teal-400 text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Education */}
            <div className="glass-effect p-8 rounded-2xl card-hover">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-800 dark:text-slate-100">
                <GraduationCap className="text-blue-500" size={26} /> Education
              </h3>
              <div className="relative pl-6">
                <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-700"></div>
                {education.map((edu, i) => (
                  <div key={i} className={`relative pb-6 ${i === education.length - 1 ? '' : ''}`}>
                    <div className={`absolute -left-[5px] top-1 w-[10px] h-[10px] rounded-full ${edu.color} shadow-md`}></div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 leading-tight">{edu.degree}</h4>
                    <p className="text-teal-600 dark:text-teal-400 font-semibold text-sm">{edu.school}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1 mb-1 font-medium">
                      <span className="flex items-center gap-1"><MapPin size={12} /> {edu.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {edu.period}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="glass-effect p-8 rounded-2xl card-hover">
              <h3 className="text-2xl font-bold mb-5 flex items-center gap-2 text-slate-800 dark:text-slate-100">
                <Award className="text-yellow-500" size={26} /> Highlights
              </h3>
              <ul className="space-y-3">
                {achievements.map((ach) => (
                  <li key={ach} className="flex items-start gap-3">
                    <BookOpen className="text-teal-500 mt-0.5 flex-shrink-0" size={16} />
                    <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
