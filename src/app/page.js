import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Button from "@/components/Button";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Restore Your Inner Harmony</h1>
            <p className={styles.heroSubtitle}>
              Experience the transformative power of Pranic Healing.
              Balance your energy, heal your body, and soothe your soul.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/services">
                <Button variant="primary">Book a Session</Button>
              </Link>
              <Link href="/about">
                <Button variant="outline">Learn More</Button>
              </Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <div className={styles.heroImagePlaceholder}></div>
          </div>
        </section>

        {/* Intro Section */}
        <Section className={styles.intro}>
          <h2 className={styles.sectionTitle}>What is Pranic Healing?</h2>
          <p className={styles.text}>
            Pranic Healing is a highly evolved and tested system of energy medicine
            that utilizes prana to balance, harmonize and transform the body's energy processes.
          </p>
          <p className={styles.text}>
            It is a simple yet powerful and effective no-touch energy healing.
            It is based on the fundamental principle that the body is a self-repairing living entity
            that possesses the ability to heal itself.
          </p>
        </Section>

        {/* Features Section */}
        <Section className={styles.features}>
          <h2 className={styles.sectionTitle}>Benefits of Healing</h2>
          <div className={styles.featureGrid}>
            <div className={styles.feature}>
              <h3>Physical Healing</h3>
              <p>Accelerate your body's natural healing ability for ailments and injuries.</p>
            </div>
            <div className={styles.feature}>
              <h3>Emotional Relief</h3>
              <p>Release stress, anxiety, grief, and emotional blockages.</p>
            </div>
            <div className={styles.feature}>
              <h3>Mental Clarity</h3>
              <p>Achieve a peaceful mind, enhanced focus, and spiritual connection.</p>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
