import Head from 'next/head';
import Layout from '../components/Layout';
import { siteConfig } from '../data/siteConfig';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>{siteConfig.name} | DevOps Consulting in Pune</title>
        <meta name="description" content={siteConfig.description} />
      </Head>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Accelerate Your Delivery Pipeline.</h1>
          <p className={styles.heroSubtitle}>
            Expert DevOps consulting from Pune. We help enterprises build robust,
            scalable, and secure cloud infrastructure.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#contact" className={styles.primaryBtn}>Get Started</a>
            <a href="/services" className={styles.secondaryBtn}>Explore Services</a>
          </div>
        </div>
        {/* Placeholder for dynamic visual/animation in the future */}
        <div className={styles.heroVisual}>
            <div className={styles.blob}></div>
        </div>
      </section>

      {/* Quick Services Overview */}
      <section className={styles.servicesSection}>
        <h2 className={styles.sectionHeader}>Why Partner With Us?</h2>
        <div className={styles.grid}>
          {siteConfig.services.map((service, index) => (
            <div key={index} className={styles.card}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
           {/* Hardcoded extras for demo layout */}
          <div className={styles.card}>
            <h3>CI/CD Implementation</h3>
            <p>Automate your testing and deployment pipelines to ship code faster and with higher confidence.</p>
          </div>
          <div className={styles.card}>
            <h3>Cloud Architecture</h3>
            <p>Design and migrate to scalable cloud-native architectures on AWS, Azure, or GCP.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
