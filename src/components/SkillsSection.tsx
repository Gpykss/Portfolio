'use client';

import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function SkillsSection() {
  const skills = [
    { icon: 'ri-html5-fill', name: 'HTML5 / CSS3' },
    { icon: 'ri-javascript-fill', name: 'JavaScript (ES6+)' },
    { icon: 'ri-reactjs-fill', name: 'React / Next.js' },
    { icon: 'ri-nodejs-fill', name: 'Node.js' },
    { icon: 'ri-terminal-box-fill', name: 'Python' },
    { icon: 'ri-database-2-fill', name: 'NoSQL (MongoDB & Firebase)' },
    { icon: 'ri-github-fill', name: 'Git / GitHub' },
    { icon: 'ri-server-fill', name: 'AWS / Cloud (Vercel & Supabase)' },
  ];

  return (
    <section id="skills" style={{ padding: 'var(--spacing-lg) 24px', position: 'relative' }}>
      <div className="container" style={{ padding: 0 }}>
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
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
          02. Tech Stack
        </motion.h2>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '30px',
          }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="skill-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                padding: '30px 40px',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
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
              <i
                className={skill.icon}
                style={{
                  fontSize: '40px',
                  color: 'var(--accent-primary)',
                }}
              />
              <span
                className="skill-name"
                style={{
                  fontFamily: "'AlibabaSans-Medium', sans-serif",
                  fontWeight: 500,
                  fontSize: 'clamp(1.1rem, 2vw, 24px)',
                }}
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
