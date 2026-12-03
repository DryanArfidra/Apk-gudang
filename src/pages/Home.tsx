import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { StockSection } from '../components/StockSection';
import { TestimonialSection } from '../components/TestimonialSection';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { useReveal } from '../hooks/useReveal';

export function Home() {
  useReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Hero />
      <StockSection />
      <TestimonialSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}   