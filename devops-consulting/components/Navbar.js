import Link from 'next/link';
import styles from '../styles/Navbar.module.css';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const brandName = siteConfig.name;

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          {brandName.split('').map((char, i) => (
            <span
              key={i}
              className={styles.logoChar}
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </Link>
        <div className={styles.navLinks}>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="#contact" className={styles.contactBtn}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}
