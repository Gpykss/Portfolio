'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: 'var(--spacing-lg) 24px' }}>
      <div className="container" style={{ padding: 0 }}>
        {/* Section Title */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          className="section-title"
          style={{
            fontSize: 'clamp(2rem, 5vw, 60px)',
            fontFamily: "'AlimamaShuHeiTi-Bold', sans-serif",
            fontWeight: 'bold',
            marginBottom: 'var(--spacing-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '30px',
          }}
        >
          01. About Me
        </motion.h2>

        {/* Content Area */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '60px',
            alignItems: 'start',
          }}
        >
          {/* Left Text */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 22px)',
              lineHeight: 1.8,
              color: 'var(--text-secondary)',
              fontFamily: "'AlibabaSans-Regular', sans-serif",
            }}
          >
            <p>
              I am a passionate software developer dedicated to building elegant, efficient, and
              user-centric digital experiences. With a strong foundation in modern web
              technologies, I bridge the gap between design and robust engineering.
            </p>
            <br />
            <p>
              My approach involves continuous learning and applying cutting-edge solutions to solve
              complex problems, always striving for clean code and scalable architectures.
            </p>
          </motion.div>

          {/* Right Stats */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '30px',
            }}
          >
            {[
              { number: '03+', label: 'Years Experience' },
              { number: '05+', label: 'Projects Completed' },
            ].map((stat, i) => (
              <div
                key={i}
                className="stat-card"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  padding: '40px 30px',
                  borderRadius: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  textAlign: 'center',
                  transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = 'rgba(0, 210, 255, 0.2)';
                  e.currentTarget.style.boxShadow = 'var(--glow)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div
                  className="stat-number"
                  style={{
                    fontFamily: "'AlimamaShuHeiTi-Bold', sans-serif",
                    fontWeight: 'bold',
                    fontSize: 'clamp(2.5rem, 5vw, 64px)',
                    color: 'var(--accent-primary)',
                    marginBottom: '10px',
                  }}
                >
                  {stat.number}
                </div>
                <div
                  className="stat-label"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.2vw, 18px)',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    color: 'var(--text-secondary)',
                    fontFamily: "'AlibabaSans-Medium', sans-serif",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
