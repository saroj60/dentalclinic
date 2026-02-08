import type { Metadata } from 'next';
import ServiceCard from '@/components/ServiceCard';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Our Services | BrightSmile Dental Clinic',
    description: 'Explore our comprehensive dental services including general dentistry, cosmetic treatments, implants, and orthodontics.',
};

export default function Services() {
    const services = [
        {
            title: "General Dentistry",
            description: "Our general dentistry services focus on maintaining your oral health through routine check-ups, cleanings, fillings, and gum care. We help prevent problems before they start.",
            image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Cosmetic Dentistry",
            description: "Enhance the appearance of your smile with our cosmetic solutions. We offer veneers, bonding, and smile makeovers tailored to your aesthetic goals.",
            image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Teeth Whitening",
            description: "Get a brighter smile with our professional teeth whitening treatments. Safe, effective, and long-lasting results compared to over-the-counter products.",
            image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Dental Implants",
            description: "The gold standard for tooth replacement. Our implants look, feel, and function like natural teeth, restoring your ability to eat and smile with confidence.",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Orthodontics",
            description: "Correct misaligned teeth and bite issues. We offer traditional braces as well as modern clear aligners like Invisalign for both teens and adults.",
            image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Pediatric Dentistry",
            description: "Specialized care for our youngest patients. We create a fun and safe environment to ensure your child builds healthy dental habits for life.",
            image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Root Canal Therapy",
            description: "Save your natural tooth with our pain-free root canal treatments. We use advanced technology to ensure the procedure is comfortable and effective.",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Emergency Care",
            description: "Dental emergencies can happen at any time. We offer same-day appointments for urgent issues like toothaches, broken teeth, or lost fillings.",
            image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80"
        }
    ];

    return (
        <div className={styles.page}>

            {/* Header */}
            <section className={styles.header}>
                <div className="container">
                    <h1 className={styles.headerTitle}>Our Dental Services</h1>
                    <p className={styles.headerSubtitle}>Comprehensive care tailored to your unique needs.</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section">
                <div className="container">
                    <div className={styles.servicesGrid}>
                        {services.map((service, index) => (
                            <ServiceCard
                                key={index}
                                title={service.title}
                                description={service.description}
                                imageSrc={service.image}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={`section ${styles.ctaSection}`}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>Ready to transform your smile?</h2>
                        <p>Schedule your consultation today and take the first step towards better oral health.</p>
                        {/* Note: In a real app we'd import Link and Button here, but keeping it simple for now or adding later if needed in this snippet */}
                    </div>
                </div>
            </section>
        </div>
    );
}
