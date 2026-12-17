"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const HERO_IMG =
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-600/30 blur-[130px]" />
      <div className="pointer-events-none absolute top-20 -right-32 h-[460px] w-[460px] rounded-full bg-purple-600/30 blur-[130px]" />

      <motion.div
        animate={{ opacity: [0.35, 0.8, 0.35], scale: [1, 1.15, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[100px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 pb-28 sm:px-10 sm:pb-36 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-5"
        >
          <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
            Trygg Nett AS
          </p>

          <h1 className="text-foreground text-[2.5rem] leading-[1.05] font-medium tracking-tight text-balance sm:text-[3.5rem]">
            <span className="block whitespace-nowrap">IT & AI-løsninger</span>
          </h1>

          <p className="text-foreground/70 max-w-[38ch] text-[20px] leading-[1.5] tracking-tight">
            Praktiske og tilpassede tekniske løsninger, nettverksdrift,
            kameraovervåking og avansert AI for små og mellomstore bedrifter i
            Oslo, Akershus og hele Norge.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <a
              href="https://cwxjhlwchczanydrtegffj.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.55)] transition-all hover:scale-105 hover:from-blue-500 hover:to-purple-500"
            >
              Åpne Live AI-Demo ↗
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10"
            >
              Kontakt oss
            </a>
          </div>

          <div className="mt-8 flex justify-stretch md:justify-end">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-square w-full max-w-md overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-900"
            >
              <motion.div
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-blue-600/30 via-transparent to-purple-600/30"
              />
              <img
                src={HERO_IMG}
                alt="Trygg Nett AI"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
