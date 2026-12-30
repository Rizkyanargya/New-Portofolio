import { useParams, Link } from "react-router";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "../data/projects";
import { Badge } from "../components/common/Badge";
import { Button } from "../components/common/Button";
import { ProjectCard } from "../components/cards/ProjectCard";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-28 text-center space-y-6">
        <h1 className="font-display text-4xl font-bold">Project Not Found</h1>
        <p className="text-muted">Proyek yang kamu cari tidak ditemukan.</p>
        <Button to="/projects" variant="primary">
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Button>
      </section>
    );
  }

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-24">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-ink mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      {/* Hero */}
      <header className="space-y-6 pb-12 border-b-2 border-ink">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={project.status === "Completed" ? "lime" : project.status === "In Progress" ? "orange" : "default"}>
            {project.status}
          </Badge>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            {project.category}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink">
          {project.title}
        </h1>

        <p className="text-muted text-lg md:text-xl max-w-3xl leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="dark">
            <Code2 className="w-4 h-4" />
            GitHub Repository
          </Button>
          {project.liveUrl && (
            <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="primary">
              Live Demo
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </header>

      {/* Tech Stack */}
      <div className="py-8 border-b border-ink/15 flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted mr-2">
          Tech Stack:
        </span>
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-xs px-3 py-1.5 border-2 border-ink bg-white text-ink font-bold"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Case Study Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14">
        <div className="lg:col-span-8 space-y-10">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold">Overview</h2>
            <p className="text-muted leading-relaxed">{project.overview}</p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold">Problem Statement</h2>
            <p className="text-muted leading-relaxed">{project.problem}</p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold">Architecture Overview</h2>
            <p className="text-muted leading-relaxed">{project.architecture}</p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-2 border-ink p-6 space-y-2 bg-paper">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-purple-text">
                Challenges
              </h3>
              <p className="text-sm text-muted leading-relaxed">{project.challenges}</p>
            </div>
            <div className="border-2 border-ink p-6 space-y-2 bg-lime">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                Solutions
              </h3>
              <p className="text-sm text-ink leading-relaxed">{project.solutions}</p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-8">
          <div className="border-2 border-ink bg-ink text-paper p-6 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-lime">
              Project Objectives
            </h2>
            <ul className="space-y-3 text-sm text-muted-dark">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex gap-2">
                  <span className="text-lime">→</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-ink p-6 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
              Main Features
            </h2>
            <ul className="space-y-2.5 text-sm text-muted">
              {project.features.map((feat) => (
                <li key={feat} className="flex gap-2">
                  <span className="font-bold text-ink">•</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="pt-14 border-t-2 border-ink">
          <h2 className="font-display text-3xl font-bold mb-8">Related Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}