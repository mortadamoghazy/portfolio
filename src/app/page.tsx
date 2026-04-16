import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Extracurricular from '@/components/Extracurricular';
import Contact from '@/components/Contact';
import FloatingRobotics from '@/components/FloatingRobotics';

export default function Home() {
  return (
    <main>
      <FloatingRobotics />
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Extracurricular />
      <Contact />
      
      <footer style={{ 
        textAlign: 'center', padding: '2rem', 
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-muted)', fontSize: '0.9rem' 
      }}>
        <p>© 2026 Mortada Moghazy. Built with Next.js, Three.js & Framer Motion.</p>
      </footer>
    </main>
  );
}
