import React from 'react';
import Link from 'next/link';
import styles from './footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.col}>
                    <Link href="/" className={styles.logo}>
                        Bright<span>Smile</span>
                    </Link>
                    <p className={styles.desc}>
                        Your smile is our priority. We provide comprehensive dental care with a gentle touch.
                    </p>
                </div>

                <div className={styles.col}>
                    <h3>Quick Links</h3>
                    <ul className={styles.links}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/services">Services</Link></li>
                        <li><Link href="/book-appointment">Book Appointment</Link></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h3>Services</h3>
                    <ul className={styles.links}>
                        <li><Link href="/services">General Dentistry</Link></li>
                        <li><Link href="/services">Cosmetic Dentistry</Link></li>
                        <li><Link href="/services">Orthodontics</Link></li>
                        <li><Link href="/services">Emergency Care</Link></li>
                    </ul>
                </div>

                <div className={styles.col}>
                    <h3>Contact Us</h3>
                    <ul className={styles.contactInfo}>
                        <li>123 Dental Street, Medical District</li>
                        <li>Phone: (555) 123-4567</li>
                        <li>Email: info@brightsmile.com</li>
                        <li>Hours: Mon-Fri: 9am - 6pm</li>
                    </ul>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} BrightSmile Dental Clinic. All rights reserved.</p>
            </div>
        </footer>
    );
}
