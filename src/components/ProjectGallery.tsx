'use client';

import { motion } from 'framer-motion';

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

interface ProjectGalleryProps {
  repos: GitHubRepo[];
  details: ProjectDetail[];
}

function getProjectIcon(repoName: string, category: string): string {
  const name = repoName.toLowerCase();
  if (name.includes('scraping') || name.includes('harvester')) return 'ri-cpu-line';
  if (name.includes('trading') || name.includes('bot')) return 'ri-line-chart-line';
  if (name.includes('move') || name.includes('logistics')) return 'ri-truck-line';
  if (name.includes('unlukt')) return 'ri-broadcast-line';
  if (name.includes('foundation') || name.includes('charity')) return 'ri-heart-line';
  if (name.includes('arsenal')) return 'ri-trophy-line';
  if (category === 'automation') return 'ri-settings-4-line';
  return 'ri-dashboard-2-line';
}

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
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

export default function ProjectGallery({ repos, details }: ProjectGalleryProps) {
  // Map repos to details or use details directly
  // We want to display all projects defined in details, filling with GitHub data if matched
  const projectList = details.map((detail) => {
    const matchedRepo = repos.find(
      (r) => r.name.toLowerCase() === detail.repo.toLowerCase()
    );
    return {
      detail,
      repo: matchedRepo,
    };
  });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '40px',
        marginTop: '20px',
      }}
    >
      {projectList.map((item, index) => {
        const { detail, repo } = item;
        const iconClass = getProjectIcon(detail.repo, detail.category);
        const projectLink = detail.liveUrl || repo?.homepage || repo?.html_url || '#';
        const projectTags = detail.tags.length > 0 ? detail.tags : (repo?.topics || []);

        return (
          <motion.div
            key={index}
            variants={cardVariants}
            style={{
              backgroundColor: 'var(--bg-card)',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: 'column',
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
            {/* Project Image Placeholder */}
            <div
              style={{
                height: '240px',
                background: 'linear-gradient(45deg, #101010, #202020)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                borderBottom: '1px solid rgba(255, 255, 255, 0.02)',
              }}
            >
              <i
                className={iconClass}
                style={{
                  fontSize: '64px',
                  color: 'rgba(255, 255, 255, 0.08)',
                }}
              />
              
              {/* Optional dynamic language badge */}
              {repo?.language && (
                <span
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    padding: '6px 12px',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px',
                    fontSize: '12px',
                    color: 'var(--text-secondary)',
                    fontFamily: "'AlibabaSans-Medium', sans-serif",
                  }}
                >
                  {repo.language}
                </span>
              )}
            </div>

            {/* Info Body */}
            <div
              style={{
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
              }}
            >
              {/* Tags */}
              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  marginBottom: '20px',
                  flexWrap: 'wrap',
                }}
              >
                {projectTags.slice(0, 4).map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="tag"
                    style={{
                      padding: '6px 14px',
                      background: 'rgba(0, 210, 255, 0.06)',
                      color: 'var(--accent-primary)',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontFamily: "'AlibabaSans-Medium', sans-serif",
                      fontWeight: 500,
                      border: '1px solid rgba(0, 210, 255, 0.12)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 28px)',
                  fontFamily: "'AlimamaShuHeiTi-Bold', sans-serif",
                  fontWeight: 'bold',
                  marginBottom: '15px',
                  color: 'var(--text-primary)',
                }}
              >
                {detail.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '16px',
                  lineHeight: 1.6,
                  marginBottom: '25px',
                  flexGrow: 1,
                  fontFamily: "'AlibabaSans-Regular', sans-serif",
                }}
              >
                {detail.why}
              </p>

              {/* Action Link */}
              <div style={{ marginTop: 'auto' }}>
                <a
                  href={projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: "'AlibabaSans-Medium', sans-serif",
                    fontWeight: 500,
                    fontSize: '16px',
                    transition: 'color 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent-primary)';
                    const icon = e.currentTarget.querySelector('i');
                    if (icon) icon.style.transform = 'translate(2px, -2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                    const icon = e.currentTarget.querySelector('i');
                    if (icon) icon.style.transform = 'none';
                  }}
                >
                  View Project{' '}
                  <i
                    className="ri-external-link-line"
                    style={{
                      color: 'var(--accent-primary)',
                      transition: 'transform 0.3s ease',
                    }}
                  />
                </a>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
