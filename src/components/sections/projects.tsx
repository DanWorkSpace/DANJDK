"use client";

import React from 'react';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { useTranslations } from 'next-intl';

const projects = [
  {
    title: "ProCleaning",
    description: "Fully responsive landing page for a cleaning service. Semantic HTML, Tailwind CSS and vanilla JS — smooth animations and a mobile-first layout.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_11.png",
    liveDemo: "https://pro-cleaning-omega.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/ProCleaning"
  },
  {
    title: "Furniture Landing Page",
    description: "Modern furniture landing page with clean typography, icons and subtle transitions. Optimized for phones, tablets and desktops.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_2.png",
    liveDemo: "https://furniture-landing-page-modern.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Furniture-LandingPage"
  },
  {
    title: "MedicalPrem",
    description: "Hospital website converted from Figma to production code with pixel-perfect precision. Tasteful scroll animations and a fully responsive grid.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_3.png",
    liveDemo: "https://medical-prem.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/MedicalPrem"
  },
  {
    title: "Dwello RealEstate",
    description: "Real-estate landing page with dark mode, animations and a responsive layout. Built with utility classes and reusable sections.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_4.png",
    liveDemo: "https://dwello-realestate.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Dwello-RealEstate"
  },
  {
    title: "Modrino (Car UI)",
    description: "Responsive car website UI with Bootstrap 5 and custom CSS. Clean sections, CTAs and iconography across all screen sizes.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_5.png",
    liveDemo: "https://modrino.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Modrino"
  },
  {
    title: "Fresh-Feast",
    description: "Mobile-first food delivery landing page built with Tailwind and JavaScript. Fast load and conversion-ready sections.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_6.png",
    liveDemo: "https://fresh-feast-black.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Fresh-Feast"
  },
  {
    title: "Jadoo Travel",
    description: "My first Figma-to-live conversion — a travel landing page shipped as a fully responsive site with balanced spacing and colors.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_7.png",
    liveDemo: "https://jadoo-travel-seven.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Jadoo-Travel"
  },
  {
    title: "Biccas (SaaS)",
    description: "SaaS landing with dark mode toggle, pricing cards and a contact form. HTML, Tailwind and vanilla JS with accessible components.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_8.png",
    liveDemo: "https://biccas-phi.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Biccas-SaaS"
  },
  {
    title: "Balance Tracker",
    description: "Income & expense tracker built with React and Tailwind. Minimal UI to add entries and see your balance at a glance.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_9.png",
    liveDemo: "https://balance-tracker-react.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Balance-Tracker"
  },
  {
    title: "Digital Clock + Alarm",
    description: "Functional digital clock with an alarm. Plain HTML/CSS/JS with a clean, responsive interface.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_10.png",
    liveDemo: "https://digital-clock-alarm-phi.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Digital-Clock-Alarm"
  },
  {
    title: "Smart Calculator",
    description: "Calculator for addition, subtraction, multiplication and division with a neat, responsive UI.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_12.png",
    liveDemo: "https://smart-calculator-mhrx.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Smart-Calculator"
  },
  {
    title: "Todo List",
    description: "Lightweight todo app for adding, checking and removing tasks. Simple codebase and responsive layout.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/c24deee2-04f6-4503-b38c-c3830c2394f1-mhrx-portfolio-vercel-app/assets/images/images_13.png",
    liveDemo: "https://todo-list-mhrx.vercel.app/",
    sourceCode: "https://github.com/mehedihasanrabbivip/Todo-List"
  }
];

const Projects = () => {
  const t = useTranslations('projects');
  
  return (
    <section id="projects" className="scroll-mt-16 pt-16 px-6 sm:px-8 md:px-12 lg:px-16 py-10 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-black dark:text-white">
          {t('title')}
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300 max-w-2xl text-base leading-[1.625]">
          {t('subtitle')}
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <article
              key={index}
              className="group rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-white/5 backdrop-blur-[8px] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden rounded-t-xl bg-gray-50 dark:bg-gray-900/40">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-black dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {project.description}
                </p>
                <div className="mt-5 flex gap-3">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 transition"
                    aria-label={`Open live demo of ${project.title}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t('liveDemo')}
                  </a>
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-400 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-2 focus:ring-indigo-400 transition"
                    aria-label={`Open source code of ${project.title} on GitHub`}
                  >
                    <Github className="w-4 h-4" />
                    {t('sourceCode')}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;