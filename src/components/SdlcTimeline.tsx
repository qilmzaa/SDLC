import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { sdlcStages } from '../data/sdlc'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

/**
 * Timeline SDLC interaktif:
 * stepper horizontal (desktop) / vertikal (mobile) + panel detail
 * dengan progress indicator.
 */
export default function SdlcTimeline() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(true)
  const reduce = useReducedMotion()

  const stage = sdlcStages[active]
  const total = sdlcStages.length
  const progress = ((active + 1) / total) * 100

  const selectStage = (i: number) => {
    setActive(i)
    setOpen(true)
  }

  return (
    <section
      id="tahapan"
      aria-labelledby="judul-tahapan"
      className="border-y border-slate-200 bg-slate-50/70 py-20 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="judul-tahapan"
          eyebrow="Tugas B"
          title="Tahapan SDLC"
          description="Klik setiap tahap untuk melihat apa yang dilakukan pada aplikasi peminjaman barang laboratorium."
        />

        {/* Progress indicator */}
        <Reveal className="mb-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-4 text-sm">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                Tahap <span className="text-indigo-600 dark:text-cyan-400">{active + 1}</span> dari {total} —{' '}
                <span className="font-bold text-slate-900 dark:text-white">{stage.name}</span>
              </p>
              <span className="font-bold text-indigo-600 dark:text-cyan-400">{Math.round(progress)}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres tahap SDLC"
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500"
                animate={{ width: `${progress}%` }}
                transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>
        </Reveal>

        {/* ===== Stepper horizontal (desktop) ===== */}
        <Reveal className="relative hidden md:block">
          {/* Garis penghubung */}
          <span
            aria-hidden="true"
            className="absolute top-6 left-[14.3%] h-0.5 w-[78.6%] bg-slate-300 dark:bg-slate-600"
          />
          <motion.span
            aria-hidden="true"
            className="absolute top-6 left-[14.3%] h-0.5 bg-gradient-to-r from-indigo-600 to-cyan-500"
            animate={{ width: `${(active / (total - 1)) * 78.6}%` }}
            transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
          />

          <ol className="relative grid grid-cols-7 gap-2">
            {sdlcStages.map((s, i) => {
              const isActive = i === active
              const isDone = i < active
              return (
                <li key={s.id} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => selectStage(i)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Tahap ${i + 1}: ${s.name}`}
                    className="group flex flex-col items-center gap-3 rounded-2xl px-2 pt-1 pb-3 text-center transition"
                  >
                    <span
                      className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'scale-110 border-transparent bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/40'
                          : isDone
                            ? 'border-transparent bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300'
                            : 'border-slate-300 bg-white text-slate-500 group-hover:border-indigo-400 group-hover:text-indigo-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400'
                      }`}
                    >
                      {isDone && !isActive ? (
                        <Check className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <s.icon className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <span
                      className={`text-xs font-bold leading-tight ${
                        isActive
                          ? 'text-indigo-700 dark:text-cyan-300'
                          : 'text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white'
                      }`}
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-wider opacity-70">
                        {i + 1}
                      </span>
                      {s.name}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </Reveal>

        {/* ===== Stepper vertikal (mobile) ===== */}
        <Reveal className="relative md:hidden">
          <span
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-5 w-0.5 bg-slate-300 dark:bg-slate-600"
          />
          <ol className="relative space-y-1">
            {sdlcStages.map((s, i) => {
              const isActive = i === active
              const isDone = i < active
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => selectStage(i)}
                    aria-current={isActive ? 'step' : undefined}
                    className="flex w-full items-center gap-4 rounded-xl px-1 py-2 text-left transition"
                  >
                    <span
                      className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 transition ${
                        isActive
                          ? 'border-transparent bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/40'
                          : isDone
                            ? 'border-transparent bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300'
                            : 'border-slate-300 bg-white text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400'
                      }`}
                    >
                      {isDone && !isActive ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <s.icon className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Tahap {i + 1} · {s.duration}
                      </span>
                      <span
                        className={`block text-sm font-bold ${
                          isActive ? 'text-indigo-700 dark:text-cyan-300' : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {s.name}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 flex-shrink-0 text-slate-400 transition-transform ${
                        isActive && open ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              )
            })}
          </ol>
        </Reveal>

        {/* ===== Panel detail ===== */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="detail-tahap"
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 md:hidden"
          >
            {open ? 'Sembunyikan detail' : 'Tampilkan detail'}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait">
            {open && (
              <motion.article
                id="detail-tahap"
                key={stage.id}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                aria-labelledby={`detail-judul-${stage.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
                      <stage.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
                        Tahap {active + 1} dari {total}
                      </p>
                      <h3
                        id={`detail-judul-${stage.id}`}
                        className="text-2xl font-extrabold text-slate-900 dark:text-white"
                      >
                        {stage.name}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-bold text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300">
                    {stage.duration}
                  </span>
                </div>

                <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-400">{stage.description}</p>

                <div className="mt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Output / Deliverable
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {stage.outputs.map((o) => (
                      <li
                        key={o}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Navigasi antar tahap */}
                <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => selectStage(Math.max(0, active - 1))}
                    disabled={active === 0}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
                  >
                    ← Tahap sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => selectStage(Math.min(total - 1, active + 1))}
                    disabled={active === total - 1}
                    className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Tahap berikutnya →
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
