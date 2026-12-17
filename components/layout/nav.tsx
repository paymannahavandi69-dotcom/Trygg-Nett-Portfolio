"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10"
      >
        <Link href="/" className="flex items-center gap-2 text-white">
          <span className="text-xl">🛡️</span>
          <span className="font-semibold tracking-tight">Trygg Nett</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm text-slate-300 hover:text-white">
            Hjem
          </Link>
          <Link
            href="#projects"
            className="text-sm text-slate-300 hover:text-white"
          >
            Tjenester
          </Link>
          <Link
            href="#contact"
            className="text-sm text-slate-300 hover:text-white"
          >
            Kontakt
          </Link>
        </nav>

        <a
          href="https://cwxjhlwchczanydrtegffj.streamlit.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.45)] transition-all hover:scale-105"
        >
          AI-Demo ↗
        </a>
      </motion.div>
    </header>
  );
}
