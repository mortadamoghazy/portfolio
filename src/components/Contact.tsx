"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const { language } = useLanguage();
  const data = cvData[language].contactForm;
  const personal = cvData[language].personal;
  const t = cvData[language].nav;

  // Form handling state
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    // This connects to Web3Forms - user needs to replace YOUR_ACCESS_KEY_HERE
    // Fallback: It will redirect to web3forms error page until a real key is provided
  };

  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">
        <span>05.</span> {t.contact}
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '4rem' }}>
        <motion.div 
          className="glass-panel"
          style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
            Get In Touch
          </h3>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Mail color="var(--accent-secondary)" />
            <a href={`mailto:${personal.email}`} style={{ color: 'var(--text-secondary)' }}>{personal.email}</a>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Phone color="var(--accent-secondary)" />
            <span style={{ color: 'var(--text-secondary)' }}>{personal.phone}</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <MapPin color="var(--accent-secondary)" />
            <span style={{ color: 'var(--text-secondary)' }}>{personal.location}</span>
          </div>
        </motion.div>

        <motion.div 
          className="glass-panel"
          style={{ padding: '2rem' }}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--accent-primary)' }}>
              <h3>{data.success}</h3>
            </div>
          ) : (
            <form 
              action="https://api.web3forms.com/submit" 
              method="POST"
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              {/* NOTE: Replace this value with actual Web3Forms Access Key */}
              <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input 
                  type="text" 
                  name="name" 
                  placeholder={data.name} 
                  required 
                  style={{ 
                    flex: 1, padding: '1rem', background: 'rgba(0,0,0,0.3)', 
                    border: '1px solid var(--border-color)', borderRadius: '8px',
                    color: 'white', fontFamily: 'inherit'
                  }} 
                />
                <input 
                  type="email" 
                  name="email" 
                  placeholder={data.email} 
                  required 
                  style={{ 
                    flex: 1, padding: '1rem', background: 'rgba(0,0,0,0.3)', 
                    border: '1px solid var(--border-color)', borderRadius: '8px',
                    color: 'white', fontFamily: 'inherit'
                  }} 
                />
              </div>
              
              <textarea 
                name="message" 
                placeholder={data.message} 
                required 
                rows={5}
                style={{ 
                  padding: '1rem', background: 'rgba(0,0,0,0.3)', 
                  border: '1px solid var(--border-color)', borderRadius: '8px',
                  color: 'white', fontFamily: 'inherit', resize: 'vertical'
                }}
              />
              
              <button 
                type="submit" 
                style={{ 
                  background: 'var(--accent-primary)', color: '#000', 
                  padding: '1rem', border: 'none', borderRadius: '8px',
                  fontWeight: 600, fontSize: '1rem', cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                {data.send}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
