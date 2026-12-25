/* ==========================================================================
   SABERPRO 11 · V4 — Lógica del Panel Administrativo (SHA-256)
   ========================================================================== */

// Hash SHA-256 correspondiente a: Prueb4sIcf3s.2027
const ADMIN_SHA256_HASH = 'a1cf07b7a91d037c4491e05140e2f11dce305c272863836333a6755130e9c822';

const STORAGE_KEYS = {
  QUESTIONS: 'saber11_v4_questions',
  PHRASES: 'saber11_v4_phrases',
  ADMIN_SESSION: 'saber11_v4_admin_auth'
};

let adminQuestions = [];
let adminPhrases = [];
let currentStudioPhrase = 'Tu disciplina de hoy es el puntaje que abrirá las puertas de tu universidad mañana.';

document.addEventListener('DOMContentLoaded', async () => {
  await loadAdminData();

  if (sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === 'true') {
    unlockAdminDashboard();
  }

  document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pwd = document.getElementById('adminPwdInput').value;
    const hash = await sha256Hex(pwd);

    if (hash === ADMIN_SHA256_HASH) {
      sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, 'true');
      document.getElementById('adminLoginError').style.display = 'none';
      unlockAdminDashboard();
    } else {
      document.getElementById('adminLoginError').style.display = 'block';
    }
  });
});

async function sha256Hex(message) {
  const msgUint8 = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function loadAdminData() {
  // Cargar preguntas
  const storedQ = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
  if (storedQ) {
    try { adminQuestions = JSON.parse(storedQ); } catch {}
  }
  if (!Array.isArray(adminQuestions) || adminQuestions.length === 0) {
    try {
      const res = await fetch('data/preguntas.json');
      if (res.ok) {
        const d = await res.json();
        adminQuestions = d.preguntas || [];
      }
    } catch {}
  }

  // Cargar frases
  const storedP = localStorage.getItem(STORAGE_KEYS.PHRASES);
  if (storedP) {
    try { adminPhrases = JSON.parse(storedP); } catch {}
  }
  if (!Array.isArray(adminPhrases) || adminPhrases.length === 0) {
    try {
      const resP = await fetch('data/frases.json');
      if (resP.ok) {
        const dP = await resP.json();
        adminPhrases = dP.frases || [];
      }
    } catch {}
  }
}

function unlockAdminDashboard() {
  document.getElementById('adminLoginSection').style.display = 'none';
  document.getElementById('adminDashboardSection').style.display = 'block';
  refreshQuestionSummary();
  refreshPhrasesUI();
  pickNewStudioPhrase();
}

function logoutAdmin() {
  sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
  location.reload();
}

function switchAdminTab(tabId, btnEl) {
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btnEl.classList.add('active');
  if (tabId === 'tabBadgeStudio') renderAdminStudioBadge();
}

/* --------------------------------------------------------------------------
   Gestión de Banco de Preguntas JSON
   -------------------------------------------------------------------------- */
function refreshQuestionSummary() {
  document.getElementById('adminTotalQuestions').textContent = adminQuestions.length;
  const counts = {};
  adminQuestions.forEach(q => {
    counts[q.area] = (counts[q.area] || 0) + 1;
  });
  const breakdown = document.getElementById('adminAreaBreakdown');
  breakdown.innerHTML = Object.entries(counts)
    .map(([area, count]) => `<div>• <strong>${area}:</strong> ${count} preguntas</div>`)
    .join('');
}

function importQuestionsJSON() {
  const input = document.getElementById('jsonQuestionsFile');
  const msgEl = document.getElementById('qImportMsg');
  if (!input.files || !input.files[0]) {
    msgEl.style.color = 'var(--brand-rose)';
    msgEl.textContent = 'Selecciona un archivo .json primero.';
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const list = Array.isArray(parsed) ? parsed : parsed.preguntas;
      if (!Array.isArray(list) || list.length === 0) throw new Error('Estructura inválida');

      // Validar campos mínimos
      const valid = list.filter(q => q.id && q.area && q.enunciado && Array.isArray(q.opciones) && typeof q.correcta === 'number');
      if (valid.length === 0) throw new Error('Ningún ítem cumple con el esquema requerido.');

      // Fusionar sin duplicar por ID
      const map = new Map(adminQuestions.map(q => [q.id, q]));
      valid.forEach(q => map.set(q.id, q));
      adminQuestions = Array.from(map.values());

      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(adminQuestions));
      refreshQuestionSummary();

      msgEl.style.color = 'var(--brand-emerald)';
      msgEl.textContent = `✅ Se integraron ${valid.length} preguntas correctamente. Total en banco: ${adminQuestions.length}.`;
    } catch (err) {
      msgEl.style.color = 'var(--brand-rose)';
      msgEl.textContent = `❌ Error al procesar el JSON: ${err.message}`;
    }
  };
  reader.readAsText(input.files[0]);
}

function exportQuestionsJSON() {
  const payload = {
    version: '4.0',
    examen: 'ICFES Saber 11°',
    total_items: adminQuestions.length,
    preguntas: adminQuestions
  };
  downloadJSONFile(payload, 'preguntas_v4.json');
}

/* --------------------------------------------------------------------------
   Gestión de Frases Motivacionales JSON
   -------------------------------------------------------------------------- */
