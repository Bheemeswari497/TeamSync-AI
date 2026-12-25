import React from 'react';

const coreFeatures = [
  {
    title: 'AI Teammate Matching',
    description:
      'Matches students with compatible teammates using technical skills, experience, interests, and availability powered by Google Gemini.',
  },
  {
    title: 'Project Discovery Hub',
    description:
      'Browse student-led projects, filter by tech stack or domain, and apply to join teams that fit your learning goals.',
  },
  {
    title: 'Skill & Availability Profiles',
    description:
      'Structured student profiles highlighting programming languages, frameworks, past projects, and weekly availability.',
  },
  {
    title: 'Team Workspace & Coordination',
    description:
      'Organize roles, track milestones, and keep every team member aligned from ideation to final demo.',
  },
  {
    title: 'Smart Role Recommendations',
    description:
      'Analyzes team skill gaps and suggests ideal roles or missing competencies before kickoff.',
  },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
            AI-Powered Student Collaboration Platform
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build Better Student Teams with{' '}
            <span className="text-indigo-400">TeamSync AI</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Discover impactful student projects and find the right teammates based on
            technical skills, experience, shared interests, and real-time availability.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#features"
              className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
            >
              Explore Features
            </a>
            <a
              href="#architecture"
              className="rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              View Architecture
            </a>
          </div>
        </div>
      </section>

      {/* Project Introduction Section */}
      <section id="overview" className="border-b border-slate-800/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Why TeamSync AI?
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Students often struggle to form balanced project teams. Hackathons,
                capstone courses, and open-source initiatives frequently stall when teams
                lack complementary skills or aligned schedules.
              </p>
              <p className="mt-4 leading-relaxed text-slate-300">
                TeamSync AI solves this by combining structured student profiles with
                Google Gemini AI to recommend compatible teammates and surface projects
                where each student can contribute meaningfully.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                Platform Highlights
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
                  <span>Skill-based &amp; availability-aware teammate recommendations</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
                  <span>Centralized project discovery for hackathons &amp; capstones</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
                  <span>Modern React + Vite frontend with Express &amp; PostgreSQL backend</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="border-b border-slate-800/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Core Platform Features
            </h2>
            <p className="mt-3 text-slate-400">
              Designed to take student teams from initial idea to successful delivery.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-indigo-500/40"
              >
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Modern Full-Stack Architecture
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
              React.js + Vite + Tailwind CSS frontend, Node.js + Express.js REST API,
              PostgreSQL / Supabase persistence, JWT authentication, and Google Gemini AI
              integration.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
