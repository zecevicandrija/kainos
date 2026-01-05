'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const particlesRef = useRef([]);
    const rainRef = useRef([]);

    useEffect(() => {
        // Generate floating particles - stored in ref for stable reference
        particlesRef.current = Array.from({ length: 50 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            top: Math.random() * 100,
            size: Math.random() * 4 + 2,
            delay: Math.random() * 5,
            duration: Math.random() * 10 + 10,
        }));

        // Generate rain columns with random properties
        rainRef.current = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            left: i * 5,
            delay: Math.random() * 3,
            duration: Math.random() * 3 + 4,
            chars: Array.from({ length: 15 }, (_, j) => ({
                id: j,
                char: String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96)),
                delay: j * 0.1
            }))
        }));

        // Trigger re-render after mount
        setIsMounted(true);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            setSubmitted(true);
            setEmail('');
        } catch (error) {
            console.error('Subscription error:', error);
            alert('Failed to subscribe. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={styles.hero}>
            {/* Animated Background Layers */}
            <div className={styles.bgGrid} aria-hidden="true"></div>
            <div className={styles.bgGlow} aria-hidden="true"></div>
            <div className={styles.bgScanlines} aria-hidden="true"></div>
            <div className={styles.bgVignette} aria-hidden="true"></div>

            {/* Floating Energy Particles - Only render after mount */}
            {isMounted && (
                <div className={styles.particlesContainer} aria-hidden="true">
                    {particlesRef.current.map((particle) => (
                        <div
                            key={particle.id}
                            className={styles.particle}
                            style={{
                                left: `${particle.left}%`,
                                top: `${particle.top}%`,
                                width: `${particle.size}px`,
                                height: `${particle.size}px`,
                                animationDelay: `${particle.delay}s`,
                                animationDuration: `${particle.duration}s`,
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Digital Rain Effect - Only render after mount */}
            {isMounted && (
                <div className={styles.digitalRain} aria-hidden="true">
                    {rainRef.current.map((col) => (
                        <div
                            key={col.id}
                            className={styles.rainColumn}
                            style={{
                                left: `${col.left}%`,
                                animationDelay: `${col.delay}s`,
                                animationDuration: `${col.duration}s`,
                            }}
                        >
                            {col.chars.map((charObj) => (
                                <span key={charObj.id} style={{ animationDelay: `${charObj.delay}s` }}>
                                    {charObj.char}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            )}

            {/* Hexagon Pattern Overlay */}
            <div className={styles.hexPattern} aria-hidden="true"></div>

            {/* Floating Orbs Animation */}
            <div className={styles.floatingOrbs} aria-hidden="true">
                <div className={styles.orb}></div>
                <div className={styles.orb}></div>
                <div className={styles.orb}></div>
            </div>

            {/* Main Content */}
            <div className={styles.content}>
                {/* System Status Badge */}
                <div className={styles.statusBadge}>
                    <span className={styles.statusDot}></span>
                    <span className={styles.statusText}>SYSTEM INITIALIZED</span>
                </div>

                {/* Main Title with Glitch Effect */}
                <h1 className={styles.title}>
                    <span className={styles.titleGlitch} data-text="KAINOS">KAINOS</span>
                </h1>

                {/* Subtitle */}
                <p className={styles.subtitle}>
                    <span className={styles.subtitleAccent}>LEVEL UP</span> YOUR REALITY
                </p>

                {/* Description */}
                <p className={styles.description}>
                    Awaken the hunter within. Transform every aspect of your life through
                    a system that rewards your progress. <span className={styles.highlight}>Become the strongest version of yourself.</span>
                </p>

                {/* Stats Display */}
                <div className={styles.statsContainer}>
                    {/* Stat Item 1 */}
                    <div className={styles.statCard}>
                        <div className={styles.cardCornerTopLeft}></div>
                        <div className={styles.cardCornerBottomRight}></div>
                        <div className={styles.statIconWrapper}>
                            <div className={styles.statIconInner}>★</div>
                        </div>
                        <div className={styles.statContent}>
                            <span className={styles.statLabelSmall}>POTENTIAL</span>
                            <span className={styles.statValue}>∞</span>
                            <span className={styles.statLabel}>LEVELS</span>
                        </div>
                        <div className={styles.statBar}>
                            <div className={styles.statBarFill} style={{ width: '100%' }}></div>
                        </div>
                    </div>

                    {/* Stat Item 2 */}
                    <div className={styles.statCard}>
                        <div className={styles.cardCornerTopLeft}></div>
                        <div className={styles.cardCornerBottomRight}></div>
                        <div className={styles.statIconWrapper}>
                            <div className={styles.statIconInner}>⚡</div>
                        </div>
                        <div className={styles.statContent}>
                            <span className={styles.statLabelSmall}>SYNC RATE</span>
                            <span className={styles.statValue}>100%</span>
                            <span className={styles.statLabel}>COMMITMENT</span>
                        </div>
                        <div className={styles.statBar}>
                            <div className={styles.statBarFill} style={{ width: '100%' }}></div>
                        </div>
                    </div>

                    {/* Stat Item 3 */}
                    <div className={styles.statCard}>
                        <div className={styles.cardCornerTopLeft}></div>
                        <div className={styles.cardCornerBottomRight}></div>
                        <div className={styles.statIconWrapper}>
                            <div className={styles.statIconInner}>◉</div>
                        </div>
                        <div className={styles.statContent}>
                            <span className={styles.statLabelSmall}>STATUS</span>
                            <span className={styles.statValue}>24/7</span>
                            <span className={styles.statLabel}>GRINDING</span>
                        </div>
                        <div className={styles.statBar}>
                            <div className={styles.statBarFill} style={{ width: '100%', animationDuration: '0.5s' }}></div>
                        </div>
                    </div>
                </div>

                {/* Email Signup Form */}
                <div className={styles.ctaContainer}>
                    {!submitted ? (
                        <>
                            <p className={styles.ctaText}>
                                🔥 Be among the first to access the system
                            </p>
                            <form onSubmit={handleSubmit} className={styles.emailForm}>
                                <div className={styles.inputWrapper}>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        className={styles.emailInput}
                                        required
                                    />
                                    <div className={styles.inputGlow}></div>
                                </div>
                                <button
                                    type="submit"
                                    className={`${styles.submitBtn} ${isSubmitting ? styles.submitting : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <span className={styles.loadingSpinner}></span>
                                    ) : (
                                        <>
                                            <span>JOIN THE RANKS</span>
                                            <svg className={styles.btnArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </form>
                            <p className={styles.privacyNote}>
                                ⚡ No spam. Only exclusive launch Intel.
                            </p>
                        </>
                    ) : (
                        <div className={styles.successMessage}>
                            <div className={styles.successIcon}>✓</div>
                            <h3>QUEST COMPLETED!</h3>
                            <p>You have successfully joined the elite ranks. Await further instructions.</p>
                        </div>
                    )}
                </div>

                {/* Scroll Indicator */}
                <div className={styles.scrollIndicator}>
                    <span>SCROLL</span>
                    <div className={styles.scrollArrow}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M12 5v14M5 12l7 7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Side Decorations */}
            <div className={styles.sideDecorLeft}>
                <div className={styles.decorLine}></div>
                <div className={styles.decorDot}></div>
                <div className={styles.decorLine}></div>
            </div>
            <div className={styles.sideDecorRight}>
                <div className={styles.decorLine}></div>
                <div className={styles.decorDot}></div>
                <div className={styles.decorLine}></div>
            </div>

            {/* Corner Frames */}
            <div className={`${styles.cornerFrame} ${styles.topLeft}`}></div>
            <div className={`${styles.cornerFrame} ${styles.topRight}`}></div>
            <div className={`${styles.cornerFrame} ${styles.bottomLeft}`}></div>
            <div className={`${styles.cornerFrame} ${styles.bottomRight}`}></div>
        </section>
    );
}