function refreshPhrasesUI() {
  document.getElementById('adminPhrasesCount').textContent = adminPhrases.length;
  const listEl = document.getElementById('adminPhrasesList');
  listEl.innerHTML = '';

  adminPhrases.forEach((p, idx) => {
    const item = document.createElement('div');
    item.style.cssText = 'background:var(--bg-subtle); padding:0.75rem 0.9rem; border-radius:10px; display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem;';
    item.innerHTML = `
      <div style="font-size:0.85rem;">
        <p style="font-weight:600; color:var(--text-primary);">“${p.texto}”</p>
        <small style="color:var(--text-muted);">— ${p.autor || 'Saber 11°'}</small>
      </div>
      <button class="btn btn-outline" style="padding:0.25rem 0.55rem; font-size:0.75rem;" onclick="deletePhrase(${idx})" title="Eliminar frase">✕</button>
    `;
    listEl.appendChild(item);
  });
}

function addMotivationalPhrase() {
  const textEl = document.getElementById('newPhraseText');
  const authorEl = document.getElementById('newPhraseAuthor');
  const texto = textEl.value.trim();
  const autor = authorEl.value.trim() || 'Saber 11°';

  if (!texto) {
    alert('Escribe una frase motivacional antes de agregar.');
    return;
  }

  adminPhrases.unshift({
    id: Date.now(),
    texto,
    autor
  });
  localStorage.setItem(STORAGE_KEYS.PHRASES, JSON.stringify(adminPhrases));
  textEl.value = '';
  refreshPhrasesUI();
}

function deletePhrase(idx) {
  if (adminPhrases.length <= 1) {
    alert('Debe quedar al menos una frase motivacional en la lista.');
    return;
  }
  adminPhrases.splice(idx, 1);
  localStorage.setItem(STORAGE_KEYS.PHRASES, JSON.stringify(adminPhrases));
  refreshPhrasesUI();
}

function importPhrasesJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const list = Array.isArray(parsed) ? parsed : parsed.frases;
      if (!Array.isArray(list) || list.length === 0) throw new Error('Archivo frases.json inválido');
      adminPhrases = list.filter(item => item && typeof item.texto === 'string' && item.texto.trim().length > 0);
      localStorage.setItem(STORAGE_KEYS.PHRASES, JSON.stringify(adminPhrases));
      refreshPhrasesUI();
      alert(`✅ Se cargaron ${adminPhrases.length} frases motivacionales.`);
    } catch (err) {
      alert(`❌ Error: ${err.message}`);
    }
  };
  reader.readAsText(file);
}

function exportPhrasesJSON() {
  const payload = {
    version: '4.0',
    descripcion: 'Base de frases motivacionales aleatorias para las insignias de SaberPro 11 V4.',
    frases: adminPhrases
  };
  downloadJSONFile(payload, 'frases.json');
}

function downloadJSONFile(obj, filename) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* --------------------------------------------------------------------------
   Estudio de Insignias (Solo visible en Admin)
   -------------------------------------------------------------------------- */
function pickNewStudioPhrase() {
  if (adminPhrases.length > 0) {
    const idx = Math.floor(Math.random() * adminPhrases.length);
    currentStudioPhrase = adminPhrases[idx].texto;
  }
  renderAdminStudioBadge();
}

function renderAdminStudioBadge() {
  const canvas = document.getElementById('adminStudioCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  const studentName = document.getElementById('studioName').value.trim() || 'Estudiante Saber 11°';
  const modeLabel = document.getElementById('studioMode').value;
  const globalScore = parseInt(document.getElementById('studioScore').value, 10) || 400;

  let tier = 'En Progreso';
  if (globalScore >= 420) tier = 'Excelencia Superior';
  else if (globalScore >= 360) tier = 'Alto Rendimiento';
  else if (globalScore >= 300) tier = 'Nivel Competente';

  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#071120');
  bg.addColorStop(0.52, '#112547');
  bg.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 4;
  roundRect(ctx, 34, 34, w - 68, h - 68, 36);
  ctx.stroke();

  ctx.fillStyle = '#6ee7b7';
  ctx.font = '800 24px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('INSIGNIA DE RENDIMIENTO ACADÉMICO', w / 2, 105);

  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 22px Inter, sans-serif';
  ctx.fillText(modeLabel.toUpperCase(), w / 2, 145);

  const cx = w / 2;
  const cy = 365;
  ctx.beginPath();
  ctx.arc(cx, cy, 136, 0, Math.PI * 2);
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 14;
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 21px Inter, sans-serif';
  ctx.fillText('PUNTAJE PROYECTADO', cx, cy - 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 96px Inter, sans-serif';
  ctx.fillText(String(globalScore), cx, cy + 36);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '800 24px Inter, sans-serif';
  ctx.fillText('DE 500 PUNTOS', cx, cy + 78);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 21px Inter, sans-serif';
  ctx.fillText('OTORGADA A', cx, 575);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 44px Inter, sans-serif';
  ctx.fillText(studentName, cx, 630);

  ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
  roundRect(ctx, 130, 668, w - 260, 64, 32);
  ctx.fill();

  ctx.fillStyle = '#a7f3d0';
  ctx.font = '800 23px Inter, sans-serif';
  ctx.fillText(`${tier.toUpperCase()}  ·  SIMULADOR SABER 11°`, cx, 708);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
  roundRect(ctx, 84, 775, w - 168, 210, 24);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'italic 600 26px Inter, sans-serif';
  wrapCanvasText(ctx, `“${currentStudioPhrase}”`, cx, 835, w - 230, 38);

  const dateStr = new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' });
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 20px Inter, sans-serif';
  ctx.fillText(`SIMULADOR SABER 11° · ${dateStr}`, cx, 1045);
}

function downloadAdminStudioPNG() {
  const canvas = document.getElementById('adminStudioCanvas');
  const link = document.createElement('a');
  link.download = 'muestra-insignia-admin-v4.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}
