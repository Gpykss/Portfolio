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

export default function ContactSection() {
  const socials = [
    { icon: 'ri-github-fill', url: 'https://github.com/Gpykss', label: 'GitHub' },
    { icon: 'ri-linkedin-fill', url: 'https://www.linkedin.com/in/godspower-john-488287273/', label: 'LinkedIn' },
    { icon: 'ri-twitter-x-line', url: 'https://x.com/gpykss', label: 'Twitter / X' },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: 'var(--spacing-lg) 24px',
        textAlign: 'center',
        background: 'linear-gradient(to top, rgba(0, 210, 255, 0.05), transparent)',
      }}
    >
      <div className="container" style={{ padding: 0 }}>
        {/* Title */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          style={{
            fontSize: 'clamp(2rem, 5vw, 80px)',
            fontFamily: "'AlimamaShuHeiTi-Bold', sans-serif",
            fontWeight: 'bold',
            marginBottom: '40px',
            lineHeight: 1.2,
          }}
        >
          Let&apos;s build something
          <br />
          amazing together.
        </motion.h2>

        {/* Text */}
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          style={{
            fontSize: 'clamp(1.1rem, 2vw, 24px)',
            color: 'var(--text-secondary)',
            marginBottom: '60px',
            maxWidth: '800px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.6,
          }}
        >
          Currently available for freelance opportunities and full-time roles. If you have a project
          that needs some creative engineering, I&apos;d love to hear about it.
        </motion.p>

        {/* Email CTA */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
        >
          <a
            href="mailto:godspowerjohnokon@gmail.com"
            className="btn"
            style={{
              padding: '25px 60px',
              fontSize: 'clamp(1.2rem, 2vw, 24px)',
              textDecoration: 'none',
              borderRadius: '50px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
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
            godspowerjohnokon@gmail.com
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            marginTop: '60px',
            flexWrap: 'wrap',
          }}
        >
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label={social.label}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-card)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '32px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text-primary)',
                transition: 'transform 0.3s ease, border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
                e.currentTarget.style.color = 'var(--accent-primary)';
                e.currentTarget.style.boxShadow = 'var(--glow)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
