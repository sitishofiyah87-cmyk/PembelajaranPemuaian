import { useCallback, useEffect, useState } from 'react';
import { CONFIG } from './config/curriculumConfig';
import { LabRecord, LkpdState } from './types/lkpd';
import { soundEngine } from './utils/sound';
import { exportLkpdToPdf, getDetectiveLevel } from './utils/pdfExport';
import { downloadStandaloneHtmlFile } from './utils/exportStandaloneHtml';
import {
  Mission0Identity,
  Mission1Problem,
  Mission2Concept,
  Mission3Lab,
} from './components/MissionsPart1';
import {
  Mission4Math,
  Mission5Engineering,
  Mission6Reflection,
  Mission7Evaluation,
  Mission8Summary,
} from './components/MissionsPart2';
import { TeacherModal } from './components/TeacherModal';
import { Check, Volume2, VolumeX, Type, Award } from 'lucide-react';

const STORAGE_KEY = 'lkpd_pemuaian_smpn1jelbuk_v1';

function createInitialState(): LkpdState {
  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return {
    currentStep: 0,
    maxUnlockedStep: 0,
    points: 0,
    badges: [],
    identity: {
      name: '',
      studentClass: '',
      absentNumber: '',
      date: today,
    },
    mission1: {
      inquiryQuestion: '',
      initialHypothesis: '',
    },
    mission2: {
      matches: {},
      quizAnswers: {},
      quizChecked: false,
    },
    mission3: {
      varBebas: '',
      varTerikat: '',
      varKontrol: '',
      records: [],
      observationNote: '',
    },
    mission4: {
      calc1Input: '',
      calc1Checked: false,
      calc2Input: '',
      calc2Checked: false,
      patternInterpretation: '',
    },
    mission5: {
      gapCalcInput: '',
      designChoice: '',
      designReason: '',
      noGapPrediction: '',
    },
    mission6: {
      hypothesisVerdict: '',
      hypothesisExplanation: '',
      localConnection: '',
      selfConfidence: '',
    },
    mission7: {
      answers: {},
      submitted: false,
      score: 0,
    },
  };
}

