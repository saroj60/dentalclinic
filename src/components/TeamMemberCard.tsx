import Image from 'next/image';
import styles from './teamMemberCard.module.css';

interface TeamMemberCardProps {
    name: string;
    role: string;
    qualifications: string;
    imageSrc?: string;
}

export default function TeamMemberCard({ name, role, qualifications, imageSrc }: TeamMemberCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                {imageSrc ? (
                    <Image
                        src={imageSrc}
                        alt={name}
                        width={300}
                        height={300}
                        className={styles.image}
                    />
                ) : (
                    <div className={styles.placeholderImage}>{name.charAt(0)}</div>
                )}
            </div>
            <div className={styles.content}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.role}>{role}</p>
                <p className={styles.qualifications}>{qualifications}</p>
            </div>
        </div>
    );
}
