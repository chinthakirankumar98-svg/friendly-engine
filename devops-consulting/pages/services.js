import Head from 'next/head';
import Layout from '../components/Layout';
import { siteConfig } from '../data/siteConfig';
import styles from '../styles/Services.module.css';

export default function Services() {
  return (
    <Layout>
      <Head>
        <title>Services | {siteConfig.name}</title>
        <meta name="description" content="Detailed overview of our DevOps consulting services." />
      </Head>

      <div className={styles.servicesHeader}>
        <div className={styles.headerContent}>
          <h1>Our Consulting Services</h1>
          <p>
            We provide end-to-end DevOps solutions designed to optimize your
            software delivery lifecycle, improve system reliability, and reduce time-to-market.
          </p>
        </div>
      </div>

      <section className={styles.detailsSection}>
        <div className={styles.serviceItem}>
          <div className={styles.serviceText}>
            <h2>CI/CD Pipeline Automation</h2>
            <p>
              Stop wasting engineering hours on manual deployments. We design and
              implement robust Continuous Integration and Continuous Deployment pipelines
              using industry-leading tools like Jenkins, GitLab CI, and GitHub Actions.
            </p>
            <ul>
              <li>Automated testing integration</li>
              <li>Zero-downtime deployment strategies</li>
              <li>Security scanning (DevSecOps)</li>
            </ul>
          </div>
        </div>

        <div className={styles.serviceItem}>
          <div className={styles.serviceText}>
            <h2>Cloud Infrastructure Migration</h2>
            <p>
              Seamlessly transition your legacy applications to modern, scalable cloud
              environments. We specialize in AWS, Azure, and Google Cloud Platform architectures.
            </p>
            <ul>
              <li>Microservices architecture design</li>
              <li>Cost optimization analysis</li>
              <li>High-availability multi-region setups</li>
            </ul>
          </div>
        </div>

         <div className={styles.serviceItem}>
          <div className={styles.serviceText}>
            <h2>Infrastructure as Code (IaC)</h2>
            <p>
              Treat your infrastructure like software. We utilize Terraform, Ansible, and
              AWS CloudFormation to create reproducible, version-controlled infrastructure.
            </p>
            <ul>
              <li>Disaster recovery automation</li>
              <li>Environment parity (Dev/Test/Prod)</li>
              <li>Configuration management</li>
            </ul>
          </div>
        </div>
      </section>
      
      <section className={styles.ctaSection}>
        <h2>Ready to transform your delivery?</h2>
        <a href="/#contact" className={styles.primaryBtn}>Schedule a Consultation</a>
      </section>
    </Layout>
  );
}
