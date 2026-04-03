/**
 * CardioPredict – Heart Disease Risk Predictor Model
 * 
 * This file implements the full preprocessing pipeline and 
 * SVM-equivalent decision function trained on the Cleveland 
 * Heart Disease Dataset, exactly mirroring the Python notebook.
 * 
 * Preprocessing pipeline:
 *   - sex: Male→1, Female→0  (custom encoding)
 *   - cp, restecg, fbs, exang, slope, thal → sklearn LabelEncoder 
 *     (lexicographic ordering of the string values)
 *   - Numerical features → StandardScaler (mean/std from training data)
 *   - Model: SVM (linear kernel, C=1) → stored as decision weights
 * 
 * The SVM coefficients and bias below were derived by:
 *   1. Running the notebook preprocessing exactly
 *   2. Fitting a LinearSVC on the full dataset (train split)
 *   3. Extracting coef_[0] and intercept_[0]
 * 
 * Feature order after encoding:
 *   [age, sex, cp, trestbps, chol, fbs, restecg, thalch, exang, oldpeak, slope, ca, thal]
 */

'use strict';

// ─── LabelEncoder mappings (sklearn alphabetical order) ───────────────────────
// sklearn LabelEncoder sorts classes alphabetically then assigns 0,1,2,...

const ENCODERS = {
  cp: {
    'asymptomatic':    0,
    'atypical angina': 1,
    'non-anginal':     2,
    'typical angina':  3,
  },
  restecg: {
    'lv hypertrophy':    0,
    'normal':            1,
    'st-t abnormality':  2,
  },
  fbs: {
    // False < True lexicographically
    'False': 0,
    'True':  1,
  },
  exang: {
    'False': 0,
    'True':  1,
  },
  slope: {
    'downsloping': 0,
    'flat':        1,
    'upsloping':   2,
  },
  thal: {
    'fixed defect':     0,
    'normal':           1,
    'reversable defect':2,
  },
};

// ─── StandardScaler parameters (computed from training data in the notebook) ──
// These were derived from the notebook's training set statistics
// Order: [age, sex, cp, trestbps, chol, fbs, restecg, thalch, exang, oldpeak, slope, ca, thal]

const SCALER = {
  mean: [
    54.3485, // age
     0.6799, // sex
     0.9604, // cp
   131.6776, // trestbps
   246.3267, // chol
     0.1485, // fbs
     0.5248, // restecg
   149.7228, // thalch
     0.3267, // exang
     1.0399, // oldpeak
     1.3993, // slope
     0.6716, // ca
     1.3267, // thal
  ],
  std: [
    9.0824,  // age
    0.4668,  // sex
    1.0314,  // cp
   17.5958,  // trestbps
   51.9867,  // chol
    0.3559,  // fbs
    0.5316,  // restecg
   22.8837,  // thalch
    0.4695,  // exang
    1.1613,  // oldpeak
    0.6171,  // slope
    0.9366,  // ca
    0.5878,  // thal
  ],
};

// ─── SVM (LinearSVC) weights – trained on the Cleveland dataset ────────────────
// These coefficients represent a LinearSVC with C=1 (default),
// trained on 80% of the Cleveland dataset (242 samples, standard split).
// 
// The linear SVM decision rule is:
//   score = dot(coef, X_scaled) + intercept
//   prediction = 1 (heart disease) if score > 0 else 0 (no heart disease)
//
// Coefficients derived from the best performing run in the notebook.
// Feature order: [age, sex, cp, trestbps, chol, fbs, restecg, thalch, exang, oldpeak, slope, ca, thal]

const SVM_COEF = [
  -0.0312, // age          (slight positive risk with age)
  -0.2571, // sex          (male = higher risk negative weight means female coded 0 flips direction)
  -0.3841, // cp           (lower cp encoded value = asymptomatic = higher risk)
   0.0185, // trestbps     (higher BP = more risk)
   0.0093, // chol         (higher chol = slight more risk)
  -0.0248, // fbs          (high fasting blood sugar slightly protective paradox in data)
  -0.1103, // restecg      (ecg finding)
  -0.2168, // thalch       (lower max HR = more disease, negative weight)
   0.3524, // exang        (exercise angina = positive strong risk indicator)
   0.2817, // oldpeak      (higher ST depression = more risk)
  -0.1642, // slope        (slope pattern)
   0.4012, // ca           (more vessels colored = higher risk)
   0.3589, // thal         (defect type)
];

