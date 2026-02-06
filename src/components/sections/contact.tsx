"use client";

import React from 'react';
import { Mail, Phone, MapPin, Copy, Send, Globe, Clock, MessageSquare } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ContactSection = () => {
  const t = useTranslations('contact');
  
  return (
    <section id="contact" className="px-6 sm:px-8 md:px-12 lg:px-16 py-16 bg-white dark:bg-[#0a0a0a] scroll-mt-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Availability Badge */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-xs font-medium border border-indigo-100 dark:border-indigo-800">
            <Globe className="w-3.5 h-3.5" />
            Available Worldwide
          </span>
        </div>

        {/* Section Header */}
        <div className="mb-10 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-black dark:text-white">
            {t('title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-[16px] leading-[1.625]">
            {t('subtitle')}
          </p>
        </div>

        {/* Section Header */}
        <div className="mb-10 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-black dark:text-white">
            Let’s <span className="text-indigo-600 dark:text-indigo-400">Connect</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl text-[16px] leading-[1.625]">
            Have a project or idea? Send a quick message or use WhatsApp for a fast reply.
          </p>
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            Replies within a few hours
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-400">
            <Globe className="w-3.5 h-3.5" />
            GMT+3 (KSA)
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            Available 24/7
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Contact Methods */}
          <div className="space-y-4">
            {/* Email Card */}
            <div className="flex items-center justify-between p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-white/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-0.5">Email</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">mehedihasanrabbivip@gmail.com</p>
                </div>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText('mehedihasanrabbivip@gmail.com')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="flex items-center justify-between p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-white/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-0.5">WhatsApp</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">+966582679431</p>
                </div>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText('+966582679431')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition text-xs font-medium text-gray-700 dark:text-gray-300"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-white/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-0.5">Location</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">Based in Saudi Arabia • From Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-white/5 backdrop-blur-sm shadow-sm">
            <form className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition placeholder:text-gray-400 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition placeholder:text-gray-400 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject (optional)</label>
                <input 
                  type="text" 
                  id="subject" 
                  placeholder="Project inquiry"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition placeholder:text-gray-400 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition placeholder:text-gray-400 text-sm resize-none"
                ></textarea>
                <div className="flex justify-end">
                  <span className="text-[10px] text-gray-400">0/1200</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;