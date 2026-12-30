import { ArrowRight } from "lucide-react";
import { profile } from "../data/profile";
import { skillCategories, currentlyLearning } from "../data/skills";
import { SectionLabel } from "../components/common/SectionLabel";
import { Button } from "../components/common/Button";

export function meta() {
  return [
    { title: `About — ${profile.name}` },
    { name: "description", content: `Learn more about ${profile.name}, ${profile.role}.` },
  ];
}

const journey = [
  {
    period: "2024 — Present",
    title: "Building Fullstack Web Applications",
    description:
      "Fokus mengembangkan proyek pribadi dengan React, Node.js, Express, dan MySQL sambil memperdalam arsitektur kode dan UI/UX.",
  },
  {
    period: "2023",
    title: "Frontend & Interactive UI",
    description:
      "Mempelajari dasar-dasar HTML, CSS, JavaScript ES6+, Tailwind CSS, dan cara membangun antarmuka yang responsif.",
  },
  {
    period: "Earlier",
    title: "Started Learning Programming",
    description:
      "Memulai perjalanan dengan logika pemrograman, algoritma dasar, dan eksplorasi pembuatan website statis.",
  },
];

export default function About() {
  return (
    <div>
      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-20 md:pt-20 md:pb-28">
        <SectionLabel index="01" label="About Me" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight text-ink">
              Hi, I&apos;m {profile.name} — a{" "}
              <span className="inline-block bg-lime px-2 border-2 border-ink">
                {profile.role}
              </span>
            </h1>
            <p className="text-muted text-lg leading-relaxed">
              {profile.description}
            </p>
            <p className="text-muted leading-relaxed">
              Ganti paragraf ini dengan cerita singkat tentang latar belakang pendidikan, fokus pengembangan, dan hal yang membuatmu tertarik di dunia web development.
            </p>
            <div className="pt-2">
              <Button to="/contact" variant="primary">
                Let&apos;s Work Together
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Avatar Placeholder */}
          <div className="lg:col-span-5">
            <div className="border-2 border-ink bg-ink text-paper aspect-[4/5] flex flex-col justify-between p-8 shadow-[10px_10px_0px_#C6FF00]">
              <div className="font-mono text-xs text-lime uppercase tracking-widest">
                Profile / Placeholder
              </div>
              <div className="space-y-2">
                <div className="w-20 h-20 rounded-full border-2 border-lime bg-purple/30 mb-4" />
                <p className="font-display text-2xl font-bold">{profile.name}</p>
                <p className="font-mono text-xs text-muted-dark">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Journey */}
      <section className="bg-ink text-paper py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionLabel index="02" label="My Journey" dark />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {journey.map((item) => (
              <div
                key={item.period}
                className="border border-paper/20 p-6 space-y-3 hover:border-lime transition-colors"
              >
                <span className="font-mono text-xs font-bold text-lime uppercase tracking-widest">
                  {item.period}
                </span>
                <h2 className="font-display text-xl font-bold">{item.title}</h2>
                <p className="text-muted-dark text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <SectionLabel index="03" label="Skills & Tools" />
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-12">
          Technologies I Work With
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="border-2 border-ink bg-paper p-6 space-y-4 shadow-[5px_5px_0px_#111111]"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink bg-lime inline-block px-2 py-1 border border-ink">
                {cat.title}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="font-mono text-sm text-ink flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-ink" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Philosophy & Currently Learning */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          <div className="border-2 border-ink p-8 space-y-4">
            <h3 className="font-display text-2xl font-bold">Development Philosophy</h3>
            <p className="text-muted leading-relaxed">
              Saya percaya kode yang baik adalah kode yang mudah dibaca, terstruktur rapi, dan memecahkan masalah nyata pengguna. Saya terbiasa belajar teknologi baru dengan langsung membangun proyek kecil yang fungsional.
            </p>
          </div>
          <div className="border-2 border-ink bg-lime p-8 space-y-4">
            <h3 className="font-display text-2xl font-bold text-ink">Currently Learning</h3>
            <div className="flex flex-wrap gap-2">
              {currentlyLearning.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs font-bold px-3 py-1.5 border-2 border-ink bg-paper text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}