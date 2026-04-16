"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import { motion } from 'framer-motion';
import { GraduationCap, Languages } from 'lucide-react';

export default function About() {
  const { language } = useLanguage();
  const data = cvData[language];
  const t = data.nav as any;

  return (
    <section id="about" className="section-container">
      <h2 className="section-title">
        <span>01.</span> {t.education}
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        {data.education.map((edu, index) => (
          <motion.div 
            key={index}
            className="glass-panel"
            style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div style={{ background: 'rgba(0, 255, 136, 0.1)', padding: '1rem', borderRadius: '50%' }}>
              <GraduationCap size={32} color="var(--accent-primary)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '0.2rem' }}>{edu.degree}</h3>
              <h4 style={{ color: 'var(--accent-secondary)', fontSize: '1.1rem' }}>{edu.institution}</h4>
              <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                <span>{edu.date}</span>
                <span>•</span>
                <span>{edu.location}</span>
              </div>
              <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>{edu.details}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        style={{ marginTop: '4rem' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <h3 style={{ fontSize: '1.8rem', color: '#00ff88', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Languages size={28} /> {t.languages}
        </h3>
        <p className="glass-panel" style={{ padding: '1.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem', borderLeft: '4px solid #00ff88' }}>
          {data.languages}
        </p>
      </motion.div>
    </section>
  );
}
