import React from 'react';
import styles from './testimonialCard.module.css';

interface TestimonialCardProps {
    name: string;
    rating: number;
    text: string;
    treatment?: string;
}

export default function TestimonialCard({ name, rating, text, treatment }: TestimonialCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.rating}>
                {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>&#9733;</span>
                ))}
            </div>
            <p className={styles.text}>"{text}"</p>
            <div className={styles.author}>
                <div className={styles.avatar}>{name.charAt(0)}</div>
                <div className={styles.info}>
                    <h4 className={styles.name}>{name}</h4>
                    {treatment && <span className={styles.treatment}>{treatment}</span>}
                </div>
            </div>
        </div>
    );
}
