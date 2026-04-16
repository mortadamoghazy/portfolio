"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const { language } = useLanguage();
  const data = cvData[language].experience;
  const t = cvData[language].nav;

  return (
    <section id="experience" className="section-container">
      <h2 className="section-title">
        <span>02.</span> {t.experience}
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {data.map((exp, index) => (
          <motion.div 
            key={index}
            className="glass-panel"
            style={{ padding: '2rem' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Briefcase size={24} color="var(--accent-primary)" />
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{exp.title}</h3>
                <h4 style={{ color: 'var(--accent-secondary)' }}>{exp.company} | {exp.date}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{exp.location}</p>
              </div>
            </div>

            {(exp as any).tags && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', paddingLeft: '2.5rem' }}>
                {((exp as any).tags as string[]).map((tag: string, i: number) => (
                  <span key={i} style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            
            <ul style={{ paddingLeft: '2.5rem', color: 'var(--text-secondary)' }}>
              {exp.description.map((desc, i) => (
                <li key={i} style={{ marginBottom: '0.5rem' }}>{desc}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
