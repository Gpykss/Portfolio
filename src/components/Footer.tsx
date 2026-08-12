'use client';

export default function Footer() {
  return (
    <footer
      style={{
        padding: '40px 24px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        color: 'var(--text-secondary)',
        fontSize: '16px',
        fontFamily: "'AlibabaSans-Regular', sans-serif",
      }}
    >
      <div className="container" style={{ padding: 0 }}>
        <p>&copy; {new Date().getFullYear()} Godspower John. Designed & Built with precision.</p>
      </div>
    </footer>
  );
}
