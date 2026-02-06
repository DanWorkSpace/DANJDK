"use client";

import React, { useState } from "react";
import { 
  Code2, 
  Smartphone, 
  Layers, 
  Accessibility, 
  Search, 
  Zap, 
  Layout, 
  FileCode2, 
  Wind, 
  Box, 
  Scissors, 
  Blocks, 
  Atom, 
  ArrowRightCircle, 
  Video, 
  Palette, 
  ImageIcon, 
  Globe, 
  Github, 
  Wrench, 
  Package, 
  Cloud, 
  Server, 
  HardDrive, 
  Globe2, 
  Lock, 
  Activity
} from "lucide-react";
import { useTranslations } from 'next-intl';

type Category = "All" | "Industry Knowledge" | "Tools & Technologies" | "Deployment & Hosting";

interface Skill {
  name: string;
  category: Category;
  icon: React.ReactNode;
}

const skills: Skill[] = [
  // Industry Knowledge
  { name: "Front-End Development", category: "Industry Knowledge", icon: <ArrowRightCircle className="w-4 h-4 text-indigo-500" /> },
  { name: "Responsive Web Design", category: "Industry Knowledge", icon: <Smartphone className="w-4 h-4 text-indigo-500" /> },
  { name: "Figma to Code Conversion", category: "Industry Knowledge", icon: <Layout className="w-4 h-4 text-indigo-500" /> },
  { name: "Accessibility (A11y) Basics", category: "Industry Knowledge", icon: <Accessibility className="w-4 h-4 text-indigo-500" /> },
  { name: "SEO Fundamentals", category: "Industry Knowledge", icon: <Search className="w-4 h-4 text-indigo-500" /> },
  { name: "Performance Optimization", category: "Industry Knowledge", icon: <Zap className="w-4 h-4 text-indigo-500" /> },
  { name: "Design Systems & Reusable UI", category: "Industry Knowledge", icon: <Layers className="w-4 h-4 text-indigo-500" /> },
  
  // Tools & Technologies
  { name: "HTML5", category: "Tools & Technologies", icon: <FileCode2 className="w-4 h-4 text-indigo-500" /> },
  { name: "CSS Frameworks", category: "Tools & Technologies", icon: <Palette className="w-4 h-4 text-indigo-500" /> },
  { name: "Tailwind CSS", category: "Tools & Technologies", icon: <Wind className="w-4 h-4 text-indigo-500" /> },
  { name: "Bootstrap (Framework)", category: "Tools & Technologies", icon: <Box className="w-4 h-4 text-indigo-500" /> },
  { name: "SASS", category: "Tools & Technologies", icon: <Scissors className="w-4 h-4 text-indigo-500" /> },
  { name: "JavaScript (ES6+)", category: "Tools & Technologies", icon: <Code2 className="w-4 h-4 text-indigo-500" /> },
  { name: "JavaScript Framework/Library", category: "Tools & Technologies", icon: <Blocks className="w-4 h-4 text-indigo-500" /> },
  { name: "React.js", category: "Tools & Technologies", icon: <Atom className="w-4 h-4 text-indigo-500" /> },
  { name: "Next.js (App Router)", category: "Tools & Technologies", icon: <ArrowRightCircle className="w-4 h-4 text-indigo-500" /> },
  { name: "Framer Motion (Animations)", category: "Tools & Technologies", icon: <Video className="w-4 h-4 text-indigo-500" /> },
  { name: "shadcn/ui + Lucide Icons", category: "Tools & Technologies", icon: <Palette className="w-4 h-4 text-indigo-500" /> },
  { name: "ESLint & Prettier", category: "Tools & Technologies", icon: <Wrench className="w-4 h-4 text-indigo-500" /> },
  { name: "Image Optimization (next/image)", category: "Tools & Technologies", icon: <ImageIcon className="w-4 h-4 text-indigo-500" /> },
  { name: "REST APIs", category: "Tools & Technologies", icon: <Globe className="w-4 h-4 text-indigo-500" /> },
  { name: "Git & GitHub", category: "Tools & Technologies", icon: <Github className="w-4 h-4 text-indigo-500" /> },
  { name: "Tools & Workflow", category: "Tools & Technologies", icon: <Wrench className="w-4 h-4 text-indigo-500" /> },
  { name: "npm / pnpm / yarn", category: "Tools & Technologies", icon: <Package className="w-4 h-4 text-indigo-500" /> },
  
  // Deployment & Hosting
  { name: "Vercel", category: "Deployment & Hosting", icon: <Cloud className="w-4 h-4 text-indigo-500" /> },
  { name: "Netlify", category: "Deployment & Hosting", icon: <Cloud className="w-4 h-4 text-indigo-500" /> },
  { name: "Hostinger", category: "Deployment & Hosting", icon: <Server className="w-4 h-4 text-indigo-500" /> },
  { name: "GitHub Pages", category: "Deployment & Hosting", icon: <Github className="w-4 h-4 text-indigo-500" /> },
  { name: "Cloudflare Pages", category: "Deployment & Hosting", icon: <Cloud className="w-4 h-4 text-indigo-500" /> },
  { name: "Firebase Hosting", category: "Deployment & Hosting", icon: <Lock className="w-4 h-4 text-indigo-500" /> },
  { name: "Domain Hosting", category: "Deployment & Hosting", icon: <Globe2 className="w-4 h-4 text-indigo-500" /> },
  { name: "Deployment Tools", category: "Deployment & Hosting", icon: <HardDrive className="w-4 h-4 text-indigo-500" /> },
  { name: "CI/CD (GitHub Actions)", category: "Deployment & Hosting", icon: <Activity className="w-4 h-4 text-indigo-500" /> },
];

const categories: Category[] = ["All", "Industry Knowledge", "Tools & Technologies", "Deployment & Hosting"];

export default function SkillsSection() {
  const t = useTranslations('skills');
  const [activeTab, setActiveTab] = useState<Category>("All");

  const filteredSkills = activeTab === "All" 
    ? skills 
    : skills.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="px-6 sm:px-8 md:px-12 lg:px-16 py-20 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold flex items-center gap-2 text-black dark:text-white">
            {t('title')}
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-base max-w-2xl leading-relaxed">
            {t('subtitle')}
          </p>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 border ${
                activeTab === category
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/20 transition-all duration-200 group"
            >
              <div className="flex-shrink-0 p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 group-hover:bg-white dark:group-hover:bg-indigo-900/50 transition-colors duration-200">
                {skill.icon}
              </div>
              <span className="text-sm md:text-[15px] font-semibold text-gray-800 dark:text-gray-200 tracking-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <footer className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            Comfortable with design hand-off, accessibility checks, performance tuning and modern CI/CD-based deployments (Vercel/Netlify/Hostinger, GitHub Actions).
          </p>
        </footer>
      </div>
    </section>
  );
}