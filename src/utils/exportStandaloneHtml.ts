import { CONFIG } from '../config/curriculumConfig';

export function downloadStandaloneHtmlFile() {
  const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Jejak Kalor Jelbuk — Lab Maya Pemuaian (${CONFIG.school.name})</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js" defer></script>
<style>
  :root {
    --bg: #f5f7f3;
    --surface: #ffffff;
    --tint: #ebf1eb;
    --border: #d4dfd4;
    --text: #16241c;
    --muted: #4b5e52;
    --primary: #1b5e3a;
    --primary-dark: #14472c;
    --amber: #b45309;
    --sky: #0369a1;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.55;
  }
  html.font-large { font-size: 18px; }
  @media (prefers-reduced-motion: reduce) {
    * { transition: none !important; animation: none !important; }
  }
  header {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 12px 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand { font-weight: 700; font-size: 1.05rem; color: var(--primary); }
  .toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  main { max-width: 1020px; margin: 20px auto; padding: 0 16px 48px; }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 16px;
  }
  .tint-box {
    background: var(--tint);
    border: 1px solid #c8d8c8;
    border-radius: 10px;
    padding: 14px;
  }
  .stepper {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 8px;
    margin-bottom: 14px;
  }
  .step-btn {
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 0.78rem;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
  }
  .step-btn.active { background: var(--primary); color: #fff; border-color: var(--primary); }
  .step-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    padding: 10px 16px;
    border-radius: 8px;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
  }
  .btn-primary { background: var(--primary); color: #fff; border-color: var(--primary); }
  .btn-primary:hover { background: var(--primary-dark); }
  input[type="text"], input[type="number"], select, textarea {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #c8d8c8;
    border-radius: 8px;
    font-size: 0.9rem;
    font-family: inherit;
    background: #fafbfa;
  }
  label { display: block; font-size: 0.82rem; font-weight: 600; margin-bottom: 4px; color: #3b5244; }
  .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
  table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
  th, td { border: 1px solid var(--border); padding: 8px; text-align: left; }
  th { background: var(--tint); }
  .err { background: #fef6e7; border: 1px solid #f0d199; color: #6d3706; padding: 10px 12px; border-radius: 8px; font-size: 0.82rem; margin-top: 10px; }
  .ok { background: #e6f4ec; border: 1px solid #a7d7bc; color: #14472c; padding: 10px 12px; border-radius: 8px; font-size: 0.82rem; margin-top: 10px; }
  .nav-row { display: flex; justify-content: space-between; gap: 12px; margin-top: 18px; padding-top: 14px; border-top: 1px solid #e5ece5; }
  canvas { width: 100%; height: auto; border-radius: 8px; border: 1px solid var(--border); background: #fff; }
</style>
</head>
<body>
<header>
  <div class="brand">Jejak Kalor Jelbuk · ${CONFIG.school.name}</div>
  <div class="toolbar">
    <span id="hud-info" style="font-size:0.8rem;color:var(--muted);">Poin: 0</span>
    <button type="button" class="btn" id="btn-font">Ukuran Teks</button>
    <button type="button" class="btn" id="btn-reset">Mulai Ulang</button>
  </div>
</header>
<main>
  <div class="stepper" id="stepper"></div>
  <div id="stage-container"></div>
</main>
<script>
// === KONFIGURASI GURU (MUDAH DIEDIT) ===
const CONFIG = ${JSON.stringify(CONFIG, null, 2)};
const STORAGE_KEY = 'lkpd_pemuaian_jelbuk_standalone_v1';

const defaultState = () => ({
  step: 0,
  maxStep: 0,
  points: 0,
  identity: { name: '', studentClass: '', absent: '', date: new Date().toLocaleDateString('id-ID', { dateStyle: 'long' }) },
  m1: { question: '', hypothesis: '' },
  m2: { matches: {}, quiz: {}, checked: false },
  m3: { bebas: '', terikat: '', kontrol: '', records: [], note: '' },
  m4: { c1: '', c2: '', interp: '' },
  m5: { gap: '', choice: '', reason: '', pred: '' },
  m6: { verdict: '', exp: '', local: '', conf: '' },
  m7: { ans: {}, submitted: false, score: 0 }
});

let state = defaultState();
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) state = Object.assign(defaultState(), JSON.parse(saved));
} catch (e) {}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  document.getElementById('hud-info').textContent = 'Poin: ' + state.points + ' · Misi ' + state.step + '/8';
}

document.getElementById('btn-font').onclick = () => document.documentElement.classList.toggle('font-large');
document.getElementById('btn-reset').onclick = () => {
  if (confirm('Hapus seluruh jawaban dan mulai ulang dari awal?')) {
    state = defaultState();
    saveState();
    render();
  }
};

function goStep(s) {
  state.step = s;
  if (s > state.maxStep) {
    state.maxStep = s;
    state.points += 25;
  }
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderStepper() {
  const el = document.getElementById('stepper');
  el.innerHTML = '';
  CONFIG.missions.forEach((m) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'step-btn' + (state.step === m.id ? ' active' : '');
    b.textContent = m.id + '. ' + m.short;
    b.disabled = m.id > state.maxStep;
    b.onclick = () => { state.step = m.id; saveState(); render(); };
    el.appendChild(b);
  });
}

function drawLabCanvas(matId, l0, tFinal) {
  const canvas = document.getElementById('lab-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const mat = CONFIG.materials.find(m => m.id === matId) || CONFIG.materials[3];
  const dt = tFinal - CONFIG.simulation.t0Celsius;
  const dlMm = l0 * mat.alpha * dt * 1000;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fbfcfa';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#16241c';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('Dilatometer Lab Maya: ' + mat.name + ' (α = ' + mat.alphaDisplay + ')', 16, 26);
  ctx.fillStyle = '#4b5e52';
  ctx.font = '12px monospace';
  ctx.fillText('L0 = ' + l0.toFixed(1) + ' m | T = ' + tFinal + ' °C | ΔT = ' + (dt >= 0 ? '+' : '') + dt + ' °C | ΔL = ' + (dlMm >= 0 ? '+' : '') + dlMm.toFixed(2) + ' mm', 16, 48);

  const baseW = 140 + ((l0 - 0.5) / 4.5) * 240;
  const shiftPx = Math.max(-10, Math.min(35, dlMm * 1.5));
  ctx.fillStyle = '#334155';
  ctx.fillRect(24, 90, 14, 52);
  ctx.fillStyle = mat.color;
  ctx.fillRect(38, 102, baseW + shiftPx, 28);
  ctx.strokeStyle = '#16241c';
  ctx.strokeRect(38, 102, baseW + shiftPx, 28);

  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = '#64748b';
  ctx.beginPath();
  ctx.moveTo(38 + baseW, 84);
  ctx.lineTo(38 + baseW, 148);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = dt > 0 ? '#b45309' : dt < 0 ? '#0369a1' : '#4b5e52';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(dt > 0 ? '▲ Benda Memuai (+' + dlMm.toFixed(2) + ' mm)' : dt < 0 ? '▼ Benda Menyusut (' + dlMm.toFixed(2) + ' mm)' : '● Suhu Awal (0.00 mm)', 38, 178);
}

function drawChartCanvas() {
  const canvas = document.getElementById('chart-canvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#16241c';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('Grafik Data Simulasi: ΔT (°C) vs ΔL (mm)', 50, 24);
  const padL = 55, padB = 40, padT = 40, padR = 30;
  const pw = w - padL - padR, ph = h - padT - padB;
  ctx.strokeStyle = '#334155';
  ctx.strokeRect(padL, padT, pw, ph);
  const recs = state.m3.records;
  if (recs.length === 0) return canvas.toDataURL('image/png');
  const maxDT = Math.max(100, ...recs.map(r => r.deltaTCelsius), 200);
  const minDT = Math.min(-20, ...recs.map(r => r.deltaTCelsius));
  const maxDL = Math.max(5, ...recs.map(r => r.deltaLMm + 2));
  const minDL = Math.min(-2, ...recs.map(r => r.deltaLMm));
  recs.forEach((r) => {
    const x = padL + ((r.deltaTCelsius - minDT) / (maxDT - minDT || 1)) * pw;
    const y = padT + ph - ((r.deltaLMm - minDL) / (maxDL - minDL || 1)) * ph;
    const mat = CONFIG.materials.find(m => m.id === r.materialId);
    ctx.fillStyle = mat ? mat.color : '#1b5e3a';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16241c';
    ctx.font = '10px monospace';
    ctx.fillText('#' + r.trialNumber + ' (' + r.deltaLMm.toFixed(2) + ')', x + 7, y - 3);
  });
  return canvas.toDataURL('image/png');
}

function render() {
  renderStepper();
  saveState();
  const root = document.getElementById('stage-container');
  const s = state.step;

  if (s === 0) {
    root.innerHTML = \`
      <div class="card">
        <p style="font-size:0.8rem;font-weight:700;color:var(--primary)">\${CONFIG.school.name} · \${CONFIG.school.subject} · \${CONFIG.school.gradePhase}</p>
        <h2>Detektif Sains: Misteri Pemuaian Zat</h2>
        <p>\${CONFIG.mascot.intro}</p>
        <div class="grid-2">
          <div><label>Nama Lengkap *</label><input type="text" id="i-name" value="\${state.identity.name}"></div>
          <div><label>Kelas *</label><input type="text" id="i-class" placeholder="Contoh: VII A" value="\${state.identity.studentClass}"></div>
          <div><label>No. Absen *</label><input type="number" id="i-abs" value="\${state.identity.absent}"></div>
          <div><label>Tanggal</label><input type="text" readonly value="\${state.identity.date}"></div>
        </div>
        <div id="err-0"></div>
        <div class="nav-row"><span></span><button type="button" class="btn btn-primary" id="next-0">Mulai Misi 1</button></div>
      </div>\`;
    document.getElementById('next-0').onclick = () => {
      state.identity.name = document.getElementById('i-name').value.trim();
      state.identity.studentClass = document.getElementById('i-class').value.trim();
      state.identity.absent = document.getElementById('i-abs').value.trim();
      if (!state.identity.name || !state.identity.studentClass || !state.identity.absent) {
        document.getElementById('err-0').innerHTML = '<div class="err">Lengkapi Nama, Kelas, dan Absen.</div>';
        return;
      }
      goStep(1);
    };
  } else if (s === 1) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 1 · Temukan Masalah</h2>
        <div class="tint-box" style="white-space:pre-line;font-size:0.9rem;">\${CONFIG.mission1.story}</div>
        <div style="margin-top:14px;">
          <label>Pertanyaan Penyelidikanmu *</label>
          <textarea id="m1-q" rows="3">\${state.m1.question}</textarea>
        </div>
        <div style="margin-top:12px;">
          <label>Pilih Dugaan Awal (Hipotesis) *</label>
          \${CONFIG.mission1.hypotheses.map(h => \`
            <div style="margin:6px 0;"><label style="font-weight:400;display:flex;gap:8px;align-items:flex-start;">
              <input type="radio" name="m1h" value="\${h.id}" \${state.m1.hypothesis === h.id ? 'checked' : ''} style="width:auto;margin-top:4px;">
              <span><b>\${h.id}.</b> \${h.label}</span>
            </label></div>\`).join('')}
        </div>
        <div id="err-1"></div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(0)">Kembali</button><button type="button" class="btn btn-primary" id="next-1">Lanjut Misi 2</button></div>
      </div>\`;
    document.getElementById('next-1').onclick = () => {
      state.m1.question = document.getElementById('m1-q').value.trim();
      const sel = document.querySelector('input[name="m1h"]:checked');
      state.m1.hypothesis = sel ? sel.value : '';
      if (state.m1.question.length < 8 || !state.m1.hypothesis) {
        document.getElementById('err-1').innerHTML = '<div class="err">Isi pertanyaan dan pilih hipotesis terlebih dahulu.</div>';
        return;
      }
      goStep(2);
    };
  } else if (s === 2) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 2 · Pelajari Konsep & Contoh Lokal</h2>
        <div class="tint-box" style="margin-bottom:14px;font-size:0.88rem;">
          <b>Konsep Inti:</b> Pemuaian terjadi saat suhu naik karena partikel bergetar lebih cepat dan jaraknya melebar (ukuran partikel tetap!). Rumus muai panjang: <code>ΔL = L₀ · α · ΔT</code>.
        </div>
        <h3>Cocokkan Peristiwa Lingkungan Sekitar:</h3>
        \${CONFIG.mission2.localExamples.map(ex => \`
          <div style="margin-bottom:10px;padding:10px;border:1px solid var(--border);border-radius:8px;">
            <b>\${ex.title}</b><br><small>\${ex.description}</small>
            <select id="match-\${ex.id}" style="margin-top:6px;">
              <option value="">Pilih jenis pemuaian...</option>
              <option value="panjang" \${state.m2.matches[ex.id]==='panjang'?'selected':''}>Muai Panjang</option>
              <option value="luas" \${state.m2.matches[ex.id]==='luas'?'selected':''}>Muai Luas</option>
              <option value="volume" \${state.m2.matches[ex.id]==='volume'?'selected':''}>Muai Volume</option>
            </select>
          </div>\`).join('')}
        <div id="err-2"></div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(1)">Kembali</button><button type="button" class="btn btn-primary" id="next-2">Lanjut Misi 3 (Lab Maya)</button></div>
      </div>\`;
    document.getElementById('next-2').onclick = () => {
      let ok = true;
      CONFIG.mission2.localExamples.forEach(ex => {
        const v = document.getElementById('match-' + ex.id).value;
        state.m2.matches[ex.id] = v;
        if (!v) ok = false;
      });
      if (!ok) {
        document.getElementById('err-2').innerHTML = '<div class="err">Lengkapi semua pasangan jenis pemuaian.</div>';
        return;
      }
      goStep(3);
    };
  } else if (s === 3) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 3 · Lab Maya Dilatometer</h2>
        <div class="grid-2" style="margin-bottom:12px;">
          <div><label>Variabel Bebas</label><input type="text" id="v-bebas" placeholder="Contoh: Suhu Akhir / Jenis Bahan" value="\${state.m3.bebas}"></div>
          <div><label>Variabel Terikat</label><input type="text" id="v-terikat" placeholder="Contoh: Pertambahan Panjang ΔL" value="\${state.m3.terikat}"></div>
          <div><label>Variabel Kontrol</label><input type="text" id="v-kontrol" placeholder="Contoh: Panjang Awal L0" value="\${state.m3.kontrol}"></div>
        </div>
        <canvas id="lab-canvas" width="660" height="200"></canvas>
        <div class="grid-2" style="margin-top:12px;">
          <div><label>Bahan</label><select id="sim-mat">\${CONFIG.materials.map(m => \`<option value="\${m.id}">\${m.name} (\${m.alphaDisplay})</option>\`).join('')}</select></div>
          <div><label>Panjang Awal L₀: <span id="lbl-l0">2.0 m</span></label><input type="range" id="sim-l0" min="0.5" max="5" step="0.5" value="2"></div>
          <div><label>Suhu Akhir T: <span id="lbl-t">125 °C</span></label><input type="range" id="sim-t" min="10" max="225" step="5" value="125"></div>
          <div style="display:flex;align-items:end;"><button type="button" class="btn btn-primary" id="btn-rec" style="width:100%;justify-content:center;">Rekam Data Simulasi (\${state.m3.records.length}/3)</button></div>
        </div>
        <div class="tint-box" style="margin-top:12px;font-size:0.78rem;"><b>Asumsi Simulasi:</b> \${CONFIG.simulation.assumptions.join(' ')}</div>
        <table style="margin-top:12px;">
          <thead><tr><th>Uji</th><th>Bahan</th><th>L₀ (m)</th><th>T (°C)</th><th>ΔT (°C)</th><th>ΔL Simulasi (mm)</th></tr></thead>
          <tbody>\${state.m3.records.map(r => \`<tr><td>#\${r.trialNumber}</td><td>\${r.materialName}</td><td>\${r.l0Meters}</td><td>\${r.tFinalCelsius}</td><td>\${r.deltaTCelsius}</td><td>\${r.deltaLMm.toFixed(2)}</td></tr>\`).join('') || '<tr><td colspan="6">Belum ada data simulasi.</td></tr>'}</tbody>
        </table>
        <div style="margin-top:12px;"><label>Catatan Pengamatan Lab Maya *</label><textarea id="m3-note" rows="2">\${state.m3.note}</textarea></div>
        <div id="err-3"></div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(2)">Kembali</button><button type="button" class="btn btn-primary" id="next-3">Lanjut Misi 4</button></div>
      </div>\`;
    const updateSim = () => {
      const mat = document.getElementById('sim-mat').value;
      const l0 = parseFloat(document.getElementById('sim-l0').value);
      const t = parseInt(document.getElementById('sim-t').value, 10);
      document.getElementById('lbl-l0').textContent = l0.toFixed(1) + ' m';
      document.getElementById('lbl-t').textContent = t + ' °C';
      drawLabCanvas(mat, l0, t);
    };
    document.getElementById('sim-mat').onchange = updateSim;
    document.getElementById('sim-l0').oninput = updateSim;
    document.getElementById('sim-t').oninput = updateSim;
    updateSim();
    document.getElementById('btn-rec').onclick = () => {
      const matId = document.getElementById('sim-mat').value;
      const mat = CONFIG.materials.find(m => m.id === matId);
      const l0 = parseFloat(document.getElementById('sim-l0').value);
      const t = parseInt(document.getElementById('sim-t').value, 10);
      const dt = t - CONFIG.simulation.t0Celsius;
      const dlMm = l0 * mat.alpha * dt * 1000;
      state.m3.records.push({ trialNumber: state.m3.records.length + 1, materialId: matId, materialName: mat.name, l0Meters: l0, tFinalCelsius: t, deltaTCelsius: dt, deltaLMm: dlMm });
      state.m3.bebas = document.getElementById('v-bebas').value;
      state.m3.terikat = document.getElementById('v-terikat').value;
      state.m3.kontrol = document.getElementById('v-kontrol').value;
      state.m3.note = document.getElementById('m3-note').value;
      saveState(); render();
    };
    document.getElementById('next-3').onclick = () => {
      state.m3.bebas = document.getElementById('v-bebas').value.trim();
      state.m3.terikat = document.getElementById('v-terikat').value.trim();
      state.m3.kontrol = document.getElementById('v-kontrol').value.trim();
      state.m3.note = document.getElementById('m3-note').value.trim();
      if (!state.m3.bebas || !state.m3.terikat || !state.m3.kontrol || state.m3.records.length < 3 || state.m3.note.length < 8) {
        document.getElementById('err-3').innerHTML = '<div class="err">Lengkapi variabel, rekam minimal 3 data simulasi, dan tulis catatan pengamatan.</div>';
        return;
      }
      goStep(4);
    };
  } else if (s === 4) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 4 · Olah Data & Hitung</h2>
        <canvas id="chart-canvas" width="640" height="280"></canvas>
        <div class="grid-2" style="margin-top:14px;">
          <div class="tint-box"><label>\${CONFIG.mission4.calc1.title} (mm)</label><p style="font-size:0.8rem;">\${CONFIG.mission4.calc1.prompt}</p><input type="text" id="m4-c1" value="\${state.m4.c1}"></div>
          <div class="tint-box"><label>\${CONFIG.mission4.calc2.title} (mm)</label><p style="font-size:0.8rem;">\${CONFIG.mission4.calc2.prompt}</p><input type="text" id="m4-c2" value="\${state.m4.c2}"></div>
        </div>
        <div style="margin-top:12px;"><label>Interpretasi Pola Grafik *</label><textarea id="m4-int" rows="2">\${state.m4.interp}</textarea></div>
        <div id="err-4"></div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(3)">Kembali</button><button type="button" class="btn btn-primary" id="next-4">Lanjut Misi 5</button></div>
      </div>\`;
    drawChartCanvas();
    document.getElementById('next-4').onclick = () => {
      state.m4.c1 = document.getElementById('m4-c1').value.trim();
      state.m4.c2 = document.getElementById('m4-c2').value.trim();
      state.m4.interp = document.getElementById('m4-int').value.trim();
      if (!state.m4.c1 || !state.m4.c2 || state.m4.interp.length < 8) {
        document.getElementById('err-4').innerHTML = '<div class="err">Isi kedua hitungan dan interpretasi grafik.</div>';
        return;
      }
      goStep(5);
    };
  } else if (s === 5) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 5 · \${CONFIG.mission5.scenarioTitle}</h2>
        <p style="font-size:0.9rem;">\${CONFIG.mission5.scenarioDesc}</p>
        <label>1. Hitungan pertambahan panjang jembatan (mm) *</label><input type="text" id="m5-gap" value="\${state.m5.gap}">
        <label style="margin-top:10px;">2. Pilihan Rancangan *</label>
        \${CONFIG.mission5.designOptions.map(d => \`<div><label style="font-weight:400;"><input type="radio" name="m5d" value="\${d.id}" \${state.m5.choice===d.id?'checked':''} style="width:auto;"> \${d.id}. \${d.label}</label></div>\`).join('')}
        <label style="margin-top:10px;">3. Alasan Ilmiah *</label><textarea id="m5-r" rows="2">\${state.m5.reason}</textarea>
        <label style="margin-top:10px;">4. Prediksi Jika Tanpa Celah *</label><textarea id="m5-p" rows="2">\${state.m5.pred}</textarea>
        <div id="err-5"></div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(4)">Kembali</button><button type="button" class="btn btn-primary" id="next-5">Lanjut Misi 6</button></div>
      </div>\`;
    document.getElementById('next-5').onclick = () => {
      state.m5.gap = document.getElementById('m5-gap').value.trim();
      const sel = document.querySelector('input[name="m5d"]:checked');
      state.m5.choice = sel ? sel.value : '';
      state.m5.reason = document.getElementById('m5-r').value.trim();
      state.m5.pred = document.getElementById('m5-p').value.trim();
      if (!state.m5.gap || !state.m5.choice || state.m5.reason.length < 8 || state.m5.pred.length < 8) {
        document.getElementById('err-5').innerHTML = '<div class="err">Lengkapi seluruh rancangan solusi.</div>';
        return;
      }
      goStep(6);
    };
  } else if (s === 6) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 6 · Simpulkan & Refleksi</h2>
        <label>Status Hipotesis Awalmu *</label>
        <select id="m6-v">
          <option value="">Pilih...</option>
          <option value="Hipotesis awal terbukti benar" \${state.m6.verdict==='Hipotesis awal terbukti benar'?'selected':''}>Hipotesis awal terbukti benar</option>
          <option value="Hipotesis awal perlu diperbaiki" \${state.m6.verdict==='Hipotesis awal perlu diperbaiki'?'selected':''}>Hipotesis awal perlu diperbaiki</option>
        </select>
        <label style="margin-top:10px;">Kesimpulan Utama *</label><textarea id="m6-e" rows="2">\${state.m6.exp}</textarea>
        <label style="margin-top:10px;">Contoh di Lingkungan Sekitar *</label><textarea id="m6-l" rows="2">\${state.m6.local}</textarea>
        <label style="margin-top:10px;">Refleksi Pemahaman *</label>
        <select id="m6-c">
          <option value="">Pilih...</option>
          <option value="Sangat Paham" \${state.m6.conf==='Sangat Paham'?'selected':''}>Sangat Paham</option>
          <option value="Cukup Paham" \${state.m6.conf==='Cukup Paham'?'selected':''}>Cukup Paham</option>
          <option value="Perlu Belajar Lagi" \${state.m6.conf==='Perlu Belajar Lagi'?'selected':''}>Perlu Belajar Lagi</option>
        </select>
        <div id="err-6"></div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(5)">Kembali</button><button type="button" class="btn btn-primary" id="next-6">Lanjut Evaluasi</button></div>
      </div>\`;
    document.getElementById('next-6').onclick = () => {
      state.m6.verdict = document.getElementById('m6-v').value;
      state.m6.exp = document.getElementById('m6-e').value.trim();
      state.m6.local = document.getElementById('m6-l').value.trim();
      state.m6.conf = document.getElementById('m6-c').value;
      if (!state.m6.verdict || state.m6.exp.length < 8 || state.m6.local.length < 8 || !state.m6.conf) {
        document.getElementById('err-6').innerHTML = '<div class="err">Lengkapi kesimpulan dan refleksi.</div>';
        return;
      }
      goStep(7);
    };
  } else if (s === 7) {
    root.innerHTML = \`
      <div class="card">
        <h2>Misi 7 · Evaluasi Akhir</h2>
        \${CONFIG.mission7.questions.map((q, i) => \`
          <div style="margin-bottom:14px;padding:12px;border:1px solid var(--border);border-radius:8px;">
            <b>\${i+1}. \${q.question}</b>
            \${q.options.map((op, oi) => \`
              <div style="margin-top:4px;"><label style="font-weight:400;"><input type="radio" name="eq_\${q.id}" value="\${oi}" \${state.m7.ans[q.id]===oi?'checked':''} \${state.m7.submitted?'disabled':''} style="width:auto;"> \${op}</label></div>\`).join('')}
            \${state.m7.submitted ? \`<div class="\${state.m7.ans[q.id]===q.correctIndex?'ok':'err'}">\${q.explanation}</div>\` : ''}
          </div>\`).join('')}
        <div id="err-7"></div>
        <div class="nav-row">
          <button type="button" class="btn" onclick="goStep(6)">Kembali</button>
          \${!state.m7.submitted ? '<button type="button" class="btn btn-primary" id="sub-7">Kirim & Nilai</button>' : '<button type="button" class="btn btn-primary" onclick="goStep(8)">Rekap & Unduh PDF</button>'}
        </div>
      </div>\`;
    const subBtn = document.getElementById('sub-7');
    if (subBtn) subBtn.onclick = () => {
      let ok = true, right = 0;
      CONFIG.mission7.questions.forEach(q => {
        const sel = document.querySelector('input[name="eq_' + q.id + '"]:checked');
        if (!sel) ok = false;
        else {
          const val = parseInt(sel.value, 10);
          state.m7.ans[q.id] = val;
          if (val === q.correctIndex) right++;
        }
      });
      if (!ok) {
        document.getElementById('err-7').innerHTML = '<div class="err">Jawab semua 5 soal terlebih dahulu.</div>';
        return;
      }
      state.m7.submitted = true;
      state.m7.score = Math.round((right / CONFIG.mission7.questions.length) * 100);
      saveState(); render();
    };
  } else {
    root.innerHTML = \`
      <div class="card">
        <h2>Rekap Misi & Unduh PDF</h2>
        <p><b>Nama:</b> \${state.identity.name} (\${state.identity.studentClass} / Absen \${state.identity.absent})</p>
        <p><b>Skor Evaluasi:</b> \${state.m7.score} / 100 · <b>Total Poin:</b> \${state.points}</p>
        <button type="button" class="btn btn-primary" id="btn-pdf">Unduh LKPD_Pemuaian_\${state.identity.name.replace(/\\s+/g,'_')}.pdf</button>
        <div class="tint-box" style="margin-top:16px;font-size:0.82rem;">
          <b>Fakta Sains / Sumber Rujukan:</b>
          <ul>\${CONFIG.references.map(r => '<li>' + r + '</li>').join('')}</ul>
        </div>
        <div class="nav-row"><button type="button" class="btn" onclick="goStep(7)">Kembali</button><span></span></div>
      </div>\`;
    document.getElementById('btn-pdf').onclick = () => {
      if (!window.jspdf) { alert('Pustaka PDF masih dimuat, coba sesaat lagi.'); return; }
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      doc.setFontSize(14);
      doc.text('LKPD STEM & LAB MAYA — ' + CONFIG.school.name, 14, 18);
      doc.setFontSize(10);
      doc.text('Nama: ' + state.identity.name + ' | Kelas: ' + state.identity.studentClass + ' | Skor: ' + state.m7.score + '/100', 14, 26);
      doc.autoTable({
        startY: 32,
        head: [['Tahap', 'Jawaban Siswa']],
        body: [
          ['Misi 1 Pertanyaan', state.m1.question],
          ['Misi 1 Hipotesis', state.m1.hypothesis],
          ['Misi 3 Catatan Lab', state.m3.note],
          ['Misi 4 Hitungan', 'Kasus 1: ' + state.m4.c1 + ' mm | Kasus 2: ' + state.m4.c2 + ' mm'],
          ['Misi 5 Rekayasa', state.m5.choice + ' — ' + state.m5.reason],
          ['Misi 6 Simpulan', state.m6.exp]
        ]
      });
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 8,
        head: [['Uji', 'Bahan', 'L0 (m)', 'T (°C)', 'ΔT (°C)', 'ΔL Simulasi (mm)']],
        body: state.m3.records.map(r => ['#' + r.trialNumber, r.materialName, r.l0Meters, r.tFinalCelsius, r.deltaTCelsius, r.deltaLMm.toFixed(2)])
      });
      doc.save('LKPD_Pemuaian_' + (state.identity.name || 'Siswa').replace(/[^a-zA-Z0-9_-]+/g, '_') + '.pdf');
    };
  }
}
render();
</script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'LKPD_LabMaya_Pemuaian_SMPN1Jelbuk.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
