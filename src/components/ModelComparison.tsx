import { AlertCircle, Check, X, Zap } from 'lucide-react'
import { models } from '../data/sdlc'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

/** Perbandingan Waterfall vs Agile + kesimpulan model yang direkomendasikan */
export default function ModelComparison() {
  const [waterfall, agile] = models

  return (
    <section
      id="model"
      aria-labelledby="judul-model"
      className="border-t border-slate-200 bg-slate-50/70 py-20 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="judul-model"
          eyebrow="Analisis"
          title="Rekomendasi Model Pengembangan"
          description="Perbandingan singkat dua model populer untuk kasus aplikasi peminjaman lab."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {[waterfall, agile].map((model, i) => {
            const recommended = i === 1
            return (
              <Reveal key={model.name} delay={i * 0.1}>
                <article
                  className={`relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm sm:p-7 dark:bg-slate-900 ${
                    recommended
                      ? 'border-indigo-300 ring-2 ring-indigo-500/30 dark:border-indigo-500/50'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {recommended && (
                    <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-md shadow-indigo-500/30">
                      <Zap className="h-3 w-3" aria-hidden="true" /> Direkomendasikan
                    </span>
                  )}
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{model.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{model.summary}</p>

                  <ul className="mt-5 space-y-2">
                    {model.pros.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                    {model.cons.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                        <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-rose-500" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Kesimpulan */}
        <Reveal className="mt-8">
          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-500/25 sm:p-8 dark:border-indigo-500/40">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-6 w-6 flex-shrink-0" aria-hidden="true" />
              <h3 className="text-lg font-bold sm:text-xl">Kesimpulan: Agile/Iteratif lebih cocok</h3>
            </div>
            <p className="mt-4 leading-relaxed text-indigo-50 sm:text-base">
              Kepala laboratorium menyebut fitur kemungkinan besar bertambah setiap semester. Model Waterfall
              mengharuskan seluruh tahap selesai berurutan sehingga perubahan kebutuhan menjadi mahal dan lambat.
              Dengan Agile, kebutuhan baru dapat dimasukkan pada iterasi berikutnya, umpan balik dikumpulkan lebih
              cepat dari admin dan kepala lab, serta aplikasi tetap stabil karena diuji secara berkala.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {['Fleksibel terhadap fitur baru', 'Umpan balik tiap iterasi', 'Risiko gagal lebih kecil'].map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur dark:bg-white/10"
                >
                  ✓ {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
