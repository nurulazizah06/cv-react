import React from 'react';
import styles from './Experience.module.css';
import Card from '../UI/Card';

const experiences = [
  {
    title: 'Praktik Kerja Lapang - BPS Jember',
    period: '2023 – 2024',
    bullets: [
      'Entri data hasil survei (accuracy 100%).',
      'Perbaikan + pembersihan data dengan Python (lebih dari 1000 record).',
      'Rancang sistem monitoring berbasis web.'
    ]
  },
  {
    title: 'Pengelola - Toko Sembako Aan Jaya',
    period: '2010 – Sekarang',
    bullets: [
      'Mengelola operasi toko, omset ± Rp.8.000.000/hari.',
      'Menata stok dan pelayanan pelanggan.',
      'Berkontribusi aktif dalam pengambilan keputusan operasional dan strategi bisnis pada pertumbuhan berkelanjutan bisnis keluarga.'
    ]
  }
];

export default function Experience(){
  return (
    <section id="experience" className={styles.experience}>
      <h2>Experience</h2>
      <div className={styles.timeline}>
        {experiences.map((e,i) => (
          <Card key={i} className={styles.item}>
            <div className={styles.meta}>
              <h3>{e.title}</h3>
              <span className={styles.period}>{e.period}</span>
            </div>
            <ul>
              {e.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
