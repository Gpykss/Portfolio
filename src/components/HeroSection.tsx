'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom premium ease-out
      delay,
    },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="hero container"
      style={{
        minHeight: '850px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: '100px', // Offset for fixed navbar
      }}
    >
      {/* Background ambient glow matching the HTML design */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(0, 210, 255, 0.15) 0%, rgba(10, 10, 10, 0) 70%)',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      <div style={{ maxWidth: '1000px' }}>
        {/* Main Headline */}
        <motion.h1
          custom={0.1}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          style={{
            fontSize: 'clamp(3.5rem, 8vw, 120px)',
            lineHeight: 1.1,
            marginBottom: '20px',
            letterSpacing: '-2px',
            fontFamily: "'AlimamaShuHeiTi-Bold', sans-serif",
            fontWeight: 'bold',
          }}
        >
          Godspower
          <br />
          John
        </motion.h1>

        {/* Subtitle / Role */}
        <motion.h2
          custom={0.3}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 40px)',
            color: 'var(--text-secondary)',
            fontFamily: "'AlibabaSans-Medium', sans-serif",
            fontWeight: 500,
            marginBottom: '50px',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '80px',
              height: '4px',
              background: 'linear-gradient(90deg, var(--accent-primary), transparent)',
            }}
          />
          Software Developer
        </motion.h2>

        {/* CTA Button */}
        <motion.div
          custom={0.5}
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <a
            href="#projects"
            className="btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              borderRadius: '30px',
              fontFamily: "'AlibabaSans-Medium', sans-serif",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 210, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 210, 255, 0.2)';
            }}
          >
            View My Work{' '}
            <i className="ri-arrow-right-line" style={{ marginLeft: '10px', fontSize: '20px' }}></i>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
