import { Link } from "react-router";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Badge } from "../common/Badge";
import type { Project, ProjectStatus } from "../../data/projects";

const statusVariant: Record<ProjectStatus, "lime" | "orange" | "default"> = {
  Completed: "lime",
  "In Progress": "orange",
  Planned: "default",
};

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between border-2 border-ink bg-paper p-6 md:p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#111111] ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="space-y-5">
        {/* Top Meta */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            {project.category}
          </span>
          <Badge variant={statusVariant[project.status]}>{project.status}</Badge>
        </div>

        {/* Title & Description */}
        <div className="space-y-3">
          <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-ink group-hover:text-purple-text transition-colors">
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="text-muted leading-relaxed text-sm md:text-base">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2 py-1 border border-ink/20 bg-white/60 text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-8 pt-5 border-t border-ink/15 flex items-center justify-between gap-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-purple-text transition-colors"
        >
          View Details
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors"
          aria-label={`${project.title} GitHub repository`}
        >
          <Code2 className="w-4 h-4" />
          Code
        </a>
      </div>
    </article>
  );
}