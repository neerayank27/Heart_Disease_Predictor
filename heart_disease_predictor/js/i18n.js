/**
 * CardioPredict – i18n
 * Uses element IDs for translation — never touches select option values.
 * Languages: English (en), Tamil (ta), Sinhala (si)
 */
'use strict';

// ─── Translation map: element-id → { en, ta, si } ────────────────────────────
// Each key is an HTML element ID. Values are strings per language.
// Option elements use IDs too — only textContent is set, never the value attribute.

const STRINGS = {

  // Header
  'lbl-title':       { en: 'CardioAI Pro', ta: 'கார்டியோ ஏஐ ப்ரோ (CardioAI Pro)', si: 'CardioAI Pro' },
  'lbl-subtitle':    { en: 'Multi-Model AI Prediction · High Accuracy', ta: 'பல மாதிரி AI கணிப்பு · உயர் துல்லியம்', si: 'බහු මාදිලි AI පුරෝකථනය · ඉහළ නිරවද්‍යතාව' },

  // Model Selection
  'lbl-groupModel':  { en: 'Select AI Algorithm', ta: 'AI வழிமுறையைத் தேர்ந்தெடுக்கவும்', si: 'AI ඇල්ගොරිතම තෝරන්න' },
  'lbl-modelSel':    { en: 'Prediction Model', ta: 'கணிப்பு மாதிரி', si: 'අනාවැකි ආකෘතිය' },
  'lbl-modLR':       { en: 'Logistic Regression', ta: 'லாஜிஸ்டிக் ரெக்ரஷன் (Logistic Regression)', si: 'ලොජිස්ටික් ප්‍රතිගමනය (Logistic Regression)' },
  'lbl-modSVM':      { en: 'Support Vector Machine (Linear SVM)', ta: 'சப்போர்ட் வெக்டர் மெஷின் (SVM)', si: 'ආධාරක දෛශික යන්ත්‍රය (SVM)' },
  'lbl-modRF':       { en: 'Random Forest Classifier', ta: 'ராண்டம் ஃபாரஸ்ட் (Random Forest)', si: 'සසම්භාවී වනාන්තරය (Random Forest)' },
  'lbl-modXGB':      { en: 'XGBoost', ta: 'XGBoost', si: 'XGBoost' },
  'lbl-modANN':      { en: 'Artificial Neural Network (ANN)', ta: 'கோட்பாட் நரம்பு வலை (ANN)', si: 'කෙත්රිම නියරල් ජාලය (ANN)' },

  // Form card
  'lbl-formHeading': { en: 'Enter Your Clinical Data', ta: 'மருத்துவ தரவை உள்ளிடுக', si: 'ඔබේ සායනික දත්ත ඇතුළු කරන්න' },
  'lbl-formDesc':    { en: 'All 13 fields are required for an accurate prediction', ta: 'துல்லியமான கணிப்புக்கு 13 துறைகளும் தேவை', si: 'නිවැරදි පුරෝකථනයක් සඳහා ක්ෂේත්‍ර 13 ම අවශ්‍ය වේ' },

  // Section labels
  'lbl-groupBasic':    { en: 'Basic Information', ta: 'அடிப்படை தகவல்', si: 'මූලික තොරතුරු' },
  'lbl-groupCardio':   { en: 'Cardiovascular Measurements', ta: 'இதயவியல் அளவீடுகள்', si: 'හෘද රුධිර වාහිනී මිනුම්' },
  'lbl-groupECG':      { en: 'ECG & Heart Rate', ta: 'ECG மற்றும் இதயத் துடிப்பு', si: 'ECG සහ හෘද ස්පන්දන' },
  'lbl-groupExercise': { en: 'Exercise Test Results', ta: 'உடற்பயிற்சி சோதனை முடிவுகள்', si: 'ව්‍යායාම පරීක්ෂා ප්‍රතිඵල' },
  'lbl-groupVascular': { en: 'Vascular Assessment', ta: 'நாளவியல் மதிப்பீடு', si: 'ධමනි ඇගයීම' },

  // Field labels
  'lbl-age':      { en: 'Age', ta: 'வயது', si: 'වයස' },
  'lbl-unitYears':{ en: 'years', ta: 'ஆண்டுகள்', si: 'අවුරුදු' },
  'lbl-hintAge':  { en: 'Range: 1 – 120', ta: 'வரம்பு: 1 – 120', si: 'පරාසය: 1 – 120' },
  'err-age':      { en: 'Please enter a valid age (1–120)', ta: 'சரியான வயதை உள்ளிடவும்', si: 'වලංගු වයසක් ඇතුළු කරන්න' },

  'lbl-sex':     { en: 'Biological Sex', ta: 'உயிரியல் பாலினம்', si: 'ජීව විද්‍යාත්මක ලිංගිකත' },
  'lbl-male':    { en: 'Male', ta: 'ஆண்', si: 'පිරිමි' },
  'lbl-female':  { en: 'Female', ta: 'பெண்', si: 'ගැහැණු' },
  'err-sex':     { en: 'Please select your sex', ta: 'பாலினத்தை தேர்ந்தெடுக்கவும்', si: 'ලිංගිකතාව තෝරන්න' },

  'lbl-cp':          { en: 'Chest Pain Type', ta: 'மார்பு வலியின் வகை', si: 'පපුවේ වේදනාවේ වර්ගය' },
  'lbl-selectOpt':   { en: 'Select', ta: '— தேர்ந்தெடுக்கவும் —', si: '— තෝරන්න —' },
  'lbl-selectOpt2':  { en: 'Select', ta: '— தேர்ந்தெடுக்கவும் —', si: '— තෝරන්න —' },
  'lbl-selectOpt3':  { en: 'Select', ta: '— தேர்ந்தெடுக்கவும் —', si: '— තෝරන්න —' },
  'lbl-selectOpt4':  { en: 'Select', ta: '— தேர்ந்தெடுக்கவும் —', si: '— තෝරන්න —' },
  'lbl-cpTypical':   { en: 'Typical Angina', ta: 'வழக்கமான ஆஞ்சினா', si: 'සාමාන්‍ය ඇන්ජිනා' },
  'lbl-cpAtypical':  { en: 'Atypical Angina', ta: 'வழக்கத்திற்கு மாறான ஆஞ்சினா', si: 'අසාමාන්‍ය ඇන්ජිනා' },
  'lbl-cpNonAnginal':{ en: 'Non-Anginal Pain', ta: 'ஆஞ்சினா அல்லாத வலி', si: 'ඇන්ජිනා නොවන වේදනාව' },
  'lbl-cpAsymptomatic':{ en: 'Asymptomatic (No Pain)', ta: 'அறிகுறியற்றது (வலி இல்லை)', si: 'රෝග ලක්ෂණ රහිත (වේදනාවක් නැත)' },
  'err-cp':          { en: 'Please select chest pain type', ta: 'மார்பு வலியின் வகையை தேர்ந்தெடுக்கவும்', si: 'පපුවේ වේදනාවේ වර්ගය තෝරන්න' },

  'lbl-trestbps':  { en: 'Resting Blood Pressure', ta: 'ஓய்வு இரத்த அழுத்தம்', si: 'ස්ථාවර රුධිර පීඩනය' },
  'lbl-hintBP':    { en: 'Normal: 90 – 140 mm Hg', ta: 'இயல்பான: 90 – 140 mm Hg', si: 'සාමාන්‍ය: 90 – 140 mm Hg' },
  'err-trestbps':  { en: 'Please enter a valid blood pressure (50–250)', ta: 'சரியான இரத்த அழுத்தத்தை உள்ளிடவும்', si: 'වලංගු රුධිර පීඩනයක් ඇතුළු කරන්න' },

  'lbl-chol':    { en: 'Serum Cholesterol', ta: 'சீரம் கொலஸ்ட்ரால்', si: 'සෙරුම් කොලෙස්ට්‍රෝල්' },
  'lbl-hintChol':{ en: 'Desirable: < 200 mg/dl', ta: 'விரும்பத்தக்கது: 200 mg/dl கீழ்', si: 'යෝග්‍ය: 200 mg/dl ට අඩු' },
  'err-chol':    { en: 'Please enter a valid cholesterol value (100–600)', ta: 'சரியான கொலஸ்ட்ரால் மதிப்பை உள்ளிடவும்', si: 'වලංගු කොලෙස්ට්‍රෝල් අගයක් ඇතුළු කරන්න' },

  'lbl-fbs':   { en: 'Fasting Blood Sugar > 120 mg/dl?', ta: 'உண்ணாவிரத இரத்த சர்க்கரை > 120 mg/dl?', si: 'නිරාහාර රුධිර සීනි > 120 mg/dl ද?' },
  'lbl-yes':   { en: 'Yes', ta: 'ஆம்', si: 'ඔව්' },
  'lbl-no':    { en: 'No', ta: 'இல்லை', si: 'නැත' },
  'err-fbs':   { en: 'Please select an option', ta: 'ஒரு விருப்பத்தை தேர்ந்தெடுக்கவும்', si: 'විකල්පයක් තෝරන්න' },

  'lbl-restecg':  { en: 'Resting ECG Result', ta: 'ஓய்வு ECG முடிவு', si: 'ස්ථාවර ECG ප්‍රතිඵලය' },
  'lbl-ecgNormal':{ en: 'Normal', ta: 'இயல்பானது', si: 'සාමාන්‍ය' },
  'lbl-ecgLV':    { en: 'LV Hypertrophy', ta: 'LV ஹைபர்ட்ரோஃபி', si: 'LV හයිපර්ට්‍රොෆි' },
  'lbl-ecgST':    { en: 'ST-T Wave Abnormality', ta: 'ST-T அலை அசாதாரணம்', si: 'ST-T රළ අසාමාන්‍යය' },
  'err-restecg':  { en: 'Please select ECG result', ta: 'ECG முடிவை தேர்ந்தெடுக்கவும்', si: 'ECG ප්‍රතිඵලය තෝරන්න' },

  'lbl-thalch':    { en: 'Max Heart Rate Achieved', ta: 'அடையப்பட்ட அதிகபட்ச இதயத் துடிப்பு', si: 'ළඟා කළ උපරිම හෘද ස්පන්දන' },
  'lbl-hintMaxHR': { en: 'Typical max ≈ 220 − age', ta: 'வழக்கமான அதிகபட்சம் ≈ 220 − வயது', si: 'සාමාන්‍ය උපරිමය ≈ 220 − වයස' },
  'err-thalch':    { en: 'Please enter a valid heart rate (60–220)', ta: 'சரியான இதயத் துடிப்பை உள்ளிடவும்', si: 'වලංගු හෘද ස්පන්දන ඇතුළු කරන්න' },

  'lbl-exang':  { en: 'Exercise-Induced Angina?', ta: 'உடற்பயிற்சியால் தூண்டப்பட்ட ஆஞ்சினா?', si: 'ව්‍යායාමයෙන් ඇතිවන ඇන්ජිනා?' },
  'lbl-yes2':   { en: 'Yes', ta: 'ஆம்', si: 'ඔව්' },
  'lbl-no2':    { en: 'No',  ta: 'இல்லை', si: 'නැත' },
  'err-exang':  { en: 'Please select an option', ta: 'ஒரு விருப்பத்தை தேர்ந்தெடுக்கவும்', si: 'විකල්පයක් තෝරන්න' },

  'lbl-oldpeak':     { en: 'ST Depression (Oldpeak)', ta: 'ST தாழ்வு (Oldpeak)', si: 'ST අවතාලනය (Oldpeak)' },
  'lbl-hintOldpeak': { en: 'ST depression relative to rest (0 – 10)', ta: 'ஓய்வோடு ஒப்பிட்டு ST தாழ்வு (0 – 10)', si: 'විවේකයට සාපේක්ෂ ST අවතාලනය (0 – 10)' },
  'err-oldpeak':     { en: 'Please enter a value between 0 and 10', ta: '0 முதல் 10 வரை மதிப்பை உள்ளிடவும்', si: '0 සිට 10 අතර අගයක් ඇතුළු කරන්න' },

  'lbl-slope':    { en: 'Peak Exercise ST Slope', ta: 'உடற்பயிற்சி ST சாய்வு', si: 'ව්‍යායාම ST බෑම' },
  'lbl-slopeUp':  { en: 'Upsloping', ta: 'மேல்நோக்கி', si: 'ඉහළටම' },
  'lbl-slopeFlat':{ en: 'Flat', ta: 'தட்டையான', si: 'සමතළ' },
  'lbl-slopeDown':{ en: 'Downsloping', ta: 'கீழ்நோக்கி', si: 'පහළටම' },
  'err-slope':    { en: 'Please select a slope type', ta: 'ஒரு சாய்வை தேர்ந்தெடுக்கவும்', si: 'බෑමක් තෝරන්න' },

  'lbl-ca':    { en: 'Major Vessels Blocked', ta: 'தடைபட்ட முக்கிய நாளங்கள்', si: 'අවහිර වූ ප්‍රධාන ධමනි' },
  'err-ca':    { en: 'Please select number of vessels (0–3)', ta: 'நாளங்களின் எண்ணிக்கையை தேர்ந்தெடுக்கவும்', si: 'ධමනි ගණන තෝරන්න' },

  'lbl-thal':       { en: 'Thalassemia Type', ta: 'தலசீமியா வகை', si: 'තලසීමියා වර්ගය' },
  'lbl-thalNormal': { en: 'Normal', ta: 'இயல்பானது', si: 'සාමාන්‍ය' },
  'lbl-thalFixed':  { en: 'Fixed Defect', ta: 'நிலையான குறைபாடு', si: 'ස්ථාවර දෝෂය' },
  'lbl-thalRev':    { en: 'Reversable Defect', ta: 'மீட்கக்கூடிய குறைபாடு', si: 'ආපසු හැරවිය හැකි දෝෂය' },
  'err-thal':       { en: 'Please select thalassemia type', ta: 'தலசீமியா வகையை தேர்ந்தெடுக்கவும்', si: 'තලසීමියා වර්ගය තෝරන්න' },

  // Submit / disclaimer
  'lbl-btnPredict': { en: 'Predict My Heart Disease Risk', ta: 'என் இதய நோய் அபாயத்தை கணிக்கவும்', si: 'හෘද රෝග අවදානම පුරෝකථනය කරන්න' },
  'lbl-disclaimer': { en: '⚠️ This tool is for educational purposes only and does not replace professional medical advice.', ta: '⚠️ இந்த கருவி கல்வி நோக்கங்களுக்கு மட்டுமே, தொழில்முறை மருத்துவ ஆலோசனையை மாற்ற முடியாது.', si: '⚠️ මෙම මෙවලම අධ්‍යාපනික අරමුණු සඳහා පමණි, වෛද්‍ය උපදෙස් ප්‍රතිස්ථාපනය නොකරයි.' },
  'lbl-footer':     { en: 'Trained on thousands of clinical cardiovascular records. Educational use only.', ta: 'ஆயிரக்கணக்கான மருத்துவத் தரவுகளின் அடிப்படையில் உருவாக்கப்பட்டது. கல்விப் பயன்பாட்டிற்கு மட்டுமே.', si: 'Cardiovascular Clinical Records මත පදනම්ව නිපදවා ඇත. අධ්‍යාපනික භාවිතය සඳහා පමණි.' },

  // Result panel
  'lbl-resultHeading': { en: 'Your Result', ta: 'உங்கள் முடிவு', si: 'ඔබේ ප්‍රතිඵලය' },
  'lbl-resultDesc':    { en: 'AI prediction from your clinical data', ta: 'மருத்துவ தரவின் AI கணிப்பு', si: 'ඔබේ සායනික දත්ත වලින් AI පුරෝකථනය' },

  'lbl-idleTitle': { en: 'Awaiting Input', ta: 'உள்ளீட்டிற்காக காத்திருக்கிறோம்', si: 'ආදානය බලාගෙන සිටී' },
  'lbl-idleDesc':  { en: 'Complete the form and click the predict button.', ta: 'படிவத்தை நிரப்பி கணிக்கும் பொத்தானை அழுத்தவும்.', si: 'ආකෘතිය පිරවීමෙන් පසු පුරෝකථන බොත්තම ක්ලික් කරන්න.' },

  'lbl-gaugeLow':  { en: 'Low Risk', ta: 'குறைந்த அபாயம்', si: 'අඩු අවදානම' },
  'lbl-gaugeHigh': { en: 'High Risk', ta: 'அதிக அபாயம்', si: 'ඉහළ අවදානම' },

  'lbl-riskScore': { en: 'Risk Score', ta: 'அபாய மதிப்பெண்', si: 'අවදානම් ස්කෝරය' },
  'lbl-factors':   { en: 'Top Contributing Factors', ta: 'முக்கிய காரணிகள்', si: 'ප්‍රධාන දායක සාධක' },

  // How it works
  'lbl-howTitle': { en: 'How It Works', ta: 'எவ்வாறு செயல்படுகிறது', si: 'ක්‍රියා කරන ආකාරය' },
  'lbl-how1': { en: 'Enter your 13 clinical measurements from a medical check-up.', ta: 'உங்கள் 13 மருத்துவ அளவீடுகளை உள்ளிடவும்.', si: 'ඔබේ සායනික මිනුම් 13 ඇතුළත් කරන්න.' },
  'lbl-how2': { en: 'Data is encoded and normalized exactly as during model training.', ta: 'முன்பே பயிற்றுவிக்கப்பட்ட மாதிரியின் படி தரவு குறிமுறையாக்கப்படும்.', si: 'පුහුණු කළ ආකෘතියට අනුව දත්ත සකසා ඇත.' },
  'lbl-how3': { en: 'Our selected AI model runs entirely in your browser.', ta: 'நீங்கள் தேர்ந்தெடுத்த AI மாதிரி உங்கள் உலாவியிலேயே இயங்கும்.', si: 'තෝරාගත් AI ආකෘතිය ඔබේ බ්‍රව්සරය තුළම ක්‍රියාත්මක වේ.' },
  'lbl-how4': { en: 'You receive an instant risk prediction with clinical analysis.', ta: 'உடனடி கணிப்பு மற்றும் மருத்துவ பகுப்பாய்வை பெறுவீர்கள்.', si: 'පෙන්නුම් කරන අවදානම් විශ්ලේෂණයක් ඔබට ක්ෂණිකව ලැබේ.' },

  // Footer
  'lbl-footer': { en: 'Trained on thousands of clinical cardiovascular records. Educational use only.', ta: 'ஆயிரக்கணக்கான மருத்துவத் தரவுகளின் அடிப்படையில் உருவாக்கப்பட்டது. கல்விப் பயன்பாட்டிற்கு மட்டுமே.', si: 'Cardiovascular Clinical Records මත පදනම්ව නිපදවා ඇත. අධ්‍යාපනික භාවිතය සඳහා පමණි.' },
};

