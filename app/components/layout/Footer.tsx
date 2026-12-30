import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper border-t border-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 pb-12 border-b border-paper/15">
          <div className="space-y-4 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">
              Let&apos;s Collaborate
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              Have a project in mind? Let&apos;s build something meaningful.
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-lime text-ink px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider border-2 border-lime hover:bg-paper hover:border-paper transition-colors"
          >
            Start a Conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-xs text-muted-dark">
          <p>
            © {year} {profile.name}. Built with React Router &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-lime transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-lime transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-lime transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}