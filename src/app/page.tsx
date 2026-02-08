import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Your Smile, Our Priority</h1>
            <p className={styles.heroText}>
              Experience world-class dental care in a comfortable and modern environment.
              We are dedicated to enhancing your smile and oral health.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/book-appointment">
                <Button variant="primary">Book Appointment</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline">Contact Us</Button>
              </Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
              alt="Modern Dental Clinic Interior"
              width={800}
              height={600}
              className={styles.heroImage}
              priority
            />
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section">
        <div className="container">
          <div className={styles.intro}>
            <h2 className={styles.sectionTitle}>Welcome to BrightSmile Clinic</h2>
            <p className={styles.introText}>
              At BrightSmile, we believe that a healthy smile is the foundation of a happy life.
              Our team of experienced professionals uses the latest technology to provide precise,
              gentle, and effective treatments. From routine check-ups to complex cosmetic makeovers,
              we are here to support your dental journey.
            </p>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Our Key Services</h2>
          <div className={styles.servicesGrid}>
            <ServiceCard
              title="General Dentistry"
              description="Routine check-ups, cleanings, and preventative care to keep your smile healthy."
              link="/services"
              imageSrc="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80"
            />
            <ServiceCard
              title="Cosmetic Dentistry"
              description="Transform your smile with veneers, whitening, and bonding treatments."
              link="/services"
              imageSrc="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
            />
            <ServiceCard
              title="Orthodontics"
              description="Straighten your teeth with modern braces and clear aligners for a perfect bite."
              link="/services"
              imageSrc="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
            />
            <ServiceCard
              title="Dental Implants"
              description="Restore your smile with durable and natural-looking dental implants."
              link="/services"
              imageSrc="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
            />
          </div>
          <div className={styles.centerBtn}>
            <Link href="/services">
              <Button variant="secondary">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Snippet could go here, but task list has separate item for it */}
    </div>
  );
}
