import { AlertTriangle, BookOpen, FlaskConical, GraduationCap, Users } from 'lucide-react'
import { caseFeatures } from '../data/sdlc'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

/** Section studi kasus: penjelasan kasus, grid 6 fitur, dan catatan tambahan fitur */
export default function CaseStudy() {
  return (
    <section id="studi-kasus" aria-labelledby="judul-studi-kasus" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        id="judul-studi-kasus"
        eyebrow="Tugas A"
        title="Studi Kasus Aplikasi Peminjaman Lab"
        description="Sebelum mempelajari tahapan SDLC, pahami dulu konteks nyata yang akan digunakan sebagai bahan latihan."
      />

      {/* Kartu penjelasan kasus */}
      <Reveal className="grid gap-6 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              <FlaskConical className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Kasus: Laboratorium Sekolah</h3>
          </div>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
            <strong className="text-slate-800 dark:text-slate-200">SMK PGRI 2 Ponorogo</strong> ingin membuat
            aplikasi <strong className="text-slate-800 dark:text-slate-200">Peminjaman Barang Laboratorium</strong>{' '}
            agar proses peminjaman dan pengembalian alat praktikum tercatat rapi, mudah dipantau, dan mudah
            dilaporkan — menggantikan pencatatan manual yang selama ini dilakukan.
          </p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <dt className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                <Users className="h-4 w-4" aria-hidden="true" /> Pengguna
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                Admin laboratorium & siswa
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <dt className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Total fitur
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">6 fitur utama</dd>
            </div>
          </dl>
        </article>

        {/* Callout catatan kepala lab */}
        <aside
          role="note"
          aria-label="Catatan kepala laboratorium"
          className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm dark:border-amber-500/30 dark:bg-amber-500/10"
        >
          <div className="flex items-center gap-3 text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-6 w-6 flex-shrink-0" aria-hidden="true" />
            <h3 className="font-bold">Catatan Kepala Lab</h3>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-amber-800 dark:text-amber-200">
            “Fitur kemungkinan besar <strong>bertambah setiap semester</strong>.”<br />
            <span className="mt-2 block text-amber-700/90 dark:text-amber-200/90">
              Artinya sistem harus dirancang fleksibel — hal ini menjadi alasan utama pemilihan model pengembangan
              pada bagian akhir jobsheet.
            </span>
          </p>
        </aside>
      </Reveal>

      {/* Grid 6 kartu fitur */}
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {caseFeatures.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.06}>
            <li className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 transition group-hover:scale-105">
                <feature.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </li>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8 flex items-start gap-3 rounded-2xl bg-indigo-50 p-5 dark:bg-indigo-500/10">
        <GraduationCap className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <strong className="font-semibold">Tugas B:</strong> identifikasi tahapan SDLC pada kasus di atas dengan
          mengisi kolom <strong>“Tahapan SDLC”</strong> dan <strong>“Apa yang dilakukan?”</strong> untuk 7 tahap —
          jawabannya ada di section berikutnya.
        </p>
      </Reveal>
    </section>
  )
}
