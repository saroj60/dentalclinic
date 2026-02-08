'use client';

import React, { useState } from 'react';
import Button from '@/components/Button';
import styles from './page.module.css';

export default function BookAppointment() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        service: 'general',
        date: '',
        time: '',
        isEmergency: false,
        notes: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        // Handle checkbox separately if needed, but here we just use boolean for isEmergency custom toggle or checkbox
        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you! Your appointment request has been received. We will confirm with you shortly.');
        console.log(formData);
    };

    return (
        <div className={styles.page}>
            <section className={styles.container}>
                <div className={styles.formCard}>
                    <h1 className={styles.title}>Book an Appointment</h1>
                    <p className={styles.subtitle}>Fill out the form below and we will get back to you to confirm your slot.</p>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>Full Name</label>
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

                        <div className={styles.row}>
                            <div className={styles.formGroup}>
                                <label htmlFor="phone" className={styles.label}>Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    className={styles.input}
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="email" className={styles.label}>Email Address</label>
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
                        </div>

                        <div className={styles.row}>
                            <div className={styles.formGroup}>
                                <label htmlFor="service" className={styles.label}>Service Required</label>
                                <select
                                    id="service"
                                    name="service"
                                    className={styles.select}
                                    value={formData.service}
                                    onChange={handleChange}
                                >
                                    <option value="general">General Dentistry</option>
                                    <option value="cosmetic">Cosmetic Dentistry</option>
                                    <option value="orthodontics">Orthodontics</option>
                                    <option value="implants">Dental Implants</option>
                                    <option value="whitening">Teeth Whitening</option>
                                    <option value="emergency">Emergency Care</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.formGroup}>
                                <label htmlFor="date" className={styles.label}>Preferred Date</label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    required
                                    className={styles.input}
                                    value={formData.date}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="time" className={styles.label}>Preferred Time</label>
                                <select
                                    id="time"
                                    name="time"
                                    className={styles.select}
                                    value={formData.time}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a time</option>
                                    <option value="morning">Morning (9AM - 12PM)</option>
                                    <option value="afternoon">Afternoon (12PM - 4PM)</option>
                                    <option value="evening">Evening (4PM - 7PM)</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.checkboxLabel}>
                                <input
                                    type="checkbox"
                                    name="isEmergency"
                                    checked={formData.isEmergency}
                                    onChange={handleChange}
                                    className={styles.checkbox}
                                />
                                Is this a dental emergency?
                            </label>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="notes" className={styles.label}>Additional Notes</label>
                            <textarea
                                id="notes"
                                name="notes"
                                rows={4}
                                className={styles.textarea}
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Please describe any specific issues or pain you are experiencing."
                            ></textarea>
                        </div>

                        <Button type="submit" fullWidth>Request Appointment</Button>
                    </form>
                </div>
            </section>
        </div>
    );
}
