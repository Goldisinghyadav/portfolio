import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Get in <span className="gradient-text">Touch</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Open to internships, collaborations, and full-time roles. Feel free to reach out!</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }} className="lg:col-span-2">
            <div className="glass-effect p-8 rounded-2xl h-full space-y-7">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Contact Info</h3>
              {[
                { Icon: Mail, label: 'Email', value: 'goldisinghyadav2005@gmail.com', href: 'mailto:goldisinghyadav2005@gmail.com', color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400' },
                { Icon: Phone, label: 'Mobile', value: '+91-7068039750', href: 'tel:+917068039750', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
                { Icon: MapPin, label: 'Location', value: 'Prayagraj, Uttar Pradesh, India', href: null, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
              ].map(({ Icon, label, value, href, color }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5">{label}</p>
                    {href ? <a href={href} className="text-slate-700 dark:text-slate-200 font-medium hover:text-teal-500 transition-colors text-sm break-all">{value}</a> : <p className="text-slate-700 dark:text-slate-200 font-medium text-sm">{value}</p>}
                  </div>
                </div>
              ))}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4">Find me online</p>
                <div className="flex gap-3">
                  {[{ icon: <GithubIcon />, href: 'https://github.com/Goldisinghyadav', label: 'GitHub' }, { icon: <LinkedinIcon />, href: 'https://www.linkedin.com/in/goldisinghyadav/', label: 'LinkedIn' }].map(({ icon, href, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2 rounded-xl glass-effect text-slate-600 dark:text-slate-300 hover:text-teal-500 hover:bg-teal-500/10 transition-all hover:-translate-y-0.5 text-sm font-medium">{icon} {label}</a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form with Formspree Integration */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="lg:col-span-3">
            <div className="glass-effect p-8 rounded-2xl h-full">
              <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <MessageSquare size={24} className="text-teal-500" /> Send a Message
              </h3>
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 font-bold">First Name</label>
                    <input type="text" id="firstname" placeholder="John" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 font-bold">Last Name</label>
                    <input type="text" id="lastname" placeholder="Doe" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 font-bold">Email Address</label>
                  <input type="email" id="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 font-bold">Message</label>
                  <textarea rows={5} id="message" placeholder="Hi Goldi, I'd love to connect about..." className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none text-sm"></textarea>
                </div>
                <button 
                  onClick={() => {
                    const fname = document.getElementById('firstname').value;
                    const lname = document.getElementById('lastname').value;
                    const msg = document.getElementById('message').value;
                    window.location.href = `mailto:goldisinghyadav2005@gmail.com?subject=Portfolio Contact from ${fname} ${lname}&body=${encodeURIComponent(msg)}`;
                  }}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-bg font-bold text-white shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <Send size={20} /> Send Email Directly
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-4">Opens your default email application</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
