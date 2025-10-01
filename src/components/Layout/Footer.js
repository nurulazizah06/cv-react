import React from 'react';
import styles from './Footer.module.css';

export default function Footer(){
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      name: 'Email',
      href: 'mailto:nurulllazizahhh06@gmail.com',
      icon: '📧'
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/nurulazizah06',
      icon: '💼'
    },
    {
      name: 'GitHub',
      href: 'https://github.com/nurulazizah',
      icon: '🐙'
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/6283853499973',
      icon: '📱'
    }
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Footer Content */}
        <div className={styles.content}>
          {/* Brand Section */}
          <div className={styles.brand}>
            <div className={styles.brandHeader}>
              <h3 className={styles.brandName}>Nurul Azizah</h3>
              <span className={styles.brandTitle}>Data Enthusiast</span>
            </div>
            <p className={styles.brandDesc}>
              Bersemangat mengubah data menjadi wawasan bermakna melalui analitik dan machine learning.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <div className={styles.linksList}>
              {quickLinks.map(link => (
                <a key={link.name} href={link.href} className={styles.link}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Connect With Me</h4>
            <div className={styles.socialLinks}>
              {socialLinks.map(social => (
                <a 
                  key={social.name} 
                  href={social.href} 
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                >
                  <span className={styles.socialIcon}>{social.icon}</span>
                  <span className={styles.socialName}>{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.bottom}>
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>
              © {currentYear} Nurul Azizah. All rights reserved.
            </p>
            <div className={styles.bottomInfo}>
              <span className={styles.location}>📍 Jember, Jawa Timur</span>
              <span className={styles.status}>🟢 Available for opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
