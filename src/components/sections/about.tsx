"use client";

import React from 'react';
import { useTranslations } from 'next-intl';

const AboutSection: React.FC = () => {
  const t = useTranslations('about');
  
  const currentSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Figma -> Code",
    "Git/GitHub",
  ];

  const learningSkills = [
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB (+ Mongoose)",
    "Auth",
    "Firebase",
    "API Design",
    "Deployment",
  ];

  return (
    <section 
      id="about" 
      className="px-6 sm:px-8 md:px-12 lg:px-16 py-16 bg-white dark:bg-[#0a0a0a] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight text-black dark:text-white">
          {t('title')}
        </h1>
        
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl text-base md:text-lg">
          {t('description')}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* My Journey Card */}
          <div className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm">
            <h2 className="text-xl font-bold mb-3 text-black dark:text-white">My Journey</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">
              Before coding, I worked on <strong className="font-semibold text-black dark:text-white">social media marketing, video editing, and graphic design</strong>. 
              I still can, but that's <em className="italic">not</em> my focus now. I once planned to build a <strong className="font-semibold text-black dark:text-white">mobile app</strong>; 
              researching that idea showed me what it really takes to build apps and web products. That curiosity pulled me into web dev — 
              today I focus on the <strong className="font-semibold text-black dark:text-white">front-end</strong> and keep moving toward <strong className="font-semibold text-black dark:text-white">full-stack</strong>.
            </p>
          </div>

          {/* Tech Snapshot Card */}
          <div className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm">
            <h2 className="text-xl font-bold mb-3 text-black dark:text-white">{t('techSnapshot')}</h2>
            <ul className="flex flex-wrap gap-2">
              {currentSkills.map((skill) => (
                <li 
                  key={skill} 
                  className="text-xs md:text-sm px-3 py-1 rounded-full border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium bg-gray-50/50 dark:bg-gray-800/50"
                >
                  {skill}
                </li>
              ))}
            </ul>
            
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
              Learning Now
            </h3>
            <ul className="flex flex-wrap gap-2">
              {learningSkills.map((skill) => (
                <li 
                  key={skill} 
                  className="text-xs md:text-sm px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-medium"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-sm text-gray-600 dark:text-gray-400 font-medium">
          Origin: <strong className="text-black dark:text-white">Bangladesh</strong> · 
          Currently in <strong className="text-black dark:text-white">Saudi Arabia</strong> · 
          Focus: <strong className="text-black dark:text-white">Full-Stack Web</strong>
        </p>
      </div>
    </section>
  );
};

export default AboutSection;