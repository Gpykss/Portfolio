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

  if (details.length === 0) {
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
          Could not load projects. Check your configuration or try again later.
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
      <Loader2 size={20} style={{ color: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }} />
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
        padding: 'var(--spacing-lg) 24px',
      }}
    >
      <div className="container" style={{ padding: 0 }}>
        {/* Section Header */}
        <h2
          id="projects-heading"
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
          03. Selected Works
        </h2>

        {/* Repo List with Suspense */}
        <Suspense fallback={<LoadingState />}>
          <RepoList />
        </Suspense>
      </div>
    </section>
  );
}
