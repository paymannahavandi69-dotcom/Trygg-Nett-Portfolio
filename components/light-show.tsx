"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function LightShow(): ReactNode {
  return (
    <section className="relative mx-auto w-full max-w-7xl overflow-hidden px-6 py-16 sm:px-10">
      <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950">
        <motion.div
          animate={{ x: [-80, 80, -80], y: [-40, 40, -40], scale: [1, 1.3, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-[#FFB627]/40 blur-[90px]"
        />
        <motion.div
          animate={{ x: [60, -60, 60], y: [30, -30, 30], scale: [1.2, 0.9, 1.2] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-[#7B5CFA]/40 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0], scale: [1, 1.4, 1, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2BD8C8]/30 blur-[110px]"
        />

        <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60"
          >
            Resultat
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-gradient-to-r from-[#FFB627] via-[#7B5CFA] to-[#2BD8C8] bg-clip-text text-7xl font-bold tracking-tight text-transparent sm:text-9xl"
          >
            AI
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg font-medium text-white sm:text-xl"
          >
            Smarte løsninger for bedrifter
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-sm text-white/60"
          >
            Tilpasset dine behov
          </motion.p>
        </div>
      </div>
    </section>
  );
}
