import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProjectVisual } from "@/components/ProjectVisual";
import { RichText } from "@/components/RichText";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Ayush Agarwal`,
    description: project.lede,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <main className="site">
      <Navbar backHref="/#work" />

      <article className="doc">
        <p className="doc__meta">
          {project.no} / {project.year} · {project.category}
        </p>
        <h1>{project.title}</h1>
        <p className="doc__tag">{project.tagline}</p>
        <p className="doc__lede">{project.lede}</p>

        {project.award && (
          <p className="case__award" style={{ marginTop: "1.25rem" }}>
            <span aria-hidden="true">🏆</span> {project.award}
          </p>
        )}

        <div className="doc__visual">
          <ProjectVisual kind={project.visualKind} />
        </div>

        <div className="doc__body">
          <div>
            <h2>Highlights &amp; Implementation</h2>
            <ul className="doc__points">
              {project.highlights.map((item, i) => (
                <li key={i}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>

            <h2 style={{ marginTop: "2.5rem" }}>System Architecture</h2>
            <ul className="doc__points">
              {project.architecture.map((stage) => (
                <li key={stage.label}>
                  <strong>{stage.label}:</strong> {stage.detail}
                </li>
              ))}
            </ul>
          </div>

          <aside className="doc__side">
            <h2>Stack &amp; Links</h2>
            <div className="s-chips" style={{ marginTop: 0 }}>
              {project.stack.map((tech) => (
                <span key={tech} className="s-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="doc__links">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <Link href="/canvas">
                <span>Open interactive canvas</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>

        <nav className="doc__foot" aria-label="Project navigation">
          <Link className="doc__footlink" href={`/work/${prev.slug}`}>
            ← {prev.no} {prev.title}
          </Link>
          <Link className="doc__footlink" href="/work">
            All projects
          </Link>
          <Link className="doc__footlink" href={`/work/${next.slug}`}>
            {next.no} {next.title} →
          </Link>
        </nav>
      </article>
    </main>
  );
}
