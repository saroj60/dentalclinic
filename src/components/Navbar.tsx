'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from './Button';
import styles from './navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Bright<span>Smile</span>
                </Link>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/about" className={styles.navLink}>About Us</Link>
                    <Link href="/services" className={styles.navLink}>Services</Link>
                    <Link href="/contact" className={styles.navLink}>Contact</Link>
                    <Link href="/book-appointment">
                        <Button variant="primary">Book Appointment</Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    <span className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`}></span>
                    <span className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`}></span>
                    <span className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`}></span>
                </button>

                {/* Mobile Menu */}
                <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileOpen : ''}`}>
                    <Link href="/" className={styles.mobileLink} onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="/about" className={styles.mobileLink} onClick={() => setIsOpen(false)}>About Us</Link>
                    <Link href="/services" className={styles.mobileLink} onClick={() => setIsOpen(false)}>Services</Link>
                    <Link href="/contact" className={styles.mobileLink} onClick={() => setIsOpen(false)}>Contact</Link>
                    <div className={styles.mobileBtn}>
                        <Link href="/book-appointment" onClick={() => setIsOpen(false)}>
                            <Button fullWidth>Book Appointment</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
