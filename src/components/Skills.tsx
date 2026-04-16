"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import { motion } from 'framer-motion';

export default function Skills() {
  const { language } = useLanguage();
  const data = cvData[language].skills;
  const t = cvData[language].nav;

  const categories = [
    { title: 'Programming', items: data.programming.split(', ') },
    { title: 'Robotics', items: data.robotics.split(', ') },
    { title: 'Embedded & Hardware', items: data.hardware.split(', ') },
    { title: 'Tools', items: data.tools.split(', ') },
    { title: (cvData[language].nav as any).languages || 'Languages', items: cvData[language].languages.split(', ') }
  ];

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">
        <span>04.</span> {t.skills}
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {categories.map((category, index) => (
          <motion.div 
            key={index}
            className="glass-panel"
            style={{ padding: '2rem' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>
              {category.title}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {category.items.map((item, i) => (
                <span 
                  key={i} 
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.05)', 
                    border: '1px solid var(--border-color)',
                    padding: '0.4rem 1rem', 
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
