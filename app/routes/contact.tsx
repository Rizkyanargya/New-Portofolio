import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { profile } from "../data/profile";
import { SectionLabel } from "../components/common/SectionLabel";
import { Button } from "../components/common/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  subject: z.string().min(3, "Subjek minimal 3 karakter"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function meta() {
  return [
    { title: `Contact — ${profile.name}` },
    { name: "description", content: "Get in touch for collaborations, freelance, or full-time roles." },
  ];
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(
      data.subject
    )}&body=${encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    )}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    reset();
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-24 md:pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
        {/* Left Info */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <SectionLabel index="04" label="Contact" />
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-ink">
              Let&apos;s build something{" "}
              <span className="inline-block bg-lime px-2 border-2 border-ink">
                together.
              </span>
            </h1>
          </div>

          <p className="text-muted text-lg leading-relaxed">
            Terbuka untuk diskusi proyek freelance, kolaborasi, maupun peluang kerja full-time. Kirim pesan melalui form atau hubungi langsung lewat tautan di bawah.
          </p>

          <div className="space-y-4 pt-2">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 p-4 border-2 border-ink bg-paper hover:bg-lime transition-colors font-mono text-sm font-bold"
            >
              <Mail className="w-5 h-5" />
              {profile.email}
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border-2 border-ink font-mono text-xs font-bold uppercase hover:bg-ink hover:text-paper transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border-2 border-ink font-mono text-xs font-bold uppercase hover:bg-ink hover:text-paper transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 border-2 border-ink font-mono text-xs font-bold uppercase hover:bg-ink hover:text-paper transition-colors"
              >
                Instagram
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="border-2 border-ink bg-paper p-8 md:p-10 shadow-[8px_8px_0px_#111111] space-y-6"
            noValidate
          >
            {submitted && (
              <div className="flex items-center gap-3 p-4 border-2 border-ink bg-lime text-ink font-mono text-xs font-bold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  Aplikasi email kamu terbuka dengan draf pesan. Terima kasih sudah menghubungi!
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="font-mono text-xs font-bold uppercase tracking-wider">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border-2 border-ink bg-white font-sans text-sm focus:outline-none"
                />
                {errors.name && (
                  <p className="font-mono text-xs text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="font-mono text-xs font-bold uppercase tracking-wider">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border-2 border-ink bg-white font-sans text-sm focus:outline-none"
                />
                {errors.email && (
                  <p className="font-mono text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="font-mono text-xs font-bold uppercase tracking-wider">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                {...register("subject")}
                placeholder="Project inquiry / Collaboration"
                className="w-full px-4 py-3 border-2 border-ink bg-white font-sans text-sm focus:outline-none"
              />
              {errors.subject && (
                <p className="font-mono text-xs text-red-600">{errors.subject.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="font-mono text-xs font-bold uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                {...register("message")}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 border-2 border-ink bg-white font-sans text-sm focus:outline-none resize-none"
              />
              {errors.message && (
                <p className="font-mono text-xs text-red-600">{errors.message.message}</p>
              )}
            </div>

            <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">
              <Send className="w-4 h-4" />
              {isSubmitting ? "Opening Email..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}