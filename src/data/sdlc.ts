import {
  ArrowLeftRight,
  CalendarRange,
  Code,
  LogIn,
  Package,
  Palette,
  Printer,
  Rocket,
  Search,
  TestTube,
  Undo2,
  Users,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** Detail satu tahapan SDLC untuk studi kasus aplikasi peminjaman lab */
export interface SdlcStage {
  id: string
  /** Nama tahap (label pada tabel & stepper) */
  name: string
  /** Ikon lucide-react */
  icon: LucideIcon
  /** Estimasi durasi tahap */
  duration: string
  /** Penjelasan 2-3 kalimat: apa yang dilakukan pada aplikasi peminjaman lab */
  description: string
  /** Output / deliverable tahap */
  outputs: string[]
}

/** 7 tahapan SDLC — isi jawaban Tugas B */
export const sdlcStages: SdlcStage[] = [
  {
    id: 'planning',
    name: 'Planning',
    icon: CalendarRange,
    duration: '± 1 JP',
    description:
      'Menentukan tujuan, ruang lingkup, jadwal, anggota tim, dan kebutuhan sumber daya untuk aplikasi peminjaman barang laboratorium. Tim memilih model pengembangan Agile/Iteratif karena kepala laboratorium menyebut fitur kemungkinan besar bertambah setiap semester. Hasilnya adalah rencana proyek yang menjadi panduan seluruh tahap berikutnya.',
    outputs: ['Dokumen rencana proyek', 'Daftar risiko & jadwal', 'Ruang lingkup awal (scope)'],
  },
  {
    id: 'analysis',
    name: 'Analysis',
    icon: Search,
    duration: '± 1 JP',
    description:
      'Mengumpulkan kebutuhan dari kepala laboratorium, admin, dan siswa lewat wawancara serta observasi proses peminjaman yang berjalan sekarang. Mendata kebutuhan fungsional (6 fitur utama) dan non-fungsional seperti keamanan login dan kecepatan akses. Hasilnya dituangkan dalam dokumen SRS yang disetujui pemangku kepentingan.',
    outputs: ['Dokumen SRS', 'Daftar kebutuhan fungsional & non-fungsional', 'Peta proses bisnis'],
  },
  {
    id: 'design',
    name: 'Design',
    icon: Palette,
    duration: '± 1 JP',
    description:
      'Merancang ERD dan struktur database (barang, siswa, peminjaman, pengembalian, admin), diagram use case, wireframe UI, serta arsitektur aplikasi. Desain dibuat modular agar penambahan fitur pada semester berikutnya tidak merusak modul yang sudah ada.',
    outputs: ['ERD & skema database', 'Diagram use case', 'Wireframe UI & arsitektur sistem'],
  },
  {
    id: 'development',
    name: 'Development',
    icon: Code,
    duration: '± 2 JP',
    description:
      'Menulis kode setiap fitur per iterasi: login admin, data barang, data siswa, peminjaman, pengembalian, dan cetak laporan. Version control Git dipakai untuk menyimpan riwayat perubahan dan menggabungkan kerja anggota tim lewat pull request.',
    outputs: ['Source code tiap fitur', 'Riwayat commit Git', 'Dokumentasi kode'],
  },
  {
    id: 'testing',
    name: 'Testing',
    icon: TestTube,
    duration: '± 1 JP',
    description:
      'Menguji fungsi login, CRUD data, alur peminjaman, pengembalian, dan cetak laporan menggunakan unit test serta pengujian integrasi. Dilanjutkan UAT bersama kepala laboratorium untuk memastikan aplikasi sesuai kebutuhan nyata. Bug yang ditemukan dicatat, diperbaiki, lalu diuji ulang.',
    outputs: ['Laporan uji (test report)', 'Daftar bug & perbaikan', 'Hasil UAT ditandatangani'],
  },
  {
    id: 'deployment',
    name: 'Deployment',
    icon: Rocket,
    duration: '± 1 JP',
    description:
      'Memasang aplikasi di server/hosting sekolah, melakukan migrasi data awal barang dan siswa, serta menyiapkan akun admin. Pelatihan singkat diberikan kepada admin agar bisa mengoperasikan aplikasi sejak hari pertama pemakaian.',
    outputs: ['Aplikasi live di server', 'Data awal termigrasi', 'Panduan & pelatihan admin'],
  },
  {
    id: 'maintenance',
    name: 'Maintenance',
    icon: Wrench,
    duration: 'Berkelanjutan',
    description:
      'Memantau sistem, memperbaiki bug yang muncul saat pemakaian nyata, dan menyesuaikan aplikasi dengan masukan pengguna. Pada semester berikutnya ditambahkan fitur baru sesuai permintaan kepala laboratorium tanpa mengganggu fitur yang sudah berjalan.',
    outputs: ['Laporan pemeliharaan', 'Rilis fitur baru per semester', 'Catatan perbaikan bug'],
  },
]

/** 6 fitur aplikasi peminjaman barang laboratorium */
export interface CaseFeature {
  title: string
  description: string
  icon: LucideIcon
}

export const caseFeatures: CaseFeature[] = [
  {
    title: 'Login Admin',
    description: 'Autentikasi khusus admin laboratorium agar data hanya bisa diakses pihak berwenang.',
    icon: LogIn,
  },
  {
    title: 'Data Barang',
    description: 'CRUD inventaris laboratorium: nama barang, jumlah, kondisi, dan lokasi penyimpanan.',
    icon: Package,
  },
  {
    title: 'Data Siswa',
    description: 'Kelola data siswa peminjam beserta kelas dan identitas pendukung lainnya.',
    icon: Users,
  },
  {
    title: 'Peminjaman Barang',
    description: 'Catat barang yang dipinjam, tanggal pinjam, pengembali, dan status peminjaman.',
    icon: ArrowLeftRight,
  },
  {
    title: 'Pengembalian Barang',
    description: 'Perbarui status kembali beserta pengecekan kondisi barang hasil pinjaman.',
    icon: Undo2,
  },
  {
    title: 'Cetak Laporan',
    description: 'Cetak ringkasan peminjaman dan pengembalian sebagai arsip laboratorium.',
    icon: Printer,
  },
]

/** Perbandingan model pengembangan */
export interface ModelComparison {
  name: string
  summary: string
  pros: string[]
  cons: string[]
}

export const models: ModelComparison[] = [
  {
    name: 'Waterfall',
    summary: 'Model berurutan: setiap tahap selesai sepenuhnya sebelum tahap berikutnya dimulai.',
    pros: ['Dokumentasi rapi & mudah dijelaskan', 'Jadwal dan biaya relatif pasti di awal'],
    cons: ['Perubahan kebutuhan mahal di akhir', 'Sulit mengakomodasi fitur bertambah'],
  },
  {
    name: 'Agile / Iteratif',
    summary: 'Pengembangan berulang (iterasi) dengan umpan balik berkelanjutan dari pengguna.',
    pros: [
      'Fleksibel menambah fitur tiap semester',
      'Umpan balik cepat dari kepala lab & admin',
      'Risiko gagal lebih kecil karena diuji berkala',
    ],
    cons: ['Perlu komunikasi tim yang intens', 'Dokumentasi bisa tertinggal jika disiplin rendah'],
  },
]
