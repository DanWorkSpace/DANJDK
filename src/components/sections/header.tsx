"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '../LanguageSwitcher';

interface HeaderProps {
  locale: string;
}

const Header = ({ locale }: HeaderProps) => {
  const t = useTranslations('nav');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const navLinks = [
    { name: t('home'), href: '/#home' },
    { name: t('about'), href: '/#about' },
    { name: t('projects'), href: '/#projects' },
    { name: t('templates'), href: '/#templates' },
    { name: t('services'), href: '/#services' },
    { name: t('skills'), href: '/#skills' },
    { name: t('contact'), href: '/#contact' },
    { name: t('hireMe'), href: '/#hire-me' },
  ];

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[200] w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur shadow-md' 
            : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
          <div className="flex items-center justify-between py-4 h-[66px]">
            {/* Logo */}
            <Link 
              href="/" 
              className="text-2xl font-[800] text-[#4f46e5] tracking-tight"
              style={{ fontSize: '24px', fontFamily: '"Inter", sans-serif' }}
            >
              MHRX
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-[#4b5563] dark:text-gray-300 hover:text-[#4f46e5] dark:hover:text-indigo-400 transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}

              {/* Language Switcher */}
              <LanguageSwitcher currentLocale={locale} />

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-1.5 rounded-full border border-[#e5e7eb] dark:border-gray-700 hover:bg-[#f3f4f6] dark:hover:bg-gray-800 transition-all duration-200 w-8 h-8 flex items-center justify-center"
                aria-label="Toggle theme"
              >
                {mounted ? (
                  isDarkMode ? (
                    <Sun className="w-5 h-5 text-yellow-500" />
                  ) : (
                    <Moon className="w-5 h-5 text-[#4b5563]" />
                  )
                ) : (
                  <span className="w-5 h-5" />
                )}
              </button>

              {/* CTA Button */}
              <a
                href="/resume.pdf"
                className="ml-1 bg-[#4f46e5] text-white px-4 py-2 rounded-lg hover:bg-[#4338ca] transition-all duration-300 text-sm font-medium shadow-sm active:scale-95"
              >
                Download CV
              </a>
            </nav>

            {/* Mobile Actions */}
            <div className="xl:hidden flex items-center gap-3">
              <LanguageSwitcher currentLocale={locale} />
              <button 
                onClick={toggleTheme}
                className="p-2 text-[#4b5563] dark:text-gray-300 w-9 h-9 flex items-center justify-center"
              >
                {mounted ? (
                  isDarkMode ? (
                    <Sun className="w-5 h-5 text-yellow-500" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )
                ) : (
                  <span className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-[#4b5563] dark:text-gray-300 focus:outline-none"
              >
                {isMobileMenuOpen ? (
                  <X className="w-7 h-7" />
                ) : (
                  <Menu className="w-7 h-7" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-t border-[#e5e7eb] dark:border-gray-800 shadow-xl py-6 px-6 animate-in slide-in-from-top-4 duration-300">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-[#4b5563] dark:text-gray-300 hover:text-[#4f46e5] dark:hover:text-indigo-400 border-b border-[#f3f4f6] dark:border-gray-800 pb-2"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="/resume.pdf"
                className="mt-2 w-full bg-[#4f46e5] text-white py-3 rounded-xl text-center font-semibold shadow-md active:bg-[#4338ca]"
              >
                Download CV
              </a>
            </nav>
          </div>
        )}
      </header>
      {/* Spacer to prevent content from jumping under fixed header */}
      <div className="h-[66px]"></div>
    </>
  );
};

export default Header;