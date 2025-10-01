import React from 'react';
import styles from './Button.module.css';

export default function Button({children, href, onClick, type='button', variant}) {
  const className = variant === 'ghost' ? styles.ghost : styles.btn;
  if (href) {
    return <a className={className} href={href}>{children}</a>;
  }
  return <button type={type} onClick={onClick} className={className}>{children}</button>;
}