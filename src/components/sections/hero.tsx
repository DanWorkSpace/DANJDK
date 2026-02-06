"use client";

import React from 'react';
import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';

const HeroSection: React.FC = () => {
  const t = useTranslations('hero');
  
  return (
    <section 
      id="home" 
      className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 sm:px-8 md:px-12 lg:px-16 py-16 max-w-7xl mx-auto"
    >
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-[1.2] tracking-[-0.02em] text-black dark:text-white">
          {t('greeting')} <span className="text-indigo-600 dark:text-indigo-400">{t('name')}</span>
        </h1>
        
        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
          {t('role')}
        </h2>
        
        <p className="text-gray-600 dark:text-gray-400 max-w-xl mb-6 text-base leading-[1.625]">
          {t('description')}
        </p>
        
        <div className="flex flex-wrap gap-6 justify-center md:justify-start mb-6">
          <a 
            href="/hire-me" 
            className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {t('contactMe')}
          </a>
          
          <a 
            href="/resume.pdf" 
            className="px-6 py-2 rounded-lg border border-indigo-600 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Download CV
          </a>
          
          <a 
            href="/projects" 
            className="px-6 py-2 rounded-lg border border-gray-400 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition font-medium focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {t('viewWork')}
          </a>
        </div>
        
        <div className="flex gap-4 justify-center md:justify-start">
          <a 
            href="https://github.com/mehedihasanrabbivip" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </a>
          
          <a 
            href="https://www.linkedin.com/in/mhrx/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </a>
          
          <a 
            href="mailto:mehedihasanrabbivip@gmail.com" 
            className="p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
            aria-label="Email Me"
          >
            <Mail className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </a>
        </div>
      </div>
      
      <div className="flex-1 flex justify-center">
        <div className="relative group">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_1.png"
            alt="Portrait of Mehedi Hasan Rabbi" 
            width={350} 
            height={350} 
            className="rounded-full shadow-lg border-4 border-indigo-600 hover:shadow-indigo-300 dark:hover:shadow-indigo-900 transition-shadow duration-300 object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;