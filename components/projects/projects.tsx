"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Project = {
  title: string;
  desc: string;
  tags: string[];
  icon: string;
  glow: string;
};

const projects: Project[] = [
  {
    title: "AI-Assistent (RAG)",
    desc: "Intelligent kundestøtte og intern kunnskapsbase basert på Trygg Nett sine tjenester, med presise og kontekstbaserte svar.",
    tags: ["LangChain", "ChromaDB", "Groq"],
    icon: "🤖",
    glow: "from-blue-500/30 to-cyan-500/20",
  },
  {
    title: "Daglig Konkurrentanalyse (CrewAI)",
    desc: "Autonom fleragent-analyse som undersøker konkurrenter i det norske IT-markedet og lager strategiske rapporter på norsk.",
    tags: ["CrewAI", "Agents", "Web Search"],
    icon: "📊",
    glow: "from-purple-500/30 to-fuchsia-500/20",
  },
  {
    title: "Dokumentanalyse (OCR) & Taleassistent",
    desc: "Utvinning av tekst fra fakturaer og bilder, samt tale-til-tekst og tekst-til-tale med høy kvalitet.",
    tags: ["Whisper", "OCR", "Edge-TTS"],
    icon: "📄",
    glow: "from-emerald-500/30 to-teal-500/20",
  },
  {
    title: "IT-drift, Nettverk & Kameraovervåking",
    desc: "Stabile nettverk, serverdrift, møteromssystemer og sikker kameraovervåking for bedrifter i Oslo, Akershus og hele Norge.",
    tags: ["Nettverk", "CCTV", "Sikkerhet"],
    icon: "🛡️",
    glow: "from-amber-500/30 to-orange-500/20",
  },
];

export function Projects({
  withHeadline = true,
  viewMoreVisible = false,
}: {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
}): ReactNode {
  return (
    <section id="projects" className="relative mx-auto w-full max-w-7xl px-6 sm:px-10">
      {withHeadline && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
            Trygg Nett AS
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tjenester & AI-løsninger
          </h2>
        </motion.div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur"
          >
            <motion.div
              animate={{ opacity: [0.35, 0.85, 0.35], scale: [1, 1.2, 1] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
              className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${p.glow} blur-3xl`}
            />

            <div className="relative z-10">
              <div className="mb-4 text-3xl">{p.icon}</div>
              <h3 className="mb-2 text-xl font-semibold text-white">
                {p.title}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-300">
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {viewMoreVisible && (
        <div className="mt-10 flex justify-center">
          <a
            href="https://cwxjhlwchczanydrtegffj.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.45)] transition-all hover:scale-105"
          >
            Åpne Live AI-Demo ↗
          </a>
        </div>
      )}
    </section>
  );
}
