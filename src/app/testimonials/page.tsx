import type { Metadata } from 'next';
import TestimonialCard from '@/components/TestimonialCard';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'Patient Testimonials | BrightSmile Dental Clinic',
    description: 'See what our happy patients have to say about their experience at BrightSmile Dental Clinic.',
};

export default function Testimonials() {
    const reviews = [
        {
            name: "Emily Thompson",
            rating: 5,
            text: "I was terrified of the dentist until I came here. Dr. Sarah was so gentle and patient. I actually look forward to my cleanings now!",
            treatment: "General Checkup"
        },
        {
            name: "James Wilson",
            rating: 5,
            text: "My invisalign treatment was seamless. The staff is incredibly professional and the facility is top-notch. Highly recommend!",
            treatment: "Orthodontics"
        },
        {
            name: "Maria Garcia",
            rating: 5,
            text: "I had a dental emergency on a Sunday and they fit me in right away. Saved my tooth and stopped the pain immediately. Lifesavers!",
            treatment: "Emergency Care"
        },
        {
            name: "Robert Chen",
            rating: 4,
            text: "Great service and very friendly staff. The waiting area is comfortable and they act very professionally.",
            treatment: "Teeth Whitening"
        },
        {
            name: "Sarah Miller",
            rating: 5,
            text: "My kids love coming here. The pediatric team knows exactly how to make children feel at ease.",
            treatment: "Pediatric Care"
        },
        {
            name: "David Brown",
            rating: 5,
            text: "Got my implants done here. The process was explained clearly and the results are amazing. I can eat anything again!",
            treatment: "Implants"
        }
    ];

    return (
        <div className={styles.page}>
            <section className={styles.header}>
                <div className="container">
                    <h1 className={styles.headerTitle}>Patient Stories</h1>
                    <p className={styles.headerSubtitle}>Real reviews from our valued patients.</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className={styles.grid}>
                        {reviews.map((review, index) => (
                            <TestimonialCard
                                key={index}
                                {...review}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
