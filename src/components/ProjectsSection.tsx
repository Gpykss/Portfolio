import { Suspense } from 'react';
import ProjectGallery, { GitHubRepo, ProjectDetail } from './ProjectGallery';
import { AlertCircle, Loader2 } from 'lucide-react';
import projectDetails from '../../public/projects.json';

// ── Change this to your GitHub username ─────────────────
const GITHUB_USERNAME = 'Gpykss';
// ────────────────────────────────────────────────────────

async function getRepos(): Promise<GitHubRepo[]> {
  try {
    const isDev = process.env.NODE_ENV === 'development';
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        next: { revalidate: isDev ? 0 : 1800 }, // bypass cache in development for real-time updates
      }
    );

    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
    const data = await res.json();

    // Filter out forks, keep only original repos
    return (data as GitHubRepo[]).filter((r) => !('fork' in r && (r as unknown as { fork: boolean }).fork));
  } catch {
    return [];
  }
}

function getProjectDetails(): ProjectDetail[] {
  return projectDetails as ProjectDetail[];
}

async function RepoList() {
  const [repos, details] = await Promise.all([getRepos(), getProjectDetails()]);

  if (repos.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          padding: '60px 0',
          color: '#64748b',
        }}
      >
        <AlertCircle size={32} style={{ color: '#334155' }} />
        <p style={{ fontSize: '0.9rem' }}>
          Could not load repositories. Check your GitHub username or try again later.
        </p>
      </div>
    );
  }

  return <ProjectGallery repos={repos} details={details} />;
}

function LoadingState() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        padding: '60px 0',
        color: '#64748b',
      }}
    >
      <Loader2 size={20} style={{ color: '#10b981', animation: 'spin 1s linear infinite' }} />
      <span style={{ fontSize: '0.9rem' }}>Loading repositories…</span>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '80px 24px 100px',
      }}
    >
      {/* Section Header */}
      <div style={{ marginBottom: '56px' }}>
        <span className="section-label" style={{ marginBottom: '16px', display: 'inline-flex' }}>
          Project Engine
        </span>
        <h2
          id="projects-heading"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#f8fafc',
            marginTop: '16px',
            marginBottom: '16px',
          }}
        >
          Systems I&apos;ve shipped.
        </h2>
        <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: '480px', lineHeight: 1.65 }}>
          Every project has a problem, a logic, and an AI layer. Click to expand any card.
        </p>
      </div>

      {/* Repo List with Suspense */}
      <Suspense fallback={<LoadingState />}>
        <RepoList />
      </Suspense>
    </section>
  );
}
