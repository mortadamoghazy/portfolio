"use client";

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import styles from './Navigation.module.css';

export default function Navigation() {
  const { language, toggleLanguage } = useLanguage();
  const t = cvData[language].nav;
  
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navContainer} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        M<span>M</span>.
      </div>
      
      <ul className={styles.navLinks}>
        <li><a href="#about" className={styles.navLink}>{t.about}</a></li>
        <li><a href="#experience" className={styles.navLink}>{t.experience}</a></li>
        <li><a href="#projects" className={styles.navLink}>{t.projects}</a></li>
        <li><a href="#skills" className={styles.navLink}>{t.skills}</a></li>
        <li><a href="#contact" className={styles.navLink}>{t.contact}</a></li>
      </ul>

      <div className={styles.controls}>
        <button onClick={toggleLanguage} className={styles.langToggle}>
          {language === 'fr' ? 'EN' : 'FR'}
        </button>
      </div>
    </nav>
  );
}
