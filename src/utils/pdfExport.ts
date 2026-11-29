import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CONFIG } from '../config/curriculumConfig';
import { LkpdState } from '../types/lkpd';

export function getDetectiveLevel(points: number): string {
  if (points >= 180) return 'Detektif Sains Utama (Ahli Pemuaian)';
  if (points >= 120) return 'Detektif Sains Madya';
  if (points >= 60) return 'Detektif Sains Muda';
  return 'Detektif Pemula';
}

export function exportLkpdToPdf(state: LkpdState, chartDataUrl?: string | null) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 15;
  const maxTextW = pageW - margin * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageH - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(14);
    doc.setFillColor(235, 241, 235);
    doc.rect(margin, y, maxTextW, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(27, 94, 58);
    doc.text(title, margin + 3, y + 5.2);
    y += 11;
    doc.setTextColor(22, 36, 28);
  };

  const addWrappedParagraph = (label: string, value: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    const cleanVal = value && value.trim().length > 0 ? value.trim() : '-';
    const lines = doc.splitTextToSize(cleanVal, maxTextW - 2);
    ensureSpace(6 + lines.length * 4.6);

    doc.text(label, margin, y);
    y += 4.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(lines, margin + 2, y);
    y += lines.length * 4.5 + 2.5;
  };

  // === Header Banner ===
  doc.setFillColor(27, 94, 58);
  doc.rect(0, 0, pageW, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`LKPD DIGITAL STEM & LAB MAYA — ${CONFIG.school.name}`, margin, 11.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `${CONFIG.school.subject} · ${CONFIG.school.gradePhase} · Topik: ${CONFIG.school.topic}`,
    margin,
    18.5
  );
  doc.text(`Tema: Detektif Sains · Konteks: ${CONFIG.school.localContext}`, margin, 24);

  y = 35;
  doc.setTextColor(22, 36, 28);

  // === Identitas Siswa ===
  addSectionHeading('0. Identitas Siswa & Capaian Detektif');
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: { fontSize: 9, cellPadding: 2.5, textColor: [22, 36, 28] },
    headStyles: { fillColor: [235, 241, 235], textColor: [27, 94, 58], fontStyle: 'bold' },
    body: [
      ['Nama Siswa', state.identity.name || '-', 'Kelas / Absen', `${state.identity.studentClass || '-'} / No. ${state.identity.absentNumber || '-'}`],
      ['Tanggal Pengerjaan', state.identity.date || '-', 'Level & Poin', `${getDetectiveLevel(state.points)} (${state.points} poin)`],
      ['Skor Evaluasi Akhir', `${state.mission7.score} / 100`, 'Lencana Diraih', `${state.badges.length} dari ${CONFIG.badges.length} lencana`],
    ],
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

  // === Tujuan Pembelajaran ===
  addSectionHeading('Tujuan Pembelajaran');
  CONFIG.learningObjectives.forEach((tp, i) => {
    addWrappedParagraph(`TP ${i + 1}:`, tp);
  });

  // === Misi 1 ===
  addSectionHeading('Misi 1 · Temukan Masalah & Dugaan Awal');
  addWrappedParagraph('Pertanyaan Penyelidikan Siswa:', state.mission1.inquiryQuestion);
  const hypObj = CONFIG.mission1.hypotheses.find((h) => h.id === state.mission1.initialHypothesis);
  addWrappedParagraph('Dugaan Awal (Hipotesis):', hypObj ? `${hypObj.id} — ${hypObj.label}` : state.mission1.initialHypothesis);

  // === Misi 2 ===
  addSectionHeading('Misi 2 · Pemahaman Konsep & Contoh Lingkungan Sekitar');
  const matchRows = CONFIG.mission2.localExamples.map((ex) => [
    ex.title,
    state.mission2.matches[ex.id] ? `Muai ${state.mission2.matches[ex.id]}` : '-',
    `Muai ${ex.correctType}`,
  ]);
  ensureSpace(35);
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'striped',
    styles: { fontSize: 8.5, cellPadding: 2.2 },
    headStyles: { fillColor: [27, 94, 58], textColor: [255, 255, 255] },
    head: [['Peristiwa Lokal Jelbuk', 'Jawaban Siswa', 'Konsep Tepat']],
    body: matchRows,
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

  // === Misi 3 ===
  addSectionHeading('Misi 3 · Eksperimen Lab Maya (Data Simulasi)');
  addWrappedParagraph('Variabel Bebas:', state.mission3.varBebas);
  addWrappedParagraph('Variabel Terikat:', state.mission3.varTerikat);
  addWrappedParagraph('Variabel Kontrol:', state.mission3.varKontrol);

  ensureSpace(40);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 94, 82);
  doc.text('Catatan: Tabel berikut berisi DATA SIMULASI dari model matematis ΔL = L0 · α · ΔT.', margin, y);
  y += 4;
  doc.setTextColor(22, 36, 28);

  const labRows =
    state.mission3.records.length > 0
      ? state.mission3.records.map((r) => [
          `#${r.trialNumber}`,
          r.materialName,
          `${r.l0Meters.toFixed(1)} m`,
          `${r.tFinalCelsius} °C`,
          `${r.deltaTCelsius >= 0 ? '+' : ''}${r.deltaTCelsius} °C`,
          `${r.deltaLMm >= 0 ? '+' : ''}${r.deltaLMm.toFixed(2)} mm`,
          r.statusLabel,
        ])
      : [['-', 'Belum ada data simulasi direkam', '-', '-', '-', '-', '-']];

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 2.2 },
    headStyles: { fillColor: [27, 94, 58], textColor: [255, 255, 255] },
    head: [['Uji', 'Bahan', 'L0', 'T Akhir', 'ΔT', 'ΔL (Simulasi)', 'Status']],
    body: labRows,
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 5;
  addWrappedParagraph('Catatan Pengamatan Lab Maya:', state.mission3.observationNote);

  // === Misi 4 ===
  addSectionHeading('Misi 4 · Olah Data Grafik & Perhitungan');
  if (chartDataUrl) {
    ensureSpace(78);
    try {
      doc.addImage(chartDataUrl, 'PNG', margin, y, maxTextW, 74);
      y += 78;
    } catch {
      addWrappedParagraph('Grafik:', 'Grafik tersedia pada tampilan layar interaktif.');
    }
  }
  addWrappedParagraph('Hasil Hitung Kasus 1 (Baja Pandai Besi, target 2,4 mm):', `${state.mission4.calc1Input || '-'} mm`);
  addWrappedParagraph('Hasil Hitung Kasus 2 (Kabel Tembaga, target 17 mm):', `${state.mission4.calc2Input || '-'} mm`);
  addWrappedParagraph('Interpretasi Pola Grafik:', state.mission4.patternInterpretation);

  // === Misi 5 ===
  addSectionHeading('Misi 5 · Rancangan Solusi Rekayasa Desa');
  addWrappedParagraph('Perhitungan Pemuaian Jembatan Baja (10 m, ΔT 25 °C):', `${state.mission5.gapCalcInput || '-'} mm`);
  const designObj = CONFIG.mission5.designOptions.find((d) => d.id === state.mission5.designChoice);
  addWrappedParagraph('Pilihan Rancangan:', designObj ? `${designObj.id} — ${designObj.label}` : state.mission5.designChoice);
  addWrappedParagraph('Alasan Ilmiah:', state.mission5.designReason);
  addWrappedParagraph('Prediksi Jika Tanpa Celah Pemuaian:', state.mission5.noGapPrediction);

  // === Misi 6 ===
  addSectionHeading('Misi 6 · Simpulan & Refleksi Diri');
  addWrappedParagraph('Hasil Uji Hipotesis Awal:', state.mission6.hypothesisVerdict);
  addWrappedParagraph('Penjelasan Kesimpulan:', state.mission6.hypothesisExplanation);
  addWrappedParagraph('Kaitan dengan Mata Pencaharian Sekitar:', state.mission6.localConnection);
  addWrappedParagraph('Refleksi Pemahaman Diri:', state.mission6.selfConfidence || '-');

  // === Misi 7 ===
  addSectionHeading('Misi 7 · Evaluasi Akhir');
  const evalRows = CONFIG.mission7.questions.map((q, idx) => {
    const ansIdx = state.mission7.answers[q.id];
    const studentAns = typeof ansIdx === 'number' ? q.options[ansIdx] : 'Belum dijawab';
    const isCorrect = ansIdx === q.correctIndex;
    return [
      `${idx + 1}`,
      q.question,
      studentAns,
      isCorrect ? 'Benar' : `Salah (Kunci: ${q.options[q.correctIndex]})`,
    ];
  });
  ensureSpace(45);
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: 'striped',
    styles: { fontSize: 8, cellPadding: 2.2 },
    headStyles: { fillColor: [27, 94, 58], textColor: [255, 255, 255] },
    columnStyles: { 0: { cellWidth: 10 }, 1: { cellWidth: 68 }, 2: { cellWidth: 52 }, 3: { cellWidth: 50 } },
    head: [['No', 'Pertanyaan', 'Jawaban Siswa', 'Status']],
    body: evalRows,
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

  // === Lencana & Cetak ===
  ensureSpace(22);
  const badgeNames = CONFIG.badges
    .filter((b) => state.badges.includes(b.id))
    .map((b) => b.name)
    .join(', ');
  addWrappedParagraph('Lencana yang Diperoleh:', badgeNames || 'Belum ada lencana');

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 94, 82);
  const nowStr = new Date().toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  });
  doc.text(`Dicetak otomatis pada ${nowStr} melalui Media Pembelajaran Interaktif ${CONFIG.school.name}`, margin, y + 4);

  const safeName = (state.identity.name || 'Siswa')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_');
  doc.save(`LKPD_Pemuaian_${safeName}.pdf`);
}
