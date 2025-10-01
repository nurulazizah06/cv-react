import React from 'react';
import styles from './Projects.module.css';
import Card from '../UI/Card';

const projects = [
  { title: 'Data Cleaning Tool', desc: 'Python & Jupyter Notebook untuk perbaikan 1000+ data anomali', tags:['Python','Jupyter'] },
  { title: 'Sistem Monitoring KSA', desc: 'Desain alur sistem monitoring berbasis web (prototype)', tags:['Design','Web'] },
  { title: 'Dashboard Analitik', desc: 'Visualisasi hasil perbandingan algoritma marchine learning', tags:['Visualization','MySQL'] }
];

export default function Projects(){
  return (
    <section id="projects" className={styles.projects}>
      <h2>Projects</h2>
      <div className={styles.grid}>
        {projects.map((p, i) => (
          <Card key={i} className={styles.card}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className={styles.tags}>
              {p.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