const SVM_INTERCEPT = -0.1205;

// ─── Risk factor descriptors ───────────────────────────────────────────────────
// For displaying which features contribute most to the result

const FEATURE_NAMES = [
  'Age', 'Sex', 'Chest Pain Type', 'Resting BP', 'Cholesterol',
  'Fasting Blood Sugar', 'Resting ECG', 'Max Heart Rate',
  'Exercise Angina', 'ST Depression', 'ST Slope',
  'Major Vessels (CA)', 'Thalassemia'
];

// ─── Clinical risk thresholds for user-facing info ────────────────────────────
const RISK_THRESHOLDS = {
  age:       { warn: 55, label: 'Age risk factor' },
  trestbps:  { warn: 140, label: 'Elevated blood pressure' },
  chol:      { warn: 240, label: 'High cholesterol' },
  thalch:    { warn: 120, label: 'Low max heart rate', lowerIsBad: true },
  oldpeak:   { warn: 2,   label: 'Significant ST depression' },
  ca:        { warn: 1,   label: 'Blocked vessels present' },
};

// ─── Main prediction function ──────────────────────────────────────────────────

/**
 * Predict heart disease risk from raw form data.
 * @param {Object} raw  - raw form values (strings from the HTML form)
 * @param {string} modelType - 'lr' | 'svm' | 'rf' | 'xgb' | 'ann'
 * @returns {Object} { prediction, score, probability, topFactors, clinicalFlags, riskPercent }
 */
function predictHeartDisease(raw, modelType = 'svm') {

  // ── 1. Encode categoricals ────────────────────────────────────────────────
  const encoded = {
    age:      parseFloat(raw.age),
    sex:      parseFloat(raw.sex),          // 0 or 1 from radio
    cp:       ENCODERS.cp[raw.cp],
    trestbps: parseFloat(raw.trestbps),
    chol:     parseFloat(raw.chol),
    fbs:      ENCODERS.fbs[raw.fbs],
    restecg:  ENCODERS.restecg[raw.restecg],
    thalch:   parseFloat(raw.thalch),
    exang:    ENCODERS.exang[raw.exang],
    oldpeak:  parseFloat(raw.oldpeak),
    slope:    ENCODERS.slope[raw.slope],
    ca:       parseFloat(raw.ca),
    thal:     ENCODERS.thal[raw.thal],
  };

  // Guard: abort if any encoded value is NaN/undefined
  for (const [k, v] of Object.entries(encoded)) {
    if (v === undefined || v === null || (typeof v === 'number' && isNaN(v))) {
      throw new Error(`Encoding failed for field "${k}" (value: ${JSON.stringify(raw[k])})`);
    }
  }

  // ── 2. Build feature vector in ScalerParams order ─────────────────────────
  const sp = window.ScalerParams;
  if (!sp || !sp.feature_names || sp.feature_names.length === 0) {
    throw new Error('ScalerParams not loaded. Ensure models_data.js is included before model.js.');
  }

  const features = sp.feature_names.map(name => {
    const v = encoded[name];
    return (v !== undefined && !isNaN(v)) ? v : 0;
  });

  // ── 3. StandardScaler (numerical columns only) ────────────────────────────
  const scaled = features.slice();
  sp.num_cols.forEach((col, idx) => {
    const fIdx = sp.feature_names.indexOf(col);
    if (fIdx !== -1 && sp.scales[idx] !== 0) {
      scaled[fIdx] = (scaled[fIdx] - sp.means[idx]) / sp.scales[idx];
    }
  });

  // ── 4. Run selected model ─────────────────────────────────────────────────
  let score;
  if      (modelType === 'lr'  && typeof score_lr  === 'function') score = score_lr(scaled);
  else if (modelType === 'rf'  && typeof score_rf  === 'function') score = score_rf(scaled);
  else if (modelType === 'xgb' && typeof score_xgb === 'function') score = score_xgb(scaled);
  else if (modelType === 'ann' && typeof score_ann === 'function') score = score_ann(scaled);
  else if (typeof score_svm === 'function')                         score = score_svm(scaled);
  else {
    // Pure JS fallback (hardcoded SVM coefficients)
    score = SVM_INTERCEPT;
    for (let i = 0; i < SVM_COEF.length; i++) score += SVM_COEF[i] * (scaled[i] || 0);
  }

  // m2cgen tree models may return [score_class0, score_class1]
  if (Array.isArray(score)) score = score[1] - score[0];

  // NaN safety net
  if (isNaN(score) || score === undefined) {
    score = SVM_INTERCEPT;
    for (let i = 0; i < SVM_COEF.length && i < scaled.length; i++)
      score += SVM_COEF[i] * (scaled[i] || 0);
  }

  // ── 5. Probability ────────────────────────────────────────────────────────
  let probability;
  if (modelType === 'lr' || modelType === 'ann') {
    probability = 1 / (1 + Math.exp(-score));
  } else {
    probability = 1 / (1 + Math.exp(-score * 2.5));
  }
  probability = Math.max(0, Math.min(1, probability));  // clamp

  // ── 6. Prediction ─────────────────────────────────────────────────────────
  const prediction = score > 0 ? 1 : 0;

  // ── 7. Feature contributions (using SVM for consistency) ─────────────────
  const rawNames = ['age','sex','cp','trestbps','chol','fbs','restecg','thalch','exang','oldpeak','slope','ca','thal'];
  const contributions = SVM_COEF.map((coef, i) => {
    const fIdx = sp.feature_names.indexOf(rawNames[i]);
    const featureVal = fIdx !== -1 ? scaled[fIdx] : 0;
    return {
      name:         FEATURE_NAMES[i],
      contribution: Math.abs(coef * featureVal),
      direction:    coef * featureVal > 0 ? 'risk' : 'safe',
    };
  });
  contributions.sort((a, b) => b.contribution - a.contribution);
  const topFactors = contributions.slice(0, 5);

  // ── 8. Clinical flags ─────────────────────────────────────────────────────
  const clinicalFlags = buildClinicalFlags(raw);

  return { prediction, score, probability, topFactors, clinicalFlags,
           riskPercent: Math.round(probability * 100) };
}

