import type { Metadata } from 'next';
import Image from 'next/image';
import TeamMemberCard from '@/components/TeamMemberCard';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'About Us | BrightSmile Dental Clinic',
    description: 'Learn about our mission, our story, and meet our experienced team of dentists.',
};

export default function About() {
    return (
        <div className={styles.page}>

            {/* Header */}
            <section className={styles.header}>
                <div className="container">
                    <h1 className={styles.headerTitle}>About Our Clinic</h1>
                    <p className={styles.headerSubtitle}>Building confident smiles since 2010.</p>
                </div>
            </section>

            {/* Story & Mission */}
            <section className="section">
                <div className="container">
                    <div className={styles.storyGrid}>
                        <div className={styles.storyContent}>
                            <h2 className={styles.sectionTitle}>Our Story</h2>
                            <p className={styles.text}>
                                BrightSmile Dental Clinic was founded with a simple vision: to create a dental practice that treats people, not just teeth.
                                What started as a small two-chair clinic has grown into a state-of-the-art facility, thanks to our commitment to patient care and clinical excellence.
                            </p>
                            <h2 className={styles.sectionTitle}>Our Mission</h2>
                            <p className={styles.text}>
                                Our mission is to provide comprehensive, high-quality dental care in a relaxed and comfortable environment.
                                We strive to educate our patients about oral health and empower them to make informed decisions about their treatment.
                            </p>
                        </div>
                        <div className={styles.storyImageWrapper}>
                            <Image
                                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80"
                                alt="Modern Dental Clinic Waiting Area"
                                width={800}
                                height={600}
                                className={styles.storyImage}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet the Team */}
            <section className={`section ${styles.teamSection}`}>
                <div className="container">
                    <h2 className={styles.sectionTitle} style={{ textAlign: 'center' }}>Meet Our Dentists</h2>
                    <div className={styles.teamGrid}>
                        <TeamMemberCard
                            name="Dr. Sarah Johnson"
                            role="Lead Dentist"
                            qualifications="DDS, University of Dental Medicine"
                            imageSrc="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80"
                        />
                        <TeamMemberCard
                            name="Dr. Michael Chen"
                            role="Orthodontist"
                            qualifications="DDS, MS in Orthodontics"
                            imageSrc="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=60"
                        />
                        <TeamMemberCard
                            name="Dr. Emily Davis"
                            role="Cosmetic Specialist"
                            qualifications="DMD, Cosmetic Dentistry Certified"
                            imageSrc="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80"
                        />
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="section">
                <div className="container">
                    <div className={styles.statsGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>15+</span>
                            <span className={styles.statLabel}>Years of Experience</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>5k+</span>
                            <span className={styles.statLabel}>Happy Patients</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statNumber}>20+</span>
                            <span className={styles.statLabel}>Awards Won</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
