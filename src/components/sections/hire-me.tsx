import React from 'react';
import { Check, Phone, Mail, ArrowRight, MessageSquare, Monitor, ShieldCheck, Rocket } from 'lucide-react';

const HireMe = () => {
  return (
    <section id="hire-me" className="px-6 sm:px-8 md:px-12 lg:px-16 py-20 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-black dark:text-white">
            Hire <span className="text-indigo-600 dark:text-indigo-400">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-lg leading-relaxed mb-8">
            I build fast, accessible front-end websites with React/Next.js & Tailwind. Need a clean landing page or a polished multi-page site? Let's ship it.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="https://wa.me/966582679431"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10B981] hover:bg-[#059669] text-white rounded-lg font-medium transition-colors"
            >
              <Phone className="w-4 h-4" />
              WhatsApp Me
            </a>
            <a
              href="mailto:mehedihasanrabbivip@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Me
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-all"
            >
              Contact Form
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            {['Fast delivery', 'Fully responsive', 'SEO-ready', 'Contract & invoice', 'Flexible pricing'].map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-full font-medium border border-gray-200 dark:border-gray-700">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {/* Starter Tier */}
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-8 flex flex-col hover:shadow-xl transition-shadow bg-white dark:bg-gray-900/50">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-black dark:text-white">Starter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-normal">Simple landing or one-pager</p>
              </div>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-black dark:text-white">$149–$299</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              {[
                '1–3 pages',
                'Responsive UI + Dark mode',
                'Basic SEO (title/OG)',
                'Deploy to Vercel/Netlify'
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 px-4 border border-indigo-600 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg font-semibold transition-colors">
              Start with Starter
            </button>
          </div>

          {/* Standard Tier (Highlighted) */}
          <div className="rounded-2xl border-2 border-indigo-600 p-8 flex flex-col shadow-lg relative bg-white dark:bg-gray-900/50">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-black dark:text-white">Standard</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-normal">Business/Portfolio multi-page</p>
              </div>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-black dark:text-white">$399–$699</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              {[
                '4–7 pages + reusable components',
                'Performance tuning (Lighthouse)',
                'Smooth animations (Framer Motion)',
                'Contact form (API/Email)'
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors">
              Start with Standard
            </button>
          </div>

          {/* Pro Tier */}
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-8 flex flex-col hover:shadow-xl transition-shadow bg-white dark:bg-gray-900/50">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-black dark:text-white">Pro</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-normal">SaaS / Complex UI + add-ons</p>
              </div>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-extrabold text-black dark:text-white">$799+</span>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              {[
                '8+ pages + design system',
                'i18n / Dark mode / Accessibility',
                'Optional CMS/Headless',
                'Priority support'
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm">
                  <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 px-4 border border-indigo-600 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg font-semibold transition-colors">
              Start with Pro
            </button>
          </div>
        </div>

        {/* Process Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-extrabold mb-8 italic text-black dark:text-white">Process</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold mb-2 text-black dark:text-white">Brief</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Requirements, page list, references, timeline</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                <Monitor className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold mb-2 text-black dark:text-white">Design → Dev</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Figma handoff or direct-to-code</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold mb-2 text-black dark:text-white">Review</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Revision rounds and QA</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/40 dark:bg-gray-900/40 backdrop-blur shadow-sm">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                <Rocket className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold mb-2 text-black dark:text-white">Launch</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">SEO, deploy, and handover</p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-20">
          <h3 className="text-2xl font-extrabold mb-8 italic text-black dark:text-white">FAQs</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-sm h-full">
              <h4 className="font-bold text-gray-900 dark:text-white mb-3">How fast is delivery?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Starter 3–5 days, Standard 1–2 weeks, Pro depends on scope.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-sm h-full">
              <h4 className="font-bold text-gray-900 dark:text-white mb-3">How do payments work?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Milestones: 50% upfront, 50% on delivery.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-sm h-full">
              <h4 className="font-bold text-gray-900 dark:text-white mb-3">How many revisions?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Starter 1, Standard 2, Pro 3+ (flexible by scope).
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA Card */}
        <div className="bg-gray-50/50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-2xl py-10 px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2 text-black dark:text-white">Ready to start?</h3>
            <p className="text-gray-500 dark:text-gray-400">Send a quick message with your page list and deadline.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/966582679431"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10B981] hover:bg-[#059669] text-white rounded-lg font-medium transition-colors"
            >
              <Phone className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href="mailto:mehedihasanrabbivip@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-all"
            >
              Contact Form
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HireMe;