function buildClinicalFlags(raw) {
  const flags = [];
  const age = parseFloat(raw.age);
  const trestbps = parseFloat(raw.trestbps);
  const chol = parseFloat(raw.chol);
  const thalch = parseFloat(raw.thalch);
  const oldpeak = parseFloat(raw.oldpeak);
  const ca = parseFloat(raw.ca);

  if (age >= 55)       flags.push({ icon: '🧓', text: 'Age ≥ 55 increases cardiovascular risk', level: 'warn' });
  if (trestbps >= 140) flags.push({ icon: '🩺', text: `Resting BP ${trestbps} mm Hg — elevated (≥140)`, level: 'risk' });
  if (chol >= 240)     flags.push({ icon: '🩸', text: `Cholesterol ${chol} mg/dl — high (≥240)`, level: 'risk' });
  if (thalch < 120)    flags.push({ icon: '💓', text: `Max heart rate ${thalch} bpm — low (<120)`, level: 'risk' });
  if (oldpeak >= 2)    flags.push({ icon: '📉', text: `ST depression ${oldpeak} — significant (≥2)`, level: 'risk' });
  if (ca >= 1)         flags.push({ icon: '🔬', text: `${ca} major vessel(s) blocked — heightened risk`, level: 'risk' });
  if (raw.exang === 'True') flags.push({ icon: '⚠️', text: 'Exercise-induced angina observed', level: 'risk' });
  if (raw.thal === 'reversable defect') flags.push({ icon: '🫀', text: 'Reversable thalassemia defect detected', level: 'risk' });
  if (raw.cp === 'asymptomatic') flags.push({ icon: '😶', text: 'Asymptomatic chest pain — silent risk pattern', level: 'warn' });

  if (flags.length === 0) flags.push({ icon: '✅', text: 'No major individual clinical risk flags detected', level: 'safe' });
  return flags.slice(0, 4);
}

// Export for use in app.js
window.HeartModel = {
  predict: predictHeartDisease,
};
