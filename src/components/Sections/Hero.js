import React from 'react';
import styles from './Hero.module.css';
import Button from '../UI/Button';

export default function Hero(){
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.greeting}>
            {/* <span className={styles.wave}>👋</span> */}
            <h1 className={styles.title}>
              Hallo, saya{' '}
              <span className={styles.name}>Nurul Azizah</span>
            </h1>
          </div>
          
          <div className={styles.roleContainer}>
            <div className={styles.badge}>✨ Fresh Graduate</div>
            <p className={styles.role}>
              Manajemen Informatika — Fokus: Data Science & Analytics
            </p>
          </div>
          
          <p className={styles.lead}>
            Saya antusias pada analisis data, visualisasi, dan penerapan machine learning 
            untuk menemukan wawasan yang bermakna. Berpengalaman dengan Python, MySQL, 
            dan pembuatan dashboard interaktif.
          </p>
          
          <div className={styles.cta}>
            <Button href="#contact">
              <span className={styles.buttonIcon}>📧</span>
              Hubungi Saya
            </Button>
            <Button href="#projects">
              <span className={styles.buttonIcon}>🚀</span>
              Lihat Portfolio
            </Button>
          </div>
        </div>
        
        <div className={styles.right}>
          <div className={styles.profileSection}>
            {/* Floating Profile Card */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.avatar}>
                  <span className={styles.avatarText}>NA</span>
                  <div className={styles.statusDot}></div>
                </div>
                <div className={styles.info}>
                  <h3>Nurul Azizah</h3>
                  <p className={styles.location}>
                    <span className={styles.locationIcon}>📍</span>
                    Jember, Jawa Timur
                  </p>
                </div>
              </div>
              
              <div className={styles.cardContent}>
                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>✉️</span>
                  <a href="mailto:nurulllazizahhh06@gmail.com">
                    nurulllazizahhh06@gmail.com
                  </a>
                </div>
                
                <div className={styles.skills}>
                  <span className={styles.skill}>Python</span>
                  <span className={styles.skill}>MySQL</span>
                  <span className={styles.skill}>Analytics</span>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className={styles.decoration}>
              <div className={styles.circle1}></div>
              <div className={styles.circle2}></div>
              <div className={styles.circle3}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
