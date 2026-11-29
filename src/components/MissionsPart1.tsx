import React, { useState } from 'react';
import { CONFIG } from '../config/curriculumConfig';
import { LkpdState, LabRecord } from '../types/lkpd';
import { DetectiveMascot } from './DetectiveMascot';
import { VirtualLabCanvas } from './VirtualLabCanvas';
import { CheckCircle2, HelpCircle, Trash2, Sparkles, ArrowRight, Flame, Snowflake } from 'lucide-react';

interface Part1Props {
  state: LkpdState;
  updateState: (updater: (prev: LkpdState) => LkpdState) => void;
  onNext: () => void;
  onBack?: () => void;
  onRecordLab: (rec: Omit<LabRecord, 'id' | 'trialNumber'>) => void;
  onDeleteLab: (id: string) => void;
  onHintSound: () => void;
  onSuccessSound: () => void;
}

export const Mission0Identity: React.FC<Part1Props> = ({
  state,
  updateState,
  onNext,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const { identity } = state;

  const handleStart = () => {
    if (!identity.name.trim() || !identity.studentClass.trim() || !identity.absentNumber.trim()) {
      setErrorMsg('Mohon lengkapi Nama Lengkap, Kelas, dan Nomor Absen sebelum memulai misi.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[#1b5e3a]">
              {CONFIG.school.name} · {CONFIG.school.subject} · {CONFIG.school.gradePhase}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#16241c] leading-tight text-balance">
              Misi Detektif Sains: Mengungkap Misteri Pemuaian di Sekitar Jelbuk
            </h2>
            <p className="text-sm md:text-base text-[#4b5e52] leading-relaxed">
              Selamat datang di Lembar Kerja Peserta Didik (LKPD) Interaktif dan Lab Maya.
              Kamu akan bekerja bersama Detektif Raka melewati 7 misi bertahap untuk memahami
              mengapa benda memuai dan menyusut, mengujinya di Lab Maya, dan merancang solusi
              bagi warga sekitar.
            </p>
            <div className="pt-2">
              <h3 className="text-xs font-semibold text-[#3b5244] mb-2">Tujuan Pembelajaran:</h3>
              <ul className="space-y-1.5 text-sm text-[#16241c]">
                {CONFIG.learningObjectives.map((tp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1b5e3a] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{tp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#ebf1eb] border border-[#c8d8c8] p-5 space-y-4">
            <h3 className="text-base font-bold text-[#16241c]">Kartu Identitas Detektif</h3>

            <div>
              <label htmlFor="student-name" className="block text-xs font-semibold text-[#3b5244] mb-1">
                Nama Lengkap Siswa <span className="text-[#b45309]">*</span>
              </label>
              <input
                id="student-name"
                type="text"
                value={identity.name}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    identity: { ...prev.identity, name: e.target.value },
                  }))
                }
                placeholder="Contoh: Siti Aminah"
                className="w-full rounded-lg border border-[#c8d8c8] bg-white px-3 py-2.5 text-sm text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="student-class" className="block text-xs font-semibold text-[#3b5244] mb-1">
                  Kelas <span className="text-[#b45309]">*</span>
                </label>
                <select
                  id="student-class"
                  value={identity.studentClass}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, studentClass: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-[#c8d8c8] bg-white px-3 py-2.5 text-sm text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
                >
                  <option value="">Pilih Kelas</option>
                  {['VII A', 'VII B', 'VII C', 'VII D', 'VII E', 'VII F'].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="student-absen" className="block text-xs font-semibold text-[#3b5244] mb-1">
                  No. Absen <span className="text-[#b45309]">*</span>
                </label>
                <input
                  id="student-absen"
                  type="number"
                  min={1}
                  max={45}
                  value={identity.absentNumber}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      identity: { ...prev.identity, absentNumber: e.target.value },
                    }))
                  }
                  placeholder="Contoh: 14"
                  className="w-full rounded-lg border border-[#c8d8c8] bg-white px-3 py-2.5 text-sm text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="student-date" className="block text-xs font-semibold text-[#3b5244] mb-1">
                Tanggal Pengerjaan (Otomatis)
              </label>
              <input
                id="student-date"
                type="text"
                readOnly
                value={identity.date}
                className="w-full rounded-lg border border-[#dce4dc] bg-[#f5f7f3] px-3 py-2 text-xs font-mono-tabular text-[#4b5e52]"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-[#b45309] bg-[#fef6e7] border border-[#f0d199] rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            )}

            <button
              type="button"
              onClick={handleStart}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#14472c] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b5e3a]"
            >
              <span>Mulai Petualangan Misi 1</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <DetectiveMascot message={CONFIG.mascot.intro} title="Briefing Detektif Raka" />
    </div>
  );
};

export const Mission1Problem: React.FC<Part1Props> = ({
  state,
  updateState,
  onNext,
  onBack,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const { mission1 } = state;

  const handleNext = () => {
    if (mission1.inquiryQuestion.trim().length < 10) {
      setErrorMsg('Tuliskan pertanyaan penyelidikanmu minimal 10 karakter agar masalahnya jelas.');
      return;
    }
    if (!mission1.initialHypothesis) {
      setErrorMsg('Pilih salah satu dugaan awal (hipotesis) sebelum menyelidiki di Misi 2.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#1b5e3a]">Misi 1 · Orientasi Masalah Kontekstual</p>
            <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">{CONFIG.mission1.caseTitle}</h2>
          </div>
          <span className="text-xs font-medium text-[#4b5e52]">Target: Merumuskan Masalah & Hipotesis</span>
        </div>

        {/* Custom Inline Nature & Blacksmith/Powerline SVG Illustration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-2">
            <svg viewBox="0 0 320 120" className="w-full h-28 rounded-lg bg-[#fafbfa] border border-[#dce4dc]" aria-hidden="true">
              {/* Hills */}
              <path d="M0 100 Q80 65 160 95 T320 85 L320 120 L0 120 Z" fill="#d4dfd4" />
              {/* Forge fire */}
              <rect x="35" y="75" width="46" height="22" rx="3" fill="#475569" />
              <path d="M48 75 Q58 45 68 75 Z" fill="#d97706" />
              <path d="M53 75 Q58 55 63 75 Z" fill="#fbbf24" />
              {/* Wooden wagon wheel + metal rim */}
              <circle cx="170" cy="66" r="30" stroke="#78350f" strokeWidth="7" fill="none" />
              <circle cx="170" cy="66" r="34.5" stroke="#b45309" strokeWidth="3.5" strokeDasharray="6 2" fill="none" />
              <line x1="170" y1="36" x2="170" y2="96" stroke="#78350f" strokeWidth="3" />
              <line x1="140" y1="66" x2="200" y2="66" stroke="#78350f" strokeWidth="3" />
              <text x="218" y="62" fontSize="11" fill="#16241c" fontFamily="sans-serif" fontWeight="600">Lingkar Besi</text>
              <text x="218" y="77" fontSize="10" fill="#4b5e52" fontFamily="sans-serif">Dipanaskan → muat</text>
              <text x="218" y="90" fontSize="10" fill="#4b5e52" fontFamily="sans-serif">Didinginkan → erat</text>
            </svg>
            <h3 className="text-sm font-bold text-[#16241c]">Kasus A · Bengkel Pandai Besi Pak Slamet</h3>
            <p className="text-xs text-[#4b5e52] leading-relaxed">
              Lingkar besi roda pedati dibuat sedikit lebih kecil daripada roda kayunya. Setelah dipanaskan di bara api,
              lingkar besi mudah masuk ke roda kayu, lalu disiram air hingga menjepit sangat erat.
            </p>
          </div>

          <div className="rounded-xl border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-2">
            <svg viewBox="0 0 320 120" className="w-full h-28 rounded-lg bg-[#fafbfa] border border-[#dce4dc]" aria-hidden="true">
              {/* Rice field / hills */}
              <path d="M0 95 Q110 75 210 92 T320 88 L320 120 L0 120 Z" fill="#cde0cd" />
              {/* Sun */}
              <circle cx="275" cy="28" r="14" fill="#fbbf24" opacity="0.85" />
              {/* Electric poles */}
              <rect x="46" y="25" width="7" height="75" fill="#475569" />
              <rect x="216" y="25" width="7" height="75" fill="#475569" />
              {/* Slack wire */}
              <path d="M50 34 Q135 66 219 34" stroke="#b45309" strokeWidth="2.5" fill="none" />
              {/* Tight night reference dashed */}
              <path d="M50 34 Q135 42 219 34" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
              <text x="82" y="76" fontSize="10" fill="#9a3412" fontFamily="sans-serif" fontWeight="600">Siang Terik: Kabel Mengendur</text>
              <text x="82" y="90" fontSize="10" fill="#0369a1" fontFamily="sans-serif">Malam Dingin: Kabel Menegang</text>
            </svg>
            <h3 className="text-sm font-bold text-[#16241c]">Kasus B · Kabel Listrik Desa Jelbuk</h3>
            <p className="text-xs text-[#4b5e52] leading-relaxed">
              Teknisi listrik sengaja memasang kabel tembaga di antara tiang agak mengendur saat siang hari yang panas,
              tidak ditarik lurus tegang.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-[#e5ece5]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label htmlFor="inquiry-q" className="text-sm font-semibold text-[#16241c]">
                1. Tuliskan 1 pertanyaan penyelidikanmu tentang dua peristiwa di atas!
              </label>
              <button
                type="button"
                onClick={() =>
                  updateState((prev) => ({
                    ...prev,
                    mission1: {
                      ...prev.mission1,
                      inquiryQuestion:
                        'Mengapa ukuran lingkar besi bisa membesar saat dipanaskan dan mengapa kabel listrik perlu dipasang kendur?',
                    },
                  }))
                }
                className="text-xs font-medium text-[#1b5e3a] underline hover:text-[#14472c]"
              >
                Gunakan contoh kalimat tanya
              </button>
            </div>
            <textarea
              id="inquiry-q"
              rows={3}
              value={mission1.inquiryQuestion}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  mission1: { ...prev.mission1, inquiryQuestion: e.target.value },
                }))
              }
              placeholder="Contoh: Mengapa besi yang dipanaskan ukurannya bisa berubah dan apa pengaruh suhu pada kabel listrik?"
              className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#16241c] mb-2">
              2. Pilih dugaan awal (hipotesis) yang menurutmu paling masuk akal:
            </p>
            <div className="space-y-2.5">
              {CONFIG.mission1.hypotheses.map((h) => {
                const selected = mission1.initialHypothesis === h.id;
                return (
                  <label
                    key={h.id}
                    className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#1b5e3a] bg-[#ebf1eb]'
                        : 'border-[#dce4dc] bg-white hover:bg-[#f5f7f3]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="initialHypothesis"
                      value={h.id}
                      checked={selected}
                      onChange={() =>
                        updateState((prev) => ({
                          ...prev,
                          mission1: { ...prev.mission1, initialHypothesis: h.id },
                        }))
                      }
                      className="mt-0.5 accent-[#1b5e3a] w-4 h-4 shrink-0"
                    />
                    <span className="text-sm text-[#16241c]">
                      <strong className="font-semibold">{h.id}.</strong> {h.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#b45309] bg-[#fef6e7] border border-[#f0d199] rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={onBack}
              className="rounded-lg border border-[#c8d8c8] bg-white px-4 py-2.5 text-sm font-medium text-[#16241c] hover:bg-[#f5f7f3]"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14472c]"
            >
              <span>Lanjut ke Misi 2</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <DetectiveMascot
        message="Jangan takut salah saat membuat dugaan awal! Ilmuwan selalu menguji hipotesisnya lewat konsep dan percobaan di tahap berikutnya."
      />
    </div>
  );
};

export const Mission2Concept: React.FC<Part1Props> = ({
  state,
  updateState,
  onNext,
  onBack,
  onHintSound,
  onSuccessSound,
}) => {
  const [activeTab, setActiveTab] = useState<'partikel' | 'jenis' | 'lokal'>('partikel');
  const [simHot, setSimHot] = useState(false);
  const [hintLevels, setHintLevels] = useState<Record<string, number>>({});
  const [errorMsg, setErrorMsg] = useState('');

  const { mission2 } = state;

  const allMatched = CONFIG.mission2.localExamples.every((ex) => Boolean(mission2.matches[ex.id]));
  const allQuizAnswered = CONFIG.mission2.miniQuiz.every((q) => Boolean(mission2.quizAnswers[q.id]));

  const handleCheckQuiz = () => {
    if (!allQuizAnswered) {
      setErrorMsg('Pilih jawaban untuk kedua soal mini-kuis terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    const nextHints = { ...hintLevels };
    let allCorrect = true;
    CONFIG.mission2.miniQuiz.forEach((q) => {
      if (mission2.quizAnswers[q.id] !== q.correctId) {
        allCorrect = false;
        nextHints[q.id] = Math.min(2, (nextHints[q.id] || 0) + 1);
      }
    });
    setHintLevels(nextHints);
    updateState((prev) => ({
      ...prev,
      mission2: { ...prev.mission2, quizChecked: true },
    }));
    if (allCorrect) {
      onSuccessSound();
    } else {
      onHintSound();
    }
  };

  const handleProceed = () => {
    if (!allMatched) {
      setErrorMsg('Cocokkan seluruh 4 peristiwa lingkungan sekitar ke jenis pemuaiannya.');
      return;
    }
    if (!allQuizAnswered || !mission2.quizChecked) {
      setErrorMsg('Jawab dan tekan "Periksa Mini-Kuis" terlebih dahulu sebelum masuk ke Lab Maya.');
      return;
    }
    const quizAllRight = CONFIG.mission2.miniQuiz.every(
      (q) => mission2.quizAnswers[q.id] === q.correctId
    );
    if (!quizAllRight) {
      setErrorMsg('Perbaiki jawaban mini-kuis menggunakan petunjuk yang tersedia hingga keduanya benar.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      {/* Interactive Concept Module */}
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#1b5e3a]">Misi 2 · Eksplorasi Konsep Sains</p>
          <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">
            Memahami Pemuaian, Partikel, & Penerapan Lokal
          </h2>
        </div>

        {/* Segmented Tab Controls */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#ebf1eb] border border-[#d4dfd4]" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'partikel'}
            onClick={() => setActiveTab('partikel')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'partikel'
                ? 'bg-white text-[#16241c] shadow-sm'
                : 'text-[#3b5244] hover:text-[#16241c]'
            }`}
          >
            1. Konsep & Partikel Zat
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'jenis'}
            onClick={() => setActiveTab('jenis')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'jenis'
                ? 'bg-white text-[#16241c] shadow-sm'
                : 'text-[#3b5244] hover:text-[#16241c]'
            }`}
          >
            2. Jenis Pemuaian & Rumus
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'lokal'}
            onClick={() => setActiveTab('lokal')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'lokal'
                ? 'bg-white text-[#16241c] shadow-sm'
                : 'text-[#3b5244] hover:text-[#16241c]'
            }`}
          >
            3. Mata Pencaharian Jelbuk
          </button>
        </div>

        {activeTab === 'partikel' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7 space-y-3 text-sm text-[#16241c] leading-relaxed">
              <p>
                <strong>Pemuaian</strong> adalah bertambahnya ukuran suatu benda (panjang, luas, atau volume)
                ketika suhunya naik karena menerima kalor. Sebaliknya, ketika suhu turun, benda mengalami{' '}
                <strong>penyusutan</strong>.
              </p>
              <div className="rounded-lg border border-[#f0d199] bg-[#fef6e7] p-3.5 text-xs text-[#6d3706]">
                <strong>Awas Miskonsepsi!</strong> {CONFIG.simulation.misconceptionAlert}
              </div>
              <p className="text-xs text-[#4b5e52]">
                Klik tombol di samping untuk membandingkan susunan partikel benda saat dingin dan saat dipanaskan.
              </p>
            </div>
            <div className="md:col-span-5 rounded-xl border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#16241c]">
                  {simHot ? '▲ Kondisi Dipanaskan (Memuai)' : '● Kondisi Suhu Dingin / Awal'}
                </span>
                <button
                  type="button"
                  onClick={() => setSimHot(!simHot)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-white transition-colors ${
                    simHot ? 'bg-[#0369a1] hover:bg-[#075985]' : 'bg-[#b45309] hover:bg-[#92400e]'
                  }`}
                >
                  {simHot ? <Snowflake className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
                  {simHot ? 'Dinginkan' : 'Panaskan'}
                </button>
              </div>
              <div className="h-28 rounded-lg bg-white border border-[#dce4dc] flex items-center justify-center">
                <div
                  className={`grid grid-cols-4 transition-all duration-300 ${
                    simHot ? 'gap-5' : 'gap-2.5'
                  }`}
                >
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-4 h-4 rounded-full block transition-colors ${
                        simHot ? 'bg-[#d97706]' : 'bg-[#1b5e3a]'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-[#4b5e52] text-center">
                Perhatikan: Ukuran bulatan partikel tetap sama, hanya jarak antarpartikelnya yang {simHot ? 'melebar' : 'merapat'}.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'jenis' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#1b5e3a]">1. Muai Panjang (Zat Padat)</h3>
              <p className="text-xs text-[#4b5e52]">
                Terjadi dominan ke satu arah pada benda memanjang seperti rel kereta, kabel listrik, atau batang besi.
              </p>
              <div className="rounded bg-white border border-[#dce4dc] p-2.5 font-mono-tabular text-xs text-[#16241c]">
                ΔL = L₀ · α · ΔT
                <br />
                Lₜ = L₀ + ΔL
              </div>
              <p className="text-[11px] text-[#4b5e52]">
                α = koefisien muai panjang (/°C), L₀ = panjang awal (m), ΔT = perubahan suhu (°C).
              </p>
            </div>

            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#1b5e3a]">2. Muai Luas (Zat Padat)</h3>
              <p className="text-xs text-[#4b5e52]">
                Terjadi pada benda berbentuk lempengan tipis seperti kaca jendela atau pelat seng atap rumah.
              </p>
              <div className="rounded bg-white border border-[#dce4dc] p-2.5 font-mono-tabular text-xs text-[#16241c]">
                ΔA = A₀ · β · ΔT
                <br />
                dengan β = 2α
              </div>
              <p className="text-[11px] text-[#4b5e52]">
                A₀ = luas awal (m²), β = koefisien muai luas (/°C).
              </p>
            </div>

            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-2">
              <h3 className="text-sm font-bold text-[#1b5e3a]">3. Muai Volume (Padat, Cair, Gas)</h3>
              <p className="text-xs text-[#4b5e52]">
                Pertambahan isi ke segala arah. Zat cair dan gas hanya mengalami muai volume (tidak punya bentuk tetap).
              </p>
              <div className="rounded bg-white border border-[#dce4dc] p-2.5 font-mono-tabular text-xs text-[#16241c]">
                ΔV = V₀ · γ · ΔT
                <br />
                padat: γ = 3α
              </div>
              <p className="text-[11px] text-[#4b5e52]">
                V₀ = volume awal (m³), γ = koefisien muai ruang (/°C).
              </p>
            </div>
          </div>
        )}

        {activeTab === 'lokal' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-3.5">
              <h3 className="text-sm font-bold text-[#16241c]">Pandai Besi & Bengkel Las</h3>
              <p className="text-xs text-[#4b5e52] mt-1">
                Memasang lingkar roda besi pedati atau gagang logam peralatan tani (sabit/cangkul) dengan cara dipanaskan agar memuai, dipasang, lalu didinginkan agar menyusut kuat.
              </p>
            </div>
            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-3.5">
              <h3 className="text-sm font-bold text-[#16241c]">Tukang Kayu & Kusen Jendela</h3>
              <p className="text-xs text-[#4b5e52] mt-1">
                Memberi celah kecil pada bingkai kayu untuk kaca jendela agar saat siang panas kaca yang memuai tidak retak.
              </p>
            </div>
            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-3.5">
              <h3 className="text-sm font-bold text-[#16241c]">Teknisi Listrik Pedesaan</h3>
              <p className="text-xs text-[#4b5e52] mt-1">
                Memasang kabel jaringan listrik antar-tiang agak kendur saat siang agar tidak putus ketika menyusut di malam hari yang dingin.
              </p>
            </div>
            <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-3.5">
              <h3 className="text-sm font-bold text-[#16241c]">Penggilingan Padi & Pengering Hasil Panen</h3>
              <p className="text-xs text-[#4b5e52] mt-1">
                Air pendingin mesin penggiling memuai volumenya saat mesin panas (tangki cadangan tidak boleh diisi terlalu penuh), dan alat pemanas memakai sakelar bimetal.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Matching Activity */}
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-4">
        <h3 className="text-base font-bold text-[#16241c]">
          Aktivitas 1 · Jodohkan Contoh Lingkungan Sekitar dengan Jenis Pemuaiannya
        </h3>
        <div className="space-y-3">
          {CONFIG.mission2.localExamples.map((ex) => {
            const chosen = mission2.matches[ex.id] || '';
            const isCorrect = chosen === ex.correctType;
            return (
              <div
                key={ex.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-lg border border-[#dce4dc] bg-[#fafbfa] p-3.5"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#16241c]">{ex.title}</p>
                  <p className="text-xs text-[#4b5e52]">{ex.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label={`Jenis pemuaian untuk ${ex.title}`}
                    value={chosen}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        mission2: {
                          ...prev.mission2,
                          matches: { ...prev.mission2.matches, [ex.id]: e.target.value },
                        },
                      }))
                    }
                    className="rounded-lg border border-[#c8d8c8] bg-white px-3 py-2 text-xs font-medium text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
                  >
                    <option value="">Pilih jenis muai...</option>
                    <option value="panjang">Muai Panjang</option>
                    <option value="luas">Muai Luas</option>
                    <option value="volume">Muai Volume</option>
                  </select>
                  {chosen && (
                    <span
                      className={`text-xs font-semibold min-w-[70px] ${
                        isCorrect ? 'text-[#1b5e3a]' : 'text-[#b45309]'
                      }`}
                    >
                      {isCorrect ? '✓ Tepat' : '✕ Cek lagi'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mini Quiz with Tiered Hints */}
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-4">
        <h3 className="text-base font-bold text-[#16241c]">
          Aktivitas 2 · Mini-Kuis Pemahaman Konsep
        </h3>

        <div className="space-y-4">
          {CONFIG.mission2.miniQuiz.map((q, qIdx) => {
            const ans = mission2.quizAnswers[q.id];
            const isCorrect = ans === q.correctId;
            const hintLvl = hintLevels[q.id] || 0;
            return (
              <div key={q.id} className="rounded-lg border border-[#dce4dc] bg-[#fafbfa] p-4 space-y-2.5">
                <p className="text-sm font-semibold text-[#16241c]">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt) => (
                    <label key={opt.id} className="flex items-start gap-2.5 text-sm text-[#16241c] cursor-pointer py-1">
                      <input
                        type="radio"
                        name={`mq_${q.id}`}
                        checked={ans === opt.id}
                        onChange={() =>
                          updateState((prev) => ({
                            ...prev,
                            mission2: {
                              ...prev.mission2,
                              quizAnswers: { ...prev.mission2.quizAnswers, [q.id]: opt.id },
                            },
                          }))
                        }
                        className="mt-0.5 accent-[#1b5e3a]"
                      />
                      <span>{opt.text}</span>
                    </label>
                  ))}
                </div>

                {mission2.quizChecked && isCorrect && (
                  <p className="text-xs font-semibold text-[#1b5e3a]">
                    ✓ Benar! Kamu bebas dari miskonsepsi di pertanyaan ini.
                  </p>
                )}

                {mission2.quizChecked && !isCorrect && hintLvl > 0 && (
                  <div className="rounded-lg border border-[#f0d199] bg-[#fef6e7] p-3 text-xs text-[#6d3706] space-y-1">
                    <p className="font-semibold flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Belum tepat. Baca petunjuk berikut:
                    </p>
                    <p>{q.hint1}</p>
                    {hintLvl >= 2 && <p className="font-medium">{q.hint2}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheckQuiz}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1b5e3a] bg-[#ebf1eb] px-4 py-2.5 text-xs font-semibold text-[#1b5e3a] hover:bg-[#dce8dc]"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Periksa Mini-Kuis
          </button>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-[#b45309] bg-[#fef6e7] border border-[#f0d199] rounded-lg px-3 py-2">
            {errorMsg}
          </p>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-[#e5ece5]">
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-[#c8d8c8] bg-white px-4 py-2.5 text-sm font-medium text-[#16241c] hover:bg-[#f5f7f3]"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={handleProceed}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14472c]"
          >
            <span>Lanjut ke Misi 3 (Lab Maya)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Mission3Lab: React.FC<Part1Props> = ({
  state,
  updateState,
  onNext,
  onBack,
  onRecordLab,
  onDeleteLab,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const { mission3 } = state;

  const handleProceed = () => {
    if (!mission3.varBebas || !mission3.varTerikat || !mission3.varKontrol) {
      setErrorMsg('Lengkapi ketiga identifikasi variabel percobaan (Bebas, Terikat, Kontrol).');
      return;
    }
    if (mission3.records.length < 3) {
      setErrorMsg('Rekam minimal 3 data simulasi percobaan di Lab Maya sebelum melanjutkan.');
      return;
    }
    if (mission3.observationNote.trim().length < 10) {
      setErrorMsg('Tuliskan catatan pengamatan singkatmu dari tabel data simulasi.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#1b5e3a]">Misi 3 · Penyelidikan Ilmiah di Lab Maya</p>
          <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">
            Eksperimen Dilatometer Pemuaian Zat Padat
          </h2>
          <p className="text-sm text-[#4b5e52] mt-1">
            Uji bagaimana jenis bahan, panjang awal (L₀), dan suhu akhir memengaruhi pertambahan panjang (ΔL).
            Rekam minimal <strong>3 percobaan berbeda</strong> (misalnya: ubah suhu pada bahan yang sama, atau bandingkan dua bahan berbeda pada suhu yang sama!).
          </p>
        </div>

        {/* Variable Identification */}
        <div className="rounded-xl border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-3">
          <h3 className="text-sm font-bold text-[#16241c]">
            Langkah A · Tentukan Variabel Eksperimenmu
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label htmlFor="var-bebas" className="block text-xs font-semibold text-[#3b5244] mb-1">
                Variabel Bebas (yang kamu ubah-ubah)
              </label>
              <select
                id="var-bebas"
                value={mission3.varBebas}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    mission3: { ...prev.mission3, varBebas: e.target.value },
                  }))
                }
                className="w-full rounded-lg border border-[#c8d8c8] bg-white px-3 py-2 text-xs font-medium text-[#16241c]"
              >
                <option value="">Pilih variabel bebas...</option>
                <option value="Suhu Akhir / Jenis Bahan">Suhu Akhir (T) atau Jenis Bahan</option>
                <option value="Pertambahan Panjang (ΔL)">Pertambahan Panjang (ΔL)</option>
                <option value="Suhu Awal Ruang (25 °C)">Suhu Awal Ruang (25 °C)</option>
              </select>
            </div>
            <div>
              <label htmlFor="var-terikat" className="block text-xs font-semibold text-[#3b5244] mb-1">
                Variabel Terikat (yang diukur hasilnya)
              </label>
              <select
                id="var-terikat"
                value={mission3.varTerikat}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    mission3: { ...prev.mission3, varTerikat: e.target.value },
                  }))
                }
                className="w-full rounded-lg border border-[#c8d8c8] bg-white px-3 py-2 text-xs font-medium text-[#16241c]"
              >
                <option value="">Pilih variabel terikat...</option>
                <option value="Pertambahan Panjang ΔL (mm)">Pertambahan Panjang ΔL (mm)</option>
                <option value="Warna Alat Dilatometer">Warna Alat Dilatometer</option>
                <option value="Koefisien Bahan Awal">Jenis Bahan Awal</option>
              </select>
            </div>
            <div>
              <label htmlFor="var-kontrol" className="block text-xs font-semibold text-[#3b5244] mb-1">
                Variabel Kontrol (yang dijaga tetap)
              </label>
              <select
                id="var-kontrol"
                value={mission3.varKontrol}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    mission3: { ...prev.mission3, varKontrol: e.target.value },
                  }))
                }
                className="w-full rounded-lg border border-[#c8d8c8] bg-white px-3 py-2 text-xs font-medium text-[#16241c]"
              >
                <option value="">Pilih variabel kontrol...</option>
                <option value="Panjang Awal (L₀) & Suhu Awal (25 °C)">Panjang Awal (L₀) & Suhu Awal (25 °C)</option>
                <option value="Pertambahan Panjang (ΔL)">Pertambahan Panjang (ΔL)</option>
                <option value="Kecepatan Angin Luar">Kecepatan Angin Luar</option>
              </select>
            </div>
          </div>
        </div>

        {/* Virtual Lab Stage */}
        <VirtualLabCanvas
          onRecord={onRecordLab}
          recordedCount={mission3.records.length}
        />

        {/* Recorded Data Table */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#16241c]">
              Tabel Rekaman Lab Maya (Data Simulasi)
            </h3>
            <span className="text-xs text-[#4b5e52] font-mono-tabular">
              Terekam: {mission3.records.length} percobaan (minimal 3)
            </span>
          </div>
          <div className="overflow-x-auto rounded-lg border border-[#d4dfd4]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#ebf1eb] text-[#16241c]">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Uji</th>
                  <th className="px-3 py-2.5 font-semibold">Bahan</th>
                  <th className="px-3 py-2.5 font-semibold">L₀ (m)</th>
                  <th className="px-3 py-2.5 font-semibold">T Akhir (°C)</th>
                  <th className="px-3 py-2.5 font-semibold">ΔT (°C)</th>
                  <th className="px-3 py-2.5 font-semibold">ΔL Simulasi (mm)</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-3 py-2.5 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5ece5] bg-white">
                {mission3.records.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-6 text-center text-[#4b5e52]">
                      Belum ada data simulasi. Atur slider di atas lalu klik tombol &ldquo;Rekam Data Simulasi&rdquo;.
                    </td>
                  </tr>
                ) : (
                  mission3.records.map((rec) => (
                    <tr key={rec.id} className="hover:bg-[#fafbfa]">
                      <td className="px-3 py-2 font-mono-tabular">#{rec.trialNumber}</td>
                      <td className="px-3 py-2 font-medium text-[#16241c]">{rec.materialName}</td>
                      <td className="px-3 py-2 font-mono-tabular">{rec.l0Meters.toFixed(1)}</td>
                      <td className="px-3 py-2 font-mono-tabular">{rec.tFinalCelsius}</td>
                      <td className="px-3 py-2 font-mono-tabular">
                        {rec.deltaTCelsius >= 0 ? `+${rec.deltaTCelsius}` : rec.deltaTCelsius}
                      </td>
                      <td className="px-3 py-2 font-mono-tabular font-semibold text-[#1b5e3a]">
                        {rec.deltaLMm >= 0 ? `+${rec.deltaLMm.toFixed(2)}` : rec.deltaLMm.toFixed(2)}
                      </td>
                      <td className="px-3 py-2">{rec.statusLabel}</td>
                      <td className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteLab(rec.id)}
                          aria-label={`Hapus percobaan ${rec.trialNumber}`}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[#b45309] hover:bg-[#fef6e7]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Observation Notes */}
        <div>
          <label htmlFor="obs-note" className="block text-sm font-semibold text-[#16241c] mb-1.5">
            Catatan Pengamatanmu dari Lab Maya:
          </label>
          <textarea
            id="obs-note"
            rows={2}
            value={mission3.observationNote}
            onChange={(e) =>
              updateState((prev) => ({
                ...prev,
                mission3: { ...prev.mission3, observationNote: e.target.value },
              }))
            }
            placeholder="Contoh: Semakin tinggi suhu akhir, semakin besar nilai ΔL. Aluminium memuai lebih panjang daripada baja."
            className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
          />
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-[#b45309] bg-[#fef6e7] border border-[#f0d199] rounded-lg px-3 py-2">
            {errorMsg}
          </p>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-[#e5ece5]">
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-[#c8d8c8] bg-white px-4 py-2.5 text-sm font-medium text-[#16241c] hover:bg-[#f5f7f3]"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={handleProceed}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14472c]"
          >
            <span>Lanjut ke Misi 4 (Olah Data)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
