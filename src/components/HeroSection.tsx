'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Cpu, TrendingUp } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  }),
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '120px 24px 80px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
      }}
    >
      {/* Background ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Status indicator */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '32px',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: '#10b981',
            display: 'block',
            animation: 'pulse-dot 2s ease-in-out infinite',
            boxShadow: '0 0 8px rgba(16,185,129,0.6)',
          }}
        />
        <span style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>
          Open for collaboration
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        custom={0.1}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          color: '#f8fafc',
          marginBottom: '28px',
          maxWidth: '820px',
        }}
      >
        I build systems where{' '}
        <span
          style={{
            color: '#10b981',
            position: 'relative',
            display: 'inline-block',
          }}
        >
          Vision meets logic.
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-4px',
              left: 0,
              right: 0,
              height: '2px',
              background: 'linear-gradient(90deg, #10b981, transparent)',
              borderRadius: '1px',
            }}
          />
        </span>

      </motion.h1>

      {/* Bio */}
      <motion.p
        custom={0.2}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          color: '#94a3b8',
          maxWidth: '560px',
          lineHeight: 1.5,
          marginBottom: '48px',
        }}
      >
        Software Developer and Systematic Trader specializing in high-performance web applications,
        algorithmic trading, and autonomous Python automation.
      </motion.p>

      {/* Skill pills */}
      <motion.div
        custom={0.3}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '56px',
        }}
      >
        {[
          { icon: <Cpu size={14} />, label: 'Software Engineering' },
          { icon: <TrendingUp size={14} />, label: 'Systematic Trading' },
          { icon: <ArrowDownRight size={14} />, label: 'Python Automation' },
        ].map(({ icon, label }) => (
          <div
            key={label}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '999px',
              fontSize: '0.8125rem',
              color: '#94a3b8',
              fontWeight: 500,
            }}
          >
            <span style={{ color: '#10b981' }}>{icon}</span>
            {label}
          </div>
        ))}
      </motion.div>

      {/* CTA row */}
      <motion.div
        custom={0.4}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}
      >
        <a href="#projects" id="hero-view-work-btn" className="btn-solid">
          View My Work
          <ArrowDownRight size={15} />
        </a>
        <a
          href="mailto:godspowerjohnokon@gmail.com"
          id="hero-contact-btn"
          className="btn-outline"
        >
          Get in Touch
        </a>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        custom={0.7}
        initial="hidden"
        animate="show"
        variants={fadeUp}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          opacity: 0.4,
        }}
      >
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, transparent, #10b981)',
          }}
        />
        <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: '#94a3b8', textTransform: 'uppercase' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
