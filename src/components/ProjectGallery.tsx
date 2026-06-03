'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ExternalLink,
  Zap,
  Lightbulb,
  Bot,
  Star,
  GitFork,
} from 'lucide-react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa6';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
}

export interface ProjectDetail {
  repo: string;
  category: string;
  title: string;
  why: string;
  logic: string;
  ai: string;
  liveUrl: string;
  tags: string[];
  completion?: number;
}

interface ProjectCardProps {
  repo: GitHubRepo;
  detail: ProjectDetail | undefined;
  isOpen: boolean;
  onToggle: () => void;
}

function ProjectCard({ repo, detail, isOpen, onToggle }: ProjectCardProps) {
  return (
    <motion.div
      layout
      className="card"
      style={{ overflow: 'hidden', cursor: 'pointer' }}
      animate={{
        borderColor: isOpen
          ? 'rgba(16, 185, 129, 0.5)'
          : 'rgba(16, 185, 129, 0.15)',
        boxShadow: isOpen
          ? '0 0 40px rgba(16, 185, 129, 0.12)'
          : 'none',
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Card Header */}
      <button
        onClick={onToggle}
        id={`project-toggle-${repo.name}`}
        aria-expanded={isOpen}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '24px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <h3
              style={{
                fontSize: '1.0625rem',
                fontWeight: 700,
                color: '#f8fafc',
                letterSpacing: '-0.01em',
              }}
            >
              {detail?.title ?? repo.name}
            </h3>
            {repo.language && (
              <span className="lang-badge">{repo.language}</span>
            )}
            {detail?.completion !== undefined && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '3px 10px',
                  background: detail.completion === 100 ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 158, 11, 0.08)',
                  border: detail.completion === 100 ? '1px solid rgba(16, 185, 129, 0.25)' : '1px solid rgba(245, 158, 11, 0.25)',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  color: detail.completion === 100 ? '#10b981' : '#f59e0b',
                  fontWeight: 600,
                }}
              >
                <span
                  className={detail.completion < 100 ? 'animate-pulse-dot' : ''}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: detail.completion === 100 ? '#10b981' : '#f59e0b',
                    boxShadow: detail.completion === 100 ? '0 0 8px rgba(16, 185, 129, 0.4)' : '0 0 8px rgba(245, 158, 11, 0.4)',
                  }}
                />
                {detail.completion === 100 ? 'Completed' : `${detail.completion}% In Progress`}
              </span>
            )}
          </div>

          {repo.description && (
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
              {repo.description}
            </p>
          )}

          <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
            <span
              style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#64748b' }}
            >
              <Star size={12} />
              {repo.stargazers_count}
            </span>
            <span
              style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', color: '#64748b' }}
            >
              <GitFork size={12} />
              {repo.forks_count}
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexShrink: 0,
            zIndex: 10,
            marginRight: '8px',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            title="Open GitHub Repository"
            id={`quick-github-${repo.name}`}
            style={{
              color: '#64748b',
              transition: 'color 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px',
              borderRadius: '6px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#10b981';
              e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#64748b';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <FaGithub size={16} />
          </a>
          {(detail?.liveUrl || repo.homepage) && (
            <a
              href={detail?.liveUrl || repo.homepage || '#'}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Live Demo"
              id={`quick-live-${repo.name}`}
              style={{
                color: '#64748b',
                transition: 'color 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px',
                borderRadius: '6px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#10b981';
                e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#64748b';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <ExternalLink size={15} />
            </a>
          )}
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ color: '#10b981', flexShrink: 0 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>

      {/* Accordion Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '0 28px 28px',
                borderTop: '1px solid rgba(16, 185, 129, 0.1)',
                paddingTop: '24px',
              }}
            >
              {detail ? (
                <>
                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {detail.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '3px 10px',
                          background: 'rgba(16, 185, 129, 0.06)',
                          border: '1px solid rgba(16, 185, 129, 0.15)',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          color: '#94a3b8',
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* The Why */}
                    <div
                      style={{
                        padding: '18px 20px',
                        background: 'rgba(16, 185, 129, 0.04)',
                        border: '1px solid rgba(16, 185, 129, 0.1)',
                        borderRadius: '8px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '10px',
                          color: '#10b981',
                        }}
                      >
                        <Lightbulb size={15} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                          The Why
                        </span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.65 }}>
                        {detail.why}
                      </p>
                    </div>

                    {/* The Logic */}
                    <div
                      style={{
                        padding: '18px 20px',
                        background: 'rgba(16, 185, 129, 0.04)',
                        border: '1px solid rgba(16, 185, 129, 0.1)',
                        borderRadius: '8px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '10px',
                          color: '#10b981',
                        }}
                      >
                        <Zap size={15} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                          The Logic
                        </span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.65 }}>
                        {detail.logic}
                      </p>
                    </div>

                    {/* AI Flow */}
                    <div
                      style={{
                        padding: '18px 20px',
                        background: 'rgba(16, 185, 129, 0.04)',
                        border: '1px solid rgba(16, 185, 129, 0.1)',
                        borderRadius: '8px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '10px',
                          color: '#10b981',
                        }}
                      >
                        <Bot size={15} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                          AI Flow
                        </span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.65 }}>
                        {detail.ai}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p style={{ fontSize: '0.875rem', color: '#64748b', fontStyle: 'italic' }}>
                  Deep dive coming soon…
                </p>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`github-link-${repo.name}`}
                  className="btn-outline"
                  style={{ fontSize: '0.8125rem' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub size={14} />
                  GitHub Repo
                </a>
                {(detail?.liveUrl || repo.homepage) && (
                  <a
                    href={detail?.liveUrl || repo.homepage || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`live-demo-${repo.name}`}
                    className="btn-solid"
                    style={{ fontSize: '0.8125rem' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface ProjectGalleryProps {
  repos: GitHubRepo[];
  details: ProjectDetail[];
}

export default function ProjectGallery({ repos, details }: ProjectGalleryProps) {
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'fintech' | 'automation'>('all');

  const fintechKeywords = ['next', 'simplebank', 'bank', 'finance', 'trading', 'portfolio', 'supabase', 'firebase'];
  const automationKeywords = ['bot', 'scraper', 'automation', 'script', 'rpa', 'python'];

  const categorize = (repo: GitHubRepo): 'fintech' | 'automation' => {
    const name = repo.name.toLowerCase();
    const detail = details.find((d) => d.repo === repo.name);
    if (detail) return detail.category as 'fintech' | 'automation';
    if (fintechKeywords.some((k) => name.includes(k))) return 'fintech';
    if (automationKeywords.some((k) => name.includes(k))) return 'automation';
    if (repo.language === 'Python') return 'automation';
    return 'fintech';
  };

  const filtered = repos.filter((r) => {
    if (activeCategory === 'all') return true;
    return categorize(r) === activeCategory;
  });

  const categories: { key: 'all' | 'fintech' | 'automation'; label: string }[] = [
    { key: 'all', label: 'All Projects' },
    { key: 'fintech', label: 'React And Nextjs' },
    { key: 'automation', label: 'Automation & Python' },
  ];

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}
      >
        {categories.map(({ key, label }) => (
          <button
            key={key}
            id={`filter-${key}`}
            onClick={() => setActiveCategory(key)}
            style={{
              padding: '8px 20px',
              borderRadius: '999px',
              border: activeCategory === key
                ? '1px solid #10b981'
                : '1px solid rgba(16, 185, 129, 0.2)',
              background: activeCategory === key
                ? 'rgba(16, 185, 129, 0.12)'
                : 'transparent',
              color: activeCategory === key ? '#10b981' : '#64748b',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <motion.div
        layout
        style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            filtered.map((repo) => (
              <motion.div
                key={repo.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard
                  repo={repo}
                  detail={details.find((d) => d.repo === repo.name)}
                  isOpen={openId === repo.id}
                  onToggle={() => setOpenId(openId === repo.id ? null : repo.id)}
                />
              </motion.div>
            ))
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ color: '#64748b', textAlign: 'center', padding: '40px 0', fontSize: '0.9rem' }}
            >
              No projects in this category yet.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
