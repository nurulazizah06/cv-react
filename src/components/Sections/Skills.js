import React from 'react';
import styles from './Skills.module.css';
import Card from '../UI/Card';

const skills = [
  { name: 'Python', level: 85 },
  { name: 'MySQL', level: 75 },
  { name: 'Data Visualization', level: 80 },
  { name: 'Machine Learning', level: 65 },
  { name: 'Excel', level: 90 }
];

export default function Skills(){
  return (
    <section id="skills" className={styles.skills}>
      <h2>Skills</h2>
      <div className={styles.grid}>
        {skills.map(s => (
          <Card key={s.name} className={styles.card}>
            <div className={styles.skillHeader}>
              <strong>{s.name}</strong>
              <span>{s.level}%</span>
            </div>
            <div className={styles.progress}>
              <div className={styles.progressBar} style={{width: `${s.level}%`}} />
            </div>
            <div className={styles.tags}>
              {/* tags example */}
              <span className={styles.tag}>analysis</span>
              <span className={styles.tag}>visualization</span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
