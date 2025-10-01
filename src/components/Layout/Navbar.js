import React, { useState, useEffect, useCallback, useRef } from 'react';
import styles from './Navbar.module.css';

const items = [
  { id: 'hero', label: 'Home', icon: '🏠' },
  { id: 'about', label: 'About', icon: '👤' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'contact', label: 'Contact', icon: '📧' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isNavScrolling, setIsNavScrolling] = useState(false);
  const sectionsRef = useRef({});
  const isScrolling = useRef(false);
  const scrollTimer = useRef(null);
  const lastUpdateTime = useRef(0);
  const clickDebounce = useRef(null);

  // Function to get navbar height dinamically
  const getNavbarHeight = useCallback(() => {
    const navbar = document.querySelector('nav');
    return navbar ? navbar.offsetHeight : 80;
  }, []);

  // Optimized scroll dengan debouncing untuk mencegah multiple clicks
  const scrollToSection = useCallback((sectionId) => {
    // Debounce untuk mencegah multiple rapid clicks
    if (clickDebounce.current) {
      clearTimeout(clickDebounce.current);
    }
    
    // Immediate update active state saat diklik
    setActiveSection(sectionId);
    
    clickDebounce.current = setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbarHeight = getNavbarHeight();
        const offsetTop = element.offsetTop - navbarHeight - 20;
        
        isScrolling.current = true;
        setIsNavScrolling(true);
        
        // Gunakan scrollTo yang lebih performant
        window.scrollTo({
          top: Math.max(0, offsetTop),
          behavior: 'smooth'
        });
        
        // Reset scrolling flag dan UI state
        setTimeout(() => {
          isScrolling.current = false;
          setIsNavScrolling(false);
        }, 600);
      }
    }, 50); // Small delay untuk debouncing
  }, [getNavbarHeight]);

  // Recalculate section positions (untuk responsive)
  const updateSectionPositions = useCallback(() => {
    const navbarHeight = getNavbarHeight();
    sectionsRef.current = {};
    
    items.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) {
        sectionsRef.current[item.id] = {
          top: element.offsetTop - navbarHeight - 50,
          bottom: element.offsetTop + element.offsetHeight - navbarHeight
        };
      }
    });
  }, [getNavbarHeight]);

  // Throttled scroll handler dengan rate limiting
  const handleScroll = useCallback(() => {
    // Skip jika sedang programmatic scrolling
    if (isScrolling.current) return;
    
    // Rate limiting - max 60fps
    const now = Date.now();
    if (now - lastUpdateTime.current < 16) return;
    lastUpdateTime.current = now;

    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      
      // Update navbar background dengan batching
      const shouldBeScrolled = scrollY > 50;
      setIsScrolled(prev => prev !== shouldBeScrolled ? shouldBeScrolled : prev);
      
      // Update active section hanya jika sections sudah loaded
      if (Object.keys(sectionsRef.current).length === 0) return;
      
      let newActiveSection = 'hero';
      const currentPosition = scrollY + 100;
      
      // Gunakan copy array untuk menghindari mutation
      const reversedItems = [...items].reverse();
      
      // Cari section yang aktif
      for (const item of reversedItems) {
        const section = sectionsRef.current[item.id];
        if (section && currentPosition >= section.top) {
          newActiveSection = item.id;
          break;
        }
      }
      
      // Update hanya jika berbeda
      setActiveSection(prev => prev !== newActiveSection ? newActiveSection : prev);
    });
  }, []);

  // Debounced resize handler
  const handleResize = useCallback(() => {
    if (scrollTimer.current) {
      clearTimeout(scrollTimer.current);
    }
    scrollTimer.current = setTimeout(() => {
      updateSectionPositions();
    }, 150);
  }, [updateSectionPositions]);

  useEffect(() => {
    // Initial setup
    updateSectionPositions();
    handleScroll();
    
    // Event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    
    // Intersection Observer sebagai backup untuk active section detection
    const observerOptions = {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
      if (isScrolling.current) return;
      
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          if (items.some(item => item.id === sectionId)) {
            setActiveSection(sectionId);
          }
        }
      });
    }, observerOptions);
    
    // Observe all sections
    items.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      if (scrollTimer.current) {
        clearTimeout(scrollTimer.current);
      }
      if (clickDebounce.current) {
        clearTimeout(clickDebounce.current);
      }
    };
  }, [handleScroll, handleResize, updateSectionPositions]);

  return (
    <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.brandMain}>
            <span className={styles.brandText}>Nurul Azizah</span>
          </div>
          <div className={styles.brandSub}>
            <div className={styles.brandSubtext}>Data Enthusiast</div>
          </div>
        </div>
        
        <ul className={`${styles.menu} ${isNavScrolling ? styles.scrolling : ''}`}>
          {items.map(item => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`} 
                className={`${styles.link} ${activeSection === item.id ? styles.active : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  scrollToSection(item.id);
                }}
              >
                <span className={styles.linkIcon}>{item.icon}</span>
                <span className={styles.linkText}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        
        <div className={styles.actions}>
          <a 
            href="mailto:nurulllazizahhh06@gmail.com" 
            className={styles.contactBtn}
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
}
