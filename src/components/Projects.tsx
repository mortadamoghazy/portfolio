"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import { motion } from 'framer-motion';
import { Cpu, Bot, Radar, Layers, Plane, ChevronDown, ChevronUp, CircuitBoard, Database, Wrench, ShieldAlert, Zap, Monitor, Navigation } from 'lucide-react';

const icons = [Plane, ShieldAlert, Navigation, Database, Bot, Layers, CircuitBoard, Zap, Cpu, Radar];

export default function Projects() {
  const { language } = useLanguage();
  const data = cvData[language].projects;
  const t = cvData[language].nav;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="section-container">
      <h2 className="section-title">
        <span>03.</span> {t.projects}
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {data.map((project, index) => {
          const Icon = icons[index % icons.length];
          const isExpanded = expandedIndex === index;
          return (
            <motion.div 
              key={index}
              layout
              onClick={() => setExpandedIndex(isExpanded ? null : index)}
              className="glass-panel"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', cursor: 'pointer', overflow: 'hidden' }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5, borderColor: 'var(--accent-primary)' }}
            >
              <motion.div layout style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <Icon size={40} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{project.date}</span>
              </motion.div>
              
              <motion.h3 layout style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{project.title}</motion.h3>
              <motion.p layout style={{ color: 'var(--accent-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                {project.context}
              </motion.p>
              <motion.div layout style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                {project.tags?.map((tag: string, i: number) => (
                  <span key={i} style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    {tag}
                  </span>
                ))}
              </motion.div>
              
              {isExpanded && (
                <motion.p 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '1rem' }}
                >
                  {project.description}
                </motion.p>
              )}

              <motion.div layout style={{ marginTop: isExpanded ? '1rem' : 'auto', alignSelf: 'flex-end' }}>
                {isExpanded ? <ChevronUp size={20} color="var(--text-muted)" /> : <ChevronDown size={20} color="var(--accent-primary)" />}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
