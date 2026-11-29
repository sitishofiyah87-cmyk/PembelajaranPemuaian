import React, { useEffect, useRef, useState } from 'react';
import { CONFIG } from '../config/curriculumConfig';
import { LabRecord, MaterialId } from '../types/lkpd';
import { Flame, Snowflake, PlusCircle, RotateCcw, Info } from 'lucide-react';

interface VirtualLabCanvasProps {
  onRecord: (record: Omit<LabRecord, 'id' | 'trialNumber'>) => void;
  recordedCount: number;
}

export const VirtualLabCanvas: React.FC<VirtualLabCanvasProps> = ({
  onRecord,
  recordedCount,
}) => {
  const [materialId, setMaterialId] = useState<MaterialId>('baja');
  const [l0Meters, setL0Meters] = useState<number>(2.0);
  const [tFinal, setTFinal] = useState<number>(125);
  const [justRecorded, setJustRecorded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);

  const material = CONFIG.materials.find((m) => m.id === materialId) || CONFIG.materials[3];
  const t0 = CONFIG.simulation.t0Celsius;
  const deltaT = tFinal - t0;
  // Model ilmiah pemuaian panjang: ΔL = L0 × α × ΔT
  const deltaLMeters = l0Meters * material.alpha * deltaT;
  const deltaLMm = deltaLMeters * 1000;
  const lFinalMeters = l0Meters + deltaLMeters;

  const statusLabel: 'Memuai' | 'Menyusut' | 'Tetap' =
    deltaT > 0 ? 'Memuai' : deltaT < 0 ? 'Menyusut' : 'Tetap';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let phase = 0;

    const renderFrame = () => {
      const dpr = window.devicePixelRatio || 1;
      const cssWidth = canvas.clientWidth || 680;
      const cssHeight = 360;
      if (canvas.width !== Math.floor(cssWidth * dpr) || canvas.height !== Math.floor(cssHeight * dpr)) {
        canvas.width = Math.floor(cssWidth * dpr);
        canvas.height = Math.floor(cssHeight * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Background natural parchment grid
      ctx.fillStyle = '#fbfcfa';
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      ctx.strokeStyle = '#e7ede7';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < cssWidth; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, cssHeight);
        ctx.stroke();
      }
      for (let gy = 0; gy < cssHeight; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(cssWidth, gy);
        ctx.stroke();
      }

      // Header inside canvas
      ctx.fillStyle = '#16241c';
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Dilatometer Lab Maya · Bahan: ${material.name}`, 16, 24);
      ctx.fillStyle = '#4b5e52';
      ctx.font = '400 11px "IBM Plex Mono", monospace';
      ctx.fillText(`α = ${material.alphaDisplay} | T₀ = ${t0} °C | Simulasi Ideal`, 16, 42);

      // Fixed left anchor block
      const anchorX = 36;
      const rodY = 128;
      const rodHeight = 28;
      // Base visual rod length proportional to L0 (0.5m..5.0m -> 110..290 px)
      const maxBasePx = Math.min(290, cssWidth * 0.44);
      const minBasePx = 100;
      const baseLengthPx =
        minBasePx +
        ((l0Meters - CONFIG.simulation.minL0Meters) /
          (CONFIG.simulation.maxL0Meters - CONFIG.simulation.minL0Meters)) *
          (maxBasePx - minBasePx);

      // Exaggerated visual shift on main bench (strictly labeled) + calibrated magnifier
      const benchDeltaPx = Math.max(-10, Math.min(34, deltaLMm * 1.4));
      const rodStartX = anchorX + 18;
      const initialEndX = rodStartX + baseLengthPx;
      const currentEndX = initialEndX + benchDeltaPx;

      // Support rail
      ctx.fillStyle = '#d4dfd4';
      ctx.fillRect(anchorX, rodY + rodHeight + 6, maxBasePx + 75, 6);

      // Anchor pillar
      ctx.fillStyle = '#2d3e34';
      ctx.fillRect(anchorX, rodY - 14, 18, rodHeight + 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.fillText('0', anchorX + 6, rodY + 4);

      // Heat or Ice source underneath rod
      const heatZoneW = baseLengthPx * 0.75;
      const heatStartX = rodStartX + baseLengthPx * 0.12;
      if (deltaT > 0) {
        const intensity = Math.min(1, deltaT / 180);
        const flameCount = 6;
        for (let i = 0; i < flameCount; i++) {
          const fx = heatStartX + (heatZoneW / (flameCount - 1)) * i;
          const flicker = prefersReducedMotion ? 0 : Math.sin(phase * 0.18 + i * 1.4) * 3;
          const fh = 12 + intensity * 16 + flicker;
          ctx.beginPath();
          ctx.moveTo(fx - 7, rodY + rodHeight + 30);
          ctx.quadraticCurveTo(fx, rodY + rodHeight + 30 - fh, fx + 7, rodY + rodHeight + 30);
          ctx.fillStyle = `rgba(217, 119, 6, ${0.35 + intensity * 0.5})`;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(fx - 3.5, rodY + rodHeight + 30);
          ctx.quadraticCurveTo(fx, rodY + rodHeight + 30 - fh * 0.6, fx + 3.5, rodY + rodHeight + 30);
          ctx.fillStyle = `rgba(245, 158, 11, ${0.55 + intensity * 0.4})`;
          ctx.fill();
        }
        ctx.fillStyle = '#9a3412';
        ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Pemanasan (+${deltaT} °C)`, heatStartX, rodY + rodHeight + 48);
      } else if (deltaT < 0) {
        ctx.fillStyle = '#bae6fd';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.2;
        ctx.fillRect(heatStartX, rodY + rodHeight + 16, heatZoneW, 14);
        ctx.strokeRect(heatStartX, rodY + rodHeight + 16, heatZoneW, 14);
        ctx.fillStyle = '#0369a1';
        ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Pendinginan (${deltaT} °C)`, heatStartX, rodY + rodHeight + 46);
      } else {
        ctx.fillStyle = '#4b5e52';
        ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Suhu Awal Lingkungan (25 °C)', heatStartX, rodY + rodHeight + 36);
      }

      // Draw Rod with thermal tint overlay
      const grad = ctx.createLinearGradient(rodStartX, rodY, rodStartX, rodY + rodHeight);
      grad.addColorStop(0, material.accentColor);
      grad.addColorStop(0.5, material.color);
      grad.addColorStop(1, '#1e293b');
      ctx.fillStyle = grad;
      ctx.fillRect(rodStartX, rodY, currentEndX - rodStartX, rodHeight);

      if (deltaT > 20) {
        const glowAlpha = Math.min(0.45, (deltaT - 20) / 380);
        ctx.fillStyle = `rgba(234, 88, 12, ${glowAlpha})`;
        ctx.fillRect(rodStartX, rodY, currentEndX - rodStartX, rodHeight);
      } else if (deltaT < 0) {
        ctx.fillStyle = 'rgba(14, 165, 233, 0.25)';
        ctx.fillRect(rodStartX, rodY, currentEndX - rodStartX, rodHeight);
      }

      ctx.strokeStyle = '#16241c';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(rodStartX, rodY, currentEndX - rodStartX, rodHeight);

      // Dashed initial L0 reference line
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(initialEndX, rodY - 18);
      ctx.lineTo(initialEndX, rodY + rodHeight + 10);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#334155';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText(`L₀=${l0Meters.toFixed(1)} m`, rodStartX + 8, rodY - 8);

      // === 40x Optical Magnifier Lens (Right side) ===
      const lensCenterX = Math.min(cssWidth - 108, Math.max(initialEndX + 88, cssWidth * 0.72));
      const lensCenterY = 128;
      const lensRadius = 64;

      // Connector line from rod tip to lens
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(currentEndX, rodY + rodHeight / 2);
      ctx.lineTo(lensCenterX - lensRadius, lensCenterY);
      ctx.stroke();

      // Lens circle clip
      ctx.save();
      ctx.beginPath();
      ctx.arc(lensCenterX, lensCenterY, lensRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.clip();

      // Scale inside magnifier: -4 mm to +24 mm mapped across lens
      const pxPerMm = 3.6;
      const zeroX = lensCenterX - 28; // position of 0 mm inside lens
      const tipX = zeroX + deltaLMm * pxPerMm;

      // Zoomed rod tip inside lens
      ctx.fillStyle = material.color;
      ctx.fillRect(lensCenterX - lensRadius, lensCenterY - 12, tipX - (lensCenterX - lensRadius), 24);

      // Millimeter ruler at bottom of lens
      const rulerY = lensCenterY + 24;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lensCenterX - lensRadius, rulerY);
      ctx.lineTo(lensCenterX + lensRadius, rulerY);
      ctx.stroke();

      for (let mm = -4; mm <= 24; mm += 2) {
        const tx = zeroX + mm * pxPerMm;
        const isMajor = mm % 4 === 0 || mm === 0;
        ctx.beginPath();
        ctx.moveTo(tx, rulerY);
        ctx.lineTo(tx, rulerY + (isMajor ? 8 : 4));
        ctx.strokeStyle = mm === 0 ? '#0369a1' : '#475569';
        ctx.stroke();
        if (isMajor && mm >= 0 && mm <= 20) {
          ctx.fillStyle = mm === 0 ? '#0369a1' : '#334155';
          ctx.font = '500 9px "IBM Plex Mono", monospace';
          ctx.fillText(`${mm}`, tx - 4, rulerY + 18);
        }
      }

      // 0 mm baseline marker
      ctx.save();
      ctx.setLineDash([3, 2]);
      ctx.strokeStyle = '#0369a1';
      ctx.beginPath();
      ctx.moveTo(zeroX, lensCenterY - 26);
      ctx.lineTo(zeroX, rulerY);
      ctx.stroke();
      ctx.restore();

      // Active pointer triangle
      ctx.fillStyle = deltaLMm >= 0 ? '#b45309' : '#0369a1';
      ctx.beginPath();
      ctx.moveTo(tipX, rulerY - 2);
      ctx.lineTo(tipX - 4, rulerY - 10);
      ctx.lineTo(tipX + 4, rulerY - 10);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#16241c';
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillText(
        `ΔL = ${deltaLMm >= 0 ? '+' : ''}${deltaLMm.toFixed(2)} mm`,
        lensCenterX - 44,
        lensCenterY - 28
      );

      ctx.restore();

      // Magnifier Brass Rim
      ctx.beginPath();
      ctx.arc(lensCenterX, lensCenterY, lensRadius, 0, Math.PI * 2);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.fillStyle = '#4b5e52';
      ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Lensa Pembesar Skala (mm)', lensCenterX - 60, lensCenterY + lensRadius + 16);

      // === Microscopic Particle View Panel (Bottom of Canvas) ===
      const panelX = 16;
      const panelY = 232;
      const panelW = cssWidth - 32;
      const panelH = 112;

      ctx.fillStyle = '#f1f5f0';
      ctx.strokeStyle = '#c8d8c8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#16241c';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Tampilan Mikroskopis Partikel Zat Padat', panelX + 12, panelY + 20);
      ctx.fillStyle = '#4b5e52';
      ctx.font = '400 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(
        'Ukuran partikel TETAP; semakin panas, getaran makin cepat & jarak antarpartikel melebar.',
        panelX + 12,
        panelY + 35
      );

      // Draw 6 x 2 particle lattice on left-center of panel
      const cols = 7;
      const rows = 2;
      // Spacing reacts visibly to temperature relative to 25°C
      const spacingFactor = 1 + (tFinal - 25) * 0.0018;
      const baseGapX = 24 * spacingFactor;
      const baseGapY = 22 * spacingFactor;
      const latticeStartX = panelX + 34;
      const latticeStartY = panelY + 58;
      const vibAmp = prefersReducedMotion ? 0 : 0.7 + ((tFinal - 10) / 215) * 3.4;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jitterX = Math.sin(phase * (0.25 + (tFinal / 200) * 0.35) + r * 2.1 + c * 1.7) * vibAmp;
          const jitterY = Math.cos(phase * (0.28 + (tFinal / 200) * 0.35) + r * 1.3 + c * 2.3) * vibAmp;
          const px = latticeStartX + c * baseGapX + jitterX;
          const py = latticeStartY + r * baseGapY + jitterY;

          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2); // Radius strictly constant!
          ctx.fillStyle = material.color;
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Live summary box on right inside particle panel
      if (cssWidth > 460) {
        const sumX = panelX + panelW - 220;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#d4dfd4';
        ctx.beginPath();
        ctx.roundRect(sumX, panelY + 44, 206, 56, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#4b5e52';
        ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`Status: ${statusLabel} (ΔT = ${deltaT >= 0 ? '+' : ''}${deltaT} °C)`, sumX + 10, panelY + 62);
        ctx.fillStyle = '#16241c';
        ctx.font = '600 12px "IBM Plex Mono", monospace';
        ctx.fillText(`L akhir = ${lFinalMeters.toFixed(5)} m`, sumX + 10, panelY + 84);
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        phase += 1;
        animRef.current = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (animRef.current !== null) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, [material, l0Meters, tFinal, deltaT, deltaLMm, lFinalMeters, statusLabel, t0]);

  const handleRecordClick = () => {
    onRecord({
      materialId: material.id,
      materialName: material.name,
      alpha: material.alpha,
      l0Meters,
      t0Celsius: t0,
      tFinalCelsius: tFinal,
      deltaTCelsius: deltaT,
      deltaLMm: Number(deltaLMm.toFixed(3)),
      lFinalMeters: Number(lFinalMeters.toFixed(6)),
      statusLabel,
    });
    setJustRecorded(true);
    setTimeout(() => setJustRecorded(false), 900);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Zone: Interactive Canvas Stage (7 cols on lg) */}
        <div className="lg:col-span-7 rounded-xl border border-[#d4dfd4] bg-white p-3">
          <canvas
            ref={canvasRef}
            className="w-full h-[360px] rounded-lg block"
            aria-label={`Simulasi Lab Maya Pemuaian untuk bahan ${material.name} dengan panjang awal ${l0Meters} meter dan suhu akhir ${tFinal} derajat Celsius`}
          />
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5e52] px-1">
            <span>
              Keterangan: Perbesaran skala ujung 40x agar pergeseran milimeter terbaca jelas.
            </span>
            <span className="font-mono-tabular font-medium text-[#16241c]">
              ΔL = {deltaLMm >= 0 ? '+' : ''}
              {deltaLMm.toFixed(2)} mm
            </span>
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck (5 cols on lg) */}
        <div className="lg:col-span-5 rounded-xl border border-[#d4dfd4] bg-white p-4 space-y-4">
          <div>
            <label
              htmlFor="lab-material-select"
              className="block text-xs font-semibold text-[#3b5244] mb-1.5"
            >
              1. Pilih Jenis Bahan
            </label>
            <select
              id="lab-material-select"
              value={materialId}
              onChange={(e) => setMaterialId(e.target.value as MaterialId)}
              className="w-full rounded-lg border border-[#c8d8c8] bg-[#fafbfa] px-3 py-2.5 text-sm font-medium text-[#16241c] focus:outline-none focus:ring-2 focus:ring-[#1b5e3a]"
            >
              {CONFIG.materials.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} (α = {m.alphaDisplay})
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#4b5e52]">
              Contoh lokal: {material.localUse}.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#3b5244] mb-1">
              <label htmlFor="lab-l0-slider">2. Panjang Awal (L₀)</label>
              <span className="font-mono-tabular text-sm text-[#16241c]">
                {l0Meters.toFixed(1)} m ({(l0Meters * 1000).toFixed(0)} mm)
              </span>
            </div>
            <input
              id="lab-l0-slider"
              type="range"
              min={CONFIG.simulation.minL0Meters}
              max={CONFIG.simulation.maxL0Meters}
              step={CONFIG.simulation.stepL0Meters}
              value={l0Meters}
              onChange={(e) => setL0Meters(parseFloat(e.target.value))}
              className="w-full lab-slider"
            />
            <div className="flex justify-between text-[11px] text-[#4b5e52] font-mono-tabular mt-1">
              <span>0,5 m</span>
              <span>2,5 m</span>
              <span>5,0 m</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#3b5244] mb-1">
              <label htmlFor="lab-temp-slider">3. Suhu Akhir (T)</label>
              <span className="font-mono-tabular text-sm text-[#16241c]">
                {tFinal} °C (ΔT = {deltaT >= 0 ? '+' : ''}
                {deltaT} °C)
              </span>
            </div>
            <input
              id="lab-temp-slider"
              type="range"
              min={CONFIG.simulation.minTCelsius}
              max={CONFIG.simulation.maxTCelsius}
              step={5}
              value={tFinal}
              onChange={(e) => setTFinal(parseInt(e.target.value, 10))}
              className="w-full lab-slider"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTFinal(10)}
                className="inline-flex items-center gap-1 rounded-md border border-[#bae6fd] bg-[#f0f9ff] px-2.5 py-1 text-xs font-medium text-[#0369a1] hover:bg-[#e0f2fe]"
              >
                <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                Dingin 10 °C
              </button>
              <button
                type="button"
                onClick={() => setTFinal(25)}
                className="inline-flex items-center gap-1 rounded-md border border-[#d4dfd4] bg-[#f5f7f3] px-2.5 py-1 text-xs font-medium text-[#16241c] hover:bg-[#ebf1eb]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Awal 25 °C
              </button>
              <button
                type="button"
                onClick={() => setTFinal(45)}
                className="inline-flex items-center gap-1 rounded-md border border-[#fde68a] bg-[#fffbeb] px-2.5 py-1 text-xs font-medium text-[#b45309] hover:bg-[#fef3c7]"
              >
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                Terik 45 °C
              </button>
              <button
                type="button"
                onClick={() => setTFinal(175)}
                className="inline-flex items-center gap-1 rounded-md border border-[#fed7aa] bg-[#fff7ed] px-2.5 py-1 text-xs font-medium text-[#9a3412] hover:bg-[#ffedd5]"
              >
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                Bara 175 °C
              </button>
            </div>
          </div>

          {/* Live Numeric Readout */}
          <div className="rounded-lg bg-[#f5f7f3] border border-[#dce4dc] p-3 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[#4b5e52] block">Status Benda</span>
              <strong className="text-sm text-[#16241c]">
                {statusLabel === 'Memuai' && '▲ Memuai (Bertambah)'}
                {statusLabel === 'Menyusut' && '▼ Menyusut (Memendek)'}
                {statusLabel === 'Tetap' && '● Ukuran Tetap'}
              </strong>
            </div>
            <div>
              <span className="text-[#4b5e52] block">Pertambahan Panjang (ΔL)</span>
              <strong className="font-mono-tabular text-sm text-[#1b5e3a]">
                {deltaLMm >= 0 ? '+' : ''}
                {deltaLMm.toFixed(2)} mm
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRecordClick}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b5e3a] ${
              justRecorded ? 'bg-[#15803d]' : 'bg-[#1b5e3a] hover:bg-[#14472c]'
            }`}
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            {justRecorded
              ? 'Data Simulasi Berhasil Direkam!'
              : `Rekam Data Simulasi (${recordedCount}/3 minimal)`}
          </button>
        </div>
      </div>

      {/* Simulation Assumptions Panel */}
      <div className="rounded-xl border border-[#d4dfd4] bg-[#ebf1eb] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1b5e3a] mb-2">
          <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Asumsi & Batasan Simulasi Lab Maya (Penting Dipahami)</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#3b5244] list-disc pl-4">
          {CONFIG.simulation.assumptions.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
