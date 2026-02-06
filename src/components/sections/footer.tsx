"use client";

import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full bg-[#f9fafb] dark:bg-[#0a0a0a] border-t border-[#e5e7eb] dark:border-gray-800 py-12 px-6 sm:px-8 md:px-12 lg:px-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4">
          {/* Logo and Tagline */}
          <div className="flex flex-col">
            <a 
              href="/" 
              className="text-2xl font-extrabold text-[#4f46e5] font-sans tracking-tight mb-1"
              style={{ fontSize: '24px', fontWeight: 800 }}
            >
              MHRX
            </a>
            <p className="text-sm font-medium text-[#4b5563] dark:text-gray-400">
              Front-End Web Developer
            </p>
          </div>

          {/* Social Links */}
          <nav className="flex items-center gap-6">
            <a 
              href="https://github.com/mehedihasanrabbivip" 
              className="flex items-center gap-2 text-sm font-medium text-[#4b5563] dark:text-gray-400 hover:text-[#4f46e5] dark:hover:text-indigo-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/mhrx/" 
              className="flex items-center gap-2 text-sm font-medium text-[#4b5563] dark:text-gray-400 hover:text-[#4f46e5] dark:hover:text-indigo-400 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a 
              href="mailto:mehedihasanrabbivip@gmail.com" 
              className="flex items-center gap-2 text-sm font-medium text-[#4b5563] dark:text-gray-400 hover:text-[#4f46e5] dark:hover:text-indigo-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </nav>
        </div>

        {/* Divider and Copyright */}
        <div className="mt-10 pt-8 border-t border-[#e5e7eb] dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#6b7280] dark:text-gray-500">
              © {year ?? ""} MHRX
            </p>
          <div className="flex items-center gap-1 text-sm text-[#4b5563] dark:text-gray-400">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-[#ef4444] fill-[#ef4444]" />
            <span>using <span className="font-semibold text-black dark:text-white">Next.js</span> & <span className="font-semibold text-black dark:text-white">Tailwind CSS</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
}