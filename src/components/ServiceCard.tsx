import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './serviceCard.module.css';

interface ServiceCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    link?: string;
    imageSrc?: string;
}

export default function ServiceCard({ title, description, icon, link, imageSrc }: ServiceCardProps) {
    return (
        <div className={styles.card}>
            {imageSrc ? (
                <div className={styles.imageWrapper}>
                    <Image
                        src={imageSrc}
                        alt={title}
                        width={400}
                        height={300}
                        className={styles.image}
                    />
                </div>
            ) : (
                <div className={styles.iconWrapper}>
                    {icon || <div className={styles.placeholderIcon} />}
                </div>
            )}
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                {link && (
                    <Link href={link} className={styles.link}>
                        Learn More &rarr;
                    </Link>
                )}
            </div>
        </div>
    );
}
