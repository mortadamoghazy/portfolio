"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import { motion } from 'framer-motion';
import { Activity, Music, ExternalLink } from 'lucide-react';

export default function Extracurricular() {
  const { language } = useLanguage();
  const data = cvData[language].extracurricular;

  if (!data) return null;

  return (
    <section id="extracurricular" className="section-container">
      <h2 className="section-title">
        <span>06.</span> {language === 'fr' ? 'Activités Extra-professionnelles' : 'Extracurricular'}
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {data.map((item, index) => (
          <motion.div 
            key={index}
            className="glass-panel"
            style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div style={{ background: 'rgba(0, 212, 255, 0.1)', padding: '1rem', borderRadius: '50%' }}>
              {index === 0 ? <Activity size={32} color="var(--accent-secondary)" /> : <Music size={32} color="var(--accent-secondary)" />}
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{item.title}</h3>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.organization}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.date}</p>
              
              {item.link && (
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ 
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
                    marginTop: '1rem', color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 600
                  }}
                >
                  <ExternalLink size={16} />
                  Band Link
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
