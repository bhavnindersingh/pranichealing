import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import styles from "./page.module.css";

export default function About() {
    return (
        <div className={styles.page}>
            <Header />
            <main>
                <Section className={styles.hero}>
                    <h1 className={styles.title}>About the Healer</h1>
                </Section>

                <Section className={styles.content}>
                    <div className={styles.grid}>
                        <div className={styles.imagePlaceholder}></div>
                        <div className={styles.text}>
                            <h2>My Journey</h2>
                            <p>
                                Hello, I am a certified Pranic Healer dedicated to helping others find balance and healing.
                                My journey began when I discovered the profound impact of energy medicine on my own life.
                                I realized that true health comes from a harmonious balance of the physical, emotional, and mental bodies.
                            </p>
                            <p>
                                Through Pranic Healing, I facilitate the removal of diseased energy and the energizing of the body with fresh prana.
                                This no-touch healing modality is safe, effective, and complementary to modern medicine.
                            </p>

                            <h2>My Philosophy</h2>
                            <p>
                                "Miracles are fantastic events, which utilize hidden laws of nature.
                                Most people are unaware of these laws. Miracles do not break the laws of nature;
                                they are actually based on them." - Grand Master Choa Kok Sui
                            </p>
                            <p>
                                I believe that everyone has the innate ability to heal. My role is to act as a catalyst
                                to accelerate this natural process and guide you towards optimal well-being.
                            </p>
                        </div>
                    </div>
                </Section>
            </main>
            <Footer />
        </div>
    );
}
