import React from 'react';
import { CONFIG } from '../config/curriculumConfig';
import { X } from 'lucide-react';

interface TeacherModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadHtml: () => void;
}

export const TeacherModal: React.FC<TeacherModalProps> = ({
  open,
  onClose,
  onDownloadHtml,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#e5ece5] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#1b5e3a]">Dokumentasi Pedagogis & Panduan Guru</p>
            <h2 id="teacher-modal-title" className="text-xl font-bold text-[#16241c]">
              Peta Konsep, Model Ilmiah & Panduan Penggunaan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan guru"
            className="rounded-lg border border-[#dce4dc] p-2 text-[#4b5e52] hover:bg-[#f5f7f3]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <section className="space-y-2 text-xs text-[#16241c] leading-relaxed">
          <h3 className="text-sm font-bold text-[#1b5e3a]">1. Peta Konsep & Pelurusan Miskonsepsi Kelas 7</h3>
          <p>
            Topik <strong>Pemuaian</strong> (Fase D) menghubungkan konsep kalor dan gerak partikel: ketika suhu naik,
            energi gerak partikel meningkat sehingga jarak rata-rata antarpartikel melebar (memuai), dan sebaliknya menyusut saat dingin.
            Pemuaian zat padat mencakup muai panjang (ΔL = L₀ · α · ΔT), muai luas (β = 2α), dan muai volume (γ = 3α); zat cair dan gas hanya mengalami muai volume.
          </p>
          <p className="rounded-lg bg-[#fef6e7] border border-[#f0d199] p-3 text-[#6d3706]">
            <strong>Miskonsepsi yang diluruskan:</strong> (a) partikel tidak membesar ukurannya saat dipanaskan, melainkan hanya bergetar lebih cepat dan berjarak lebih renggang;
            (b) massa benda tetap saat memuai; (c) semua wujud zat (padat, cair, gas) dapat memuai, bukan logam saja.
          </p>
        </section>

        <section className="space-y-2 text-xs text-[#16241c] leading-relaxed">
          <h3 className="text-sm font-bold text-[#1b5e3a]">2. Model Matematis & Parameter Lab Maya</h3>
          <p>
            Simulasi Dilatometer menggunakan model fisika klasik: <code className="font-mono-tabular bg-[#f5f7f3] px-1.5 py-0.5 rounded">ΔL = L₀ × α × (T - T₀)</code> dengan{' '}
            <code className="font-mono-tabular">T₀ = 25 °C</code>, rentang panjang awal <code className="font-mono-tabular">0,5–5,0 m</code>, suhu akhir <code className="font-mono-tabular">10–225 °C</code>,
            dan nilai α nyata dari buku teks IPA SMP (Aluminium 2,4×10⁻⁵, Kuningan 1,9×10⁻⁵, Tembaga 1,7×10⁻⁵, Baja 1,2×10⁻⁵, Kaca 0,9×10⁻⁵ /°C).
          </p>
        </section>

        <section className="space-y-2 text-xs text-[#16241c] leading-relaxed">
          <h3 className="text-sm font-bold text-[#1b5e3a]">3. Panduan Singkat Guru (Edit, Jalankan, Bagikan)</h3>
          <ul className="list-disc pl-5 space-y-1 text-[#3b5244]">
            <li>
              <strong>Mengganti konten & parameter:</strong> Pada kode sumber proyek, seluruh teks sekolah ({CONFIG.school.name}), tujuan,
              konstanta bahan, soal hitungan, dan soal evaluasi dikumpulkan di satu objek <code>CONFIG</code> pada <code>src/config/curriculumConfig.ts</code>.
            </li>
            <li>
              <strong>Membagikan ke HP siswa (WhatsApp / Google Classroom):</strong> Klik tombol di bawah untuk mengunduh versi{' '}
              <strong>1 File HTML Mandiri (.html)</strong> yang berjalan di peramban HP siswa tanpa instalasi aplikasi tambahan, lengkap dengan penyimpanan lokal dan ekspor PDF.
            </li>
            <li>
              <strong>Pengumpulan tugas:</strong> Siswa mengunduh file <code>LKPD_Pemuaian_[NamaSiswa].pdf</code> di tahap akhir lalu mengirimkannya ke guru.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#e5ece5]">
          <button
            type="button"
            onClick={onDownloadHtml}
            className="rounded-lg border border-[#1b5e3a] bg-[#ebf1eb] px-4 py-2 text-xs font-semibold text-[#1b5e3a] hover:bg-[#dce8dc]"
          >
            Unduh Versi 1-File HTML Mandiri (.html)
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#1b5e3a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#14472c]"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
};
