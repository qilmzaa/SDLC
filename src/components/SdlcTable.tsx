import { Printer } from 'lucide-react'
import { sdlcStages } from '../data/sdlc'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

/**
 * Tabel jawaban Tugas B (2 kolom) + tombol cetak.
 * Desktop: tabel; mobile: kartu. Print stylesheet di src/index.css.
 */
export default function SdlcTable() {
  const handlePrint = () => window.print()

  return (
    <section id="tabel" aria-labelledby="judul-tabel" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          id="judul-tabel"
          eyebrow="Jawaban"
          title="Tabel Tahapan SDLC"
          description="Isi kolom “Apa yang dilakukan?” untuk ketujuh tahap pada aplikasi peminjaman barang laboratorium."
        />
        {/* Tombol cetak tidak ikut tercetak (class no-print) */}
        <button
          type="button"
          onClick={handlePrint}
          className="no-print mb-10 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Cetak / Unduh PDF
        </button>
      </div>

      {/* ===== Versi tabel (md ke atas) ===== */}
      <Reveal className="hidden overflow-hidden rounded-2xl border border-slate-200 shadow-sm md:block dark:border-slate-800">
        <table className="w-full border-collapse bg-white text-left dark:bg-slate-900">
          <caption className="sr-only">Tabel tahapan SDLC dan apa yang dilakukan pada studi kasus</caption>
          <thead>
            <tr className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
              <th scope="col" className="w-1/4 px-6 py-4 text-sm font-bold uppercase tracking-wider">
                Tahapan SDLC
              </th>
              <th scope="col" className="px-6 py-4 text-sm font-bold uppercase tracking-wider">
                Apa yang dilakukan?
              </th>
            </tr>
          </thead>
          <tbody>
            {sdlcStages.map((stage, i) => (
              <tr
                key={stage.id}
                className={`border-t border-slate-200 transition-colors hover:bg-indigo-50/60 dark:border-slate-800 dark:hover:bg-indigo-500/10 ${
                  i % 2 === 1 ? 'bg-slate-50/70 dark:bg-slate-800/40' : 'bg-white dark:bg-slate-900'
                }`}
              >
                <th scope="row" className="align-top px-6 py-5">
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                      <stage.icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold text-slate-900 dark:text-white">{stage.name}</span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {i + 1}. {stage.duration}
                      </span>
                    </span>
                  </span>
                </th>
                <td className="px-6 py-5 align-top text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {stage.description}
                  <span className="mt-3 block text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                    Output: {stage.outputs.join(', ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      {/* ===== Versi kartu (mobile) ===== */}
      <ul className="space-y-4 md:hidden">
        {sdlcStages.map((stage, i) => (
          <Reveal key={stage.id} delay={i * 0.04}>
            <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                  <stage.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                    {i + 1}. Tahapan SDLC
                  </p>
                  <h3 className="font-bold text-slate-900 dark:text-white">{stage.name}</h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="mb-1 block font-bold text-slate-800 dark:text-slate-200">Apa yang dilakukan?</span>
                {stage.description}
              </p>
              <p className="mt-3 text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                Output: {stage.outputs.join(', ')}
              </p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
