import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import Projects from "@/components/sections/projects";
import TemplatesSection from "@/components/sections/templates";
import UIKitSection from "@/components/sections/ui-kit";
import ServicesSection from "@/components/sections/services";
import SkillsSection from "@/components/sections/skills";
import ContactSection from "@/components/sections/contact";
import HireMe from "@/components/sections/hire-me";
import Footer from "@/components/sections/footer";
import { getLocale } from 'next-intl/server';

export default async function Home() {
  const locale = await getLocale();
  
  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] font-sans transition-colors duration-300">
      <Header locale={locale} />
      <main>
        <HeroSection />
        <AboutSection />
        <Projects />
        <TemplatesSection />
        <UIKitSection />
        <ServicesSection />
        <SkillsSection />
        <ContactSection />
        <HireMe />
      </main>
      <Footer />
    </div>
  );
}
