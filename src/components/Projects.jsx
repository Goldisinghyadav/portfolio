import React from 'react';
import { motion } from 'framer-motion';
import { Database, Activity, ExternalLink, Check } from 'lucide-react';

const GithubIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const projects = [
  {
    title: 'Career Path Analytics Dashboard',
    emoji: '📊',
    problem:
      'Analyze how factors like GPA, skills, certifications, and fields of study relate to different career outcomes — providing an interactive tool for exploring career-level insights.',
    dataset: 'Career dataset with GPA, skills, certifications & career roles (Power Query cleaned)',
    tech: ['Power BI', 'Power Query', 'DAX', 'Data Modeling'],
    algo: 'KPI Measures via DAX, Drill-through pages, Smart Narrative visuals',
    results:
      'Interactive dashboard with KPI cards (Avg GPA, Skill Score, Certification Rate), field-wise & career-wise analysis with drill-through and slicers.',
    github: 'https://github.com/Goldisinghyadav/Career-Path-Analytics-Dashboard',
    live: null,
    color: 'from-green-500 to-teal-400',
    highlights: [
      'KPI Cards: Total Careers, Avg GPA, Skill Score, Certification Rate',
      'Interactive slicers for Field, GPA range & Skills',
      'Drill-through page for detailed career analysis',
      'Smart Narrative visual for auto-generated insights',
    ],
  },
  {
    title: 'Notes Management Application',
    emoji: '📝',
    problem:
      'A full-stack web app for managing notes with user authentication — supporting create, edit, delete, and file upload operations with a clean, responsive UI.',
    dataset: 'MongoDB (Mongoose ODM) — User & Note models with media upload support',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Multer'],
    algo: 'RESTful API architecture with middleware-based authentication & dynamic routing',
    results:
      'Fully functional notes app with user registration/login, CRUD operations, file uploads, and authentication middleware — deployed locally on port 3000.',
    github: 'https://github.com/Goldisinghyadav/-Notes-Management-Application-',
    live: null,
    color: 'from-violet-500 to-blue-500',
    highlights: [
      'User registration & login with session-based auth middleware',
      'Full CRUD: Create, edit, view & delete notes',
      'File / media upload support via Multer',
      'Clean responsive EJS views with form validation',
    ],
  },
  {
    title: 'Pixgram — Mini Instagram Clone',
    emoji: '📸',
    problem:
      'A full-stack social photo-sharing app where users can register, log in, upload photos with captions, browse a paginated community feed, and manage their own profiles.',
    dataset: 'MongoDB (Mongoose ODM) — Users & Posts collections with image storage via Multer',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'JWT', 'bcryptjs', 'Multer'],
    algo: 'JWT-based auth (httpOnly cookies), bcrypt password hashing, server-side pagination API',
    results:
      'Secure full-stack app with JWT auth, photo CRUD with ownership checks, 4-posts/page server-side pagination, public profile grids, and toast notifications.',
    github: 'https://github.com/Goldisinghyadav/mini-instagram-project',
    live: null,
    color: 'from-orange-500 to-rose-500',
    highlights: [
      'JWT auth stored in httpOnly cookies for XSS protection',
      'Full post CRUD with ownership verification',
      'Server-side pagination (4 posts/page) for performance',
      'Public profile pages with photo grid & post count',
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            End-to-end projects spanning data analytics dashboards, full-stack web applications, and secure REST APIs.
          </p>
        </motion.div>

        <div className="space-y-10">
          {projects.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-effect rounded-2xl overflow-hidden card-hover group"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${p.color}`}></div>
              <div className="p-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-teal-500 transition-colors mb-2">
                      <span className="mr-2">{p.emoji}</span>{p.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 font-light leading-relaxed max-w-2xl">{p.problem}</p>
                  </div>
                  <div className="flex gap-3 flex-shrink-0">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 dark:bg-slate-700 text-white rounded-xl hover:bg-slate-700 transition-colors text-sm font-semibold whitespace-nowrap shadow-md"
                    >
                      <GithubIcon size={16} /> View Code
                    </a>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 border border-teal-500 text-teal-600 dark:text-teal-400 rounded-xl hover:bg-teal-500 hover:text-white transition-all text-sm font-semibold whitespace-nowrap"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <Database size={13} /> Data / Storage
                    </p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug">{p.dataset}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <Activity size={13} /> Approach
                    </p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug">{p.algo}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <Check size={13} className="text-green-500" /> Key Outcome
                    </p>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug">{p.results}</p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Highlights</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 bg-gradient-to-tr ${p.color}`}></span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs font-semibold px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
