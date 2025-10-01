import React from 'react';
import styles from './About.module.css';
import Card from '../UI/Card';

export default function About(){

  const highlights = [
    { 
      icon: '📊', 
      title: 'Data Analytics', 
      desc: 'Analisis & visualisasi data untuk insight bisnis' 
    },
    { 
      icon: '🗄️', 
      title: 'Database Management', 
      desc: 'Desain dan optimisasi database MySQL' 
    },
    { 
      icon: '🤖', 
      title: 'Machine Learning', 
      desc: 'Implementasi model ML untuk prediksi' 
    },
    { 
      icon: '🌐', 
      title: 'Web Development', 
      desc: 'Sistem monitoring berbasis web' 
    },
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          {/* <span className={styles.badge}>About Me</span> */}
          <h2 className={styles.title}>Tentang Saya</h2>
          <p className={styles.subtitle}>
            Passionate about turning data into actionable insights
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.mainContent}>
            <div className={styles.bio}>
              <p className={styles.lead}>
                Saya lulusan D3 Manajemen Informatika dari <strong>Politeknik Negeri Jember</strong> dengan IPK 3.81. 
                Memiliki passion yang besar dalam dunia data science dan analytics.
              </p>
              
              <p className={styles.description}>
                Selama studi, saya fokus mengembangkan kemampuan dalam analisis data, visualisasi, 
                dan pengelolaan database. Berpengalaman membuat pipeline pembersihan data menggunakan Python 
                dan merancang sistem monitoring berbasis web yang efektif.
              </p>
            </div>

            <div className={styles.highlights}>
              <h3 className={styles.highlightsTitle}>Core Competencies</h3>
              <div className={styles.highlightsGrid}>
                {highlights.map((highlight, index) => (
                  <div key={index} className={styles.highlight}>
                    <div className={styles.highlightIcon}>{highlight.icon}</div>
                    <h4 className={styles.highlightTitle}>{highlight.title}</h4>
                    <p className={styles.highlightDesc}>{highlight.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.sidebar}>
            <Card>
              <div className={styles.cardHeader}>
                <h3>🎯 Quick Facts</h3>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.fact}>
                  <span className={styles.factIcon}>🎓</span>
                  <div>
                    <div className={styles.factTitle}>Education</div>
                    <div className={styles.factValue}>D3 Manajemen Informatika</div>
                  </div>
                </div>
                
                <div className={styles.fact}>
                  <span className={styles.factIcon}>⭐</span>
                  <div>
                    <div className={styles.factTitle}>GPA</div>
                    <div className={styles.factValue}>3.81 / 4.00</div>
                  </div>
                </div>
                
                <div className={styles.fact}>
                  <span className={styles.factIcon}>💡</span>
                  <div>
                    <div className={styles.factTitle}>Focus</div>
                    <div className={styles.factValue}>Data Science & Analytics</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className={styles.cardHeader}>
                <h3>🚀 Personality</h3>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.personality}>
                  <span className={styles.trait}>🔍 Detail-oriented</span>
                  <span className={styles.trait}>🧠 Analytical thinker</span>
                  <span className={styles.trait}>🤝 Team player</span>
                  <span className={styles.trait}>📈 Growth mindset</span>
                  <span className={styles.trait}>🎯 Problem solver</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
