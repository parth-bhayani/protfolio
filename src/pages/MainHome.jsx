import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ServicesSection } from './sections/ServicesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CertificatesSection } from './sections/CertificatesSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { BlogSection } from './sections/BlogSection';
import { ContactSection } from './sections/ContactSection';
import { motion } from 'framer-motion';

export const MainHome = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle cross-page scrolling redirect
    if (location.state && location.state.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full relative z-10"
    >
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificatesSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
    </motion.div>
  );
};
export default MainHome;
