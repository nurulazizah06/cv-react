import React, { useState } from 'react';
import styles from './Contact.module.css';
import Button from '../UI/Button';
import Card from '../UI/Card';

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(e){
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('Mengirim pesan...');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('✅ Pesan berhasil terkirim!');
      setIsSubmitting(false);
      // Reset form after success
      setTimeout(() => {
        setForm({name:'', email:'', message:''});
        setStatus('');
      }, 3000);
    }, 1500);
  }

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'nurulllazizahhh06@gmail.com',
      link: 'mailto:nurulllazizahhh06@gmail.com',
      description: 'Kirim email langsung'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'nurulazizah06',
      link: 'https://linkedin.com/in/nurulazizah06',
      description: 'Connect di LinkedIn'
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: 'nurulazizah',
      link: 'https://github.com/nurulazizah',
      description: 'Lihat project saya'
    },
    {
      icon: '📱',
      title: 'WhatsApp',
      value: '+62 83 853499973',
      link: 'https://wa.me/6283853499973',
      description: 'Chat via WhatsApp'
    }
  ];

  const quickInfo = [
    { label: 'Location', value: 'Jember, Jawa Timur', icon: '📍' },
    { label: 'Status', value: 'Available for work', icon: '🟢' },
    { label: 'Response Time', value: '< 24 hours', icon: '⚡' },
    { label: 'Language', value: 'ID, EN', icon: '🌐' }
  ];

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.header}>
          {/* <span className={styles.badge}>📬 Get In Touch</span> */}
          <h2 className={styles.title}>Mari Berkolaborasi!</h2>
          <p className={styles.subtitle}>
            Saya selalu terbuka untuk diskusi tentang peluang kerja, proyek menarik, 
            atau sekadar bertukar pikiran tentang data science.
          </p>
        </div>

        <div className={styles.content}>
          {/* Contact Form */}
          <div className={styles.formSection}>
            <Card>
              <div className={styles.formHeader}>
                <h3>💌 Kirim Pesan</h3>
                <p>Ceritakan tentang project atau peluang yang ingin Anda diskusikan</p>
              </div>
              
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>
                    <span className={styles.labelText}>
                      <span className={styles.labelIcon}>👤</span>
                      Nama Lengkap
                    </span>
                    <input 
                      className={styles.input}
                      value={form.name} 
                      onChange={e=>setForm({...form, name:e.target.value})} 
                      placeholder="Masukkan nama lengkap Anda"
                      required 
                      disabled={isSubmitting}
                    />
                  </label>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>
                    <span className={styles.labelText}>
                      <span className={styles.labelIcon}>📧</span>
                      Email Address
                    </span>
                    <input 
                      className={styles.input}
                      type="email" 
                      value={form.email} 
                      onChange={e=>setForm({...form, email:e.target.value})} 
                      placeholder="nama@email.com"
                      required 
                      disabled={isSubmitting}
                    />
                  </label>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>
                    <span className={styles.labelText}>
                      <span className={styles.labelIcon}>💬</span>
                      Pesan
                    </span>
                    <textarea 
                      className={styles.textarea}
                      value={form.message} 
                      onChange={e=>setForm({...form, message:e.target.value})} 
                      placeholder="Ceritakan tentang project, peluang kerja, atau hal lain yang ingin Anda diskusikan..."
                      required
                      disabled={isSubmitting}
                      rows="5"
                    />
                  </label>
                </div>

                <div className={styles.formActions}>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={isSubmitting ? styles.loading : ''}
                  >
                    {isSubmitting ? (
                      <>
                        <span className={styles.spinner}></span>
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <span>🚀</span>
                        Kirim Pesan
                      </>
                    )}
                  </Button>
                  
                  {status && (
                    <div className={`${styles.status} ${status.includes('✅') ? styles.success : styles.loading}`}>
                      {status}
                    </div>
                  )}
                </div>
              </form>
            </Card>
          </div>

          {/* Contact Info Sidebar */}
          <div className={styles.sidebar}>
            {/* Contact Methods */}
            <Card>
              <div className={styles.contactMethodsHeader}>
                <h3>🌐 Contact</h3>
              </div>
              
              <div className={styles.contactMethods}>
                {contactMethods.map((method, index) => (
                  <a 
                    key={index}
                    href={method.link}
                    target={method.link.startsWith('http') ? '_blank' : '_self'}
                    rel={method.link.startsWith('http') ? 'noreferrer' : ''}
                    className={styles.contactMethod}
                  >
                    <div className={styles.contactMethodIcon}>{method.icon}</div>
                    <div className={styles.contactMethodContent}>
                      <div className={styles.contactMethodTitle}>{method.title}</div>
                      <div className={styles.contactMethodValue}>{method.value}</div>
                      <div className={styles.contactMethodDesc}>{method.description}</div>
                    </div>
                    <div className={styles.contactMethodArrow}>→</div>
                  </a>
                ))}
              </div>
            </Card>

            {/* Call to Action */}
            <div className={styles.cta}>
              <div className={styles.ctaContent}>
                <h4>💡 Ada ide project?</h4>
                <p>Mari diskusikan bagaimana data science dapat membantu bisnis Anda!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
