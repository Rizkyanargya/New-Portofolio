import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";
import { Button } from "../components/common/Button";
import { SectionLabel } from "../components/common/SectionLabel";
import { ProjectCard } from "../components/cards/ProjectCard";

export function meta() {
  return [
    { title: `${profile.name} — ${profile.role}` },
    { name: "description", content: profile.description },
  ];
}

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {profile.greeting} {profile.name}
              </span>
              {profile.availability.status && (
                <span className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 border border-ink bg-lime text-ink font-bold">
                  <span className="w-2 h-2 rounded-full bg-ink animate-pulse" />
                  {profile.availability.label}
                </span>
              )}
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.02] text-ink">
              BUILDING{" "}
              <span className="inline-block bg-lime px-3 border-2 border-ink -rotate-1">
                DIGITAL
              </span>{" "}
              EXPERIENCES THAT MATTER.
            </h1>

            <p className="text-muted text-lg md:text-xl max-w-2xl leading-relaxed">
              {profile.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="/projects" variant="primary">
                View My Work
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 pt-4">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-ink transition-colors flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-ink transition-colors flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
              >
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-ink transition-colors flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
              >
                Instagram
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Decorative Geometric Block */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="relative w-72 h-80 border-2 border-ink bg-ink text-paper p-6 flex flex-col justify-between shadow-[10px_10px_0px_#C6FF00]">
              <div className="flex justify-between items-start font-mono text-xs text-muted-dark">
                <span>ROLE / 01</span>
                <span className="text-lime">● ACTIVE</span>
              </div>
              <div className="space-y-2">
                <div className="w-14 h-14 bg-purple border-2 border-paper mb-4" />
                <p className="font-display text-2xl font-bold leading-tight">
                  {profile.role}
                </p>
                <p className="font-mono text-xs text-muted-dark">
                  Based in {profile.location}
                </p>
              </div>
              <div className="flex justify-between items-center font-mono text-xs border-t border-paper/15 pt-4">
                <span>SCROLL DOWN</span>
                <ArrowDownRight className="w-4 h-4 text-lime" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHORT ABOUT & TECH STACK PREVIEW (Dark Section) */}
      <section className="bg-ink text-paper py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <SectionLabel index="01" label="About Me" dark />
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                Clean code meets <span className="text-lime">bold design.</span>
              </h2>
              <p className="text-muted-dark leading-relaxed">
                Saya fokus membangun aplikasi web modern yang tidak hanya berjalan cepat dan terstruktur di sisi teknis, tetapi juga nyaman digunakan dan punya karakter visual yang kuat.
              </p>
              <Button to="/about" variant="primary">
                More About Me
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="border border-paper/20 p-6 space-y-4 hover:border-lime transition-colors"
                >
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-lime">
                    {cat.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-xs px-2.5 py-1 border border-paper/20 text-paper"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel index="02" label="Selected Work" />
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-ink">
              Featured Projects
            </h2>
          </div>
          <Button to="/projects" variant="secondary">
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}