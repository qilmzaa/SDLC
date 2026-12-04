import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Clock, GraduationCap, Sparkles } from 'lucide-react'

const badges = [
  { icon: GraduationCap, text: 'Kelas XII RPL' },
  { icon: Clock, text: '4 JP / 180 Menit' },
  { icon: Sparkles, text: 'Studi Kasus: Peminjaman Lab' },
]

/** Hero dengan gradien halus, badge info, dan CTA menuju tahapan SDLC */
export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="top"
      aria-labelledby="judul-hero"
      className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white pt-28 pb-20 sm:pt-36 sm:pb-28 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950"
    >
      {/* Dekorasi gradien */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-indigo-400/30 blur-3xl dark:bg-indigo-600/25" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl dark:bg-cyan-500/20" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/20" />
      </div>

      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400"
        >
          Jobsheet Praktikum · Pemrograman Berorientasi Objek / RPL
        </motion.p>

        <motion.h1
          id="judul-hero"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white"
        >
          Pengenalan{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
            SDLC
          </span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
        >
          Studi kasus: <strong className="font-semibold text-slate-800 dark:text-slate-200">SMK PGRI 2 Ponorogo</strong>{' '}
          ingin membuat aplikasi <em>Peminjaman Barang Laboratorium</em> — mengidentifikasi 7 tahapan siklus hidup
          pengembangan perangkat lunak dari perencanaan hingga pemeliharaan.
        </motion.p>

        {/* Badge info */}
        <motion.ul
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
            >
              <Icon className="h-4 w-4 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
              {text}
            </li>
          ))}
        </motion.ul>

        {/* CTA */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-10"
        >
          <a
            href="#tahapan"
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:shadow-indigo-500/40 focus-visible:outline-offset-4"
          >
            Lihat Tahapan
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
