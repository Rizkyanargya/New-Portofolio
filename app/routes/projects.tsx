import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { projects, type ProjectCategory } from "../data/projects";
import { profile } from "../data/profile";
import { SectionLabel } from "../components/common/SectionLabel";
import { ProjectCard } from "../components/cards/ProjectCard";

export function meta() {
  return [
    { title: `Projects — ${profile.name}` },
    { name: "description", content: "Explore selected fullstack, frontend, and backend projects." },
  ];
}

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "Fullstack Development",
  "Frontend Development",
  "Backend Development",
  "Mobile Application",
  "Other Projects",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchCategory =
        activeCategory === "All" || project.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-24 md:pt-20">
      <div className="space-y-4 mb-12">
        <SectionLabel index="03" label="Project Gallery" />
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink">
          All Projects
        </h1>
        <p className="text-muted text-lg max-w-2xl">
          Kumpulan proyek yang telah selesai, sedang dikembangkan, maupun yang sedang direncanakan.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-6 mb-12 pb-8 border-b border-ink/15">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or tech stack..."
            className="w-full pl-11 pr-4 py-3 border-2 border-ink bg-paper font-mono text-sm focus:outline-none focus:bg-white transition-colors"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider border-2 border-ink transition-colors cursor-pointer ${
                  isActive
                    ? "bg-lime text-ink"
                    : "bg-transparent text-ink hover:bg-ink hover:text-paper"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="border-2 border-dashed border-ink/30 p-12 text-center space-y-2">
          <p className="font-display text-xl font-bold text-ink">No projects found</p>
          <p className="text-muted text-sm">
            Coba ubah kata kunci pencarian atau pilih kategori lain.
          </p>
        </div>
      )}
    </section>
  );
}