import React, { useEffect, useRef } from 'react';
import { CONFIG } from '../config/curriculumConfig';
import { LabRecord } from '../types/lkpd';

interface DataChartCanvasProps {
  records: LabRecord[];
  onChartReady?: (dataUrl: string) => void;
}

export const DataChartCanvas: React.FC<DataChartCanvasProps> = ({
  records,
  onChartReady,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = 680;
    const height = 310;
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Clean white background for crisp PDF embedding
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Title
    ctx.fillStyle = '#16241c';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Grafik Data Simulasi: Perubahan Suhu (ΔT) vs Pertambahan Panjang (ΔL)', 56, 26);

    const padLeft = 64;
    const padRight = 155;
    const padTop = 46;
    const padBottom = 48;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    // Bounds
    const minDT = Math.min(-20, ...records.map((r) => r.deltaTCelsius));
    const maxDT = Math.max(100, ...records.map((r) => r.deltaTCelsius), 200);
    const minDL = Math.min(-2, ...records.map((r) => r.deltaLMm));
    const safeMaxDL = Math.max(5, ...records.map((r) => r.deltaLMm + 2));

    const mapX = (dt: number) => padLeft + ((dt - minDT) / (maxDT - minDT || 1)) * plotW;
    const mapY = (dl: number) => padTop + plotH - ((dl - minDL) / (safeMaxDL - minDL || 1)) * plotH;

    // Grid
    ctx.strokeStyle = '#e5ece5';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = padTop + (plotH / 5) * i;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(padLeft + plotW, y);
      ctx.stroke();

      const val = safeMaxDL - ((safeMaxDL - minDL) / 5) * i;
      ctx.fillStyle = '#4b5e52';
      ctx.font = '400 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(1), padLeft - 8, y + 3);
    }

    for (let i = 0; i <= 5; i++) {
      const x = padLeft + (plotW / 5) * i;
      ctx.beginPath();
      ctx.moveTo(x, padTop);
      ctx.lineTo(x, padTop + plotH);
      ctx.stroke();

      const val = minDT + ((maxDT - minDT) / 5) * i;
      ctx.fillStyle = '#4b5e52';
      ctx.font = '400 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(val)}`, x, padTop + plotH + 16);
    }

    // Zero axes highlight
    if (minDL <= 0 && safeMaxDL >= 0) {
      const y0 = mapY(0);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padLeft, y0);
      ctx.lineTo(padLeft + plotW, y0);
      ctx.stroke();
    }

    // Plot border
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padLeft, padTop, plotW, plotH);

    // Axis titles
    ctx.textAlign = 'center';
    ctx.fillStyle = '#16241c';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Perubahan Suhu ΔT (°C)', padLeft + plotW / 2, height - 10);

    ctx.save();
    ctx.translate(18, padTop + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('ΔL (mm)', 0, 0);
    ctx.restore();

    // Draw points grouped by material
    const usedMaterials = new Set(records.map((r) => r.materialId));
    CONFIG.materials.forEach((mat) => {
      if (!usedMaterials.has(mat.id)) return;
      const pts = records
        .filter((r) => r.materialId === mat.id)
        .sort((a, b) => a.deltaTCelsius - b.deltaTCelsius);

      if (pts.length > 1) {
        ctx.strokeStyle = mat.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const px = mapX(p.deltaTCelsius);
          const py = mapY(p.deltaLMm);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      pts.forEach((p) => {
        const px = mapX(p.deltaTCelsius);
        const py = mapY(p.deltaLMm);
        ctx.fillStyle = mat.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;

        ctx.beginPath();
        if (mat.shapeMarker === 'square') {
          ctx.rect(px - 5, py - 5, 10, 10);
        } else if (mat.shapeMarker === 'triangle') {
          ctx.moveTo(px, py - 6);
          ctx.lineTo(px + 5.5, py + 4.5);
          ctx.lineTo(px - 5.5, py + 4.5);
          ctx.closePath();
        } else if (mat.shapeMarker === 'diamond') {
          ctx.moveTo(px, py - 6);
          ctx.lineTo(px + 6, py);
          ctx.lineTo(px, py + 6);
          ctx.lineTo(px - 6, py);
          ctx.closePath();
        } else {
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#16241c';
        ctx.font = '500 9px "IBM Plex Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`#${p.trialNumber} (${p.deltaLMm.toFixed(2)})`, px + 7, py - 4);
      });
    });

    // Legend on right
    const legX = padLeft + plotW + 14;
    let legY = padTop + 12;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#16241c';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Legenda Bahan', legX, legY);
    legY += 18;

    CONFIG.materials.forEach((mat) => {
      ctx.fillStyle = mat.color;
      ctx.beginPath();
      ctx.arc(legX + 6, legY - 3, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = usedMaterials.has(mat.id) ? '#16241c' : '#94a3b8';
      ctx.font = '400 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(mat.name, legX + 16, legY);
      legY += 18;
    });

    ctx.fillStyle = '#64748b';
    ctx.font = 'italic 9px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Sumber: Data Simulasi', legX, padTop + plotH - 4);

    ctx.restore();

    if (onChartReady) {
      try {
        onChartReady(canvas.toDataURL('image/png'));
      } catch {
        // Ignore if tainted
      }
    }
  }, [records, onChartReady]);

  return (
    <div className="rounded-xl border border-[#d4dfd4] bg-white p-3">
      <canvas
        ref={canvasRef}
        className="w-full max-w-[680px] h-auto mx-auto block"
        aria-label="Grafik otomatis hubungan perubahan suhu dan pertambahan panjang dari data simulasi"
      />
    </div>
  );
};