// ─── Dynamic strings (for JS-rendered content) ────────────────────────────────
const DYNAMIC = {
  verdictPos:   { en: 'Heart Disease Detected',    ta: 'இதய நோய் கண்டறியப்பட்டது',      si: 'හෘද රෝගය හඳුනා ගන්නා ලදී' },
  verdictNeg:   { en: 'No Heart Disease Detected', ta: 'இதய நோய் கண்டறியப்படவில்லை', si: 'හෘද රෝගය හඳුනා නොගන්නා ලදී' },
  btnLoading:   { en: 'Calculating…', ta: 'கணிக்கப்படுகிறது…', si: 'ගණනය කරමින්…' },
};

// ─── Info modal content ────────────────────────────────────────────────────────
const MODALS = {
  cp: {
    title: { en: 'Chest Pain Type', ta: 'மார்பு வலியின் வகை', si: 'පපුවේ වේදනාවේ වර්ගය' },
    body:  {
      en: '<p><strong>Typical Angina:</strong> Classic chest pain from exertion, relieved by rest.</p><p><strong>Atypical Angina:</strong> Chest pain not fitting the classic description.</p><p><strong>Non-Anginal Pain:</strong> Discomfort unlikely to be heart-related.</p><p><strong>Asymptomatic:</strong> No chest pain — often a silent risk indicator.</p>',
      ta: '<p><strong>வழக்கமான ஆஞ்சினா:</strong> உடற்பயிற்சியால் ஏற்படும் மார்பு வலி.</p><p><strong>வழக்கத்திற்கு மாறான ஆஞ்சினா:</strong> வழக்கமான அளவுகோலுக்கு பொருந்தாத வலி.</p><p><strong>அறிகுறியற்றது:</strong> மார்பு வலி இல்லை — மறைந்திருக்கும் அபாயம்.</p>',
      si: '<p><strong>සාමාන්‍ය ඇන්ජිනා:</strong> ව්‍යායාමයෙන් ඇතිවන පපු වේදනාව.</p><p><strong>රෝග ලක්ෂණ රහිත:</strong> පපු වේදනාවක් නොමැත — නිශ්ශබ්ද අවදානම.</p>',
    }
  },
  fbs: {
    title: { en: 'Fasting Blood Sugar', ta: 'உண்ணாவிரத இரத்த சர்க்கரை', si: 'නිරාහාර රුධිර සීනි' },
    body:  {
      en: '<p>A fasting blood sugar greater than 120 mg/dl may indicate diabetes or pre-diabetes, which significantly increases cardiovascular risk.</p>',
      ta: '<p>120 mg/dl ஐ விட அதிகமான உண்ணாவிரத இரத்த சர்க்கரை நீரிழிவை குறிக்கலாம், இது இதய நோய் அபாயத்தை அதிகரிக்கும்.</p>',
      si: '<p>120 mg/dl ට වඩා අධික නිරාහාර රුධිර සීනි දියවැඩියා අවදානම පෙන්නුම් කළ හැකිය.</p>',
    }
  },
  ecg: {
    title: { en: 'Resting ECG', ta: 'ஓய்வு ECG', si: 'ස්ථාවර ECG' },
    body:  {
      en: '<p><strong>Normal:</strong> No abnormalities.<br/><strong>LV Hypertrophy:</strong> Enlarged left ventricle, often from hypertension.<br/><strong>ST-T Wave Abnormality:</strong> Electrical irregularity suggesting possible ischemia.</p>',
      ta: '<p><strong>இயல்பானது:</strong> அசாதாரணம் இல்லை.<br/><strong>LV ஹைபர்ட்ரோஃபி:</strong> இரத்த அழுத்தத்தால் விரிவடைந்த இடது கப்பல்.<br/><strong>ST-T அலை அசாதாரணம்:</strong> இரத்த ஓட்ட குறைபாடு.</p>',
      si: '<p><strong>සාමාන්‍ය:</strong> අසාමාන්‍ය නැත.<br/><strong>LV හයිපර්ට්‍රොෆි:</strong> ඉහළ රුධිර පීඩනයෙන් විශාල වූ කශේරුකාව.</p>',
    }
  },
  exang: {
    title: { en: 'Exercise-Induced Angina', ta: 'உடற்பயிற்சியால் தூண்டப்பட்ட ஆஞ்சினா', si: 'ව්‍යායාමයෙන් ඇතිවන ඇන්ජිනා' },
    body:  {
      en: '<p>Chest pain during physical activity caused by reduced blood flow to the heart. Its presence is a strong indicator of coronary artery disease.</p>',
      ta: '<p>உடல் செயல்பாட்டின் போது இதயத்திற்கு இரத்த ஓட்டம் குறைவதால் ஏற்படும் மார்பு வலி. கரோனரி தமனி நோயின் முக்கிய அறிகுறி.</p>',
      si: '<p>ශාරීරික ක්‍රියාකාරකම් අතරතුර හෘදයට රුධිර ප්‍රවාහය අඩු වීමෙන් ඇතිවන පපු වේදනාව.</p>',
    }
  },
  oldpeak: {
    title: { en: 'ST Depression (Oldpeak)', ta: 'ST தாழ்வு (Oldpeak)', si: 'ST අවතාලනය (Oldpeak)' },
    body:  {
      en: '<p>The degree of ST segment depression on the ECG during exercise compared to rest. Values ≥ 2.0 suggest more severe ischemia and higher risk.</p>',
      ta: '<p>உடற்பயிற்சியின் போது ECG இல் ST பிரிவு தாழ்வு. 2.0 ஐ விட அதிகமான மதிப்புகள் அதிக அபாயத்தை குறிக்கின்றன.</p>',
      si: '<p>ව්‍යායාමය අතරතුර ECG හි ST කොටස් අවතාලනය. ≥ 2.0 අගයන් වැඩි ඉෂ්කීමික අවදානමක් දක්වයි.</p>',
    }
  },
  slope: {
    title: { en: 'Peak Exercise ST Slope', ta: 'E உடற்பயிற்சி ST சாய்வு', si: 'ව්‍යායාම ST බෑම' },
    body:  {
      en: '<ul><li><strong>Upsloping:</strong> Generally less concerning</li><li><strong>Flat:</strong> Moderately associated with ischemia</li><li><strong>Downsloping:</strong> Most strongly associated with coronary artery disease</li></ul>',
      ta: '<ul><li><strong>மேல்நோக்கி:</strong> குறைந்த கவலை</li><li><strong>தட்டையான:</strong> மிதமான ஆபத்து</li><li><strong>கீழ்நோக்கி:</strong> கரோனரி தமனி நோயுடன் அதிக தொடர்பு</li></ul>',
      si: '<ul><li><strong>ඉහළටම:</strong> අඩු සැලකිලිමත්</li><li><strong>සමතළ:</strong> මධ්‍යස්ථ</li><li><strong>පහළටම:</strong> ඉහළ ඉෂ්කීමික අවදානම</li></ul>',
    }
  },
  ca: {
    title: { en: 'Major Coronary Vessels', ta: 'முக்கிய கரோனரி நாளங்கள்', si: 'ප්‍රධාන කිරීටක ධමනි' },
    body:  {
      en: '<p>The number of major coronary arteries (0–3) that appear narrowed or blocked on fluoroscopy. More blocked vessels generally indicates higher risk.</p>',
      ta: '<p>நாளவிரிவு சோதனையில் தடைபட்ட முக்கிய கரோனரி நாளங்களின் எண்ணிக்கை (0–3). அதிக எண்ணிக்கை = அதிக அபாயம்.</p>',
      si: '<p>ෆ්ලොරොස්කොපිය මගින් හඳුනා ගත් අවහිර ප්‍රධාන ධමනි ගණන (0–3). වැඩි ගණනක් = වැඩි අවදානම.</p>',
    }
  },
  thal: {
    title: { en: 'Thalassemia Type', ta: 'தலசீமியா வகை', si: 'තලසීමියා වර්ගය' },
    body: {
      en: '<p><strong>Normal:</strong> Healthy blood flow to the heart.<br/><strong>Fixed Defect:</strong> Permanently reduced blood flow (scarred tissue).<br/><strong>Reversable Defect:</strong> Reduced flow under stress that recovers at rest — active ischemia.</p>',
      ta: '<p><strong>இயல்பானது:</strong> ஆரோக்கியமான இரத்த ஓட்டம்.<br/><strong>நிலையான குறைபாடு:</strong> நிரந்தரமாக குறைந்த ஓட்டம்.<br/><strong>மீட்கக்கூடிய குறைபாடு:</strong> ஒய்வில் குணமடையும் செயல்திறன் குறைவு.</p>',
      si: '<p><strong>සාමාන්‍ය:</strong> සෞඛ්‍ය සම්පන්න රුධිර ප්‍රවාහය.<br/><strong>ස්ථාවර දෝෂය:</strong> ස්ථිරවශයෙන් අඩු රුධිර ප්‍රවාහය.<br/><strong>ආපසු හැරවිය හැකි දෝෂය:</strong> ක්‍රියාශීලී ඉෂ්කීමියා.</p>',
    }
  },
};

