"use client";

import React, { useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { cvData } from '@/data/cvData';
import styles from './Hero.module.css';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Grid } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { motion } from 'framer-motion';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'color 0.3s' }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'color 0.3s' }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

function ParticleBackground(props: any) {
  const ref = useRef<any>(null);
  // Generate random points in a sphere
  const sphere = random.inSphere(new Float32Array(5001), { radius: 1.5 });

  useFrame((state, delta) => {
    if (ref.current) {
      // Rotation based on time
      ref.current.rotation.x -= delta / 15;
      ref.current.rotation.y -= delta / 20;
      
      // Parallax reaction to mouse pointer
      const targetX = (state.mouse.x * Math.PI) / 10;
      const targetY = (state.mouse.y * Math.PI) / 10;
      
      ref.current.rotation.x += 0.05 * (targetY - ref.current.rotation.x);
      ref.current.rotation.y += 0.05 * (targetX - ref.current.rotation.y);
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere as Float32Array} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#d4af37" /* Gold matching the theme */
          size={0.007}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function Hero() {
  const { language } = useLanguage();
  const data = cvData[language].personal;
  const t = cvData[language].nav;

  return (
    <section className={styles.heroContainer} id="hero">
      <div className={styles.canvasContainer}>
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleBackground />
          <Grid 
            position={[0, -0.8, -1]} 
            args={[10, 10]} 
            cellSize={0.1} 
            cellThickness={0.5} 
            cellColor="rgba(255,255,255,0.1)" 
            sectionSize={0.5} 
            sectionThickness={1} 
            sectionColor="rgba(212, 175, 55, 0.4)" 
            fadeDistance={2} 
            fadeStrength={1.5} 
          />
        </Canvas>
      </div>

      <motion.div 
        className={styles.content}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className={styles.greeting}>
          {language === 'fr' ? 'Bonjour, je suis' : 'Hello, I am'}
        </span>
        <h1 className={styles.name}>{data.name}</h1>
        
        {/* Typewriter style animation for title */}
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {data.title.split('').map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.03 }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h2>
        
        <p className={styles.summary}>{data.summary}</p>
        
        <div className={styles.ctaContainer}>
          <a href="#contact" className={styles.primaryBtn}>
            {t.contact}
          </a>
          <a href={data.resumeUrl} target="_blank" rel="noopener noreferrer" className={styles.secondaryBtn}>
            {t.resume}
          </a>
        </div>
        
        <motion.div 
          style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <a href={data.github} target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
            <GithubIcon />
            <span>GitHub</span>
          </a>
          <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
            <LinkedinIcon />
            <span>LinkedIn</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        className={styles.imageWrapper}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img src="/profile.png" alt="Mortada Moghazy" className={styles.profilePic} />
      </motion.div>
    </section>
  );
}
