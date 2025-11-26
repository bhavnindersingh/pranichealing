import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import Button from "@/components/Button";
import styles from "./page.module.css";

const services = [
    {
        title: "Distant Healing",
        description: "Receive healing from the comfort of your own home. Effective for physical and emotional ailments.",
        price: "$80 / session",
        duration: "45 mins"
    },
    {
        title: "In-Person Healing",
        description: "Experience a hands-on (no-touch) healing session in a serene environment.",
        price: "$100 / session",
        duration: "60 mins"
    },
    {
        title: "Psychotherapy",
        description: "Specialized healing for psychological ailments like stress, anxiety, depression, and trauma.",
        price: "$120 / session",
        duration: "60 mins"
    },
    {
        title: "Crystal Healing",
        description: "Enhanced healing using the power of crystals to accelerate the recovery process.",
        price: "$150 / session",
        duration: "75 mins"
    }
];

export default function Services() {
    return (
        <div className={styles.page}>
            <Header />
            <main>
                <Section className={styles.hero}>
                    <h1 className={styles.title}>Healing Services</h1>
                    <p className={styles.subtitle}>Choose the path that resonates with you.</p>
                </Section>

                <Section className={styles.list}>
                    <div className={styles.grid}>
                        {services.map((service, index) => (
                            <div key={index} className={styles.card}>
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardDesc}>{service.description}</p>
                                <div className={styles.details}>
                                    <span className={styles.duration}>{service.duration}</span>
                                    <span className={styles.price}>{service.price}</span>
                                </div>
                                <Button variant="outline" className={styles.button}>Book Now</Button>
                            </div>
                        ))}
                    </div>
                </Section>
            </main>
            <Footer />
        </div>
    );
}
