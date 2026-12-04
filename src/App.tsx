import CaseStudy from './components/CaseStudy'
import Footer from './components/Footer'
import Hero from './components/Hero'
import ModelComparison from './components/ModelComparison'
import Navbar from './components/Navbar'
import SdlcTable from './components/SdlcTable'
import SdlcTimeline from './components/SdlcTimeline'

/** Susunan seluruh section halaman satu halaman (single page) */
export default function App() {
  return (
    <div className="min-h-screen">
      {/* Lewati navigasi (aksesibilitas keyboard) */}
      <a
        href="#tahapan"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Lompat ke tahapan SDLC
      </a>

      <Navbar />
      <main>
        <Hero />
        <CaseStudy />
        <SdlcTimeline />
        <SdlcTable />
        <ModelComparison />
      </main>
      <Footer />
    </div>
  )
}
