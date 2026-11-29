import React, { useState } from 'react';
import { CONFIG } from '../config/curriculumConfig';
import { LkpdState } from '../types/lkpd';
import { DataChartCanvas } from './DataChartCanvas';
import { DetectiveMascot } from './DetectiveMascot';
import { getDetectiveLevel } from '../utils/pdfExport';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Download,
  FileCode2,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

interface Part2Props {
  state: LkpdState;
  updateState: (updater: (prev: LkpdState) => LkpdState) => void;
  onNext: () => void;
  onBack: () => void;
  onChartReady: (url: string) => void;
  onDownloadPdf: () => void;
  onDownloadHtml: () => void;
  onHintSound: () => void;
  onSuccessSound: () => void;
}

function parseIdNumber(raw: string): number {
  const normalized = raw.trim().replace(',', '.');
  return parseFloat(normalized);
}

export const Mission4Math: React.FC<Part2Props> = ({
  state,
  updateState,
  onNext,
  onBack,
  onChartReady,
  onHintSound,
  onSuccessSound,
}) => {
  const [hint1Level, setHint1Level] = useState(0);
  const [hint2Level, setHint2Level] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const { mission4, mission3 } = state;

  const val1 = parseIdNumber(mission4.calc1Input);
  const isCalc1Right =
    !Number.isNaN(val1) &&
    Math.abs(val1 - CONFIG.mission4.calc1.expectedMm) <= CONFIG.mission4.calc1.toleranceMm;

  const val2 = parseIdNumber(mission4.calc2Input);
  const isCalc2Right =
    !Number.isNaN(val2) &&
    Math.abs(val2 - CONFIG.mission4.calc2.expectedMm) <= CONFIG.mission4.calc2.toleranceMm;

  const checkCalc1 = () => {
    updateState((prev) => ({
      ...prev,
      mission4: { ...prev.mission4, calc1Checked: true },
    }));
    if (isCalc1Right) {
      onSuccessSound();
    } else {
      setHint1Level((l) => Math.min(2, l + 1));
      onHintSound();
    }
  };

  const checkCalc2 = () => {
    updateState((prev) => ({
      ...prev,
      mission4: { ...prev.mission4, calc2Checked: true },
    }));
    if (isCalc2Right) {
      onSuccessSound();
    } else {
      setHint2Level((l) => Math.min(2, l + 1));
      onHintSound();
    }
  };

  const handleProceed = () => {
    if (!mission4.calc1Checked || !isCalc1Right || !mission4.calc2Checked || !isCalc2Right) {
      setErrorMsg('Selesaikan dan periksa kedua soal perhitungan hingga benar (gunakan petunjuk jika perlu).');
      return;
    }
    if (mission4.patternInterpretation.trim().length < 12) {
      setErrorMsg('Tuliskan interpretasimu terhadap pola grafik minimal 12 karakter.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#1b5e3a]">Misi 4 · Analisis Grafik & Perhitungan Matematika</p>
          <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">
            Olah Data Simulasi & Hitung Pemuaian di Sekitar Kita
          </h2>
        </div>

        {/* Auto-Generated Graph */}
        <DataChartCanvas records={mission3.records} onChartReady={onChartReady} />

        {/* Guided Calculations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Calc 1 */}
          <div className="rounded-xl border border-[#dce4dc] bg-[#fafbfa] p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1b5e3a]">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>{CONFIG.mission4.calc1.title}</span>
            </div>
            <p className="text-xs text-[#16241c] leading-relaxed">{CONFIG.mission4.calc1.prompt}</p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                inputMode="decimal"
                aria-label="Jawaban Kasus 1 dalam milimeter"
                value={mission4.calc1Input}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    mission4: { ...prev.mission4, calc1Input: e.target.value },
                  }))
                }
                placeholder="Contoh: 2,4"
                className="w-32 rounded-lg border border-[#c8d8c8] bg-white px-3 py-2 text-sm font-mono-tabular text-[#16241c]"
              />
              <span className="text-xs font-mono-tabular text-[#4b5e52]">mm</span>
              <button
                type="button"
                onClick={checkCalc1}
                className="ml-auto rounded-lg border border-[#1b5e3a] bg-[#ebf1eb] px-3.5 py-2 text-xs font-semibold text-[#1b5e3a] hover:bg-[#dce8dc]"
              >
                Periksa
              </button>
            </div>
            {mission4.calc1Checked && isCalc1Right && (
              <p className="text-xs font-semibold text-[#1b5e3a]">
                ✓ Tepat! ΔL = 2,0 m × 0,000012 × 100 °C = 0,0024 m = 2,4 mm.
              </p>
            )}
            {mission4.calc1Checked && !isCalc1Right && hint1Level > 0 && (
              <div className="rounded-lg border border-[#f0d199] bg-[#fef6e7] p-2.5 text-xs text-[#6d3706] space-y-1">
                <p className="font-semibold flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Belum tepat:
                </p>
                <p>{CONFIG.mission4.calc1.hint1}</p>
                {hint1Level >= 2 && <p className="font-medium">{CONFIG.mission4.calc1.hint2}</p>}
              </div>
            )}
          </div>

          {/* Calc 2 */}
          <div className="rounded-xl border border-[#dce4dc] bg-[#fafbfa] p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1b5e3a]">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>{CONFIG.mission4.calc2.title}</span>
            </div>
            <p className="text-xs text-[#16241c] leading-relaxed">{CONFIG.mission4.calc2.prompt}</p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                inputMode="decimal"
                aria-label="Jawaban Kasus 2 dalam milimeter"
                value={mission4.calc2Input}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    mission4: { ...prev.mission4, calc2Input: e.target.value },
                  }))
                }
                placeholder="Contoh: 17"
                className="w-32 rounded-lg border border-[#c8d8c8] bg-white px-3 py-2 text-sm font-mono-tabular text-[#16241c]"
              />
              <span className="text-xs font-mono-tabular text-[#4b5e52]">mm</span>
              <button
                type="button"
                onClick={checkCalc2}
                className="ml-auto rounded-lg border border-[#1b5e3a] bg-[#ebf1eb] px-3.5 py-2 text-xs font-semibold text-[#1b5e3a] hover:bg-[#dce8dc]"
              >
                Periksa
              </button>
            </div>
            {mission4.calc2Checked && isCalc2Right && (
              <p className="text-xs font-semibold text-[#1b5e3a]">
                ✓ Benar sekali! ΔL = 50 m × 0,000017 × 20 °C = 0,017 m = 17 mm.
              </p>
            )}
            {mission4.calc2Checked && !isCalc2Right && hint2Level > 0 && (
              <div className="rounded-lg border border-[#f0d199] bg-[#fef6e7] p-2.5 text-xs text-[#6d3706] space-y-1">
                <p className="font-semibold flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Belum tepat:
                </p>
                <p>{CONFIG.mission4.calc2.hint1}</p>
                {hint2Level >= 2 && <p className="font-medium">{CONFIG.mission4.calc2.hint2}</p>}
              </div>
            )}
          </div>
        </div>

        {/* Pattern Interpretation */}
        <div>
          <label htmlFor="pattern-interp" className="block text-sm font-semibold text-[#16241c] mb-1.5">
            Interpretasi Pola Grafik: Berdasarkan grafik data simulasimu, bagaimana hubungan antara kenaikan suhu (ΔT) dan jenis bahan dengan pertambahan panjang (ΔL)?
          </label>
          <textarea
            id="pattern-interp"
            rows={3}
            value={mission4.patternInterpretation}
            onChange={(e) =>
              updateState((prev) => ({
                ...prev,
                mission4: { ...prev.mission4, patternInterpretation: e.target.value },
              }))
            }
            placeholder="Contoh: Grafik menunjukkan hubungan lurus; semakin besar kenaikan suhu ΔT dan semakin besar nilai α bahan, semakin besar pula ΔL."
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
            <span>Lanjut ke Misi 5 (Rancang Solusi)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Mission5Engineering: React.FC<Part2Props> = ({
  state,
  updateState,
  onNext,
  onBack,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const { mission5 } = state;

  const handleProceed = () => {
    const gapNum = parseIdNumber(mission5.gapCalcInput);
    if (Number.isNaN(gapNum)) {
      setErrorMsg('Isi hasil perhitungan pertambahan panjang jembatan baja (dalam mm).');
      return;
    }
    if (!mission5.designChoice) {
      setErrorMsg('Pilih salah satu rancangan rekayasa jembatan.');
      return;
    }
    if (mission5.designReason.trim().length < 12 || mission5.noGapPrediction.trim().length < 12) {
      setErrorMsg('Lengkapi alasan ilmiah dan prediksimu jika jembatan dibuat tanpa celah.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#1b5e3a]">Misi 5 · Penerapan Teknologi & Rekayasa (STEM)</p>
          <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">
            {CONFIG.mission5.scenarioTitle}
          </h2>
          <p className="text-sm text-[#4b5e52] mt-1 leading-relaxed">
            {CONFIG.mission5.scenarioDesc}
          </p>
        </div>

        {/* Simple Engineering SVG Diagram */}
        <div className="rounded-xl border border-[#dce4dc] bg-[#f5f7f3] p-4">
          <svg viewBox="0 0 460 110" className="w-full max-w-xl mx-auto h-28" aria-hidden="true">
            <rect x="20" y="70" width="80" height="30" fill="#64748b" rx="3" />
            <rect x="360" y="70" width="80" height="30" fill="#64748b" rx="3" />
            <rect x="95" y="54" width="265" height="16" fill="#334155" rx="2" />
            <path d="M105 54 L145 24 L185 54 L225 24 L265 54 L305 24 L345 54" stroke="#1b5e3a" strokeWidth="3" fill="none" />
            <rect x="360" y="52" width="12" height="18" fill="#fef6e7" stroke="#b45309" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="165" y="88" fontSize="11" fill="#0369a1" fontFamily="sans-serif" fontWeight="600">Saluran Irigasi Pertanian Jelbuk</text>
            <text x="330" y="42" fontSize="10" fill="#b45309" fontFamily="sans-serif" fontWeight="600">Celah Muai?</text>
          </svg>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="gap-calc" className="block text-sm font-semibold text-[#16241c] mb-1">
              1. Hitung dulu berapa mm pertambahan panjang baja 10 m saat ΔT = 25 °C (α = 0,000012 /°C):
            </label>
            <div className="flex items-center gap-2">
              <input
                id="gap-calc"
                type="text"
                inputMode="decimal"
                value={mission5.gapCalcInput}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    mission5: { ...prev.mission5, gapCalcInput: e.target.value },
                  }))
                }
                placeholder="Contoh: 3,0"
                className="w-36 rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2 text-sm font-mono-tabular text-[#16241c]"
              />
              <span className="text-xs font-mono-tabular text-[#4b5e52]">mm</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#16241c] mb-2">
              2. Pilih rancangan sambungan jembatan yang paling aman dan tepat:
            </p>
            <div className="space-y-2">
              {CONFIG.mission5.designOptions.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer ${
                    mission5.designChoice === opt.id
                      ? 'border-[#1b5e3a] bg-[#ebf1eb]'
                      : 'border-[#dce4dc] bg-white hover:bg-[#f5f7f3]'
                  }`}
                >
                  <input
                    type="radio"
                    name="designChoice"
                    checked={mission5.designChoice === opt.id}
                    onChange={() =>
                      updateState((prev) => ({
                        ...prev,
                        mission5: { ...prev.mission5, designChoice: opt.id },
                      }))
                    }
                    className="mt-0.5 accent-[#1b5e3a]"
                  />
                  <span className="text-sm text-[#16241c]">
                    <strong>{opt.id}.</strong> {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="design-reason" className="block text-sm font-semibold text-[#16241c] mb-1">
              3. Alasan ilmiah pilihan rancanganmu:
            </label>
            <textarea
              id="design-reason"
              rows={2}
              value={mission5.designReason}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  mission5: { ...prev.mission5, designReason: e.target.value },
                }))
              }
              placeholder="Jelaskan kaitan hitungan pemuaian 3,0 mm dengan lebar celah aman..."
              className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm text-[#16241c]"
            />
          </div>

          <div>
            <label htmlFor="nogap-pred" className="block text-sm font-semibold text-[#16241c] mb-1">
              4. Prediksi: Apa yang akan terjadi pada jembatan saat siang terik jika tidak diberi celah pemuaian?
            </label>
            <textarea
              id="nogap-pred"
              rows={2}
              value={mission5.noGapPrediction}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  mission5: { ...prev.mission5, noGapPrediction: e.target.value },
                }))
              }
              placeholder="Contoh: Rangka baja akan saling mendorong ujung beton dan berisiko melengkung atau retak..."
              className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm text-[#16241c]"
            />
          </div>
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
            <span>Lanjut ke Misi 6 (Simpulan)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Mission6Reflection: React.FC<Part2Props> = ({
  state,
  updateState,
  onNext,
  onBack,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const { mission6, mission1 } = state;
  const hypObj = CONFIG.mission1.hypotheses.find((h) => h.id === mission1.initialHypothesis);

  const handleProceed = () => {
    if (
      !mission6.hypothesisVerdict ||
      mission6.hypothesisExplanation.trim().length < 12 ||
      mission6.localConnection.trim().length < 12 ||
      !mission6.selfConfidence
    ) {
      setErrorMsg('Lengkapi seluruh bagian kesimpulan dan refleksi dirimu.');
      return;
    }
    setErrorMsg('');
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#1b5e3a]">Misi 6 · Menarik Kesimpulan & Refleksi</p>
          <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">
            Menguji Dugaan Awal & Refleksi Belajar
          </h2>
        </div>

        <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4 space-y-1">
          <p className="text-xs font-semibold text-[#3b5244]">Kilas Balik Dugaan Awalmu di Misi 1:</p>
          <p className="text-sm text-[#16241c]">
            {hypObj ? `${hypObj.id}. ${hypObj.label}` : 'Belum dipilih'}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-[#16241c] mb-2">
              1. Berdasarkan bukti Lab Maya dan hitunganmu, bagaimana status dugaan awalmu tersebut?
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                'Hipotesis awal terbukti benar',
                'Hipotesis awal perlu diperbaiki',
              ].map((verdict) => (
                <label
                  key={verdict}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm cursor-pointer ${
                    mission6.hypothesisVerdict === verdict
                      ? 'border-[#1b5e3a] bg-[#ebf1eb] font-semibold'
                      : 'border-[#dce4dc] bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="verdict"
                    checked={mission6.hypothesisVerdict === verdict}
                    onChange={() =>
                      updateState((prev) => ({
                        ...prev,
                        mission6: { ...prev.mission6, hypothesisVerdict: verdict },
                      }))
                    }
                    className="accent-[#1b5e3a]"
                  />
                  <span>{verdict}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="hyp-exp" className="block text-sm font-semibold text-[#16241c] mb-1">
              2. Tuliskan kesimpulan utamamu tentang konsep pemuaian & faktor-faktor yang memengaruhinya:
            </label>
            <textarea
              id="hyp-exp"
              rows={3}
              value={mission6.hypothesisExplanation}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  mission6: { ...prev.mission6, hypothesisExplanation: e.target.value },
                }))
              }
              placeholder="Contoh: Benda memuai ketika dipanaskan karena jarak antarpartikel melebar. Besar pemuaian bergantung pada L₀, jenis bahan (α), dan ΔT."
              className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm text-[#16241c]"
            />
          </div>

          <div>
            <label htmlFor="local-conn" className="block text-sm font-semibold text-[#16241c] mb-1">
              3. Sebutkan 1 contoh pekerjaan atau aktivitas di lingkungan sekitarmu yang memanfaatkan atau mengantisipasi pemuaian:
            </label>
            <textarea
              id="local-conn"
              rows={2}
              value={mission6.localConnection}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  mission6: { ...prev.mission6, localConnection: e.target.value },
                }))
              }
              placeholder="Contoh: Pandai besi memanaskan besi sebelum dipasang ke kayu, atau tukang kayu memberi celah pada kaca jendela..."
              className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm text-[#16241c]"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#16241c] mb-2">
              4. Refleksi diri: Seberapa paham kamu tentang materi pemuaian hari ini?
            </p>
            <div className="flex flex-wrap gap-2.5">
              {(['Sangat Paham', 'Cukup Paham', 'Perlu Belajar Lagi'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() =>
                    updateState((prev) => ({
                      ...prev,
                      mission6: { ...prev.mission6, selfConfidence: lvl },
                    }))
                  }
                  className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                    mission6.selfConfidence === lvl
                      ? 'border-[#1b5e3a] bg-[#1b5e3a] text-white'
                      : 'border-[#c8d8c8] bg-white text-[#16241c] hover:bg-[#f5f7f3]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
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
            <span>Lanjut ke Misi 7 (Evaluasi)</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Mission7Evaluation: React.FC<Part2Props> = ({
  state,
  updateState,
  onNext,
  onBack,
  onSuccessSound,
}) => {
  const [errorMsg, setErrorMsg] = useState('');
  const { mission7 } = state;

  const allAnswered = CONFIG.mission7.questions.every(
    (q) => typeof mission7.answers[q.id] === 'number'
  );

  const handleSubmitEval = () => {
    if (!allAnswered) {
      setErrorMsg('Jawab seluruh 5 soal evaluasi terlebih dahulu sebelum mengirim.');
      return;
    }
    setErrorMsg('');
    let correctCount = 0;
    CONFIG.mission7.questions.forEach((q) => {
      if (mission7.answers[q.id] === q.correctIndex) correctCount += 1;
    });
    const score = Math.round((correctCount / CONFIG.mission7.questions.length) * 100);
    updateState((prev) => ({
      ...prev,
      mission7: { ...prev.mission7, submitted: true, score },
    }));
    onSuccessSound();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#1b5e3a]">Misi 7 · Evaluasi Akhir Detektif</p>
            <h2 className="text-xl md:text-2xl font-bold text-[#16241c]">
              Uji Pemahaman Pemuaian (5 Soal)
            </h2>
          </div>
          {mission7.submitted && (
            <span className="font-mono-tabular text-sm font-bold text-[#1b5e3a]">
              Skor Akhir: {mission7.score} / 100
            </span>
          )}
        </div>

        <div className="space-y-4">
          {CONFIG.mission7.questions.map((q, idx) => {
            const chosen = mission7.answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="rounded-xl border border-[#dce4dc] bg-[#fafbfa] p-4 space-y-3">
                <p className="text-sm font-semibold text-[#16241c]">
                  {idx + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const checked = chosen === optIdx;
                    return (
                      <label
                        key={optIdx}
                        className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-sm cursor-pointer ${
                          checked
                            ? 'border-[#1b5e3a] bg-[#ebf1eb]'
                            : 'border-transparent hover:bg-white'
                        }`}
                      >
                        <input
                          type="radio"
                          disabled={mission7.submitted}
                          name={`eval_${q.id}`}
                          checked={checked}
                          onChange={() =>
                            updateState((prev) => ({
                              ...prev,
                              mission7: {
                                ...prev.mission7,
                                answers: { ...prev.mission7.answers, [q.id]: optIdx },
                              },
                            }))
                          }
                          className="mt-0.5 accent-[#1b5e3a]"
                        />
                        <span className="text-[#16241c]">{opt}</span>
                      </label>
                    );
                  })}
                </div>

                {mission7.submitted && (
                  <div
                    className={`rounded-lg border p-3 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-[#a7d7bc] bg-[#e6f4ec] text-[#14472c]'
                        : 'border-[#f0d199] bg-[#fef6e7] text-[#6d3706]'
                    }`}
                  >
                    <p className="font-bold mb-1">
                      {isCorrect ? '✓ Jawabanmu Tepat!' : `✕ Belum Tepat (Jawaban benar: ${q.options[q.correctIndex]})`}
                    </p>
                    <p>{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-[#b45309] bg-[#fef6e7] border border-[#f0d199] rounded-lg px-3 py-2">
            {errorMsg}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e5ece5]">
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-[#c8d8c8] bg-white px-4 py-2.5 text-sm font-medium text-[#16241c] hover:bg-[#f5f7f3]"
          >
            Kembali
          </button>

          {!mission7.submitted ? (
            <button
              type="button"
              onClick={handleSubmitEval}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14472c]"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Kirim & Nilai Evaluasi</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#14472c]"
            >
              <span>Lihat Rekap, Lencana & Unduh PDF</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const Mission8Summary: React.FC<Part2Props> = ({
  state,
  onBack,
  onDownloadPdf,
  onDownloadHtml,
  onChartReady,
}) => {
  const level = getDetectiveLevel(state.points);

  return (
    <div className="space-y-6">
      {/* Hidden/visible chart ensure canvas data url exists if user jumps back */}
      <div className="sr-only" aria-hidden="true">
        <DataChartCanvas records={state.mission3.records} onChartReady={onChartReady} />
      </div>

      <div className="rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e5ece5] pb-5">
          <div>
            <p className="text-xs font-semibold text-[#1b5e3a]">
              Misi Tuntas · {CONFIG.school.name}
            </p>
            <h2 className="text-2xl font-bold text-[#16241c]">
              Rekap Laporan Detektif: {state.identity.name || 'Siswa'}
            </h2>
            <p className="text-xs text-[#4b5e52] mt-1">
              Kelas {state.identity.studentClass || '-'} · Absen {state.identity.absentNumber || '-'} · {state.identity.date}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1b5e3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#14472c] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b5e3a]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Unduh LKPD (PDF)</span>
            </button>
            <button
              type="button"
              onClick={onDownloadHtml}
              className="inline-flex items-center gap-2 rounded-lg border border-[#c8d8c8] bg-[#ebf1eb] px-4 py-3 text-xs font-semibold text-[#16241c] hover:bg-[#dce8dc]"
            >
              <FileCode2 className="w-4 h-4 text-[#1b5e3a]" aria-hidden="true" />
              <span>Unduh File HTML Mandiri</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4">
            <span className="text-xs text-[#4b5e52] block">Level Detektif Akhir</span>
            <strong className="text-base font-bold text-[#1b5e3a]">{level}</strong>
          </div>
          <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4">
            <span className="text-xs text-[#4b5e52] block">Total Poin & Data Lab</span>
            <strong className="text-base font-bold font-mono-tabular text-[#16241c]">
              {state.points} Poin · {state.mission3.records.length} Uji Lab
            </strong>
          </div>
          <div className="rounded-lg border border-[#dce4dc] bg-[#f5f7f3] p-4">
            <span className="text-xs text-[#4b5e52] block">Skor Evaluasi (Misi 7)</span>
            <strong className="text-base font-bold font-mono-tabular text-[#16241c]">
              {state.mission7.score} / 100
            </strong>
          </div>
        </div>

        {/* Badges */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#16241c] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#b45309]" aria-hidden="true" />
            <span>Lencana Misi yang Berhasil Diraih ({state.badges.length}/{CONFIG.badges.length})</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CONFIG.badges.map((b) => {
              const earned = state.badges.includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`rounded-lg border p-3 ${
                    earned
                      ? 'border-[#a7d7bc] bg-[#e6f4ec] text-[#14472c]'
                      : 'border-[#e5ece5] bg-[#fafbfa] text-[#64748b]'
                  }`}
                >
                  <p className="text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{b.name}</span>
                  </p>
                  <p className="text-[11px] mt-1">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Answer Review */}
        <div className="space-y-3 border-t border-[#e5ece5] pt-4">
          <h3 className="text-sm font-bold text-[#16241c]">Ringkasan Jawaban Tersimpan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-[#dce4dc] bg-[#fafbfa] p-3 space-y-1">
              <strong className="text-[#1b5e3a] block">Misi 1 · Pertanyaan & Hipotesis</strong>
              <p className="text-[#16241c]">{state.mission1.inquiryQuestion}</p>
              <p className="text-[#4b5e52]">Hipotesis: {state.mission1.initialHypothesis}</p>
            </div>
            <div className="rounded-lg border border-[#dce4dc] bg-[#fafbfa] p-3 space-y-1">
              <strong className="text-[#1b5e3a] block">Misi 3 & 4 · Lab Maya & Hitungan</strong>
              <p className="text-[#16241c]">Catatan Lab: {state.mission3.observationNote}</p>
              <p className="text-[#4b5e52] font-mono-tabular">
                Kasus 1: {state.mission4.calc1Input} mm · Kasus 2: {state.mission4.calc2Input} mm
              </p>
            </div>
            <div className="rounded-lg border border-[#dce4dc] bg-[#fafbfa] p-3 space-y-1">
              <strong className="text-[#1b5e3a] block">Misi 5 · Rekayasa Jembatan</strong>
              <p className="text-[#16241c]">Pilihan {state.mission5.designChoice}: {state.mission5.designReason}</p>
            </div>
            <div className="rounded-lg border border-[#dce4dc] bg-[#fafbfa] p-3 space-y-1">
              <strong className="text-[#1b5e3a] block">Misi 6 · Simpulan & Refleksi</strong>
              <p className="text-[#16241c]">{state.mission6.hypothesisExplanation}</p>
              <p className="text-[#4b5e52]">Refleksi: {state.mission6.selfConfidence}</p>
            </div>
          </div>
        </div>

        {/* Science Facts / References */}
        <div className="rounded-xl border border-[#d4dfd4] bg-[#ebf1eb] p-4 space-y-2">
          <h3 className="text-xs font-bold text-[#1b5e3a] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Fakta Sains & Sumber Rujukan</span>
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-xs text-[#3b5244]">
            {CONFIG.references.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-[#c8d8c8] bg-white px-4 py-2.5 text-sm font-medium text-[#16241c] hover:bg-[#f5f7f3]"
          >
            Kembali ke Evaluasi
          </button>
        </div>
      </div>

      <DetectiveMascot
        tone="success"
        title="Selamat, Misi Detektif Sains Selesai!"
        message="Klik tombol 'Unduh LKPD (PDF)' di atas untuk menyimpan bukti lengkap hasil penyelidikanmu dan mengumpulkannya kepada guru IPA SMPN 1 Jelbuk."
      />
    </div>
  );
};
