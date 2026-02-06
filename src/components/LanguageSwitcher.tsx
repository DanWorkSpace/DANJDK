"use client";

import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';

const locales = [
  { code: 'en', name: 'English', flag: 'EN' },
  { code: 'fr', name: 'Francais', flag: 'FR' },
  { code: 'de', name: 'Deutsch', flag: 'DE' },
] as const;

type Locale = 'en' | 'fr' | 'de';

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = locales.find(l => l.code === currentLocale) || locales[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLocale = async (locale: Locale) => {
    document.cookie = `locale=${locale};path=/;max-age=31536000`;
    setIsOpen(false);
    router.refresh();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-[#e5e7eb] dark:border-gray-700 hover:bg-[#f3f4f6] dark:hover:bg-gray-800 transition-all duration-200 text-sm font-medium text-[#374151] dark:text-gray-300"
      >
        <Globe className="w-4 h-4" />
        <span>{currentLang.flag}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-gray-900 border border-[#e5e7eb] dark:border-gray-700 rounded-lg shadow-lg py-1 z-50">
          {locales.map((locale) => (
            <button
              key={locale.code}
              onClick={() => changeLocale(locale.code)}
              className={`w-full px-3 py-2 text-left text-sm hover:bg-[#f3f4f6] dark:hover:bg-gray-800 transition-colors flex items-center gap-2 ${
                currentLocale === locale.code 
                  ? 'text-[#4f46e5] dark:text-[#6366f1] font-medium' 
                  : 'text-[#374151] dark:text-gray-300'
              }`}
            >
              <span className="font-semibold">{locale.flag}</span>
              <span>{locale.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
