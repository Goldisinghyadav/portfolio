import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => (
  <footer className="py-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-center">
    <div className="max-w-7xl mx-auto px-4">
      <p className="text-slate-500 dark:text-slate-400 text-sm flex items-center justify-center gap-1 font-medium">
        Designed &amp; built with <Heart size={15} className="text-red-500 fill-red-500 mx-1" /> by{' '}
        <a href="https://github.com/Goldisinghyadav" target="_blank" rel="noopener noreferrer"
          className="text-teal-600 dark:text-teal-400 hover:underline font-semibold ml-1">
          Goldi Singh Yadav
        </a>
      </p>
      <p className="text-slate-400 dark:text-slate-600 text-xs mt-2">
        &copy; {new Date().getFullYear()} All Rights Reserved · goldisinghyadav2005@gmail.com
      </p>
    </div>
  </footer>
);

export default Footer;
