/*import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

export const locales = ['en', 'fr', 'de'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  fr: 'Francais',
  de: 'Deutsch'
};

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const locale = (cookieStore.get('locale')?.value as Locale) || 'en';

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});*/
// import {getRequestConfig} from 'next-intl/server';
// import {getUserLocale} from '@/services/locale'; // or wherever your locale logic is

/*export default getRequestConfig(async () => {
  // You can hardcode 'en' here just to get the project running
  const locale = 'en'; 

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});*/

import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  // Read the 'locale' cookie, default to 'en' if it doesn't exist
  const locale = cookieStore.get('locale')?.value || 'en';

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
