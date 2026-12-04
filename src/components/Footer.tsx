import { Layers, Pencil } from 'lucide-react'
import { useState } from 'react'

const STORAGE_KEY = 'sdlc-identity'
const YEAR = new Date().getFullYear()

interface Identity {
  name: string
  className: string
}

const defaultIdentity: Identity = { name: '', className: 'XII RPL' }

/** Baca identitas siswa dari localStorage */
function loadIdentity(): Identity {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...defaultIdentity, ...(JSON.parse(raw) as Identity) }
  } catch {
    /* abaikan data rusak */
  }
  return defaultIdentity
}

/**
 * Footer dengan kolom identitas siswa/kelas yang bisa diedit
 * dan tersimpan di localStorage.
 */
export default function Footer() {
  // Lazy init: baca localStorage saat komponen pertama dirender
  const [identity, setIdentity] = useState<Identity>(loadIdentity)

  const update = (field: keyof Identity, value: string) => {
    const next = { ...identity, [field]: value }
    setIdentity(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 placeholder:font-normal placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500'

  return (
    <footer className="no-print border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2">
        {/* Info tugas */}
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-extrabold text-slate-900 dark:text-white">Jobsheet SDLC</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Pengenalan Software Development Life Cycle — Mata Pelajaran Pemrograman Berorientasi Objek / Rekayasa
            Perangkat Lunak. Studi kasus: Aplikasi Peminjaman Barang Laboratorium SMK PGRI 2 Ponorogo.
          </p>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">
            Alokasi waktu: 4 JP (180 menit) · Kelas XII RPL
          </p>
        </div>

        {/* Identitas siswa (bisa diedit) */}
        <div>
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Pencil className="h-4 w-4" aria-hidden="true" /> Identitas Siswa (bisa diedit)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Nama Siswa
              </span>
              <input
                type="text"
                value={identity.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="Tulis nama kamu…"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">Kelas</span>
              <input
                type="text"
                value={identity.className}
                onChange={(e) => update('className', e.target.value)}
                placeholder="Contoh: XII RPL"
                className={inputClass}
              />
            </label>
          </div>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">
            Tersimpan otomatis di browser (localStorage).
          </p>
        </div>
      </div>

      <div className="border-t border-slate-100 py-5 text-center text-sm text-slate-500 dark:border-slate-900 dark:text-slate-500">
        © {YEAR} Jobsheet Praktikum SDLC · {identity.name || 'Nama siswa'} —{' '}
        {identity.className || 'Kelas'}
      </div>
    </footer>
  )
}
