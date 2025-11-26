import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Button from "@/components/Button";
import styles from "./page.module.css";

export default function Contact() {
    return (
        <div className={styles.page}>
            <Header />
            <main>
                <Section className={styles.hero}>
                    <h1 className={styles.title}>Get in Touch</h1>
                    <p className={styles.subtitle}>Begin your healing journey today.</p>
                </Section>

                <Section className={styles.content}>
                    <div className={styles.formWrapper}>
                        <form className={styles.form}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" name="name" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" name="email" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="message">Message</label>
                                <textarea id="message" name="message" rows="5" required></textarea>
                            </div>
                            <Button type="submit" variant="primary">Send Message</Button>
                        </form>
                    </div>

                    <div className={styles.info}>
                        <div className={styles.infoItem}>
                            <h3>Email</h3>
                            <p>healing@heyavi.com</p>
                        </div>
                        <div className={styles.infoItem}>
                            <h3>Phone</h3>
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className={styles.infoItem}>
                            <h3>Location</h3>
                            <p>Online & In-Person Sessions Available</p>
                        </div>
                    </div>
                </Section>
            </main>
            <Footer />
        </div>
    );
}
