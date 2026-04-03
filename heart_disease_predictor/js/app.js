/**
 * CardioPredict – App Logic
 * Clean, robust form handling and result rendering.
 */
'use strict';

// ─── CA Vessel button handler ─────────────────────────────────────────────────
document.querySelectorAll('.ca-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ca-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('ca').value = btn.dataset.val;
    document.getElementById('field-ca').classList.remove('has-error');
  });
});

// ─── Validation ───────────────────────────────────────────────────────────────
const FIELDS = {
  age:      { kind: 'number', min: 1,   max: 120 },
  sex:      { kind: 'radio'  },
  cp:       { kind: 'select' },
  trestbps: { kind: 'number', min: 50,  max: 250 },
  chol:     { kind: 'number', min: 100, max: 600 },
  fbs:      { kind: 'radio'  },
  restecg:  { kind: 'select' },
  thalch:   { kind: 'number', min: 60,  max: 220 },
  exang:    { kind: 'radio'  },
  oldpeak:  { kind: 'number', min: 0,   max: 10  },
  slope:    { kind: 'select' },
  ca:       { kind: 'hidden' },
  thal:     { kind: 'select' },
};

function readValue(name) {
  if (FIELDS[name].kind === 'radio') {
    const r = document.querySelector(`input[name="${name}"]:checked`);
    return r ? r.value : '';
  }
  const el = document.getElementById(name);
  return el ? el.value : '';
}

function isValid(name, val) {
  if (val === '' || val == null) return false;
  const f = FIELDS[name];
  if (f.kind === 'radio' || f.kind === 'select' || f.kind === 'hidden') return val !== '';
  const n = parseFloat(val);
  if (isNaN(n)) return false;
  if (f.min !== undefined && n < f.min) return false;
  if (f.max !== undefined && n > f.max) return false;
  return true;
}

function setError(name, flag) {
  const wrap = document.getElementById('field-' + name);
  if (wrap) wrap.classList.toggle('has-error', flag);
}

// Live validation
Object.keys(FIELDS).forEach(name => {
  if (FIELDS[name].kind === 'radio') {
    document.querySelectorAll(`input[name="${name}"]`).forEach(r => {
      r.addEventListener('change', () => setError(name, false));
    });
  } else {
    const el = document.getElementById(name);
    if (el) {
      ['input', 'change'].forEach(ev => {
        el.addEventListener(ev, () => {
          if (isValid(name, el.value)) setError(name, false);
        });
      });
    }
  }
});

function collectAndValidate() {
  const raw = {};
  let ok = true;
  let firstBad = null;

  for (const name of Object.keys(FIELDS)) {
    raw[name] = readValue(name);
    const valid = isValid(name, raw[name]);
    setError(name, !valid);
    if (!valid) {
      ok = false;
      if (!firstBad) firstBad = name;
    }
  }

  if (firstBad) {
    const el = document.getElementById('field-' + firstBad);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return ok ? raw : null;
}

// ─── Gauge ────────────────────────────────────────────────────────────────────
function drawGauge(canvas, pct, isRisk) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2, cy = H - 14;
  const r  = Math.min(W, H * 1.9) / 2 - 12;

  // Track
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI, 2 * Math.PI);
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();

  if (pct <= 0) return;

  const arc = Math.PI + (pct / 100) * Math.PI;

  // Fill: gradient moves from green (safe) to yellow (medium) to red (high)
  const g = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
  g.addColorStop(0, '#10b981');
  g.addColorStop(0.5, '#f59e0b');
  g.addColorStop(1, '#ef4444');

  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI, arc);
  ctx.strokeStyle = g;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, 2 * Math.PI);
  ctx.fillStyle = '#9ca3af';
  ctx.fill();
}

function animateGauge(canvas, pctEl, target, isRisk) {
  let cur = 0;
  drawGauge(canvas, 0, isRisk);
  pctEl.textContent = '0%';
  const step = () => {
    cur = Math.min(cur + 2, target);
    drawGauge(canvas, cur, isRisk);
    pctEl.textContent = cur + '%';
    if (cur < target) requestAnimationFrame(step);
  };
  setTimeout(() => requestAnimationFrame(step), 80);
}

