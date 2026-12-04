import Reveal from './Reveal'

interface SectionHeadingProps {
  /** id unik untuk aria-labelledby */
  id: string
  eyebrow: string
  title: string
  description?: string
}

/** Judul section standar: label kecil + judul + deskripsi singkat */
export default function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {description}
        </p>
      )}
    </Reveal>
  )
}
