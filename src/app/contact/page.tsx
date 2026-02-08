'use client';

import React, { useState } from 'react';
import Button from '@/components/Button';
import styles from './page.module.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you soon.');
        console.log(formData);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className={styles.page}>

            <section className={styles.header}>
                <div className="container">
                    <h1 className={styles.headerTitle}>Contact Us</h1>
                    <p className={styles.headerSubtitle}>We're here to help with all your dental needs.</p>
                </div>
            </section>

            <section className="section">
                <div className={`container ${styles.contentGrid}`}>

                    {/* Contact Info */}
                    <div className={styles.infoColumn}>
                        <div className={styles.infoCard}>
                            <h2 className={styles.cardTitle}>Get in Touch</h2>
                            <ul className={styles.contactList}>
                                <li className={styles.contactItem}>
                                    <span className={styles.icon}>📍</span>
                                    <div>
                                        <strong>Address:</strong>
                                        <p>123 Dental Street, Medical District<br />Cityville, ST 12345</p>
                                    </div>
                                </li>
                                <li className={styles.contactItem}>
                                    <span className={styles.icon}>📞</span>
                                    <div>
                                        <strong>Phone:</strong>
                                        <p>(555) 123-4567</p>
                                    </div>
                                </li>
                                <li className={styles.contactItem}>
                                    <span className={styles.icon}>✉️</span>
                                    <div>
                                        <strong>Email:</strong>
                                        <p>info@brightsmile.com</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className={styles.infoCard}>
                            <h2 className={styles.cardTitle}>Opening Hours</h2>
                            <ul className={styles.hoursList}>
                                <li className={styles.hourItem}>
                                    <span>Monday - Friday</span>
                                    <span>9:00 AM - 6:00 PM</span>
                                </li>
                                <li className={styles.hourItem}>
                                    <span>Saturday</span>
                                    <span>10:00 AM - 4:00 PM</span>
                                </li>
                                <li className={styles.hourItem}>
                                    <span>Sunday</span>
                                    <span>Closed</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className={styles.formColumn}>
                        <div className={styles.formCard}>
                            <h2 className={styles.cardTitle}>Send a Message</h2>
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name" className={styles.label}>Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        className={styles.input}
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email" className={styles.label}>Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        className={styles.input}
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="subject" className={styles.label}>Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        required
                                        className={styles.input}
                                        value={formData.subject}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="message" className={styles.label}>Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        required
                                        className={styles.textarea}
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <Button type="submit" fullWidth>SendMessage</Button>
                            </form>
                        </div>
                    </div>

                </div>
            </section>

            {/* Map Section */}
            <section className={styles.mapSection}>
                <div className={styles.mapPlaceholder}>
                    <span>Google Map Placeholder</span>
                </div>
            </section>
        </div>
    );
}
