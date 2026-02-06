"use client";

import React from 'react';
import { 
  Monitor, 
  Layout, 
  RefreshCw, 
  Moon, 
  Zap, 
  Globe, 
  Mail, 
  Bug, 
  Gauge, 
  Component, 
  Layers,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useTranslations } from 'next-intl';

interface ServiceItem {
  icon: React.ElementType;
  title: string;
  description: string;
  bestFor: string;
  tags: string[];
}

const services: ServiceItem[] = [
  {
    icon: Monitor,
    title: "Full Website Design (Frontend)",
    description: "Static portfolio, business sites, landing pages, or multi-page frontends. Clean semantics, modern layout, and responsive behavior.",
    bestFor: "Businesses, agencies, professionals",
    tags: ["HTML", "CSS", "Tailwind", "Bootstrap", "React", "Next.js"]
  },
  {
    icon: Layout,
    title: "Figma/XD/PSD → Responsive Website",
    description: "Pixel-perfect conversion from Figma/Adobe XD/PSD/Sketch into production-ready code with proper spacing, type scale, and components.",
    bestFor: "UI/UX designers, startups",
    tags: ["Figma to Code", "Tailwind", "Framer Motion (optional)"]
  },
  {
    icon: RefreshCw,
    title: "Migrate to React/Next.js",
    description: "Move an existing static/legacy site to React/Next.js. Improve structure, DX, and SEO. Keep your current look or redesign.",
    bestFor: "Legacy sites, marketing pages",
    tags: ["React", "Next.js", "Tailwind", "Sass"]
  },
  {
    icon: Moon,
    title: "Dark Mode / Theme Toggle",
    description: "Add light/dark themes with smooth transitions and proper contrast. Works with Tailwind + system preference.",
    bestFor: "Blogs, SaaS, portfolios",
    tags: ["Tailwind", "CSS Variables", "A11y"]
  },
  {
    icon: Zap,
    title: "Website Redesign / Revamp",
    description: "Modernize outdated UIs. Improve visual hierarchy, spacing, responsiveness, and micro-interactions without breaking brand.",
    bestFor: "Businesses wanting a fresh look",
    tags: ["UI/UX Refresh", "Responsive", "Micro-interactions"]
  },
  {
    icon: Globe,
    title: "Multi-language / i18n Setup",
    description: "Add a language switcher and auto-detect browser language. Proper routing, translation keys, and SEO-safe URLs.",
    bestFor: "Global products, documentation",
    tags: ["Next.js i18n", "react-i18next"]
  },
  {
    icon: Mail,
    title: "Responsive Email Templates",
    description: "Hand-coded HTML emails that render consistently across Gmail, Outlook, Apple Mail. Inline styles and table-based layout.",
    bestFor: "Newsletters, promos, onboarding",
    tags: ["HTML Email", "Inline CSS", "Cross-client"]
  },
  {
    icon: Bug,
    title: "Bug Fixes & Frontend Debugging",
    description: "Fix broken layouts, responsiveness issues, JS/React errors, or CSS conflicts. Quick turnarounds for urgent tasks.",
    bestFor: "Fast, focused gigs",
    tags: ["CSS/JS Fix", "React Debug", "Responsive"]
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description: "Image strategy, code-split, prefetch, Lighthouse tuning, and best practices for Web Vitals. Faster page loads, better ranking.",
    bestFor: "SaaS, content sites",
    tags: ["Lighthouse", "Web Vitals", "Next/Image"]
  },
  {
    icon: Component,
    title: "Custom Component / Section Build",
    description: "Hero, Pricing, Navbar, Footer, Cards, Modals—reusable, documented components you can drop into any project.",
    bestFor: "Developers, agencies",
    tags: ["Design System", "A11y", "Dark Mode"]
  },
  {
    icon: Layers,
    title: "Frontend + Basic Full-stack Add-on",
    description: "Simple APIs/auth/contact form with TypeScript + Node.js/Express + MongoDB/Firebase. Useful for landing MVPs.",
    bestFor: "Small features, MVP add-ons",
    tags: ["TypeScript", "Node/Express", "MongoDB/Firebase"]
  }
];

const ServicesSection: React.FC = () => {
  const t = useTranslations('services');
  
  return (
    <section id="services" className="py-20 px-6 sm:px-8 md:px-12 lg:px-16 bg-white dark:bg-[#0a0a0a] scroll-mt-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-black dark:text-white">
            {t('title')}
          </h2>
          <p className="max-w-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950/40 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col h-full"
            >
              <div className="mb-5 inline-flex items-center justify-center p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                <service.icon size={24} strokeWidth={2.5} />
              </div>
              
              <h3 className="text-lg font-bold mb-3 text-black dark:text-white leading-tight">
                {service.title}
              </h3>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed flex-grow">
                {service.description}
              </p>

              <div className="space-y-4">
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                  <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider block mb-1">
                    Best for:
                  </span>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {service.bestFor}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      className="text-[11px] px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature List Summary Card */}
        <div className="mt-12 p-8 rounded-3xl bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/40 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-4 text-black dark:text-white flex items-center gap-2">
              Every project includes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
              {[
                "Responsive, accessible UI (mobile → desktop)",
                "Tailwind utility patterns & variables",
                "GitHub repo + short handover guide",
                "Clean, maintainable components (React/Next.js)",
                "SEO & meta (title, OG/Twitter) setup"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-indigo-600 dark:text-indigo-400 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-4">
            <a 
              href="/hire-me" 
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
            >
              Hire Me <ArrowRight size={16} />
            </a>
            <a 
              href="/projects" 
              className="px-6 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all font-medium"
            >
              See Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;