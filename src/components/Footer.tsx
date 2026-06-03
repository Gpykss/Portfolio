'use client';

import { Terminal } from 'lucide-react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa6';
import Link from 'next/link';

/* Inline SVGs for social icons not available in this lucide-react build */
const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const TwitterIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Footer() {
  return (
    <footer
      id="site-footer"
      style={{
        borderTop: '1px solid rgba(16, 185, 129, 0.1)',
        background: '#0f172a',
        padding: '48px 24px 32px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '32px',
            marginBottom: '40px',
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Terminal size={14} color="#020617" strokeWidth={2.5} />
              </div>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: '0.9375rem',
                  color: '#f8fafc',
                  letterSpacing: '-0.02em',
                }}
              >
                Godspower John Okon
              </span>
            </div>
            <p
              style={{
                fontSize: '0.8125rem',
                color: '#64748b',
                maxWidth: '280px',
                lineHeight: 1.6,
              }}
            >
              Building high-performance systems where software meets finance.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <div
              style={{
                display: 'flex',
                gap: '40px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#10b981',
                    marginBottom: '4px',
                  }}
                >
                  Navigation
                </span>
                {[
                  { href: '#hero', label: 'About' },
                  { href: '#projects', label: 'Projects' },
                  { href: 'mailto:godspowerjohnokon@gmail.com', label: 'Contact' },
                ].map(({ href, label }) => (
                  <a
                    key={label}
                    href={href}
                    id={`footer-nav-${label.toLowerCase()}`}
                    style={{
                      fontSize: '0.875rem',
                      color: '#64748b',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLAnchorElement).style.color = '#10b981')
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLAnchorElement).style.color = '#64748b')
                    }
                  >
                    {label}
                  </a>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#10b981',
                    marginBottom: '4px',
                  }}
                >
                  Legal
                </span>
                {[
                  { href: '/privacy', label: 'Privacy' },
                  { href: '/terms', label: 'Terms' },
                ].map(({ href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    id={`footer-legal-${label.toLowerCase()}`}
                    style={{
                      fontSize: '0.875rem',
                      color: '#64748b',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLAnchorElement).style.color = '#10b981')
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLAnchorElement).style.color = '#64748b')
                    }
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'rgba(16, 185, 129, 0.08)',
            marginBottom: '24px',
          }}
        />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p
            style={{
              fontSize: '0.8125rem',
              color: '#475569',
            }}
          >
            © 2026 Godspower John Okon. All rights reserved.
          </p>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            {[
              {
                id: 'footer-github',
                href: 'https://github.com/Gpykss',
                icon: <FaGithub size={16} />,
                label: 'GitHub',
              },
              {
                id: 'footer-twitter',
                href: 'https://x.com/gpykss',
                icon: <FaTwitter size={16} />,
                label: 'Twitter / X',
              },
              {
                id: 'footer-linkedin',
                href: 'https://www.linkedin.com/in/godspower-john-488287273/',
                icon: <FaLinkedin size={16} />,
                label: 'LinkedIn',
              },
            ].map(({ id, href, icon, label }) => (
              <a
                key={id}
                id={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(16, 185, 129, 0.15)',
                  borderRadius: '8px',
                  color: '#64748b',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = '#10b981';
                  el.style.borderColor = 'rgba(16, 185, 129, 0.5)';
                  el.style.background = 'rgba(16, 185, 129, 0.08)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.color = '#64748b';
                  el.style.borderColor = 'rgba(16, 185, 129, 0.15)';
                  el.style.background = 'transparent';
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
