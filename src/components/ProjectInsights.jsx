import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

const dataBar = [
  { name: 'Python', value: 95 },
  { name: 'Power BI', value: 85 },
  { name: 'SQL', value: 80 },
  { name: 'C++', value: 75 },
  { name: 'React', value: 70 },
  { name: 'ML Ops', value: 65 },
];

const dataPie = [
  { name: 'Data Visualization', value: 40 },
  { name: 'Backend Dev', value: 30 },
  { name: 'Problem Solving', value: 20 },
  { name: 'UI/UX', value: 10 },
];

const COLORS = ['#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899'];

const dataLine = [
  { month: 'Jan', project: 1 },
  { month: 'Mar', project: 3 },
  { month: 'May', project: 5 },
  { month: 'Jul', project: 8 },
  { month: 'Sep', project: 12 },
  { month: 'Dec', project: 15 },
];

const ProjectInsights = () => {
  return (
    <section id="insights" className="py-24 relative overflow-hidden bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
            Project <span className="gradient-text">Insights</span> & Visuals
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto italic font-medium">
            "Turning complex data into clear, actionable visual stories."
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Skill Distribution (Bar Chart) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-effect p-8 rounded-3xl card-hover border border-slate-100 dark:border-slate-800"
          >
            <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span className="w-2 h-6 bg-teal-500 rounded-full"></span> Skill Proficiency Portfolio
            </h3>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataBar} layout="vertical" margin={{ left: 10, right: 30 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fontWeight: 500 }} width={80} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                  <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={24}>
                    {dataBar.map((entry, index) => (
                      <Cell key={index} fill={index % 2 === 0 ? '#14b8a6' : '#3b82f6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400 mt-4 text-center font-bold uppercase tracking-widest">
              Normalized ranking based on project complexity & scope
            </p>
          </motion.div>

          {/* Area of Expertise (Pie Chart) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-effect p-8 rounded-3xl card-hover border border-slate-100 dark:border-slate-800 flex flex-col items-center"
          >
            <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100 self-start flex items-center gap-2">
              <span className="w-2 h-6 bg-blue-500 rounded-full"></span> Expertise Composition
            </h3>
            <div className="h-[300px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dataPie}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {dataPie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div className="absolute text-center">
                <p className="text-2xl font-black text-slate-800 dark:text-slate-100 leading-none">100%</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Passion</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-3 mt-4">
              {dataPie.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{entry.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Productivity Curve (Area Chart) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 glass-effect p-8 rounded-3xl card-hover border border-slate-100 dark:border-slate-800"
          >
            <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span className="w-2 h-6 bg-purple-500 rounded-full"></span> Contribution & Performance Metrics
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dataLine} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorProject" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" border="none" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff' }} />
                  <Area type="monotone" dataKey="project" stroke="#a78bfa" strokeWidth={4} fillOpacity={1} fill="url(#colorProject)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs font-bold text-slate-400 text-center uppercase tracking-widest mt-6">
              Monthly project engagement & milestones completed
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectInsights;
