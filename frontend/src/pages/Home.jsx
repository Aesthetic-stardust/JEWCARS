import React from 'react';
import Hero from '../components/Hero';
import { cars } from '../data/cars';
import CarCard from '../components/CarCard';
import '../styles/Home.css';

const Home = () => {
    const featuredCars = cars.slice(0, 3);

    return (
        <div className="home-page">
            <Hero />

            <section className="section container">
                <div className="section-header">
                    <h2 className="section-title">Featured <span className="text-gradient">Models</span></h2>
                    <p className="section-subtitle">Discover our latest masterpieces of engineering.</p>
                </div>

                <div className="car-grid">
                    {featuredCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>
            </section>

            <section className="section bg-surface">
                <div className="container">
                    <div className="why-choose-us">
                        <div className="feature-text">
                            <h2 className="section-title">Why Choose <span className="text-gradient">JewCars</span></h2>
                            <p>
                                We don't just build cars; we craft experiences. Every JewCars vehicle is a testament to
                                our obsession with perfection, blending cutting-edge technology with artisanal craftsmanship.
                            </p>
                            <ul className="feature-list">
                                <li>Uncompromising Performance</li>
                                <li>Sustainable Innovation</li>
                                <li>Bespoke Customization</li>
                            </ul>
                        </div>
                        <div className="feature-image">
                            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop" alt="JewCars Interior" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section container">
                <div className="section-header">
                    <h2 className="section-title">Client <span className="text-gradient">Testimonials</span></h2>
                    <p className="section-subtitle">Read what our distinguished clients have to say.</p>
                </div>
                <div className="testimonials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                    <div className="testimonial-card glass" style={{ padding: '2rem', borderRadius: '16px' }}>
                        <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"Driving a JewCars model is unlike anything else. The attention to detail is simply breathtaking."</p>
                        <h4 style={{ color: 'var(--color-primary)' }}>- Isabella R.</h4>
                    </div>
                    <div className="testimonial-card glass" style={{ padding: '2rem', borderRadius: '16px' }}>
                        <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"The pink theme perfection combined with raw power. It's truly a gem on wheels."</p>
                        <h4 style={{ color: 'var(--color-primary)' }}>- Alexander K.</h4>
                    </div>
                    <div className="testimonial-card glass" style={{ padding: '2rem', borderRadius: '16px' }}>
                        <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"Impeccable service and a car that turns heads everywhere I go. Highly recommended."</p>
                        <h4 style={{ color: 'var(--color-primary)' }}>- Sophia L.</h4>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