// ─── State ────────────────────────────────────────────────────────────────────
let LANG = 'en';

// ─── Core translate function ──────────────────────────────────────────────────
function applyLang(lang) {
  LANG = lang || 'en';
  if (!['en', 'ta', 'si'].includes(LANG)) LANG = 'en';

  document.documentElement.lang = LANG;
  document.title = STRINGS['lbl-title']?.[LANG] || 'Heart Disease Risk Predictor';

  // Update each labeled element by ID
  for (const [id, vals] of Object.entries(STRINGS)) {
    const el = document.getElementById(id);
    if (!el) continue;
    const text = vals[LANG];
    if (text === undefined) continue;

    // For elements that can contain HTML (footer, hints with HTML entities) use innerHTML
    // For everything else use textContent for safety
    if (id === 'lbl-footer') {
      el.innerHTML = text;
    } else {
      el.textContent = text;
    }
  }

  // Update lang button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === LANG;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

// ─── Get a dynamic string ─────────────────────────────────────────────────────
function dt(key) {
  return (DYNAMIC[key] && (DYNAMIC[key][LANG] || DYNAMIC[key].en)) || key;
}

// ─── Get a modal ─────────────────────────────────────────────────────────────
function getModal(key) {
  const m = MODALS[key];
  if (!m) return null;
  return {
    title: m.title[LANG] || m.title.en,
    body:  m.body[LANG]  || m.body.en,
  };
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
  applyLang('en');
});

// ─── Export ───────────────────────────────────────────────────────────────────
window.I18n = { applyLang, dt, getModal };
