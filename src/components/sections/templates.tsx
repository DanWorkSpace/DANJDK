import React from 'react';
import { Hammer, Paintbrush, Clock, ListChecks, ExternalLink } from 'lucide-react';

const TemplatesSection = () => {
  const templates = [
    {
      title: "Portfolio Template",
      description: "Clean, responsive and production-ready. Tailwind/Next.js best practices, dark mode, and accessibility.",
      status: "In Design",
      statusColor: "text-blue-600 bg-blue-50 border-blue-200",
      icon: <Paintbrush className="w-6 h-6 text-gray-400 opacity-40" />
    },
    {
      title: "SaaS Landing",
      description: "Clean, responsive and production-ready. Tailwind/Next.js best practices, dark mode, and accessibility.",
      status: "Building",
      statusColor: "text-amber-600 bg-amber-50 border-amber-200",
      icon: <Hammer className="w-6 h-6 text-gray-400 opacity-40" />
    },
    {
      title: "Dashboard UI",
      description: "Clean, responsive and production-ready. Tailwind/Next.js best practices, dark mode, and accessibility.",
      status: "In Review",
      statusColor: "text-purple-600 bg-purple-50 border-purple-200",
      icon: <Clock className="w-6 h-6 text-gray-400 opacity-40" />
    },
    {
      title: "E-commerce",
      description: "Clean, responsive and production-ready. Tailwind/Next.js best practices, dark mode, and accessibility.",
      status: "Queued",
      statusColor: "text-gray-600 bg-gray-50 border-gray-200",
      icon: <ListChecks className="w-6 h-6 text-gray-400 opacity-40" />
    }
  ];

  return (
    <section id="templates" className="px-6 sm:px-8 md:px-12 lg:px-16 py-16 bg-white dark:bg-[#0a0a0a] scroll-mt-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 text-black dark:text-white">
            Ready <span className="text-indigo-600 dark:text-indigo-400">Templates</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
            I’m crafting a set of polished, reusable templates. They’re almost here — want early access or a custom one?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col rounded-2xl border border-dashed border-gray-300 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5 p-1 transition-all hover:border-indigo-300 dark:hover:border-indigo-900"
            >
              {/* Media Placeholder */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center gap-3">
                <div className="p-4 rounded-full bg-white dark:bg-black shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {template.icon}
                </div>
                <div className="flex items-center gap-2 text-gray-400 dark:text-gray-600 font-medium text-sm">
                  <span className="opacity-60 italic">Preview coming soon</span>
                </div>
                
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${template.statusColor} shadow-sm backdrop-blur-sm bg-opacity-90`}>
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${template.status === 'Queued' ? 'bg-gray-400' : 'bg-current'}`} />
                  {template.status}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-extrabold text-black dark:text-white">
                    {template.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {template.description}
                </p>
                <div className="mt-5 flex items-center gap-4">
                  <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-md shadow-indigo-200 dark:shadow-none">
                    Request this template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:text-left border-t border-gray-100 dark:border-gray-900 pt-8">
          <p className="text-sm text-gray-500 dark:text-gray-500 flex flex-wrap items-center justify-center md:justify-start gap-1">
            Want a specific template (e.g., Cleaning Service, Real Estate, Food Delivery)? 
            <a href="#contact" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline flex items-center gap-1">
              — tell me what you need <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;