// ─── Render result ────────────────────────────────────────────────────────────
function renderResult(result) {
  const { prediction, riskPercent, topFactors, clinicalFlags } = result;
  const isRisk = prediction === 1;

  document.getElementById('idleState').style.display = 'none';
  const out = document.getElementById('resultOut');
  out.style.display = 'flex';
  out.style.flexDirection = 'column';
  out.style.animation = 'fade-up 0.5s ease both';

  // Gauge
  animateGauge(
    document.getElementById('gaugeCanvas'),
    document.getElementById('gaugePct'),
    riskPercent,
    isRisk
  );

  // Verdict with premium icons
  const box = document.getElementById('verdictBox');
  document.getElementById('verdictIcon').innerHTML = isRisk ? 
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' :
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
  document.getElementById('verdictText').textContent = window.I18n.dt(isRisk ? 'verdictPos' : 'verdictNeg');
  box.className = 'verdict-box ' + (isRisk ? 'verdict-pos blink' : 'verdict-neg');
  box.style.animation = 'slide-in-left 0.4s ease 0.2s both';

  const fill = document.getElementById('riskBarFill');
  const pctEl = document.getElementById('riskBarPct');
  if (fill && pctEl) {
    fill.style.width = '0%';
    fill.className = 'risk-bar-fill ' + (isRisk ? 'fill-high' : 'fill-low');
    setTimeout(() => { fill.style.width = riskPercent + '%'; }, 400);
    pctEl.textContent = riskPercent + '%';
    if (isRisk) {
      const hue = Math.max(0, 360 - (riskPercent * 2.4));
      pctEl.style.color = `hsl(${hue}, 100%, 45%)`;
    } else {
      const saturation = Math.min(100, 40 + (riskPercent * 0.6));
      pctEl.style.color = `hsl(142, ${saturation}%, 43%)`;
    }
    pctEl.style.animation = 'fade-in 0.3s ease 0.5s both';
  }

  // Top factors
  const maxC = Math.max(...topFactors.map(f => f.contribution), 0.001);
  document.getElementById('factorsList').innerHTML = topFactors.map((f, index) => {
    const pct = Math.round((f.contribution / maxC) * 100);
    const cls = f.direction === 'risk' ? 'factor-risk' : 'factor-safe';
    const iconColor = f.direction === 'risk' ? '#ef4444' : '#10b981';
    const icon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="${iconColor}"><circle cx="12" cy="12" r="10"/></svg>`;
    return `<div class="factor-row" style="animation: slide-in-right 0.4s ease ${0.6 + index * 0.1}s both">
      <span class="factor-dot">${icon}</span>
      <span class="factor-name" title="${f.name}">${f.name}</span>
      <div class="factor-bar-track">
        <div class="factor-bar-fill ${cls}" style="width:0%" data-w="${pct}"></div>
      </div>
    </div>`;
  }).join('');
  setTimeout(() => {
    document.querySelectorAll('.factor-bar-fill').forEach(b => {
      b.style.width = b.dataset.w + '%';
    });
  }, 800);

  // Clinical flags with premium icons
  document.getElementById('flagsList').innerHTML = (clinicalFlags || []).map(f => {
    // Premium icons based on flag level with colors
    let icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><path d="M3 2v20h18v-2H5V2z"/></svg>';
    let iconColor = '#6b7280';
    if (f.level === 'risk') {
      icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/></svg>';
      iconColor = '#dc2626';
    } else if (f.level === 'warn') {
      icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
      iconColor = '#f59e0b';
    } else if (f.level === 'safe') {
      icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
      iconColor = '#10b981';
    }
    return `<div class="flag-item flag-${f.level}">
      <span class="flag-ico" style="color: ${iconColor}">${icon}</span>
      <span>${f.text}</span>
    </div>`;
  }).join('');

  // Scroll to result on small screens
  if (window.innerWidth < 900) {
    document.getElementById('resultOut').closest('.result-card')
      .scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ─── Submit ───────────────────────────────────────────────────────────────────
document.getElementById('predForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const raw = collectAndValidate();
  if (!raw) return;

  // Immediately hide previous result and show waiting state
  const idleState = document.getElementById('idleState');
  const resultOut = document.getElementById('resultOut');
  if (idleState) idleState.style.display = 'flex';
  if (resultOut) resultOut.style.display = 'none';

  // Loading state
  const btn = document.getElementById('submitBtn');
  const formCard = document.querySelector('.form-card');
  const resultCard = document.querySelector('.result-card');

  // Add loading class to form card
  formCard.classList.add('loading');

  btn.disabled = true;
  btn.innerHTML = `
    <div class="loading-spinner"></div>
    <span>${window.I18n.dt('btnLoading')}</span>
  `;

  // Add subtle animation to result card
  resultCard.classList.add('predicting');

  setTimeout(() => {
    try {
      const mSel = document.getElementById('modelSelection');
      const modelType = mSel ? mSel.value : 'svm';
      const result = window.HeartModel.predict(raw, modelType);
      renderResult(result);
    } catch (err) {
      console.error(err);
      alert('Prediction error. Please check all fields and try again.');
    } finally {
      // Remove loading states
      formCard.classList.remove('loading');
      resultCard.classList.remove('predicting');
      btn.disabled = false;
      restoreBtn();
    }
  }, 800); // Slightly longer for better UX
});

function restoreBtn() {
  const btn = document.getElementById('submitBtn');
  btn.innerHTML = `
    <svg width="18" height="16" viewBox="0 0 24 22" fill="none">
      <path d="M12 21C6.5 15.8 1 11 1 6.7 1 3.4 3.7 1.5 6.2 1.5c1.5 0 3.7.6 5.8 3.5C14.1 2.1 16.3 1.5 17.8 1.5 20.3 1.5 23 3.4 23 6.7c0 4.3-5.5 9.1-11 14.3z" fill="currentColor"/>
    </svg>
    <span id="lbl-btnPredict"></span>
  `;
  // Re-apply current language to restore button label text
  window.I18n.applyLang(window.I18n._lang || 'en');
}

// ─── Info Modals ──────────────────────────────────────────────────────────────
const modalBg    = document.getElementById('modalBg');
const modalTitle = document.getElementById('modalTitle');
const modalBody  = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.help-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const key = btn.dataset.modal;
    const m = window.I18n.getModal(key);
    if (!m) return;
    modalTitle.textContent = m.title;
    modalBody.innerHTML    = m.body;
    modalBg.hidden = false;
    modalClose.focus();
  });
});

modalClose.addEventListener('click', () => { modalBg.hidden = true; });
modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') modalBg.hidden = true; });

// ─── Spin keyframe ────────────────────────────────────────────────────────────
const s = document.createElement('style');
s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(s);

// ─── Patch applyLang to track current lang and re-render modal if open ────────
const origApply = window.I18n.applyLang;
window.I18n._lang = 'en';
window.I18n.STRINGS = null; // not needed externally

window.I18n.applyLang = function(lang) {
  window.I18n._lang = lang;
  origApply(lang);

  // If result is showing, update the dynamic verdict text
  const out = document.getElementById('resultOut');
  if (out && out.style.display !== 'none') {
    const box = document.getElementById('verdictBox');
    const isRisk = box.classList.contains('verdict-pos');
    document.getElementById('verdictText').textContent =
      window.I18n.dt(isRisk ? 'verdictPos' : 'verdictNeg');
    // Update risk score label
    const rsEl = document.getElementById('lbl-riskScore');
    if (rsEl && window.I18n.STRINGS2) {
      rsEl.textContent = window.I18n.STRINGS2['lbl-riskScore']?.[lang] || rsEl.textContent;
    }
  }

  // If modal is open, re-render it in new language
  if (!modalBg.hidden) {
    modalBg.hidden = true; // just close, let user reopen
  }
};
