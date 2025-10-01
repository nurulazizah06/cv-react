import React from 'react';
import styles from './Education.module.css';
import Card from '../UI/Card';

export default function Education(){
  return (
    <section id="education" className={styles.education}>
      <h2>Education</h2>
      <div className={styles.row}>
        <Card>
          <h3>D3 Manajemen Informatika</h3>
          <p>Politeknik Negeri Jember — 2021–2024</p>
          <p>IPK: 3.81 / 4.00</p>
        </Card>
      </div>
    </section>
  );
}
