import styles from '../styles/Footer.module.css';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.container}>
        <div className={styles.footerBrand}>
          <h3>{siteConfig.name}</h3>
          <p>{siteConfig.description}</p>
        </div>
        <div className={styles.footerContact}>
          <h4>Contact Us</h4>
          <p><strong>Address:</strong> {siteConfig.contact.address}</p>
          <p><strong>Phone:</strong> <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a></p>
          <p><strong>Email:</strong> <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
