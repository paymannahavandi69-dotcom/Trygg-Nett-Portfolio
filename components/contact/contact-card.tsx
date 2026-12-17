"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function ContactCard(): ReactNode {
  return (
    <section
      id="contact"
      className="relative mx-auto my-12 w-full max-w-3xl px-6 sm:my-20 sm:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-4xl border border-white/10 bg-slate-900/80 p-8 backdrop-blur"
      >
        <motion.div
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/30 to-purple-600/30 blur-3xl"
        />

        <div className="relative z-10 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-5">
            <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight text-white">
              La oss ta kontakt
            </h2>

            <p className="max-w-[30ch] text-[15px] leading-[1.6] tracking-tight text-slate-300">
              Vi hjelper bedrifter i Oslo, Akershus og hele Norge med IT-drift,
              sikkerhet og AI-automatisering. Ta gjerne kontakt!
            </p>

            <div className="flex flex-col gap-2 text-[14px] text-slate-200">
              <p>📍 Doktor Wendts gate 8, 1461 Lørenskog</p>
              <p>📞 +47 466 66 994</p>
              <p>✉️ post@tryggnett.no</p>
            </div>

            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href="https://cwxjhlwchczanydrtegffj.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all hover:scale-105"
              >
                Åpne Live AI-Demo ↗
              </a>

              <a
                href="mailto:post@tryggnett.no"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Send e-post
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-white/10 bg-slate-950/50 p-6 text-center">
            <div className="text-4xl">🛡️</div>
            <p className="text-[13px] tracking-tight text-slate-300">
              © 2026 Trygg Nett AS. Built with Next.js
            </p>
            <p className="text-[12px] tracking-tight text-slate-400">
              Utviklet av Payman Nahavandi
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