function loadSavedState(): LkpdState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<LkpdState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      identity: { ...base.identity, ...(parsed.identity || {}) },
      mission1: { ...base.mission1, ...(parsed.mission1 || {}) },
      mission2: { ...base.mission2, ...(parsed.mission2 || {}) },
      mission3: { ...base.mission3, ...(parsed.mission3 || {}) },
      mission4: { ...base.mission4, ...(parsed.mission4 || {}) },
      mission5: { ...base.mission5, ...(parsed.mission5 || {}) },
      mission6: { ...base.mission6, ...(parsed.mission6 || {}) },
      mission7: { ...base.mission7, ...(parsed.mission7 || {}) },
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<LkpdState>(() => loadSavedState());
  const [largeFont, setLargeFont] = useState(false);
  const [muted, setMuted] = useState(false);
  const [chartDataUrl, setChartDataUrl] = useState<string | null>(null);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [badgeToast, setBadgeToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [state]);

  useEffect(() => {
    if (largeFont) {
      document.documentElement.classList.add('font-large');
    } else {
      document.documentElement.classList.remove('font-large');
    }
  }, [largeFont]);

  useEffect(() => {
    soundEngine.muted = muted;
  }, [muted]);

  const showBadgeToast = useCallback((badgeId: string) => {
    const found = CONFIG.badges.find((b) => b.id === badgeId);
    if (!found) return;
    setBadgeToast(`Lencana Baru Terbuka: ${found.name}`);
    setTimeout(() => setBadgeToast(null), 3500);
  }, []);

  const advanceToStep = useCallback(
    (nextStep: number) => {
      setState((prev) => {
        const isNewProgress = nextStep > prev.maxUnlockedStep;
        const newBadges = [...prev.badges];
        let earnedNewBadge: string | null = null;

        const maybeAward = (id: string) => {
          if (!newBadges.includes(id)) {
            newBadges.push(id);
            earnedNewBadge = id;
          }
        };

        if (nextStep >= 2) maybeAward('b_mulai');
        if (nextStep >= 3) maybeAward('b_konsep');
        if (nextStep >= 4) maybeAward('b_lab');
        if (nextStep >= 5) maybeAward('b_hitung');
        if (nextStep >= 6) maybeAward('b_rekayasa');
        if (nextStep >= 8) maybeAward('b_tuntas');

        if (earnedNewBadge) {
          setTimeout(() => showBadgeToast(earnedNewBadge!), 80);
        }

        return {
          ...prev,
          currentStep: nextStep,
          maxUnlockedStep: Math.max(prev.maxUnlockedStep, nextStep),
          points: isNewProgress ? prev.points + 30 : prev.points,
          badges: newBadges,
        };
      });
      soundEngine.playSuccess();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [showBadgeToast]
  );

  const goBackStep = useCallback((prevStep: number) => {
    setState((prev) => ({ ...prev, currentStep: Math.max(0, prevStep) }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRecordLab = useCallback((rec: Omit<LabRecord, 'id' | 'trialNumber'>) => {
    setState((prev) => {
      const nextTrial = prev.mission3.records.length + 1;
      const newRecord: LabRecord = {
        ...rec,
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        trialNumber: nextTrial,
      };
      return {
        ...prev,
        points: prev.points + 10,
        mission3: {
          ...prev.mission3,
          records: [...prev.mission3.records, newRecord],
        },
      };
    });
    soundEngine.playRecord();
  }, []);

  const handleDeleteLab = useCallback((id: string) => {
    setState((prev) => {
      const filtered = prev.mission3.records
        .filter((r) => r.id !== id)
        .map((r, idx) => ({ ...r, trialNumber: idx + 1 }));
      return {
        ...prev,
        mission3: { ...prev.mission3, records: filtered },
      };
    });
  }, []);

  const handleConfirmReset = () => {
    const fresh = createInitialState();
    setState(fresh);
    setChartDataUrl(null);
    setResetConfirmOpen(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const progressPercent = Math.round((state.maxUnlockedStep / (CONFIG.missions.length - 1)) * 100);
  const currentLevel = getDetectiveLevel(state.points);

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7f3] text-[#16241c]">
      {/* Strict 3-Zone Top Bar */}
      <header className="bg-white border-b border-[#d4dfd4] px-4 md:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setState((p) => ({ ...p, currentStep: 0 }))}
            className="text-lg font-bold tracking-tight text-[#1b5e3a] whitespace-nowrap shrink-0 font-display text-left"
          >
            Jejak Kalor Jelbuk
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4b5e52]" aria-label="Navigasi utama">
            <button
              type="button"
              onClick={() => setState((p) => ({ ...p, currentStep: 0 }))}
              className="hover:text-[#16241c] hover:underline whitespace-nowrap shrink-0"
            >
              Beranda
            </button>
            <button
              type="button"
              disabled={state.maxUnlockedStep < 3}
              onClick={() => setState((p) => ({ ...p, currentStep: 3 }))}
              className="hover:text-[#16241c] hover:underline disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              Lab Maya
            </button>
            <button
              type="button"
              disabled={state.maxUnlockedStep < 8}
              onClick={() => setState((p) => ({ ...p, currentStep: 8 }))}
              className="hover:text-[#16241c] hover:underline disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              Rekap PDF
            </button>
            <button
              type="button"
              onClick={() => setTeacherOpen(true)}
              className="hover:text-[#16241c] hover:underline whitespace-nowrap shrink-0"
            >
              Panduan Guru
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3.5 py-2 text-xs font-semibold text-[#16241c] hover:bg-[#ebf1eb] whitespace-nowrap shrink-0"
            >
              Mulai Ulang
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-6 space-y-5">
        {/* Workspace Toolbar: Unboxed Metadata + Accessibility Controls + Progress */}
        <section aria-label="Progres misi dan pengaturan tampilan" className="rounded-xl border border-[#d4dfd4] bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4b5e52]">
              <span className="font-semibold text-[#16241c]">{CONFIG.school.name}</span>
              <span aria-hidden="true">·</span>
              <span>{CONFIG.school.gradePhase}</span>
              <span aria-hidden="true">·</span>
              <span>Topik: {CONFIG.school.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular font-semibold text-[#1b5e3a]">
                {state.points} Poin
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentLevel}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLargeFont((v) => !v)}
                aria-pressed={largeFont}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  largeFont
                    ? 'border-[#1b5e3a] bg-[#ebf1eb] text-[#1b5e3a]'
                    : 'border-[#dce4dc] bg-[#fafbfa] text-[#4b5e52] hover:text-[#16241c]'
                }`}
              >
                <Type className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{largeFont ? 'Teks Besar: Aktif' : 'Perbesar Teks'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-pressed={muted}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#dce4dc] bg-[#fafbfa] px-2.5 py-1.5 text-xs font-medium text-[#4b5e52] hover:text-[#16241c] whitespace-nowrap shrink-0"
              >
                {muted ? (
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#1b5e3a]" aria-hidden="true" />
                )}
                <span>{muted ? 'Suara Bisukan' : 'Suara Aktif'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTeacherOpen(true)}
                className="md:hidden inline-flex items-center rounded-lg border border-[#dce4dc] bg-[#fafbfa] px-2.5 py-1.5 text-xs font-medium text-[#1b5e3a]"
              >
                Info Guru
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#4b5e52]">
              <span>Peta Misi Petualangan ({CONFIG.missions[state.currentStep]?.title})</span>
              <span className="font-mono-tabular font-semibold">{progressPercent}% tercapai</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#ebf1eb] overflow-hidden">
              <div
                className="h-full bg-[#1b5e3a] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Horizontal Mission Stepper */}
          <nav aria-label="Tahapan misi" className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CONFIG.missions.map((m) => {
              const isCurrent = state.currentStep === m.id;
              const isDone = m.id < state.maxUnlockedStep;
              const isLocked = m.id > state.maxUnlockedStep;
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => setState((prev) => ({ ...prev, currentStep: m.id }))}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'border-[#1b5e3a] bg-[#1b5e3a] text-white'
                      : isDone
                      ? 'border-[#a7d7bc] bg-[#e6f4ec] text-[#14472c] hover:bg-[#d5eddf]'
                      : isLocked
                      ? 'border-[#e5ece5] bg-[#fafbfa] text-[#94a3b8] cursor-not-allowed'
                      : 'border-[#c8d8c8] bg-white text-[#16241c] hover:bg-[#f5f7f3]'
                  }`}
                >
                  {isDone && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>
                    {m.id}. {m.short}
                  </span>
                </button>
              );
            })}
          </nav>
        </section>

        {/* Badge Toast Notification */}
        {badgeToast && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-[#f0d199] bg-[#fef6e7] px-4 py-3 text-sm font-semibold text-[#6d3706]"
          >
            <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{badgeToast}</span>
          </div>
        )}

        {/* Active Mission Stage */}
        {state.currentStep === 0 && (
          <Mission0Identity
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(1)}
            onRecordLab={handleRecordLab}
            onDeleteLab={handleDeleteLab}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 1 && (
          <Mission1Problem
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(2)}
            onBack={() => goBackStep(0)}
            onRecordLab={handleRecordLab}
            onDeleteLab={handleDeleteLab}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 2 && (
          <Mission2Concept
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(3)}
            onBack={() => goBackStep(1)}
            onRecordLab={handleRecordLab}
            onDeleteLab={handleDeleteLab}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 3 && (
          <Mission3Lab
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(4)}
            onBack={() => goBackStep(2)}
            onRecordLab={handleRecordLab}
            onDeleteLab={handleDeleteLab}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 4 && (
          <Mission4Math
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(5)}
            onBack={() => goBackStep(3)}
            onChartReady={setChartDataUrl}
            onDownloadPdf={() => exportLkpdToPdf(state, chartDataUrl)}
            onDownloadHtml={downloadStandaloneHtmlFile}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 5 && (
          <Mission5Engineering
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(6)}
            onBack={() => goBackStep(4)}
            onChartReady={setChartDataUrl}
            onDownloadPdf={() => exportLkpdToPdf(state, chartDataUrl)}
            onDownloadHtml={downloadStandaloneHtmlFile}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 6 && (
          <Mission6Reflection
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(7)}
            onBack={() => goBackStep(5)}
            onChartReady={setChartDataUrl}
            onDownloadPdf={() => exportLkpdToPdf(state, chartDataUrl)}
            onDownloadHtml={downloadStandaloneHtmlFile}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 7 && (
          <Mission7Evaluation
            state={state}
            updateState={setState}
            onNext={() => advanceToStep(8)}
            onBack={() => goBackStep(6)}
            onChartReady={setChartDataUrl}
            onDownloadPdf={() => exportLkpdToPdf(state, chartDataUrl)}
            onDownloadHtml={downloadStandaloneHtmlFile}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
        {state.currentStep === 8 && (
          <Mission8Summary
            state={state}
            updateState={setState}
            onNext={() => {}}
            onBack={() => goBackStep(7)}
            onChartReady={setChartDataUrl}
            onDownloadPdf={() => exportLkpdToPdf(state, chartDataUrl)}
            onDownloadHtml={downloadStandaloneHtmlFile}
            onHintSound={() => soundEngine.playHint()}
            onSuccessSound={() => soundEngine.playSuccess()}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#d4dfd4] bg-white px-4 md:px-8 py-4 text-xs text-[#4b5e52]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>
            Media Pembelajaran IPA · {CONFIG.school.name} · {CONFIG.school.duration}
          </span>
          <button
            type="button"
            onClick={() => setTeacherOpen(true)}
            className="font-semibold text-[#1b5e3a] hover:underline"
          >
            Peta Konsep, Model Ilmiah & Panduan Guru
          </button>
        </div>
      </footer>

      {/* Teacher Modal */}
      <TeacherModal
        open={teacherOpen}
        onClose={() => setTeacherOpen(false)}
        onDownloadHtml={downloadStandaloneHtmlFile}
      />

      {/* Reset Confirmation Dialog (No window.confirm) */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-xl border border-[#d4dfd4] bg-white p-6 space-y-4 shadow-xl">
            <h2 id="reset-dialog-title" className="text-lg font-bold text-[#16241c]">
              Mulai Ulang LKPD?
            </h2>
            <p className="text-sm text-[#4b5e52]">
              Seluruh jawaban, data simulasi Lab Maya, dan lencana yang tersimpan di perangkat ini akan dihapus. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="rounded-lg border border-[#c8d8c8] bg-white px-4 py-2 text-xs font-semibold text-[#16241c] hover:bg-[#f5f7f3]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-lg bg-[#b45309] px-4 py-2 text-xs font-semibold text-white hover:bg-[#92400e]"
              >
                Ya, Hapus & Mulai Ulang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
