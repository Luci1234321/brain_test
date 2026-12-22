// Kopfraum – app runtime and views.
// The scoring and content live in scoring.js, data.js, iq-data.js and norms.js.

import { QUIZZES, QUIZ_BY_ID, IQ_DOMAIN_META } from './data.js';
import { IQ_SECTIONS, IQ_ITEMS, IQ_ITEM_BY_ID, IQ_META, REFERENCES } from './iq-data.js';
import {
  evaluateIq, scoreQuiz, quizResultMessage, buildDailyQuiz, buildQuizRound, buildReviewQuiz,
  pickWrongQuestions, applyQuestionResults, wrongCountByQuiz, topicAccuracy,
  longestStreak, buildActivityCalendar, REVIEW_LIMIT,
  isAnswerCorrect, parseEstimate, drawPoolQuestion,
  weekReview, questionInsights, difficultyAccuracy, DIFFICULTY_LABELS,
  dateKey, addDaysKey, formatDecimal, clamp, shuffle
} from './scoring.js';
import { APP_VERSION, APP_STAND } from './version.js';

/* ------------------------------------------------------------------ */
/* Constants & helpers                                                 */
/* ------------------------------------------------------------------ */

const STORE_KEY = 'kopfraum.store.v1';
const ACTIVE_IQ_KEY = 'kopfraum.iq.active.v1';
const THEME_KEY = 'kopfraum.theme.v1';
const app = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');
const toastEl = document.getElementById('toast');

const ICONS = {
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6l-5 8.5A2 2 0 0 0 6.7 21h10.6a2 2 0 0 0 1.7-3.5L14 9V3"/><path d="M7.5 16h9"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  landmark: '<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10"/><path d="M2 10h20L12 3 2 10z"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h4a5 5 0 0 0 5-5c0-3-4-5-9-5z"/><circle cx="7.5" cy="11.5" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  puzzle: '<path d="M9 3h4a1 1 0 0 1 1 1v2.2a1.8 1.8 0 1 0 1.8 1.8H18a1 1 0 0 1 1 1v4h-2.2a1.8 1.8 0 1 0-1.8 1.8V18a1 1 0 0 1-1 1H9v-2.2A1.8 1.8 0 1 0 7.2 15H5V9h2.2A1.8 1.8 0 1 0 9 7.2V3z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10M9.5 20v-6h5v6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16l3.5-4 3 2.5L19 9"/>',
  arrowRight: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  share: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  rotate: '<path d="M20 11a8 8 0 1 0-2.3 6.7"/><path d="M20 4v7h-7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-3-2-5.5-4-7.5-.5 2-1.5 3-3 3.5.5-3-1-7-4-9 .3 3-1 5-3 8-1 2-1 3.5-1 5 0 4 4 7 8 7z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H4v2a3 3 0 0 0 3 3M16 6h4v2a3 3 0 0 1-3 3M12 13v4M8 21h8M9 17h6"/>',
  cube: '<path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3L12 2.5z"/><path d="M3.5 7.3L12 12l8.5-4.7M12 12v9.5"/>',
  play: '<path d="M8 5l11 7-11 7V5z" fill="currentColor" stroke="none"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  refresh: '<path d="M20 8a8 8 0 0 0-14-2L4 8M4 4v4h4M4 16a8 8 0 0 0 14 2l2-2M20 20v-4h-4"/>'
};

function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

function logoSvg(cls = '') {
  return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#15231B"/><path d="M32 5 C34.5 22.5 41.5 29.5 59 32 C41.5 34.5 34.5 41.5 32 59 C29.5 41.5 22.5 34.5 5 32 C22.5 29.5 29.5 22.5 32 5 Z" fill="#D8F25B"/><circle cx="32" cy="32" r="6.2" fill="#FF6A45"/></svg>`;
}

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function formatDate(iso, options = { day: '2-digit', month: 'short', year: 'numeric' }) {
  const date = iso instanceof Date ? iso : new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('de-DE', options);
}

function formatTodayLong(date = new Date()) {
  const text = date.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatPct(pct) {
  return `${Math.round(pct)} %`;
}

function safeRead(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function safeRemove(key) {
  try { localStorage.removeItem(key); } catch { /* storage can be unavailable */ }
}

/* ------------------------------------------------------------------ */
/* Store & session state                                               */
/* ------------------------------------------------------------------ */

function freshStore() {
  return {
    version: 2,
    quizStats: {},
    questionStats: {},
    quizHistory: [],
    iqHistory: [],
    lastIqResult: null,
    lastQuizResult: null,
    activityDates: [],
    tempoSettings: { seconds: 15, mode: 'round' }
  };
}

function loadStore() {
  const parsed = safeRead(STORE_KEY);
  const store = parsed && typeof parsed === 'object' ? { ...freshStore(), ...parsed } : freshStore();
  // Older 2.1.0 builds counted endless sessions only in endlessPlays; fold them into plays once.
  const tempo = store.quizStats && store.quizStats.tempo;
  if (tempo && tempo.roundPlays === undefined) {
    tempo.roundPlays = tempo.plays || 0;
    tempo.plays = tempo.roundPlays + (tempo.endlessPlays || 0);
    safeWrite(STORE_KEY, store);
  }
  return store;
}

function saveStore() {
  if (!safeWrite(STORE_KEY, store)) toast('Speichern im Browser ist gerade nicht möglich.');
}

function loadActiveIq() {
  const session = safeRead(ACTIVE_IQ_KEY);
  if (!session || typeof session !== 'object') return null;
  if (!Number.isInteger(session.index) || session.index < 0 || session.index >= IQ_ITEMS.length) return null;
  if (!session.answers || typeof session.answers !== 'object') return null;
  if (!Array.isArray(session.sectionAck)) session.sectionAck = ['V'];
  if (!session.optionOrder || typeof session.optionOrder !== 'object') session.optionOrder = {};
  if (!Number.isFinite(session.activeMs)) session.activeMs = 0;
  if (session.timerBase !== null && !Number.isFinite(session.timerBase)) session.timerBase = null;
  if (!session.startedAt) session.startedAt = Date.now();
  return session;
}

function persistActiveIq() {
  if (activeIq) safeWrite(ACTIVE_IQ_KEY, activeIq);
  else safeRemove(ACTIVE_IQ_KEY);
}

function clearActiveIq() {
  activeIq = null;
  safeRemove(ACTIVE_IQ_KEY);
  state.iqSelected = new Set();
  state.memoryStage = 'ready';
  state.memoryOrder = [];
  state.memoryIndex = 0;
}

let store = loadStore();
let activeIq = loadActiveIq();
let currentRoute = { name: 'home' };
let pendingConfirm = null;
let previousFocus = null;

const state = {
  assets: null,
  assetsError: false,
  iqSelected: new Set(),
  iqTimerHandle: null,
  memoryStage: 'ready',
  memoryOrder: [],
  memoryIndex: 0,
  memoryTimers: [],
  quiz: null,
  quizTimerHandle: null,
  installPrompt: null,
  lastNumberFrame: null,
  progressFilter: 'all'
};

function recordActivity(date = new Date()) {
  const key = dateKey(date);
  if (!store.activityDates.includes(key)) {
    store.activityDates.push(key);
    store.activityDates.sort();
    store.activityDates = store.activityDates.slice(-180);
  }
}

function getStreak() {
  const keys = new Set(store.activityDates);
  let cursor = dateKey();
  if (!keys.has(cursor)) cursor = addDaysKey(cursor, -1);
  let streak = 0;
  while (keys.has(cursor)) {
    streak += 1;
    cursor = addDaysKey(cursor, -1);
  }
  return streak;
}

function quizRoundsPlayed() {
  return Object.values(store.quizStats).reduce((sum, entry) => sum + (entry.plays || 0), 0);
}

function todaysDailyResult() {
  const today = dateKey();
  return [...store.quizHistory].reverse().find((entry) => entry.quizId === 'daily' && dateKey(new Date(entry.date)) === today) || null;
}

/* ------------------------------------------------------------------ */
/* Toast & modal                                                       */
/* ------------------------------------------------------------------ */

let toastHandle = null;
function toast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastHandle);
  toastHandle = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
}

function openModal(html, onConfirm = null) {
  previousFocus = document.activeElement;
  pendingConfirm = onConfirm;
  modalRoot.innerHTML = `<div class="modal-overlay" data-modal-backdrop>${html}</div>`;
  document.body.classList.add('modal-open');
  const focusTarget = modalRoot.querySelector('[data-autofocus]') || modalRoot.querySelector('button');
  focusTarget?.focus();
}

function closeModal() {
  pendingConfirm = null;
  modalRoot.innerHTML = '';
  document.body.classList.remove('modal-open');
  if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
  previousFocus = null;
}

function openConfirm({ title, text, confirmLabel = 'Bestätigen', cancelLabel = 'Abbrechen', tone = '', onConfirm }) {
  openModal(`
    <div class="modal ${tone === 'danger' ? 'modal-danger' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal-x" data-action="close-modal" aria-label="Schließen">${icon('x')}</button>
      <span class="modal-icon">${icon(tone === 'danger' ? 'info' : 'sparkles')}</span>
      <h2 class="modal-title" id="modal-title">${title}</h2>
      <p class="modal-text">${text}</p>
      <div class="modal-actions">
        <button class="btn btn-secondary" data-action="close-modal">${cancelLabel}</button>
        <button class="btn ${tone === 'danger' ? 'btn-danger' : 'btn-primary'}" data-action="modal-confirm" data-autofocus>${confirmLabel}</button>
      </div>
    </div>`, onConfirm);
}

/* ------------------------------------------------------------------ */
/* Routing                                                             */
/* ------------------------------------------------------------------ */

function resolveRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean).map((part) => {
    try { return decodeURIComponent(part); } catch { return part; }
  });
  if (parts.length === 0) return { name: 'home' };
  if (parts[0] === 'iq') {
    if (parts[1] === 'test') return { name: 'iq-test' };
    if (parts[1] === 'ergebnis') return { name: 'iq-result' };
    if (parts[1] === 'methodik') return { name: 'methodik' };
    return { name: 'iq-intro' };
  }
  if (parts[0] === 'quizze') return { name: 'quizzes' };
  if (parts[0] === 'quiz' && parts[1]) {
    if (parts[2] === 'ergebnis') return { name: 'quiz-result', quizId: parts[1] };
    return { name: 'quiz-play', quizId: parts[1] };
  }
  if (parts[0] === 'fortschritt') return { name: 'progress' };
  return { name: 'not-found' };
}

function navigate(hash) {
  if (location.hash === hash) handleRoute();
  else location.hash = hash;
}

function clearRuntimeTimers() {
  if (state.iqTimerHandle) { clearInterval(state.iqTimerHandle); state.iqTimerHandle = null; }
  if (state.quizTimerHandle) { clearInterval(state.quizTimerHandle); state.quizTimerHandle = null; }
  for (const timer of state.memoryTimers) clearTimeout(timer);
  state.memoryTimers = [];
  if (state.lastNumberFrame) { cancelAnimationFrame(state.lastNumberFrame); state.lastNumberFrame = null; }
}

function handleRoute() {
  clearRuntimeTimers();
  if (pendingConfirm) closeModal();
  state.assetsError = false;
  const route = resolveRoute();

  if (route.name === 'iq-test' && !activeIq) {
    location.replace('#/iq');
    return;
  }
  if (route.name === 'iq-test') {
    state.iqSelected = new Set();
    state.memoryStage = 'ready';
    state.memoryOrder = [];
    state.memoryIndex = 0;
    if (activeIq && activeIq.timerBase === null && !document.hidden) activeIq.timerBase = Date.now();
    persistActiveIq();
  }
  if (route.name === 'quiz-play') {
    startQuizPlay(route.quizId);
    if (!state.quiz) return;
  }
  if (route.name === 'quiz-result') {
    const last = store.lastQuizResult;
    if (!last || last.quizId !== route.quizId) {
      location.replace('#/quizze');
      return;
    }
  }
  currentRoute = route;
  window.scrollTo(0, 0);
  paint();
}

/* ------------------------------------------------------------------ */
/* Layout & navigation                                                 */
/* ------------------------------------------------------------------ */

const NAV_ITEMS = [
  { id: 'home', label: 'Start', href: '#/', icon: 'home' },
  { id: 'iq', label: 'IQ-Test', href: '#/iq', icon: 'target' },
  { id: 'quizzes', label: 'Quizzes', href: '#/quizze', icon: 'grid' },
  { id: 'progress', label: 'Fortschritt', href: '#/fortschritt', icon: 'chart' }
];

function activeTabForRoute(route) {
  if (route.name === 'home') return 'home';
  if (['iq-intro', 'iq-result'].includes(route.name)) return 'iq';
  if (['quizzes', 'quiz-result'].includes(route.name)) return 'quizzes';
  if (route.name === 'progress') return 'progress';
  return '';
}

function brandMarkup(modifier = '') {
  return `<a class="brand ${modifier}" href="#/" aria-label="Kopfraum – zur Startseite">${logoSvg('brand-logo')}<span class="brand-name">kopfraum<span class="brand-dot">.</span></span></a>`;
}

function renderHeader(activeTab) {
  const links = NAV_ITEMS.map((item) => `<a class="nav-link ${item.id === activeTab ? 'is-active' : ''}" href="${item.href}" ${item.id === activeTab ? 'aria-current="page"' : ''}>${item.label}</a>`).join('');
  return `
    <header class="site-header">
      <div class="header-inner container">
        ${brandMarkup()}
        <nav class="desktop-nav" aria-label="Hauptnavigation">${links}</nav>
        <div class="header-actions">
          ${renderThemeButton()}
          <button class="install-btn" type="button" data-action="install" aria-label="App installieren">${icon('download')}<span>App installieren</span></button>
        </div>
      </div>
    </header>`;
}

function renderBottomNav(activeTab) {
  return `
    <nav class="bottom-nav" aria-label="Mobile Navigation">
      <div class="bottom-nav-inner">
        ${NAV_ITEMS.map((item) => `
          <a class="bnav-item ${item.id === activeTab ? 'is-active' : ''}" href="${item.href}" ${item.id === activeTab ? 'aria-current="page"' : ''}>
            <span class="bnav-icon">${icon(item.icon)}</span>
            <span>${item.label}</span>
          </a>`).join('')}
      </div>
    </nav>`;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-inner container">
        <div class="footer-brand">
          ${brandMarkup()}
          <p>Quizzes für zwischendurch und ein IQ-Test, der seine Grenzen kennt. Alles bleibt auf deinem Gerät.</p>
        </div>
        <div class="footer-col">
          <span class="footer-title">Entdecken</span>
          <a href="#/iq">IQ-Test</a>
          <a href="#/quizze">Quizzes</a>
          <a href="#/fortschritt">Fortschritt</a>
          <a href="#/iq/methodik">Methodik & Quellen</a>
        </div>
        <div class="footer-col">
          <span class="footer-title">Gut zu wissen</span>
          <span>Kein Konto, kein Tracking</span>
          <span>Funktioniert offline</span>
          <span>Für Android installierbar</span>
        </div>
      </div>
      <div class="footer-meta container">
        <p>Kopfraum ist ein Bildungs- und Freizeitprojekt. Der IQ-Test ist keine klinische Diagnose und ersetzt keinen professionellen Test. IQ-Batterie adaptiert vom Open-Source Psychometrics Project (FSIQ 0.1), Lizenz CC BY-NC-SA 4.0.</p>
        <span>Version ${APP_VERSION} · © ${new Date().getFullYear()} Kopfraum</span>
      </div>
    </footer>`;
}

function sectionMax(sectionId) {
  return IQ_ITEMS.filter((item) => item.domain === sectionId).reduce((sum, item) => sum + item.options.filter((option) => option.correct).length, 0);
}

function paint() {
  clearRuntimeTimers();
  const route = currentRoute;
  const activeTab = activeTabForRoute(route);

  if (route.name === 'iq-test') {
    app.innerHTML = renderIqTest();
    afterPaint();
    return;
  }
  if (route.name === 'quiz-play') {
    app.innerHTML = renderQuizPlay();
    afterPaint();
    return;
  }

  let content = '';
  switch (route.name) {
    case 'home': content = renderHome(); break;
    case 'iq-intro': content = renderIqIntro(); break;
    case 'iq-result': content = renderIqResult(); break;
    case 'methodik': content = renderMethodology(); break;
    case 'quizzes': content = renderQuizzes(); break;
    case 'quiz-result': content = renderQuizResult(route.quizId); break;
    case 'progress': content = renderProgress(); break;
    default: content = renderNotFound();
  }
  app.innerHTML = `${renderHeader(activeTab)}<main id="main" class="page">${content}</main>${renderFooter()}${renderBottomNav(activeTab)}`;
  afterPaint();
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

function renderHeroArt() {
  return `
    <div class="hero-art" aria-hidden="true">
      <span class="art-blob art-blob-a"></span>
      <span class="art-blob art-blob-b"></span>
      <div class="float-card float-top">
        <span class="float-icon">${icon('check')}</span>
        <span><strong>Studienbasiert</strong><small>Offene Normdaten, n = 3.194</small></span>
      </div>
      <div class="preview-badge">${icon('clock')} 10–15 Min</div>
      <div class="iq-preview">
        <div class="iq-preview-head"><span class="mini-brand">${logoSvg('mini-logo')} Kopfraum IQ</span><span class="preview-tag">Testvorschau</span></div>
        <div class="gauge-wrap">
          <svg class="gauge-svg" viewBox="0 0 260 150">
            <path d="M25 130 A105 105 0 0 1 235 130" fill="none" stroke="rgba(244,239,229,.16)" stroke-width="16" stroke-linecap="round"/>
            <path d="M25 130 A105 105 0 0 1 225.2 85.6" fill="none" stroke="#D8F25B" stroke-width="16" stroke-linecap="round"/>
            <circle cx="225.2" cy="85.6" r="9" fill="#FF6A45" stroke="#15231B" stroke-width="4"/>
          </svg>
          <div class="gauge-center"><strong>100</strong><span>Referenzwert</span></div>
        </div>
        <p class="preview-note">Dein Ergebnis ist eine Schätzung mit Unsicherheitsbereich – kein Stempel.</p>
        <div class="preview-domains">
          <div class="pd-row"><span>Sprache</span><div class="pd-bar"><i style="width:72%;background:#C9B8FF"></i></div></div>
          <div class="pd-row"><span>Räumlich</span><div class="pd-bar"><i style="width:64%;background:#FF6A45"></i></div></div>
          <div class="pd-row"><span>Gedächtnis</span><div class="pd-bar"><i style="width:58%;background:#D8F25B"></i></div></div>
        </div>
      </div>
      <div class="float-card float-bottom">
        <span class="float-num">19</span>
        <span><strong>Aufgaben, 3 Bereiche</strong><small>Sprache · Räumlich · Gedächtnis</small></span>
      </div>
      <span class="art-spark art-spark-a">${logoSvg('')}</span>
    </div>`;
}

function renderHomeStats() {
  const hasSomething = store.iqHistory.length > 0 || quizRoundsPlayed() > 0 || activeIq;
  if (!hasSomething) return '';
  const latestIq = store.iqHistory[store.iqHistory.length - 1];
  const daily = todaysDailyResult();
  const streak = getStreak();
  return `
    <section class="container home-stats" aria-label="Dein Fortschritt auf einen Blick">
      <div class="stats-strip">
        <div class="stat-card">
          <span class="stat-label">Letzter IQ</span>
          <strong class="stat-value">${latestIq ? latestIq.iq : '–'}</strong>
          <span class="stat-note">${latestIq ? `95%-Intervall ${latestIq.ciLow}–${latestIq.ciHigh}` : 'Noch kein Test'}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Quizrunden</span>
          <strong class="stat-value">${quizRoundsPlayed()}</strong>
          <span class="stat-note">${quizRoundsPlayed() === 1 ? 'Eine Runde gespielt' : 'Runden gespielt'}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Tagesmix</span>
          <strong class="stat-value">${daily ? `${daily.correct}/${daily.total}` : 'Offen'}</strong>
          <span class="stat-note">${daily ? 'Heute schon gespielt' : '5 Fragen warten'}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Serie</span>
          <strong class="stat-value">${streak} ${streak === 1 ? 'Tag' : 'Tage'}</strong>
          <span class="stat-note">${streak > 0 ? 'Bleib dran!' : 'Heute starten'}</span>
        </div>
      </div>
    </section>`;
}

function renderDomainCards() {
  return IQ_SECTIONS.map((section) => {
    const meta = IQ_DOMAIN_META[section.id];
    return `
      <article class="domain-card color-${section.color}">
        <div class="domain-top"><span class="domain-icon">${icon(meta.icon)}</span><span class="domain-num">0${section.index}</span></div>
        <span class="domain-kicker">${section.kicker}</span>
        <h3>${section.name}</h3>
        <p>${meta.description}</p>
        <div class="domain-rule">${icon('check')} ${section.count} Aufgaben · max. ${sectionMax(section.id)} Punkte</div>
      </article>`;
  }).join('');
}

function renderQuizCard(quiz, index) {
  const stat = store.quizStats[quiz.id];
  const roundPlays = stat ? (stat.roundPlays ?? stat.plays ?? 0) : 0;
  const best = stat && roundPlays > 0 ? `Bestwert ${stat.best}/${quiz.roundSize}` : '';
  const endlessBest = quiz.id === 'tempo' && stat && stat.endlessBest ? `<span class="best-chip">${icon('bolt')} Endlos-Bestwert ${stat.endlessBest}</span>` : '';
  const time = quiz.id === 'tempo' ? 'Zeit wählbar · Endlos' : quiz.timer ? `${quiz.timer} Sek. pro Frage` : `${quiz.minutes} Min`;
  return `
    <a class="quiz-card accent-${quiz.accent}" href="#/quiz/${quiz.id}">
      <div class="quiz-card-top"><span class="quiz-icon">${icon(quiz.icon)}</span><span class="quiz-index">${String(index + 1).padStart(2, '0')}</span></div>
      <div class="quiz-card-body">
        <span class="quiz-kicker">${quiz.subtitle}</span>
        <h3>${quiz.title}</h3>
        <p>${quiz.description}</p>
      </div>
      <div class="quiz-meta"><span>${icon('grid')} ${quiz.id === 'tempo' ? `${quiz.roundSize} Fragen oder endlos` : `${quiz.roundSize} von ${quiz.questions.length} Fragen`}</span><span>${icon('clock')} ${time}</span>${best ? `<span class="best-chip">${icon('trophy')} ${best}</span>` : ''}${endlessBest}</div>
      <div class="quiz-go"><span>${stat && stat.plays > 0 ? 'Nochmal spielen' : 'Loslegen'}</span>${icon('arrowRight')}</div>
    </a>`;
}

function renderHome() {
  const heroPrimary = activeIq
    ? `<a class="btn btn-primary btn-lg" href="#/iq/test">${icon('play')} Test fortsetzen <span class="btn-arrow">${icon('arrowRight')}</span></a>`
    : `<button class="btn btn-primary btn-lg" type="button" data-action="start-iq">${icon('sparkles')} IQ-Test starten <span class="btn-arrow">${icon('arrowRight')}</span></button>`;
  const activeNote = activeIq ? `<span class="proof-item">${icon('check')} Aufgabe ${Math.min(activeIq.index + 1, 19)} von 19 gespeichert</span>` : '';
  const tickerItems = ['Sprache', 'Räumliches Denken', 'Gedächtnis', '19 Aufgaben', 'Echte Normdaten', '10–15 Minuten', 'Kein Rätselraten'];
  const tickerGroup = tickerItems.map((item) => `<span class="ticker-item"><span class="ticker-spark">${icon('sparkles')}</span>${item}</span>`).join('');
  const daily = todaysDailyResult();

  return `
    <section class="hero container">
      <div class="hero-copy">
        <span class="eyebrow"><span class="eyebrow-dot"></span> Quizzes & IQ-Test · kostenlos & offline</span>
        <h1 class="hero-title">Wie weit reicht <span class="hl">dein Kopf?</span></h1>
        <p class="lead">Quizzes für zwischendurch oder ein studienbasierter IQ-Test, der ehrlich rechnet. Mit Unsicherheitsbereich statt geratener Punktzahl.</p>
        <div class="hero-actions">
          ${heroPrimary}
          <a class="btn btn-secondary btn-lg" href="#/quizze">Quizzes entdecken ${icon('arrowRight')}</a>
        </div>
        <div class="hero-proof">
          <span class="proof-item">${icon('check')} 3.194 Normdaten</span>
          <span class="proof-item">${icon('check')} Reliabilität α = 0,85</span>
          ${activeNote || `<span class="proof-item">${icon('check')} 95%-Intervall</span>`}
        </div>
      </div>
      ${renderHeroArt()}
    </section>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-track"><div class="ticker-group">${tickerGroup}</div><div class="ticker-group">${tickerGroup}</div></div>
    </div>

    ${renderHomeStats()}

    <section class="section container" id="iq-test">
      <div class="section-head split-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Der IQ-Test</span>
          <h2 class="section-title">Mehr als nur Muster erkennen.</h2>
        </div>
        <p class="section-lead">Drei Bereiche, die kognitive Fähigkeiten unterschiedlich abbilden: Wortwissen, räumliches Denken und Gedächtnis. Zusammen ergeben sie eine Schätzung – nicht die ganze Wahrheit über dich.</p>
      </div>
      <div class="domain-grid">${renderDomainCards()}</div>

      <div class="method-band">
        <div class="method-band-copy">
          <span class="eyebrow light"><span class="eyebrow-dot"></span> So wird gerechnet</span>
          <h3>Nicht geraten.<br>Genormt.</h3>
          <p>Deine Antworten werden nach den Originalregeln der offenen FSIQ-Batterie bewertet und mit 3.194 Datensätzen verglichen. Aus dem Perzentil wird ein IQ-Wert mit 95%-Intervall.</p>
          <a class="text-link light" href="#/iq/methodik">Methodik im Detail ${icon('arrowRight')}</a>
        </div>
        <div class="method-steps">
          <div class="method-step"><span class="step-num">01</span><div><strong>19 Aufgaben</strong><p>Sprache, räumliches Denken und Gedächtnis – feste Reihenfolge, keine Hilfsmittel.</p></div></div>
          <div class="method-step"><span class="step-num">02</span><div><strong>+1 richtig, −1 falsch</strong><p>Mehrfachauswahl wie im Original. Wer sicher ist, sammelt Punkte. Wer rät, riskiert Abzug.</p></div></div>
          <div class="method-step"><span class="step-num">03</span><div><strong>Normwert statt Bauchgefühl</strong><p>Rohpunkte werden zu einem Perzentil und dann in die IQ-Skala (Mittel 100, SD 15) übersetzt.</p></div></div>
        </div>
      </div>
    </section>

    <section class="section container" id="quizzes">
      <div class="section-head split-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Für zwischendurch</span>
          <h2 class="section-title">Kurze Runde? Los.</h2>
        </div>
        <p class="section-lead">${QUIZZES.length} Quizze, ${QUIZZES.length} Themen, sofortiges Feedback mit Erklärung. Jede Runde zieht neue Fragen aus einem großen Pool – kein Ernst, keine Note, nur ein bisschen mehr Wissen als vorher.</p>
      </div>

      <a class="daily-card" href="#/quiz/daily">
        <div class="daily-icon">${icon('calendar')}</div>
        <div class="daily-copy">
          <span class="daily-badge">Heute · ${formatTodayLong()}</span>
          <h3>Der Tagesmix</h3>
          <p>Fünf Fragen aus fünf Themen. Jeden Tag neu – und in zwei Minuten gespielt.</p>
          <div class="daily-meta"><span>${icon('sparkles')} 5 Fragen</span><span>${icon('clock')} ca. 2 Min</span>${daily ? `<span class="daily-done">${icon('check')} Heute: ${daily.correct}/${daily.total}</span>` : ''}</div>
        </div>
        <div class="daily-cta"><span>${daily ? 'Nochmal' : 'Spielen'}</span>${icon('arrowRight')}</div>
      </a>

      ${renderReviewCard()}
      <div class="quiz-grid">${QUIZZES.map(renderQuizCard).join('')}</div>
      <p class="quiz-note">${icon('info')} Die kurzen Quizze sind reine Unterhaltung und kein IQ-Test.</p>
    </section>

    <section class="container">
      <div class="install-band">
        <div class="install-art">${logoSvg('install-logo')}</div>
        <div class="install-copy">
          <span class="eyebrow"><span class="eyebrow-dot"></span> Als App aufs Handy</span>
          <h2>Kopfraum gehört auf den Startbildschirm.</h2>
          <p>Installier die Web-App in wenigen Sekunden. Danach startet sie wie eine App – und funktioniert auch ohne Internet.</p>
        </div>
        <div class="install-actions">
          <button class="btn btn-dark btn-lg" type="button" data-action="install">${icon('download')} App installieren</button>
          <span class="install-small">Android & Desktop · kostenlos</span>
        </div>
      </div>
    </section>`;
}

/* ------------------------------------------------------------------ */
/* IQ intro                                                            */
/* ------------------------------------------------------------------ */

function renderIqIntro() {
  const protocolRows = IQ_SECTIONS.map((section) => {
    const meta = IQ_DOMAIN_META[section.id];
    return `
      <div class="protocol-row">
        <span class="protocol-icon color-${section.color}">${icon(meta.icon)}</span>
        <div class="protocol-info"><strong>${section.name}</strong><span>${section.count} Aufgaben · max. ${sectionMax(section.id)} Punkte</span></div>
        <span class="protocol-time">${section.time.replace('ca. ', '')}</span>
      </div>`;
  }).join('');

  const activeBox = activeIq ? `
    <div class="active-banner">
      <span class="active-dot"></span>
      <div><strong>Laufender Test gefunden</strong><span>Aufgabe ${Math.min(activeIq.index + 1, 19)} von 19 · Fortschritt ist auf diesem Gerät gespeichert.</span></div>
    </div>` : '';

  const primaryAction = activeIq
    ? `<a class="btn btn-lime btn-lg btn-block" href="#/iq/test">Test fortsetzen ${icon('arrowRight')}</a>
       <button class="btn btn-ghost-light btn-block" type="button" data-action="start-iq-new">${icon('refresh')} Von vorn starten</button>`
    : `<button class="btn btn-lime btn-lg btn-block" type="button" data-action="start-iq">Test starten ${icon('arrowRight')}</button>`;

  return `
    <div class="container page-container">
      <a class="back-link" href="#/">${icon('arrowLeft')} Zur Startseite</a>
      <section class="intro-grid">
        <div class="intro-copy">
          <span class="eyebrow"><span class="eyebrow-dot"></span> Kopfraum IQ-Test · 19 Aufgaben</span>
          <h1 class="intro-title">Ein IQ-Test, der <span class="hl">ehrlich</span> rechnet.</h1>
          <p class="intro-lead">19 Aufgaben aus drei Bereichen, ausgewertet an einer offenen Normstichprobe von 3.194 Personen. Du bekommst einen IQ-Wert – und dazu, wie sicher dieser Wert ist.</p>
          <div class="intro-points">
            <div class="intro-point"><span class="ip-icon color-lilac">${icon('book')}</span><div><strong>Wortwissen</strong><span>7 Aufgaben: Synonyme erkennen und sicher auswählen.</span></div></div>
            <div class="intro-point"><span class="ip-icon color-orange">${icon('cube')}</span><div><strong>Räumliches Denken</strong><span>6 Aufgaben: Würfelkörper im Kopf drehen.</span></div></div>
            <div class="intro-point"><span class="ip-icon color-lime">${icon('sparkles')}</span><div><strong>Gedächtnis</strong><span>6 Aufgaben: schnelle Symbolfolgen behalten.</span></div></div>
          </div>
          <div class="intro-reminder">
            <span class="reminder-icon">${icon('info')}</span>
            <p><strong>Für ein brauchbares Ergebnis:</strong> Nimm dir 10–15 ruhige Minuten, arbeite allein und ohne Hilfsmittel. Der erste Durchgang zählt am meisten.</p>
          </div>
        </div>

        <aside class="protocol-card">
          <div class="protocol-head">
            <span class="protocol-badge">${icon('target')} Testprotokoll</span>
            <span class="protocol-duration">${icon('clock')} 10–15 Min</span>
          </div>
          ${activeBox}
          <div class="protocol-list">${protocolRows}</div>
          <div class="protocol-total">
            <div class="protocol-total-row"><span>Bewertung</span><strong>+1 richtig · −1 falsch</strong></div>
            <div class="protocol-total-row"><span>Maximale Rohpunkte</span><strong>${IQ_META.maxRaw}</strong></div>
            <div class="protocol-total-row"><span>Vergleichsgruppe</span><strong>${IQ_META.normN.toLocaleString('de-DE')} Datensätze</strong></div>
            <div class="protocol-total-row"><span>Ergebnis</span><strong>IQ-Schätzung + 95%-Intervall</strong></div>
          </div>
          <div class="protocol-actions">${primaryAction}</div>
          <p class="protocol-note">${icon('lock')} Keine Anmeldung. Deine Antworten bleiben in diesem Browser.</p>
        </aside>
      </section>

      <section class="info-grid">
        <article class="info-card">
          <span class="info-num">01</span>
          <h3>So läuft der Test</h3>
          <p>Drei Abschnitte in fester Reihenfolge. Pro Aufgabe wählst du alle passenden Antworten aus – zwischen 3 und 5 von 8 sind richtig. Zurück geht es nicht. Ausgewertet wird erst am Ende.</p>
        </article>
        <article class="info-card">
          <span class="info-num">02</span>
          <h3>So rechnen wir</h3>
          <p>Deine Rohpunkte werden mit der Normstichprobe verglichen. Daraus entsteht ein Perzentil und ein IQ-Wert (Mittel 100, SD 15). Die Reliabilität der Batterie liegt bei α = 0,85, das 95%-Intervall bei etwa ±11 Punkten.</p>
        </article>
        <article class="info-card">
          <span class="info-num">03</span>
          <h3>Was du wissen musst</h3>
          <p>Das ist ein Online-Test für den privaten Gebrauch, keine klinische Diagnose. Die Vergleichsgruppe ist keine repräsentative Stichprobe der Bevölkerung, und die Wortaufgaben wurden für diese Fassung ins Deutsche übertragen.</p>
        </article>
      </section>

      <section class="faq-section">
        <div class="section-head">
          <span class="eyebrow"><span class="eyebrow-dot"></span> Häufige Fragen</span>
          <h2 class="section-title small">Bevor du loslegst.</h2>
        </div>
        <div class="faq-list">
          <details class="faq-item"><summary>Ist das ein offizieller IQ-Test?<span class="faq-plus">${icon('chevronDown')}</span></summary><p>Nein. Kopfraum nutzt eine offene, empirisch normierte Testbatterie aus der Forschung (FSIQ 0.1). Für eine belastbare Diagnose brauchst du einen geschulten Profi und einen Test unter Aufsicht, etwa den WAIS. Ein Online-Test kann das nicht ersetzen.</p></details>
          <details class="faq-item"><summary>Warum gibt es ein 95%-Intervall?<span class="faq-plus">${icon('chevronDown')}</span></summary><p>Kein Test misst perfekt. Aus der Reliabilität der Batterie (α = 0,85) ergibt sich ein Standardmessfehler von rund 5,8 IQ-Punkten. Das 95%-Intervall liegt deshalb bei etwa ±11 Punkten um deine Schätzung. Ein einzelner Wert ohne diesen Bereich wäre Scheingenauigkeit.</p></details>
          <details class="faq-item"><summary>Soll ich den Test wiederholen?<span class="faq-plus">${icon('chevronDown')}</span></summary><p>Der erste Durchgang zählt am meisten. Wer den Test schon kennt, ist bei der zweiten Runde oft schneller und vertrauter – das kann den Wert nach oben verschieben, ohne dass sich die Fähigkeit geändert hat. Mehrere Werte in deinem Fortschritt sind also keine echte Entwicklung.</p></details>
          <details class="faq-item"><summary>Was passiert mit meinen Daten?<span class="faq-plus">${icon('chevronDown')}</span></summary><p>Alles bleibt lokal in deinem Browser. Es gibt kein Konto, keinen Server und kein Tracking. Unter „Fortschritt“ kannst du deine Daten jederzeit löschen.</p></details>
          <details class="faq-item"><summary>Ich spreche kein perfektes Deutsch. Ist der Test fair für mich?<span class="faq-plus">${icon('chevronDown')}</span></summary><p>Die sieben Wortaufgaben sind auf Deutsch. Wenn Deutsch nicht deine starke Sprache ist, können diese Aufgaben dein Ergebnis drücken, obwohl dein logisches oder räumliches Denken stark ist. Schau dir im Ergebnis die drei Bereiche getrennt an.</p></details>
        </div>
        <div class="faq-more"><a class="text-link" href="#/iq/methodik">Alle Grundlagen, Grenzen und Quellen ansehen ${icon('arrowRight')}</a></div>
      </section>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Methodology                                                         */
/* ------------------------------------------------------------------ */

function renderMethodology() {
  const sourceCards = REFERENCES.map((ref) => `
    <a class="source-card" href="${ref.url}" target="_blank" rel="noopener noreferrer">
      <span class="source-label">${ref.label}</span>
      <p>${ref.text}</p>
      <span class="source-link">Quelle öffnen ${icon('arrowRight')}</span>
    </a>`).join('');

  return `
    <div class="container page-container">
      <a class="back-link" href="#/">${icon('arrowLeft')} Zur Startseite</a>
      <header class="method-head">
        <span class="eyebrow"><span class="eyebrow-dot"></span> Methodik & Quellen</span>
        <h1 class="method-title">So entsteht dein Ergebnis.</h1>
        <p class="method-lead">Kopfraum denkt sich keine IQ-Zahlen aus. Der Test übernimmt eine offene, empirisch normierte Batterie, wertet sie nach den Originalregeln aus und zeigt die Unsicherheit seines Ergebnisses. Hier steht alles, was du darüber wissen musst – auch die Schwächen.</p>
        <p class="method-stand">Stand: ${APP_STAND} · Version ${APP_VERSION}</p>
      </header>

      <div class="method-stats">
        <div class="method-stat"><strong>19</strong><span>Aufgaben in 3 Bereichen</span></div>
        <div class="method-stat"><strong>3.194</strong><span>Datensätze in der Normstichprobe</span></div>
        <div class="method-stat"><strong>α 0,85</strong><span>interne Konsistenz (Cronbachs Alpha)</span></div>
        <div class="method-stat"><strong>± 11</strong><span>IQ-Punkte im 95%-Intervall</span></div>
      </div>

      <div class="method-layout">
        <nav class="method-toc" aria-label="Inhalt dieser Seite">
          <span class="toc-title">Auf dieser Seite</span>
          <a href="#grundlage">01 Testvorlage</a>
          <a href="#aufgaben">02 Aufgaben</a>
          <a href="#auswertung">03 Auswertung</a>
          <a href="#unsicherheit">04 Reliabilität</a>
          <a href="#grenzen">05 Grenzen</a>
          <a href="#quellen">06 Quellen & Lizenz</a>
        </nav>

        <div class="method-content">
          <section class="method-section" id="grundlage">
            <span class="method-num">01</span>
            <h2>Die Testvorlage</h2>
            <p>Der IQ-Test basiert auf dem <strong>Full Scale IQ Test (FSIQ 0.1)</strong> des <strong>Open-Source Psychometrics Project</strong> (2019). Die Batterie orientiert sich an der Einteilung in drei kognitive Bereiche, die Hampshire, Highfield, Parkin und Owen (2012) in einer großen Studie zur Struktur von Intelligenz beschrieben haben: Sprache, räumliches Denken und Kurzzeitgedächtnis.</p>
            <p>Die Originalbatterie umfasst 19 Aufgaben mit Mehrfachauswahl. Ihre Antwortdaten von 3.194 Personen wurden veröffentlicht und bilden die Vergleichsgruppe für die Auswertung. Die Rohdaten enthalten nur Personen, die den Test nach eigenen Angaben zum ersten Mal bearbeitet haben und der Forschung mit ihren anonymen Daten zugestimmt haben.</p>
            <div class="method-callout">
              <span class="callout-icon">${icon('info')}</span>
              <p><strong>Was Kopfraum verändert hat:</strong> eine deutsche Oberfläche, die Übertragung der sieben Wortaufgaben ins Deutsche, eine neue Reihenfolge der Antwortoptionen pro Person, eine eigene Auswertung und Darstellung. Die Würfel- und Gedächtnisaufgaben sind unverändert. Die Normwerte stammen aus der englischsprachigen Originalfassung.</p>
            </div>
          </section>

          <section class="method-section" id="aufgaben">
            <span class="method-num">02</span>
            <h2>Die Aufgaben</h2>
            <p>Alle Bearbeiter sehen dieselben 19 Aufgaben in derselben Bereichsreihenfolge. Innerhalb einer Aufgabe werden die acht Antwortoptionen zufällig gemischt. Die Batterie ist nicht adaptiv: Schwere und Anzahl der Aufgaben richten sich nicht nach deinen Antworten.</p>
            <div class="method-table-wrap">
              <table class="method-table">
                <thead><tr><th>Bereich</th><th>Aufgaben</th><th>Max. Punkte</th><th>Was erfasst wird</th></tr></thead>
                <tbody>
                  <tr><td><strong>Sprache</strong></td><td>7</td><td>29</td><td>Wortwissen und Erkennen von Bedeutungsgleichheit</td></tr>
                  <tr><td><strong>Räumliches Denken</strong></td><td>6</td><td>26</td><td>Mentale Rotation von Würfelkörpern</td></tr>
                  <tr><td><strong>Gedächtnis</strong></td><td>6</td><td>26</td><td>Kurzzeitgedächtnis für schnell dargebotene Symbole</td></tr>
                  <tr class="table-total"><td><strong>Gesamt</strong></td><td><strong>19</strong></td><td><strong>81</strong></td><td>Grundlage der IQ-Schätzung</td></tr>
                </tbody>
              </table>
            </div>
            <h3>Die Bewertungsregel</h3>
            <p>Jede Aufgabe hat acht Optionen, von denen drei bis fünf richtig sind. Für jede richtig ausgewählte Option gibt es <strong>+1 Punkt</strong>, für jede falsch ausgewählte <strong>−1 Punkt</strong>. Nicht ausgewählte Optionen zählen null. Wer eine Aufgabe leer lässt, bekommt 0 Punkte. Dadurch sinkt die Punktzahl, wenn man zu viel rät – eine bewusste Entscheidung für das, was man erkennt, wird belohnt.</p>
            <p>Beispiel: Bei vier richtigen und vier falschen Optionen ergeben alle vier richtigen Treffer +4 Punkte. Wer zusätzlich zwei falsche Optionen ankreuzt, landet bei +2. Wer nur die vier falschen Optionen wählt, bekommt −4.</p>
          </section>

          <section class="method-section" id="auswertung">
            <span class="method-num">03</span>
            <h2>Die Auswertung</h2>
            <h3>1. Rohpunkte sammeln</h3>
            <p>Die Punkte aller 19 Aufgaben werden zu einem Rohwert zwischen −71 und +81 addiert. Die Bereichspunkte werden separat gespeichert, fließen aber nicht zusätzlich in den Gesamtwert ein.</p>
            <h3>2. Perzentil in der Normstichprobe bestimmen</h3>
            <p>Für jeden möglichen Rohwert wird aus den 3.194 Datensätzen berechnet, wie viel Prozent der Vergleichsgruppe schlechter oder gleich gut abschneiden. Wir verwenden den mittleren Rang: <code>p = (Anzahl kleiner + 0,5 × Anzahl gleich) / 3.194</code>. Das Perzentil sagt, vor wie viel Prozent der Vergleichsgruppe ein Wert liegt.</p>
            <h3>3. In die IQ-Skala übersetzen</h3>
            <p>Das Perzentil wird über die Normalverteilung in einen Abweichungs-IQ mit Mittelwert 100 und Standardabweichung 15 umgerechnet: <code>IQ = 100 + 15 × z</code>. Die Ränder werden bei 0,5 % und 99,5 % gekappt, damit extreme Einzelwerte keine unendlichen Punkte erzeugen.</p>
            <div class="example-grid">
              <div class="example-card"><span>Rohwert 52</span><strong>49,3. Perzentil</strong><span>→ IQ 100</span></div>
              <div class="example-card"><span>Rohwert 60</span><strong>73,4. Perzentil</strong><span>→ IQ 109</span></div>
              <div class="example-card"><span>Rohwert 68</span><strong>94,9. Perzentil</strong><span>→ IQ 125</span></div>
            </div>
            <p class="method-small">Hinweis: Der höchste in der Stichprobe beobachtete Rohwert liegt bei 79, der niedrigste bei −41. Rohwerte ab 73 bzw. bis 15 liegen an der Berichtsgenze und werden als „am oberen/unteren Messende“ gekennzeichnet.</p>
          </section>

          <section class="method-section" id="unsicherheit">
            <span class="method-num">04</span>
            <h2>Reliabilität und Unsicherheit</h2>
            <p>Reliabilität sagt, wie zuverlässig ein Test misst. Für die 19 Aufgaben ergibt sich in der Normstichprobe ein Cronbachs Alpha von <strong>0,853</strong>. Das ist eine gute interne Konsistenz für eine kurze Batterie. Die drei Bereiche sind unterschiedlich zuverlässig:</p>
            <div class="reliability-grid">
              <div class="reliability-card"><span>Sprache</span><strong>α 0,839</strong><div class="mini-bar"><i style="width:83.9%;background:#8c73ea"></i></div></div>
              <div class="reliability-card"><span>Räumliches Denken</span><strong>α 0,874</strong><div class="mini-bar"><i style="width:87.4%;background:#ff6a45"></i></div></div>
              <div class="reliability-card"><span>Gedächtnis</span><strong>α 0,680</strong><div class="mini-bar"><i style="width:68%;background:#9fbd1f"></i></div></div>
            </div>
            <p>Aus Alpha ergibt sich der Standardmessfehler: <code>SEM = 15 × √(1 − 0,853) ≈ 5,8 IQ-Punkte</code>. Das 95%-Intervall beträgt damit rund <strong>±11 IQ-Punkte</strong>. Es wird um deine Schätzung gelegt und auf 40 bis 160 begrenzt.</p>
            <p>Das Gedächtnis hat die niedrigste Reliabilität. Ein einzelnes Bereichsperzentil dort ist deshalb weniger stabil als der Gesamtwert. Die drei Bereiche werden im Ergebnis nur beschreibend dargestellt – sie sind keine unabhängigen Diagnosen und sollten nicht als feste Stärken oder Schwächen gelesen werden.</p>
          </section>

          <section class="method-section" id="grenzen">
            <span class="method-num">05</span>
            <h2>Grenzen – offen gesagt</h2>
            <ul class="limit-list">
              <li><strong>Keine klinische Diagnose.</strong> Der Test ersetzt keine psychologische oder ärztliche Untersuchung. Er ist für Bildung und Freizeit gedacht.</li>
              <li><strong>Keine repräsentative Stichprobe.</strong> Die 3.194 Datensätze stammen von Menschen, die den Test im Internet freiwillig gemacht haben. Das ist keine Zufallsstichprobe der Bevölkerung.</li>
              <li><strong>Deutsche Fassung, englische Normen.</strong> Die Wortaufgaben wurden übersetzt und an das Deutsche angepasst. Die Normwerte stammen aus der englischen Originalfassung. Dadurch kann die Schwierigkeit der Wortaufgaben leicht abweichen.</li>
              <li><strong>Ohne Aufsicht.</strong> Zu Hause kann niemand prüfen, ob Hilfsmittel, Ablenkung oder eine Pause im Spiel waren. Der Test misst unter diesen Bedingungen weniger zuverlässig als unter standardisierten Bedingungen.</li>
              <li><strong>Nur 19 Aufgaben.</strong> Am oberen und unteren Ende kann der Test nicht sauber unterscheiden. Wer alle oder fast alle Punkte holt, wird am oberen Messende gekappt.</li>
              <li><strong>Übungseffekt.</strong> Wer den Test wiederholt, kennt Aufgaben und Ablauf. Spätere Werte können höher liegen, ohne dass sich die Fähigkeit geändert hat.</li>
              <li><strong>Keine Altersnormen.</strong> Die Auswertung berücksichtigt kein Alter, keinen Bildungsabschluss und keine Muttersprache.</li>
            </ul>
            <div class="method-callout warn">
              <span class="callout-icon">${icon('info')}</span>
              <p><strong>Fazit:</strong> Behandle das Ergebnis als informative Momentaufnahme mit einem breiten Unsicherheitsbereich – nicht als Etikett und nicht als Entscheidungsgrundlage für Beruf, Schule oder Gesundheit.</p>
            </div>
          </section>

          <section class="method-section" id="quellen">
            <span class="method-num">06</span>
            <h2>Quellen & Lizenz</h2>
            <div class="source-grid">${sourceCards}</div>
            <div class="license-box">
              <h3>Lizenz und Namensnennung</h3>
              <p>Die IQ-Batterie, ihre Aufgabenbilder und die Normdaten stammen vom Open-Source Psychometrics Project und stehen unter <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>. Diese deutsche Anpassung wird unter derselben Lizenz weitergegeben: Namensnennung, nicht kommerziell, Weitergabe unter gleichen Bedingungen.</p>
              <p>Kopfraum steht in keiner Verbindung zum Open-Source Psychometrics Project. Die kurzen Quizze sind eigene Inhalte und dienen nur der Unterhaltung; sie sind kein psychometrisches Verfahren.</p>
            </div>
          </section>

          <div class="method-cta">
            <div><strong>Bereit für den Test?</strong><span>19 Aufgaben, 10–15 Minuten, ruhige Umgebung.</span></div>
            <button class="btn btn-primary btn-lg" type="button" data-action="start-iq">IQ-Test starten ${icon('arrowRight')}</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderNotFound() {
  return `
    <div class="container page-container">
      <div class="empty-state">
        <span class="empty-art">${logoSvg('empty-logo')}</span>
        <span class="eyebrow"><span class="eyebrow-dot"></span> Fehler 404</span>
        <h1>Diese Seite hat sich verlaufen.</h1>
        <p>Die Adresse gibt es nicht. Zurück zur Startseite – dort warten Quizzes und der IQ-Test.</p>
        <a class="btn btn-primary btn-lg" href="#/">${icon('home')} Zur Startseite</a>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* IQ test – rendering                                                 */
/* ------------------------------------------------------------------ */

function renderFocusShell(content, section) {
  const completed = activeIq ? activeIq.index : 0;
  const pct = (completed / IQ_ITEMS.length) * 100;
  return `
    <div class="focus-shell">
      <div class="focus-top">
        <button class="icon-btn" type="button" data-action="abort-iq" aria-label="Test abbrechen">${icon('x')}</button>
        <div class="focus-progress">
          <div class="fp-labels"><span>${section ? section.name : 'IQ-Test'}</span><span>${Math.min(completed + 1, IQ_ITEMS.length)} / ${IQ_ITEMS.length}</span></div>
          <div class="fp-track" role="progressbar" aria-label="Testfortschritt" aria-valuemin="0" aria-valuemax="${IQ_ITEMS.length}" aria-valuenow="${completed}"><div class="fp-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="timer-pill" aria-label="Vergangene Zeit">${icon('clock')} <span id="iq-timer">00:00</span></div>
      </div>
      <div class="test-stage">${content}</div>
      <p class="focus-foot">Antworten werden erst am Ende ausgewertet · Keine Hilfsmittel · Bleib konzentriert</p>
    </div>`;
}

function getOptionOrder(item) {
  if (!activeIq.optionOrder[item.id]) {
    activeIq.optionOrder[item.id] = shuffle(item.options.map((_, index) => index));
    persistActiveIq();
  }
  return activeIq.optionOrder[item.id];
}

function selectedCountText() {
  const count = state.iqSelected.size;
  return count === 0 ? 'Nichts ausgewählt' : `${count} ${count === 1 ? 'Begriff' : 'Begriffe'} ausgewählt`;
}

function renderSectionTransition(section) {
  const meta = IQ_DOMAIN_META[section.id];
  return `
    <div class="section-card color-${section.color} fade-in">
      <span class="section-chip">${icon(meta.icon)} Bereich ${section.index} von 3</span>
      <h1>${section.transitionTitle}</h1>
      <p class="section-text">${section.transitionText}</p>
      <div class="section-facts">
        <div><span>Aufgaben</span><strong>${section.count}</strong></div>
        <div><span>Max. Punkte</span><strong>${sectionMax(section.id)}</strong></div>
        <div><span>Zeit</span><strong>${section.time.replace('ca. ', '')}</strong></div>
      </div>
      <div class="section-rule">${icon('info')} <span>${section.rule}</span></div>
      <button class="btn btn-dark btn-lg" type="button" data-action="iq-section-start">Abschnitt starten ${icon('arrowRight')}</button>
    </div>`;
}

function renderOptionButtons(item, order) {
  return order.map((originalIndex, position) => {
    const option = item.options[originalIndex];
    const selected = state.iqSelected.has(originalIndex);
    const letter = String.fromCharCode(65 + position);
    const base = `data-action="iq-select" data-index="${originalIndex}" aria-pressed="${selected}"`;
    const cls = selected ? ' is-selected' : '';

    if (item.type === 'verbal') {
      return `
        <button class="option-chip${cls}" type="button" ${base}>
          <span class="opt-letter">${letter}</span>
          <span class="opt-text">${option.text}</span>
          <span class="opt-mark">${icon('check')}</span>
        </button>`;
    }

    const src = item.type === 'rotation'
      ? state.assets?.shapes?.[option.key]
      : state.assets?.icons?.[`I${option.icon}`];
    return `
      <button class="fig-option${cls}" type="button" ${base} aria-label="${item.type === 'rotation' ? 'Figur' : 'Symbol'} ${letter}">
        <span class="fig-letter">${letter}</span>
        <span class="fig-check">${icon('check')}</span>
        <span class="fig-img"><img src="${src || ''}" alt="" draggable="false"></span>
      </button>`;
  }).join('');
}

function renderItemActions(isLast, selectedWord = 'Begriff') {
  const count = state.iqSelected.size;
  const countLabel = count === 0 ? 'Nichts ausgewählt' : `${count} ${count === 1 ? selectedWord : selectedWord === 'Begriff' ? 'Begriffe' : 'Symbole'} ausgewählt`;
  return `
    <div class="item-actions">
      <button class="skip-btn" type="button" data-action="iq-skip">Ohne Antwort weiter</button>
      <span class="selected-count" id="selected-count" aria-live="polite">${countLabel}</span>
      <button class="btn btn-primary btn-lg" type="button" id="iq-continue" data-action="iq-continue" ${count === 0 ? 'disabled' : ''}>${isLast ? 'Test abschließen' : 'Weiter'} ${icon('arrowRight')}</button>
    </div>`;
}

function renderIqItem(item, section, index) {
  const meta = IQ_DOMAIN_META[item.domain];
  const innerIndex = IQ_ITEMS.filter((entry) => entry.domain === item.domain).findIndex((entry) => entry.id === item.id);
  const order = getOptionOrder(item);
  const isLast = index === IQ_ITEMS.length - 1;
  let body = '';
  let actions = renderItemActions(isLast);

  if (item.type === 'verbal') {
    body = `
      <div class="verbal-prompt">
        <span class="prompt-label">Wähle alle Begriffe, die dasselbe bedeuten wie</span>
        <h2 class="word-prompt">${item.prompt}</h2>
      </div>
      <p class="item-instruction">Mehrfachauswahl möglich – 3 bis 5 Begriffe passen. Lies genau: Auch ein falscher Klick kostet einen Punkt.</p>
      <div class="option-grid" role="group" aria-label="Antwortbegriffe">${renderOptionButtons(item, order)}</div>`;
  } else if (item.type === 'rotation') {
    body = `
      <div class="rotation-layout">
        <div class="target-card">
          <span class="target-label">Grundform</span>
          <div class="target-img"><img src="${state.assets?.shapes?.[item.targetKey] || ''}" alt="Grundform aus Würfeln" draggable="false"></div>
          <span class="target-hint">${icon('rotate')} Nur drehen, nicht spiegeln</span>
        </div>
        <div class="rotation-options" role="group" aria-label="Antwortkörper">${renderOptionButtons(item, order)}</div>
      </div>
      <p class="item-instruction">Welche Körper lassen sich durch Drehung aus der Grundform erzeugen? Wähle alle passenden aus.</p>`;
  } else {
    body = `
      <div class="memory-answer-head">
        <span class="prompt-label">Welche Symbole waren in der Folge?</span>
        <h2 class="memory-answer-title">Wähle alle aus, die du gesehen hast.</h2>
      </div>
      <p class="item-instruction">Tippe auf alle passenden Symbole. +1 Punkt pro Treffer, −1 Punkt pro falschem Symbol.</p>
      <div class="rotation-options memory-options" role="group" aria-label="Antwortsymbole">${renderOptionButtons(item, order)}</div>`;
    actions = renderItemActions(isLast, 'Symbol');
  }

  return `
    <div class="test-card fade-in">
      <div class="item-head">
        <span class="item-kicker">${icon(meta.icon)} ${section.name} · ${item.type === 'memory' ? 'Folge' : 'Aufgabe'} ${innerIndex + 1} von ${section.count}</span>
        <span class="item-rule">+1 richtig · −1 falsch</span>
      </div>
      ${body}
      ${actions}
    </div>`;
}

function renderMemoryStage(item, section) {
  const meta = IQ_DOMAIN_META[item.domain];
  const innerIndex = IQ_ITEMS.filter((entry) => entry.domain === item.domain).findIndex((entry) => entry.id === item.id);
  const isLast = activeIq.index === IQ_ITEMS.length - 1;

  if (state.memoryStage === 'showing') {
    const order = state.memoryOrder.length ? state.memoryOrder : item.sequence;
    const currentPosition = Math.min(state.memoryIndex, order.length - 1);
    const currentIcon = order[currentPosition];
    const dots = order.map((_, index) => `<span class="mdot ${index <= currentPosition ? 'is-done' : ''}" data-memory-dot="${index}"></span>`).join('');
    return `
      <div class="memory-stage memory-showing">
        <div class="item-head">
          <span class="item-kicker">${icon(meta.icon)} Gedächtnis · Folge ${innerIndex + 1} von ${section.count}</span>
          <span class="item-rule">${icon('bolt')} ${formatDecimal(item.ms / 1000, 1)} Sek. pro Symbol</span>
        </div>
        <div class="memory-screen">
          <div class="memory-screen-head"><span class="rec-dot"></span> Jetzt merken <span id="memory-step-label">Symbol ${currentPosition + 1} von ${order.length}</span></div>
          <div class="memory-symbol-wrap"><img id="memory-symbol" class="memory-symbol pop" src="${state.assets?.icons?.[`I${currentIcon}`] || ''}" alt="Symbol" draggable="false"></div>
          <div class="memory-dots" aria-hidden="true">${dots}</div>
        </div>
        <p class="memory-watch-note">${icon('info')} Schau nicht weg – jedes Symbol erscheint nur einmal.</p>
      </div>`;
  }

  const speed = formatDecimal(item.ms / 1000, 1);
  return `
    <div class="memory-stage memory-ready fade-in">
      <div class="item-head">
        <span class="item-kicker">${icon(meta.icon)} Gedächtnis · Folge ${innerIndex + 1} von ${section.count}</span>
        <span class="item-rule">${icon('bolt')} ${speed} Sek. pro Symbol</span>
      </div>
      <div class="memory-ready-card">
        <span class="memory-orbit">${icon('sparkles')}</span>
        <h2 class="memory-title">${item.sequence.length} Symbole. Einmal sehen.</h2>
        <p class="memory-sub">Starte die Folge und schau durchgehend in die Mitte. Danach wählst du aus acht Symbolen alle aus, die du gesehen hast.</p>
        <div class="memory-facts">
          <span>${icon('grid')} ${item.sequence.length} Symbole</span>
          <span>${icon('bolt')} ${speed} s Tempo</span>
          <span>${icon('target')} +1 / −1</span>
        </div>
        <button class="btn btn-lime btn-lg" type="button" data-action="iq-memory-start">${icon('play')} Sequenz ansehen</button>
      </div>
      <div class="memory-skip-row">
        <span class="selected-count">${isLast ? 'Letzte Aufgabe' : 'Jede Folge zählt'}</span>
        <button class="skip-btn" type="button" data-action="iq-skip">Überspringen – 0 Punkte</button>
      </div>
    </div>`;
}

function renderIqTest() {
  if (!activeIq) return '';
  const index = activeIq.index;
  const item = IQ_ITEMS[index];
  const section = IQ_SECTIONS.find((entry) => entry.id === item.domain);
  if (!activeIq.sectionAck.includes(item.domain)) {
    return renderFocusShell(renderSectionTransition(section), section);
  }
  if (item.type === 'memory' && state.memoryStage !== 'answer') {
    return renderFocusShell(renderMemoryStage(item, section), section);
  }
  return renderFocusShell(renderIqItem(item, section, index), section);
}

/* ------------------------------------------------------------------ */
/* IQ test – runtime                                                   */
/* ------------------------------------------------------------------ */

function currentIqItem() {
  return activeIq ? IQ_ITEMS[activeIq.index] : null;
}

function iqSelectedText() {
  const item = currentIqItem();
  const count = state.iqSelected.size;
  if (count === 0) return 'Nichts ausgewählt';
  if (item?.type === 'memory') return `${count} ${count === 1 ? 'Symbol' : 'Symbole'} ausgewählt`;
  return `${count} ${count === 1 ? 'Begriff' : 'Begriffe'} ausgewählt`;
}

function startIqSession() {
  activeIq = {
    id: (crypto.randomUUID && crypto.randomUUID()) || `iq-${Date.now()}`,
    startedAt: Date.now(),
    activeMs: 0,
    timerBase: Date.now(),
    index: 0,
    answers: {},
    sectionAck: ['V'],
    optionOrder: {}
  };
  state.iqSelected = new Set();
  state.memoryStage = 'ready';
  state.memoryOrder = [];
  state.memoryIndex = 0;
  persistActiveIq();
}

function beginIqFlow() {
  if (!state.assets) {
    toast('Die Testbilder sind noch nicht geladen. Bitte lade die Seite neu.');
    return;
  }
  if (activeIq) {
    navigate('#/iq/test');
    return;
  }
  startIqSession();
  navigate('#/iq/test');
}

function confirmNewIq() {
  const run = () => {
    clearActiveIq();
    beginIqFlow();
  };
  if (!activeIq) { run(); return; }
  openConfirm({
    title: 'Test neu starten?',
    text: 'Dein laufender Test und die bisherigen Antworten gehen verloren. Der neue Durchgang beginnt bei Aufgabe 1.',
    confirmLabel: 'Neu starten',
    cancelLabel: 'Weiter machen',
    onConfirm: run
  });
}

function abortIq() {
  openConfirm({
    title: 'Test wirklich abbrechen?',
    text: 'Deine bisherigen Antworten in diesem Durchgang gehen verloren. Gespeicherte frühere Ergebnisse bleiben erhalten.',
    confirmLabel: 'Test abbrechen',
    cancelLabel: 'Weiter machen',
    tone: 'danger',
    onConfirm: () => {
      clearRuntimeTimers();
      clearActiveIq();
      navigate('#/iq');
    }
  });
}

function getIqElapsedMs() {
  if (!activeIq) return 0;
  return activeIq.activeMs + (activeIq.timerBase ? Date.now() - activeIq.timerBase : 0);
}

function pauseIqTimer() {
  if (activeIq && activeIq.timerBase) {
    activeIq.activeMs += Date.now() - activeIq.timerBase;
    activeIq.timerBase = null;
    persistActiveIq();
  }
}

function resumeIqTimer() {
  if (activeIq && !activeIq.timerBase && !document.hidden) {
    activeIq.timerBase = Date.now();
    persistActiveIq();
  }
}

function startIqTimer() {
  const el = document.getElementById('iq-timer');
  if (!el || !activeIq) return;
  const tick = () => {
    const target = document.getElementById('iq-timer');
    if (target) target.textContent = formatDuration(Math.floor(getIqElapsedMs() / 1000));
  };
  tick();
  state.iqTimerHandle = setInterval(tick, 500);
}

function acknowledgeSection() {
  const item = currentIqItem();
  if (!item) return;
  if (!activeIq.sectionAck.includes(item.domain)) activeIq.sectionAck.push(item.domain);
  state.iqSelected = new Set();
  state.memoryStage = 'ready';
  state.memoryOrder = [];
  state.memoryIndex = 0;
  persistActiveIq();
  paint();
  window.scrollTo(0, 0);
}

function toggleIqOption(button) {
  if (currentRoute.name !== 'iq-test' || !activeIq) return;
  const item = currentIqItem();
  if (!item) return;
  if (item.type === 'memory' && state.memoryStage === 'showing') return;
  const index = Number(button.dataset.index);
  if (!Number.isInteger(index) || index < 0 || index >= item.options.length) return;

  if (state.iqSelected.has(index)) state.iqSelected.delete(index);
  else state.iqSelected.add(index);

  const selected = state.iqSelected.has(index);
  button.classList.toggle('is-selected', selected);
  button.setAttribute('aria-pressed', selected ? 'true' : 'false');

  const cont = document.getElementById('iq-continue');
  if (cont) cont.disabled = state.iqSelected.size === 0;
  const count = document.getElementById('selected-count');
  if (count) count.textContent = iqSelectedText();
}

function updateMemoryDom(position) {
  const img = document.getElementById('memory-symbol');
  const order = state.memoryOrder;
  if (img && order[position] !== undefined) {
    img.src = state.assets?.icons?.[`I${order[position]}`] || '';
    img.classList.remove('pop');
    void img.offsetWidth;
    img.classList.add('pop');
  }
  document.querySelectorAll('[data-memory-dot]').forEach((dot, index) => {
    dot.classList.toggle('is-done', index <= position);
  });
  const label = document.getElementById('memory-step-label');
  if (label) label.textContent = `Symbol ${position + 1} von ${order.length}`;
}

function runMemoryTimeline(item) {
  const order = state.memoryOrder;
  const itemIndex = activeIq.index;
  const stillValid = () => currentRoute.name === 'iq-test' && state.memoryStage === 'showing' && activeIq && activeIq.index === itemIndex;

  for (let position = 1; position < order.length; position += 1) {
    const timer = setTimeout(() => {
      if (!stillValid()) return;
      state.memoryIndex = position;
      updateMemoryDom(position);
    }, position * item.ms);
    state.memoryTimers.push(timer);
  }
  const endTimer = setTimeout(() => {
    if (!stillValid()) return;
    state.memoryTimers = [];
    state.memoryStage = 'answer';
    state.iqSelected = new Set();
    paint();
    window.scrollTo(0, 0);
  }, order.length * item.ms);
  state.memoryTimers.push(endTimer);
}

function startMemorySequence() {
  if (currentRoute.name !== 'iq-test' || !activeIq || state.memoryStage === 'showing') return;
  const item = currentIqItem();
  if (!item || item.type !== 'memory') return;
  state.memoryOrder = shuffle(item.sequence);
  state.memoryIndex = 0;
  state.iqSelected = new Set();
  state.memoryStage = 'showing';
  paint();
  runMemoryTimeline(item);
}

function commitIqAnswer(selected) {
  if (!activeIq || currentRoute.name !== 'iq-test') return;
  const item = currentIqItem();
  if (!item) return;
  if (item.type === 'memory' && state.memoryStage === 'showing') return;

  activeIq.answers[item.id] = selected.map(Number);
  const now = Date.now();
  if (activeIq.timerBase) {
    activeIq.activeMs += now - activeIq.timerBase;
    activeIq.timerBase = now;
  }
  state.iqSelected = new Set();
  state.memoryStage = 'ready';
  state.memoryOrder = [];
  state.memoryIndex = 0;

  if (activeIq.index >= IQ_ITEMS.length - 1) {
    finishIqTest();
    return;
  }
  activeIq.index += 1;
  persistActiveIq();
  paint();
  window.scrollTo(0, 0);
}

function finishIqTest() {
  if (!activeIq) return;
  pauseIqTimer();
  const durationSec = Math.max(1, Math.round(activeIq.activeMs / 1000));
  const result = evaluateIq(activeIq.answers);
  const now = new Date();
  const previousAttempt = store.iqHistory.reduce((max, entry) => Math.max(max, entry.attempt || 0), store.iqHistory.length);
  const attempt = previousAttempt + 1;
  const domains = {};
  for (const key of Object.keys(result.domains)) {
    domains[key] = { raw: result.domains[key].raw, max: result.domains[key].max, percentile: result.domains[key].percentile, percentileText: result.domains[key].percentileText };
  }
  store.iqHistory.push({
    date: now.toISOString(), iq: result.iq, ciLow: result.ciLow, ciHigh: result.ciHigh, raw: result.raw,
    percentileText: result.percentileText, bound: result.bound, classification: result.classification,
    durationSec, domains, attempt
  });
  store.iqHistory = store.iqHistory.slice(-20);
  store.lastIqResult = { result, date: now.toISOString(), durationSec, attempt };
  recordActivity(now);
  saveStore();
  clearRuntimeTimers();
  clearActiveIq();
  navigate('#/iq/ergebnis');
}

/* ------------------------------------------------------------------ */
/* IQ result                                                           */
/* ------------------------------------------------------------------ */

function bellSvg(result) {
  const width = 460;
  const height = 225;
  const left = 14;
  const right = 14;
  const baseY = 176;
  const amp = 132;
  const xForZ = (z) => left + ((clamp(z, -3, 3) + 3) / 6) * (width - left - right);
  const yForZ = (z) => baseY - Math.exp(-0.5 * z * z) * amp;
  let curve = '';
  for (let z = -3; z <= 3.0001; z += 0.06) curve += `${curve ? 'L' : 'M'}${xForZ(z).toFixed(1)} ${yForZ(z).toFixed(1)} `;

  const zScore = clamp((result.iq - 100) / 15, -3, 3);
  let area = `M${xForZ(-3).toFixed(1)} ${baseY} `;
  for (let z = -3; z <= zScore + 0.0001; z += 0.06) area += `L${xForZ(z).toFixed(1)} ${yForZ(z).toFixed(1)} `;
  area += `L${xForZ(zScore).toFixed(1)} ${baseY} Z`;

  const zLow = clamp((result.ciLow - 100) / 15, -3, 3);
  const zHigh = clamp((result.ciHigh - 100) / 15, -3, 3);
  const bandX = xForZ(zLow);
  const bandW = Math.max(5, xForZ(zHigh) - bandX);
  const markerX = xForZ(zScore);
  const markerY = yForZ(zScore);
  const ticks = [-2, -1, 0, 1, 2].map((z) => `<text x="${xForZ(z).toFixed(1)}" y="${baseY + 25}" text-anchor="middle">${100 + 15 * z}</text>`).join('');

  return `
    <svg class="bell-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Glockenkurve mit deinem IQ-Wert ${result.iq} und dem Intervall ${result.ciLow} bis ${result.ciHigh}">
      <rect x="${bandX.toFixed(1)}" y="24" width="${bandW.toFixed(1)}" height="${baseY - 24}" rx="6" fill="rgba(255,106,69,.18)" stroke="rgba(255,106,69,.55)" stroke-dasharray="4 4"/>
      <path d="${area}" fill="rgba(216,242,91,.30)"/>
      <line x1="${left}" y1="${baseY}" x2="${width - right}" y2="${baseY}" stroke="rgba(21,35,27,.2)" stroke-width="1.5"/>
      <path d="${curve}" fill="none" stroke="#15231B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="${markerX.toFixed(1)}" y1="${(markerY - 8).toFixed(1)}" x2="${markerX.toFixed(1)}" y2="${baseY}" stroke="#FF6A45" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${markerX.toFixed(1)}" cy="${markerY.toFixed(1)}" r="8" fill="#FF6A45" stroke="#15231B" stroke-width="3"/>
      ${ticks}
    </svg>`;
}

function reviewThumb(src, cls = '') {
  return `<span class="thumb ${cls}"><img src="${src || ''}" alt=""></span>`;
}

function pointBadge(points) {
  const cls = points > 0 ? 'pos' : points < 0 ? 'neg' : 'zero';
  const text = points > 0 ? `+${points}` : points < 0 ? `−${Math.abs(points)}` : '0';
  return `<span class="review-points ${cls}">${text} Pkt.</span>`;
}

function renderIqReview(result) {
  const shapes = state.assets?.shapes || {};
  const icons = state.assets?.icons || {};
  return IQ_SECTIONS.map((section) => {
    const domainResult = result.domains[section.id];
    const entries = result.items.filter((entry) => entry.domain === section.id);
    const rows = entries.map((entry) => {
      const item = IQ_ITEM_BY_ID[entry.itemId];
      const prompt = item.type === 'verbal' ? `„${item.prompt}“` : item.type === 'rotation' ? 'Körper drehen' : 'Symbolfolge';
      let content = '';

      if (item.type === 'verbal') {
        const correctTexts = item.options.filter((option) => option.correct).map((option) => option.text).join(', ');
        const chosen = entry.selected.map((index) => item.options[index]?.text).filter(Boolean);
        content = `
          <p class="review-line"><span>Richtig:</span> ${correctTexts}</p>
          <p class="review-line"><span>Deine Auswahl:</span> ${chosen.length ? chosen.join(', ') : 'leer'}</p>`;
      } else {
        const isRotation = item.type === 'rotation';
        const correctKeys = item.options.filter((option) => option.correct).map((option) => (isRotation ? option.key : option.icon));
        const wrongChosen = entry.selected.filter((index) => !item.options[index]?.correct).map((index) => (isRotation ? item.options[index].key : item.options[index].icon));
        const src = (key) => (isRotation ? shapes[key] : icons[`I${key}`]);
        const target = isRotation && item.targetKey ? `<span class="thumb is-target"><img src="${shapes[item.targetKey] || ''}" alt="Grundform"></span><span class="thumb-gap"></span>` : '';
        content = `
          <div class="review-thumbs">${target}${correctKeys.map((key) => reviewThumb(src(key), 'is-correct')).join('')}${wrongChosen.map((key) => reviewThumb(src(key), 'is-wrong')).join('')}</div>
          <p class="review-line"><span>Richtig:</span> ${entry.correct} von ${entry.maxPoints} · <span>Falsch:</span> ${entry.wrong}${entry.skipped ? ' · leer' : ''}</p>`;
      }

      return `
        <div class="review-item">
          <div class="review-head"><span class="review-id">${item.id} · ${prompt}</span>${pointBadge(entry.points)}</div>
          ${content}
        </div>`;
    }).join('');
    return `
      <div class="review-section">
        <h3><span class="color-dot color-${section.color}"></span>${section.name} <small>${domainResult.raw} von ${domainResult.max} Punkten</small></h3>
        ${rows}
      </div>`;
  }).join('');
}

function interpretationFor(result) {
  if (result.bound === 'ceiling') {
    return {
      title: 'Am oberen Messende',
      text: 'Dein Rohwert liegt am oberen Rand der Vergleichsstichprobe. Der Test kann hier nicht mehr sauber zwischen sehr hohen Werten unterscheiden – dein wahrer Wert könnte über der Schätzung liegen. Das 95%-Intervall zeigt, wie breit die Unsicherheit bleibt.'
    };
  }
  if (result.bound === 'floor') {
    return {
      title: 'Am unteren Messende',
      text: 'Dein Rohwert liegt am unteren Rand der Vergleichsstichprobe. Der Test kann hier nicht mehr sauber unterscheiden. Das Ergebnis ist eine grobe Orientierung – und stark davon abhängig, wie ernsthaft du die Aufgaben bearbeitet hast.'
    };
  }
  if (result.classification === 'Durchschnittlich') {
    return {
      title: 'Mittendrin',
      text: 'Deine Schätzung liegt im mittleren Bereich der Vergleichsgruppe. Das ist der häufigste Bereich – und er ist breiter, als viele denken. Schau dir das 95%-Intervall an: Es zeigt, wo dein wahrer Wert mit hoher Wahrscheinlichkeit liegt.'
    };
  }
  if (result.classification === 'Überdurchschnittlich' || result.classification === 'Hoch' || result.classification === 'Sehr hoch') {
    return {
      title: 'Über dem Mittel',
      text: 'Deine Schätzung liegt über dem Mittel der Vergleichsgruppe. Das ist ein starkes Ergebnis für eine kurze Online-Batterie. Weil die Stichprobe nicht repräsentativ ist und die Wortaufgaben übertragen wurden, solltest du den Wert nicht als festes Etikett nehmen.'
    };
  }
  return {
    title: 'Unter dem Mittel',
    text: 'Deine Schätzung liegt unter dem Mittel der Vergleichsgruppe. Ein einzelner Testtag, Ablenkung, Sprache oder Zeitdruck können viel ausmachen. Schau dir die drei Bereiche und das 95%-Intervall an, bevor du daraus etwas über dich ableitest.'
  };
}

function renderIqResult() {
  const record = store.lastIqResult;
  if (!record) {
    return `
      <div class="container page-container">
        <div class="empty-state">
          <span class="empty-art">${logoSvg('empty-logo')}</span>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Noch kein Ergebnis</span>
          <h1>Dein Kopfraum wartet.</h1>
          <p>Du hast den IQ-Test noch nicht abgeschlossen. Starte ihn, um eine Schätzung mit Unsicherheitsbereich zu erhalten.</p>
          <a class="btn btn-primary btn-lg" href="#/iq">${icon('target')} Zum IQ-Test</a>
        </div>
      </div>`;
  }

  const r = record.result;
  const dateText = formatDate(record.date, { day: '2-digit', month: 'long', year: 'numeric' });
  const interp = interpretationFor(r);
  const boundBadge = r.bound ? `<span class="iq-bound-badge">${r.bound === 'ceiling' ? 'Oberes Messende' : 'Unteres Messende'}</span>` : '';
  const domainRows = IQ_SECTIONS.map((section) => {
    const meta = IQ_DOMAIN_META[section.id];
    const d = r.domains[section.id];
    const pctWidth = clamp(d.percentile, 2, 100);
    const pctLabel = d.percentileText.startsWith('<') || d.percentileText.startsWith('>') ? `${d.percentileText} Perzentil` : `${d.percentileText}. Perzentil`;
    return `
      <div class="profile-row">
        <div class="profile-top">
          <span class="profile-name"><span class="profile-icon color-${section.color}">${icon(meta.icon)}</span>${section.name}</span>
          <span class="profile-points">${d.raw} / ${d.max} Pkt.</span>
        </div>
        <div class="profile-bar"><div class="profile-fill color-${section.color}" style="width:${pctWidth}%"></div></div>
        <div class="profile-bottom"><span class="profile-pct">${pctLabel}</span><span class="profile-alpha">Reliabilität α = ${formatDecimal(d.alpha, 2)}</span></div>
      </div>`;
  }).join('');

  return `
    <div class="container page-container result-page">
      <div class="result-topline"><span class="eyebrow"><span class="eyebrow-dot"></span> Kopfraum IQ-Test · ${dateText}</span><a class="back-link inline" href="#/">${icon('arrowLeft')} Zur Startseite</a></div>

      <section class="result-hero">
        <div class="result-hero-copy">
          <span class="result-eyebrow">Deine IQ-Schätzung</span>
          <div class="iq-score-label">IQ-Wert ${boundBadge}</div>
          <div class="iq-score-line"><span class="iq-number" id="iq-number" data-target="${r.iq}">${r.iq}</span></div>
          <p class="iq-ci">${icon('target')} 95%-Intervall: <strong>${r.ciLow}–${r.ciHigh}</strong></p>
          <p class="iq-percentile">Perzentilrang in der Vergleichsgruppe: <strong>${r.percentileText}</strong></p>
          ${record.attempt > 1 ? `<p class="iq-attempt-note">${icon('info')} Versuch ${record.attempt} · Übungseffekte können den Wert erhöhen.</p>` : ''}
        </div>
        <div class="result-hero-side">
          ${bellSvg(r)}
          <p class="bell-caption">Glockenkurve der Vergleichsgruppe (Mittel 100, SD 15). Orange markiert deinen Wert und das 95%-Intervall.</p>
        </div>
      </section>

      <div class="interpretation-card">
        <span class="interpretation-badge">${icon('sparkles')} Einordnung</span>
        <div><h2>${interp.title}</h2><p>${interp.text}</p></div>
      </div>

      <div class="result-grid">
        <section class="panel profile-card">
          <div class="panel-head"><h2 class="panel-title">Dein Profil in drei Bereichen</h2><p class="panel-sub">Rohpunkte und Perzentile in der Normstichprobe. Die Bereiche sind unterschiedlich zuverlässig und keine festen Begabungen.</p></div>
          <div class="profile-list">${domainRows}</div>
        </section>

        <section class="panel facts-card">
          <div class="panel-head"><h2 class="panel-title">Was in deinem Ergebnis steckt</h2></div>
          <div class="fact-list">
            <div class="fact-row"><span class="fact-label">Rohpunkte</span><span class="fact-value">${r.raw} / ${IQ_META.maxRaw}</span></div>
            <div class="fact-row"><span class="fact-label">Richtig angekreuzt</span><span class="fact-value">${r.counts.correct}</span></div>
            <div class="fact-row"><span class="fact-label">Falsch angekreuzt</span><span class="fact-value">${r.counts.wrong}</span></div>
            <div class="fact-row"><span class="fact-label">Leer / übersprungen</span><span class="fact-value">${r.counts.skipped} ${r.counts.skipped === 1 ? 'Aufgabe' : 'Aufgaben'}</span></div>
            <div class="fact-row"><span class="fact-label">Bearbeitungszeit</span><span class="fact-value">${formatDuration(record.durationSec)} Min</span></div>
            <div class="fact-row"><span class="fact-label">Reliabilität</span><span class="fact-value">α = ${formatDecimal(r.reliability, 3)}</span></div>
            <div class="fact-row"><span class="fact-label">Vergleichsgruppe</span><span class="fact-value">${r.normN.toLocaleString('de-DE')} Personen</span></div>
            <div class="fact-row"><span class="fact-label">Standardmessfehler</span><span class="fact-value">≈ ${formatDecimal(r.sem, 1)} IQ-Punkte</span></div>
          </div>
          <p class="fact-note">${icon('info')} Das 95%-Intervall berücksichtigt die Messunsicherheit der gesamten Batterie.</p>
        </section>
      </div>

      <div class="notice-card">
        <span class="notice-icon">${icon('info')}</span>
        <div>
          <h3>Ein Online-Test ist keine Diagnose.</h3>
          <ul class="notice-list">
            <li>Die Vergleichsgruppe besteht aus freiwilligen Internetnutzern – nicht aus einem Abbild der Bevölkerung.</li>
            <li>Die Wortaufgaben wurden ins Deutsche übertragen; die Normwerte stammen aus der englischen Originalfassung.</li>
            <li>Der erste Durchgang zählt am meisten. Spätere Werte können durch Übung höher ausfallen.</li>
          </ul>
          <a class="text-link" href="#/iq/methodik">Methodik & Grenzen im Detail ${icon('arrowRight')}</a>
        </div>
      </div>

      <div class="result-actions">
        <button class="btn btn-primary btn-lg" type="button" data-action="share-iq">${icon('share')} Ergebnis teilen</button>
        <a class="btn btn-secondary btn-lg" href="#/quizze">${icon('grid')} Quizzes spielen</a>
        <button class="btn btn-secondary btn-lg" type="button" data-action="start-iq-new">${icon('refresh')} Nochmal testen</button>
      </div>

      <details class="review-details">
        <summary class="review-summary">
          <span class="review-summary-main">${icon('book')} Antworten ansehen <small>Alle 19 Aufgaben mit deiner Auswahl</small></span>
          <span class="review-chevron">${icon('chevronDown')}</span>
        </summary>
        <div class="review-body">
          <p class="review-legend">Bei Bildaufgaben: Die kleinere Figur ganz links ist die Grundform. Grün umrandet = richtig, rot umrandet = falsch gewählt.</p>
          ${renderIqReview(r)}
        </div>
      </details>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Quiz play – runtime & rendering                                     */
/* ------------------------------------------------------------------ */

function formatNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toLocaleString('de-DE') : '';
}

function formatAnswer(question, given) {
  const type = question.type || 'choice';
  if (given === null || given === undefined) return 'Keine Antwort';
  if (type === 'estimate') {
    const value = parseEstimate(given);
    return Number.isFinite(value) ? `${formatNumber(value)}${question.unit ? ` ${question.unit}` : ''}` : 'Keine Antwort';
  }
  if (type === 'match') {
    if (!Array.isArray(given)) return 'Keine Antwort';
    const order = question.rightOrder || question.pairs.map((_, index) => index);
    return question.pairs.map((pair, leftIndex) => {
      const position = given[leftIndex];
      const originalRight = Number.isInteger(position) ? order[position] : undefined;
      return `${pair.left} → ${originalRight !== undefined ? question.pairs[originalRight].right : '–'}`;
    }).join(' · ');
  }
  return question.options && question.options[given] !== undefined ? question.options[given] : 'Keine Antwort';
}

function correctAnswerText(question) {
  const type = question.type || 'choice';
  if (type === 'estimate') return formatAnswer(question, question.answer);
  if (type === 'match') return question.pairs.map((pair) => `${pair.left} → ${pair.right}`).join(' · ');
  return question.options[question.answer];
}

function startQuizPlay(quizId) {
  if (quizId === 'tempo') {
    const prefs = store.tempoSettings || {};
    state.quiz = {
      setup: true,
      quizId: 'tempo',
      seconds: [10, 15, 20].includes(prefs.seconds) ? prefs.seconds : 15,
      mode: prefs.mode === 'endless' ? 'endless' : 'round'
    };
    return;
  }
  let quiz;
  if (quizId === 'daily') quiz = buildDailyQuiz(dateKey());
  else if (quizId === 'review') {
    const pool = pickWrongQuestions(store.questionStats, REVIEW_LIMIT);
    if (!pool.length) {
      state.quiz = null;
      toast('Keine falschen Fragen offen. Stark!');
      location.replace('#/quizze');
      return;
    }
    quiz = buildReviewQuiz(pool);
  } else {
    const base = QUIZ_BY_ID[quizId];
    quiz = base ? buildQuizRound(base) : null;
  }
  if (!quiz) {
    state.quiz = null;
    location.replace('#/quizze');
    return;
  }
  state.quiz = {
    quiz,
    index: 0,
    answers: new Array(quiz.questions.length).fill(null),
    locked: false,
    selected: null,
    deadline: 0,
    matchPick: null,
    matchLeft: 0
  };
}

function startTempoQuiz() {
  const setup = state.quiz;
  if (!setup || !setup.setup || setup.quizId !== 'tempo') return;
  const base = QUIZ_BY_ID.tempo;
  const seconds = [10, 15, 20].includes(setup.seconds) ? setup.seconds : 15;
  const mode = setup.mode === 'endless' ? 'endless' : 'round';
  store.tempoSettings = { seconds, mode };
  saveStore();
  const quiz = mode === 'endless'
    ? { ...base, timer: seconds, isEndless: true, questions: [drawPoolQuestion(base, [])] }
    : { ...buildQuizRound(base), timer: seconds };
  state.quiz = {
    quiz,
    index: 0,
    answers: new Array(quiz.questions.length).fill(null),
    locked: false,
    selected: null,
    deadline: 0,
    matchPick: null,
    matchLeft: 0
  };
  paint();
  window.scrollTo(0, 0);
}

function startQuizTimer() {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked || !qz.quiz.timer) return;
  if (!qz.deadline) qz.deadline = Date.now() + qz.quiz.timer * 1000;
  const totalMs = qz.quiz.timer * 1000;
  const tick = () => {
    const remaining = Math.max(0, qz.deadline - Date.now());
    const secondsLeft = Math.ceil(remaining / 1000);
    const label = document.getElementById('quiz-timer-label');
    if (label) label.textContent = `${secondsLeft} s`;
    const fill = document.getElementById('quiz-timer-fill');
    if (fill) fill.style.width = `${(remaining / totalMs) * 100}%`;
    const pill = document.getElementById('quiz-timer-pill');
    if (pill) pill.classList.toggle('is-urgent', remaining <= 5000);
    if (remaining <= 0) {
      if (state.quizTimerHandle) { clearInterval(state.quizTimerHandle); state.quizTimerHandle = null; }
      if (!qz.locked) lockQuizTimeout();
    }
  };
  tick();
  state.quizTimerHandle = setInterval(tick, 100);
}

function commitQuizAnswer(value) {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  if (state.quizTimerHandle) { clearInterval(state.quizTimerHandle); state.quizTimerHandle = null; }
  qz.locked = true;
  qz.selected = value;
  qz.answers[qz.index] = value;
  qz.matchLeft = 0;
  paint();
}

function selectQuizAnswer(optionIndex) {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  const question = qz.quiz.questions[qz.index];
  const type = question.type || 'choice';
  if (!['choice', 'cloze', 'truefalse'].includes(type)) return;
  if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) return;
  commitQuizAnswer(optionIndex);
}

function submitEstimateAnswer() {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  const input = document.getElementById('estimate-input');
  const value = parseEstimate(input ? input.value : '');
  if (!Number.isFinite(value)) {
    toast('Bitte gib eine Zahl ein.');
    if (input) input.focus();
    return;
  }
  commitQuizAnswer(value);
}

function selectMatchLeft(leftIndex) {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  const question = qz.quiz.questions[qz.index];
  if ((question.type || 'choice') !== 'match') return;
  if (!Number.isInteger(leftIndex) || leftIndex < 0 || leftIndex >= question.pairs.length) return;
  qz.matchLeft = leftIndex;
  paint();
}

function assignMatchRight(rightPos) {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  const question = qz.quiz.questions[qz.index];
  if ((question.type || 'choice') !== 'match') return;
  if (!Number.isInteger(rightPos) || rightPos < 0 || rightPos >= question.pairs.length) return;
  if (!Array.isArray(qz.matchPick)) qz.matchPick = new Array(question.pairs.length).fill(null);
  for (let i = 0; i < qz.matchPick.length; i += 1) if (qz.matchPick[i] === rightPos) qz.matchPick[i] = null;
  const left = Number.isInteger(qz.matchLeft) && qz.matchLeft >= 0 ? qz.matchLeft : 0;
  qz.matchPick[left] = rightPos;
  const nextEmpty = qz.matchPick.findIndex((value) => value === null);
  qz.matchLeft = nextEmpty === -1 ? left : nextEmpty;
  paint();
}

function submitMatchAnswer() {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  const question = qz.quiz.questions[qz.index];
  if ((question.type || 'choice') !== 'match') return;
  if (!Array.isArray(qz.matchPick) || qz.matchPick.some((value) => value === null)) return;
  commitQuizAnswer([...qz.matchPick]);
}

function lockQuizTimeout() {
  const qz = state.quiz;
  if (!qz || qz.setup || qz.locked) return;
  qz.locked = true;
  qz.selected = null;
  qz.answers[qz.index] = null;
  paint();
}

function nextQuizQuestion() {
  const qz = state.quiz;
  if (!qz || !qz.locked) return;
  const quiz = qz.quiz;
  if (quiz.isEndless) {
    const current = quiz.questions[qz.index];
    if (!isAnswerCorrect(current, qz.answers[qz.index])) {
      finishQuiz();
      return;
    }
    const next = drawPoolQuestion(QUIZ_BY_ID.tempo, quiz.questions.map((question) => question.id));
    quiz.questions.push(next);
    qz.answers.push(null);
    qz.index += 1;
    qz.locked = false;
    qz.selected = null;
    qz.deadline = 0;
    qz.matchPick = null;
    qz.matchLeft = 0;
    paint();
    window.scrollTo(0, 0);
    return;
  }
  if (qz.index >= quiz.questions.length - 1) {
    finishQuiz();
    return;
  }
  qz.index += 1;
  qz.locked = false;
  qz.selected = null;
  qz.deadline = 0;
  qz.matchPick = null;
  qz.matchLeft = 0;
  paint();
  window.scrollTo(0, 0);
}

function finishQuiz() {
  const qz = state.quiz;
  if (!qz || qz.setup) return;
  if (state.quizTimerHandle) { clearInterval(state.quizTimerHandle); state.quizTimerHandle = null; }
  const quiz = qz.quiz;
  const result = scoreQuiz(quiz, qz.answers);
  const now = new Date();
  const isReview = !!quiz.isReview;
  const isEndless = !!quiz.isEndless;
  const previousBest = store.quizStats[quiz.id]?.best ?? -1;
  const previousEndlessBest = store.quizStats.tempo?.endlessBest ?? -1;
  let newBest = false;
  if (isEndless) newBest = previousEndlessBest < 0 || result.correct > previousEndlessBest;
  else if (!quiz.isDaily && !isReview) newBest = previousBest < 0 || result.correct > previousBest;
  if (isEndless) {
    const stat = store.quizStats.tempo || { plays: 0, best: 0 };
    if (stat.roundPlays === undefined) stat.roundPlays = stat.plays || 0;
    stat.plays = (stat.plays || 0) + 1;
    stat.endlessPlays = (stat.endlessPlays || 0) + 1;
    stat.endlessBest = Math.max(stat.endlessBest || 0, result.correct);
    store.quizStats.tempo = stat;
  } else if (!quiz.isDaily && !isReview) {
    const stat = store.quizStats[quiz.id] || { plays: 0, best: 0 };
    stat.plays += 1;
    stat.roundPlays = (stat.roundPlays ?? stat.plays - 1) + 1;
    stat.best = Math.max(stat.best || 0, result.correct);
    store.quizStats[quiz.id] = stat;
  }
  const iso = now.toISOString();
  store.questionStats = applyQuestionResults(
    store.questionStats,
    quiz.questions.map((question, index) => ({ id: question.id, correct: isAnswerCorrect(question, qz.answers[index]) })),
    iso
  );
  store.quizHistory.push({
    quizId: quiz.id,
    title: isEndless ? `${quiz.title} · Endlos` : quiz.title,
    date: iso,
    correct: result.correct,
    total: result.total,
    pct: result.pct,
    mode: quiz.isDaily ? 'daily' : isReview ? 'review' : isEndless ? 'endless' : 'round'
  });
  store.quizHistory = store.quizHistory.slice(-60);
  store.lastQuizResult = {
    quizId: quiz.id,
    title: quiz.title,
    subtitle: quiz.subtitle,
    accent: quiz.accent,
    dateKey: quiz.isDaily ? quiz.dateKey : dateKey(now),
    date: iso,
    answers: qz.answers,
    correct: result.correct,
    total: result.total,
    pct: result.pct,
    newBest,
    isDaily: !!quiz.isDaily,
    isReview,
    isEndless,
    streak: isEndless ? result.correct : null,
    snapshot: quiz.questions.map((question) => ({ ...question, theme: question.theme || null }))
  };
  recordActivity(now);
  saveStore();
  state.quiz = null;
  navigate(`#/quiz/${quiz.id}/ergebnis`);
}

function quitQuiz() {
  const qz = state.quiz;
  const run = () => {
    if (state.quizTimerHandle) { clearInterval(state.quizTimerHandle); state.quizTimerHandle = null; }
    state.quiz = null;
    navigate('#/quizze');
  };
  if (qz && qz.setup) { run(); return; }
  openConfirm({
    title: 'Quiz beenden?',
    text: 'Dein aktueller Fortschritt in dieser Runde geht verloren. Gespeicherte Bestwerte bleiben erhalten.',
    confirmLabel: 'Quiz beenden',
    cancelLabel: 'Weiterspielen',
    tone: 'danger',
    onConfirm: run
  });
}

function renderTempoSetup() {
  const qz = state.quiz;
  const seconds = qz.seconds;
  const mode = qz.mode;
  const stat = store.quizStats.tempo;
  const best = stat?.best || 0;
  const endlessBest = stat?.endlessBest || 0;
  const timeButtons = [10, 15, 20].map((value) => `<button class="setup-chip ${value === seconds ? 'is-active' : ''}" type="button" data-action="tempo-time" data-seconds="${value}" aria-pressed="${value === seconds}">${value} Sek.</button>`).join('');
  const modeButtons = `
    <button class="setup-mode ${mode === 'round' ? 'is-active' : ''}" type="button" data-action="tempo-mode" data-mode="round" aria-pressed="${mode === 'round'}">
      <span class="setup-mode-icon">${icon('grid')}</span>
      <strong>10 Fragen</strong>
      <span>${best ? `Bestwert ${best}/10` : 'Feste Runde'}</span>
    </button>
    <button class="setup-mode ${mode === 'endless' ? 'is-active' : ''}" type="button" data-action="tempo-mode" data-mode="endless" aria-pressed="${mode === 'endless'}">
      <span class="setup-mode-icon">${icon('bolt')}</span>
      <strong>Endlos</strong>
      <span>${endlessBest ? `Bestwert ${endlessBest} in Folge` : 'Bis zur ersten falschen Antwort'}</span>
    </button>`;
  return `
    <div class="focus-shell quiz-shell">
      <div class="focus-top">
        <button class="icon-btn" type="button" data-action="quiz-quit" aria-label="Quiz beenden">${icon('x')}</button>
        <div class="focus-progress">
          <div class="fp-labels"><span>Kopfsprint</span><span>Einstellungen</span></div>
          <div class="fp-track"><div class="fp-fill" style="width:0%"></div></div>
        </div>
        <div class="timer-pill is-soft">${icon('bolt')} <span>Kopfrechnen</span></div>
      </div>
      <div class="quiz-stage">
        <div class="quiz-card-focus setup-card fade-in">
          <div class="quiz-question-meta"><span class="quiz-kicker">Kopfsprint</span><span class="quiz-qcount">Zeit & Modus</span></div>
          <h1 class="quiz-qtext">Wie viel Zeit pro Frage?</h1>
          <div class="setup-block">
            <span class="setup-label">Zeit pro Frage</span>
            <div class="setup-chips" role="group" aria-label="Zeit pro Frage">${timeButtons}</div>
          </div>
          <div class="setup-block">
            <span class="setup-label">Modus</span>
            <div class="setup-modes" role="group" aria-label="Modus">${modeButtons}</div>
          </div>
          <button class="btn btn-primary btn-lg btn-block" type="button" data-action="tempo-start">${icon('play')} Los geht’s ${icon('arrowRight')}</button>
          <p class="quiz-hint">${icon('info')} ${mode === 'endless' ? 'Endlos: Jede richtige Antwort bringt die nächste Frage. Eine falsche oder abgelaufene Frage beendet die Serie.' : 'Zehn Kopfrechen-Fragen, jede mit eigener Zeit. Antworten erscheinen sofort.'}</p>
        </div>
      </div>
      <p class="focus-foot">Kopfsprint · Zeit wählbar · Endlos möglich</p>
    </div>`;
}

function renderQuizPlay() {
  const qz = state.quiz;
  if (!qz) return '';
  if (qz.setup) return renderTempoSetup();
  const { quiz, index, locked, selected } = qz;
  const question = quiz.questions[index];
  const type = question.type || 'choice';
  const total = quiz.questions.length;
  const isCorrect = locked && isAnswerCorrect(question, selected);
  const timedOut = locked && selected === null;
  const progress = quiz.isEndless ? 100 : (index / total) * 100;
  const initialRemaining = quiz.timer ? (qz.deadline ? Math.max(0, Math.ceil((qz.deadline - Date.now()) / 1000)) : quiz.timer) : 0;
  const initialPct = quiz.timer && qz.deadline ? Math.max(0, ((qz.deadline - Date.now()) / (quiz.timer * 1000)) * 100) : 100;

  const optionsHtml = ['choice', 'cloze', 'truefalse'].includes(type) ? question.options.map((option, i) => {
    const letter = String.fromCharCode(65 + i);
    let cls = '';
    if (locked) {
      if (i === question.answer) cls = 'is-correct';
      else if (i === selected) cls = 'is-wrong';
      else cls = 'is-muted';
    }
    const mark = locked ? (i === question.answer ? `<span class="qo-mark">${icon('check')}</span>` : i === selected ? `<span class="qo-mark">${icon('x')}</span>` : '') : '';
    return `
      <button class="quiz-option ${cls}" type="button" data-action="quiz-select" data-index="${i}" ${locked ? 'disabled' : ''}>
        ${type === 'truefalse' ? '' : `<span class="qo-letter">${letter}</span>`}
        <span class="qo-text">${option}</span>
        ${mark}
      </button>`;
  }).join('') : '';

  let answerArea = '';
  if (type === 'estimate') {
    answerArea = `
      <div class="estimate-box ${locked ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}">
        <form class="estimate-input-row" id="estimate-form" novalidate>
          <input class="estimate-input" id="estimate-input" type="text" inputmode="decimal" autocomplete="off" placeholder="Deine Schätzung" value="${locked && selected !== null ? formatNumber(selected) : ''}" ${locked ? 'disabled' : ''} aria-label="Deine Schätzung">
          ${question.unit ? `<span class="estimate-unit">${question.unit}</span>` : ''}
          ${locked ? '' : `<button class="btn btn-primary btn-lg estimate-btn" type="submit">${icon('check')} Prüfen</button>`}
        </form>
        ${locked ? '' : '<p class="estimate-hint">Zahl eingeben und mit Enter oder „Prüfen“ bestätigen. Eine ungefähre Schätzung reicht.</p>'}
      </div>`;
  } else if (type === 'match') {
    const pairs = question.pairs;
    const order = question.rightOrder || pairs.map((_, i) => i);
    const pick = Array.isArray(qz.matchPick) ? qz.matchPick : new Array(pairs.length).fill(null);
    const leftHtml = pairs.map((pair, leftIndex) => {
      let cls = '';
      let mark = '';
      if (locked) {
        const ok = order[pick[leftIndex]] === leftIndex;
        cls = ok ? 'is-correct' : 'is-wrong';
        mark = `<span class="match-mark">${icon(ok ? 'check' : 'x')}</span>`;
      } else if (qz.matchLeft === leftIndex) cls = 'is-active';
      const assigned = Number.isInteger(pick[leftIndex]) ? question.options[pick[leftIndex]] : '';
      return `<button class="match-left ${cls}" type="button" data-action="match-left" data-index="${leftIndex}" ${locked ? 'disabled' : ''}>
          <span class="match-term">${pair.left}</span>
          <span class="match-slot">${assigned || 'Rechts zuordnen'}</span>${mark}</button>`;
    }).join('');
    const rightHtml = order.map((originalRight, rightPos) => {
      const owner = pick.indexOf(rightPos);
      let cls = owner !== -1 ? 'is-used' : '';
      if (locked) cls = owner !== -1 ? (order[rightPos] === owner ? 'is-correct' : 'is-wrong') : 'is-muted';
      return `<button class="match-right ${cls}" type="button" data-action="match-right" data-index="${rightPos}" ${locked ? 'disabled' : ''}>${pairs[originalRight].right}</button>`;
    }).join('');
    const allPicked = pick.length > 0 && pick.every((value) => value !== null);
    answerArea = `
      <div class="match-board">
        <div class="match-col" role="group" aria-label="Begriffe">${leftHtml}</div>
        <div class="match-col" role="group" aria-label="Zuordnungen">${rightHtml}</div>
      </div>
      ${locked ? '' : `<button class="btn btn-primary btn-lg btn-block match-check" type="button" data-action="quiz-check-match" ${allPicked ? '' : 'disabled'}>${icon('check')} Prüfen</button>
      <p class="estimate-hint">Tippe links einen Begriff an und ordne ihn rechts zu. „Prüfen“ wertet die ganze Zuordnung.</p>`}`;
  } else {
    answerArea = `<div class="quiz-options ${type === 'truefalse' ? 'is-truefalse' : ''}" role="group" aria-label="Antwortmöglichkeiten">${optionsHtml}</div>`;
  }

  const questionText = type === 'cloze'
    ? question.q.replace('___', locked ? `<span class="cloze-gap is-filled">${correctAnswerText(question)}</span>` : '<span class="cloze-gap" aria-hidden="true"></span>')
    : question.q;

  const isLastQuestion = quiz.isEndless ? (locked && !isCorrect) : index === total - 1;
  const feedbackHtml = locked ? `
    <div class="quiz-feedback ${isCorrect ? 'correct' : 'wrong'}" role="status">
      <div class="feedback-head">
        <span class="feedback-icon">${icon(isCorrect ? 'check' : 'x')}</span>
        <div class="feedback-copy">
          <strong>${isCorrect ? 'Richtig!' : timedOut ? 'Zeit abgelaufen.' : 'Leider falsch.'}</strong>
          <span>${isCorrect ? (type === 'estimate' ? `Deine Schätzung: ${formatAnswer(question, selected)}.` : 'Genau richtig beantwortet.') : `Richtig wäre: „${correctAnswerText(question)}“.`}</span>
        </div>
      </div>
      <p class="feedback-text">${question.explain}</p>
      <button class="btn btn-primary btn-lg" type="button" data-action="quiz-next">${isLastQuestion ? 'Ergebnis ansehen' : 'Nächste Frage'} ${icon('arrowRight')}</button>
    </div>` : `
    <p class="quiz-hint">${icon('info')} ${quiz.timer ? 'Schnell und sicher – nach Ablauf zählt die Frage als nicht beantwortet.' : 'Beantworte die Frage. Die Erklärung erscheint sofort.'}</p>`;

  return `
    <div class="focus-shell quiz-shell">
      <div class="focus-top">
        <button class="icon-btn" type="button" data-action="quiz-quit" aria-label="Quiz beenden">${icon('x')}</button>
        <div class="focus-progress">
          <div class="fp-labels"><span>${quiz.isDaily ? 'Tagesmix' : quiz.isEndless ? `${quiz.title} · Endlos` : quiz.title}</span><span>Frage ${index + 1}${quiz.isEndless ? '' : ` / ${total}`}</span></div>
          <div class="fp-track" role="progressbar" aria-label="Quizfortschritt" aria-valuemin="0" aria-valuemax="${quiz.isEndless ? index + 1 : total}" aria-valuenow="${index + (locked ? 1 : 0)}"><div class="fp-fill" style="width:${progress}%"></div></div>
        </div>
        ${quiz.timer
          ? `<div class="timer-pill ${locked ? 'is-muted' : ''}" id="quiz-timer-pill">${icon('clock')} <span id="quiz-timer-label">${locked ? '–' : `${initialRemaining} s`}</span></div>`
          : `<div class="timer-pill is-soft">${icon('sparkles')} <span>${quiz.minutes} Min</span></div>`}
      </div>
      <div class="quiz-stage">
        ${quiz.timer && !locked ? `<div class="quiz-timer-track"><div class="quiz-timer-fill" id="quiz-timer-fill" style="width:${initialPct}%"></div></div>` : ''}
        <div class="quiz-card-focus fade-in">
          <div class="quiz-question-meta"><span class="quiz-kicker">${quiz.isDaily ? question.theme : quiz.isEndless ? 'Endlos · Kopfsprint' : quiz.subtitle}</span><span class="quiz-qcount">${quiz.isEndless ? `Serie: ${qz.answers.slice(0, index).filter((value, i) => isAnswerCorrect(quiz.questions[i], value)).length}` : `Frage ${index + 1} von ${total}`}</span></div>
          <h1 class="quiz-qtext">${questionText}</h1>
          ${type === 'truefalse' ? '<p class="tf-prompt">Ist die Aussage wahr oder falsch?</p>' : ''}
          ${type === 'cloze' ? '<p class="cloze-prompt">Welches Wort passt in die Lücke?</p>' : ''}
          ${type === 'estimate' ? '<p class="cloze-prompt">Schätze die Zahl – eine ungefähre Angabe zählt.</p>' : ''}
          ${type === 'match' ? '<p class="cloze-prompt">Ordne jedem Begriff die passende Zuordnung zu.</p>' : ''}
          ${answerArea}
          ${feedbackHtml}
        </div>
      </div>
      <p class="focus-foot">${quiz.timer ? `Kopfsprint · ${quiz.timer} Sekunden pro Frage${quiz.isEndless ? ' · Endlos' : ''}` : quiz.isReview ? 'Fehlertraining · richtige Antworten verschwinden aus der Liste' : 'Kopfraum Quiz · sofortiges Feedback mit Erklärung'}</p>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Quiz list & quiz result                                             */
/* ------------------------------------------------------------------ */

function quizForRecord(record) {
  if (!record) return null;
  if (record.quizId === 'daily') return buildDailyQuiz(record.dateKey || dateKey(new Date(record.date)));
  return QUIZ_BY_ID[record.quizId] || null;
}

function renderDailyCard() {
  const daily = todaysDailyResult();
  return `
    <a class="daily-card" href="#/quiz/daily">
      <div class="daily-icon">${icon('calendar')}</div>
      <div class="daily-copy">
        <span class="daily-badge">Heute · ${formatTodayLong()}</span>
        <h3>Der Tagesmix</h3>
        <p>Fünf Fragen aus fünf Themen. Jeden Tag neu – und in zwei Minuten gespielt.</p>
        <div class="daily-meta"><span>${icon('sparkles')} 5 Fragen</span><span>${icon('clock')} ca. 2 Min</span>${daily ? `<span class="daily-done">${icon('check')} Heute: ${daily.correct}/${daily.total}</span>` : ''}</div>
      </div>
      <div class="daily-cta"><span>${daily ? 'Nochmal' : 'Spielen'}</span>${icon('arrowRight')}</div>
    </a>`;
}

function wrongQuestionTotal() {
  return pickWrongQuestions(store.questionStats, 1000).length;
}

function renderReviewCard() {
  const open = wrongQuestionTotal();
  if (!open) return '';
  return `
    <a class="daily-card review-card" href="#/quiz/review">
      <div class="daily-icon review-icon">${icon('refresh')}</div>
      <div class="daily-copy">
        <span class="daily-badge">Fehlertraining</span>
        <h3>Falsche Fragen wiederholen</h3>
        <p>${open === 1 ? 'Eine Frage aus deinen letzten Runden wartet' : `${open} Fragen aus deinen letzten Runden warten`}. Richtig beantwortet – und sie verschwinden aus der Liste.</p>
        <div class="daily-meta"><span>${icon('refresh')} bis zu ${Math.min(open, REVIEW_LIMIT)} Fragen</span><span>${icon('clock')} ca. 3 Min</span></div>
      </div>
      <div class="daily-cta"><span>Üben</span>${icon('arrowRight')}</div>
    </a>`;
}

function renderQuizzes() {
  return `
    <div class="container page-container">
      <header class="page-head">
        <span class="eyebrow"><span class="eyebrow-dot"></span> Quizzes für zwischendurch</span>
        <h1 class="page-title">Kurze Runde? <span class="hl">Los.</span></h1>
        <p class="page-lead">${QUIZZES.length} Themen, ${QUIZZES.length} Quizze, sofortiges Feedback mit Erklärung. Jede Runde zieht zufällige Fragen aus dem Pool und mischt die Antworten. Starte mit dem Tagesmix oder such dir ein Thema aus.</p>
      </header>
      ${renderDailyCard()}
      ${renderReviewCard()}
      <div class="quiz-grid">${QUIZZES.map(renderQuizCard).join('')}</div>
      <p class="quiz-note">${icon('info')} Die kurzen Quizze sind reine Unterhaltung und kein IQ-Test. Dein Bestwert bleibt auf diesem Gerät gespeichert.</p>
    </div>`;
}

function confettiMarkup() {
  if (prefersReducedMotion()) return '';
  const colors = ['#D8F25B', '#FF6A45', '#2F55F5', '#C9B8FF', '#FFD24A'];
  const pieces = Array.from({ length: 18 }, (_, i) => {
    const left = 6 + ((i * 37) % 88);
    const delay = ((i * 13) % 9) / 10;
    const duration = 1.8 + ((i * 7) % 10) / 10;
    const color = colors[i % colors.length];
    const rotate = (i * 47) % 180;
    return `<i style="left:${left}%;--delay:${delay}s;--dur:${duration}s;--rot:${rotate}deg;background:${color}"></i>`;
  }).join('');
  return `<div class="confetti" aria-hidden="true">${pieces}</div>`;
}

function quizResultQuestions(record) {
  if (Array.isArray(record.snapshot) && record.snapshot.length) return record.snapshot;
  const legacy = quizForRecord(record);
  if (!legacy) return null;
  return legacy.questions.slice(0, record.total).map((question) => ({
    ...question,
    id: question.id || null,
    theme: question.theme || null
  }));
}

function renderQuizResult(quizId) {
  const record = store.lastQuizResult;
  if (!record || record.quizId !== quizId) return '';
  const questions = quizResultQuestions(record);
  if (!questions) return '';
  const meta = {
    subtitle: record.subtitle || '',
    accent: record.accent || 'lime'
  };
  const message = record.isEndless
    ? {
        title: record.streak > 0 ? `${record.streak} ${record.streak === 1 ? 'Frage' : 'Fragen'} in Folge!` : 'Endlos beendet.',
        text: record.streak > 0 ? 'Eine falsche Antwort hat die Serie beendet. Dein Endlos-Bestwert bleibt gespeichert – schaffst du mehr?' : 'Die erste Frage war nicht dabei. Versuch es gleich noch einmal.'
      }
    : quizResultMessage(record.pct);
  const dateText = record.isDaily
    ? formatTodayLong(new Date(record.date))
    : formatDate(record.date, { day: '2-digit', month: 'long', year: 'numeric' });
  const openWrong = wrongQuestionTotal();

  const review = questions.map((question, index) => {
    const given = record.answers[index];
    const ok = isAnswerCorrect(question, given);
    const yourTag = `<span class="answer-tag ${ok ? 'correct' : 'wrong'}">${icon(ok ? 'check' : 'x')} ${formatAnswer(question, given)}</span>`;
    const correctTag = ok ? '' : `<span class="answer-arrow">${icon('arrowRight')}</span><span class="answer-tag correct">${icon('check')} ${correctAnswerText(question)}</span>`;
    const themeTag = record.isDaily && question.theme ? ` · ${question.theme}` : '';
    return `
      <div class="review-item answer-review-item">
        <div class="review-head"><span class="review-qnum">Frage ${index + 1}${themeTag}</span><span class="review-points ${ok ? 'pos' : 'neg'}">${ok ? '+1' : '0'} Pkt.</span></div>
        <p class="review-prompt">${question.q}</p>
        <div class="answer-pair">${yourTag}${correctTag}</div>
        <p class="answer-explain">${question.explain}</p>
      </div>`;
  }).join('');

  const replayHref = `#/quiz/${record.quizId}`;
  let primaryAction;
  let secondaryReplay = '';
  if (openWrong > 0) {
    primaryAction = `<a class="btn btn-primary btn-lg" href="#/quiz/review">${icon('refresh')} ${record.isReview ? `Noch ${openWrong} falsche üben` : `Falsche Fragen üben (${openWrong})`}</a>`;
    if (!record.isReview) secondaryReplay = `<a class="btn btn-secondary btn-lg" href="${replayHref}">${icon('refresh')} Nochmal spielen</a>`;
  } else if (record.isReview) {
    primaryAction = `<a class="btn btn-primary btn-lg" href="#/quizze">${icon('grid')} Zu den Quizzen</a>`;
  } else {
    primaryAction = `<a class="btn btn-primary btn-lg" href="${replayHref}">${icon('refresh')} Nochmal spielen</a>`;
  }

  return `
    <div class="container page-container quiz-result-page">
      ${(record.isEndless ? record.streak >= 10 : record.pct >= 80) ? confettiMarkup() : ''}
      <div class="result-topline"><span class="eyebrow"><span class="eyebrow-dot"></span> ${record.isDaily ? 'Tagesmix' : meta.subtitle}</span><a class="back-link inline" href="#/quizze">${icon('arrowLeft')} Alle Quizze</a></div>
      <section class="quiz-result-hero accent-${meta.accent}">
        <div class="qr-copy">
          <span class="qr-date">${dateText}</span>
          <h1 class="qr-title">${message.title}</h1>
          <p class="qr-text">${message.text}</p>
          <div class="qr-meta">
            <span>${record.isEndless ? `${icon('bolt')} Endlos · ${record.streak} in Folge` : `${icon('check')} ${record.correct} von ${record.total} richtig`}</span>
            ${record.newBest ? `<span class="new-best">${icon('trophy')} Neuer Bestwert</span>` : `<span>${icon('sparkles')} ${formatPct(record.pct)} Trefferquote</span>`}
            ${record.isReview ? (openWrong > 0 ? `<span>${icon('refresh')} ${openWrong} offen</span>` : `<span>${icon('check')} Alle falschen Fragen sitzen</span>`) : ''}
          </div>
        </div>
        <div class="qr-ring" style="--pct:${record.pct}" role="img" aria-label="${record.pct} Prozent richtig beantwortet">
          <div class="qr-ring-inner"><strong id="qr-num" data-target="${record.pct}">0</strong><span>%</span></div>
        </div>
      </section>

      <div class="result-actions quiz-result-actions">
        ${primaryAction}
        ${secondaryReplay}
        ${record.isReview ? `<a class="btn btn-secondary btn-lg" href="#/fortschritt">${icon('chart')} Zum Fortschritt</a>` : ''}
        <a class="btn btn-secondary btn-lg" href="#/quizze">${icon('grid')} Anderes Quiz</a>
        <button class="btn btn-secondary btn-lg" type="button" data-action="share-quiz">${icon('share')} Teilen</button>
      </div>

      <section class="panel review-panel">
        <div class="panel-head"><h2 class="panel-title">Auflösung</h2><p class="panel-sub">Deine Antwort, die richtige Lösung und der Grund – Aufgabe für Aufgabe.</p></div>
        <div class="answer-review-list">${review}</div>
      </section>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Progress                                                            */
/* ------------------------------------------------------------------ */

function deltaChip(value, unit = '') {
  if (value === null || value === undefined) return '<span class="delta-chip is-flat">–</span>';
  if (value === 0) return `<span class="delta-chip is-flat">±0${unit}</span>`;
  const sign = value > 0 ? '+' : '−';
  return `<span class="delta-chip ${value > 0 ? 'is-up' : 'is-down'}">${sign}${Math.abs(value)}${unit}</span>`;
}

function renderProgress() {
  const rounds = quizRoundsPlayed();
  const streak = getStreak();
  const allHistory = store.quizHistory;
  const hasSomething = store.iqHistory.length > 0 || rounds > 0 || allHistory.length > 0 || activeIq;

  if (!hasSomething) {
    return `
      <div class="container page-container">
        <div class="empty-state">
          <span class="empty-art">${logoSvg('empty-logo')}</span>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Dein Fortschritt</span>
          <h1>Hier ist noch Platz für Spuren.</h1>
          <p>Deine Ergebnisse bleiben lokal auf diesem Gerät. Sobald du ein Quiz spielst oder den IQ-Test machst, siehst du hier Bestwerte, Verlauf und deine Serie.</p>
          <div class="empty-actions">
            <a class="btn btn-primary btn-lg" href="#/quizze">${icon('grid')} Quiz spielen</a>
            <a class="btn btn-secondary btn-lg" href="#/iq">${icon('target')} Zum IQ-Test</a>
          </div>
        </div>
      </div>`;
  }

  const filter = QUIZZES.some((quiz) => quiz.id === state.progressFilter) ? state.progressFilter : 'all';
  const history = filter === 'all' ? allHistory : allHistory.filter((entry) => entry.quizId === filter);
  const filterLabel = filter === 'all' ? 'alle Quizze' : (QUIZ_BY_ID[filter]?.title || 'Quiz');
  const latestIq = store.iqHistory[store.iqHistory.length - 1];
  const recentHistory = [...history].reverse();
  const avgPct = history.length ? Math.round(history.reduce((sum, entry) => sum + entry.pct, 0) / history.length) : 0;
  const topicStats = topicAccuracy(store.questionStats);
  const wrongByQuiz = wrongCountByQuiz(store.questionStats);
  const openWrong = Object.values(wrongByQuiz).reduce((sum, count) => sum + count, 0);
  const bestStreak = longestStreak(store.activityDates);
  const calendar = buildActivityCalendar(store.activityDates, dateKey(), 12);
  const week = weekReview(history, dateKey());
  const insights = questionInsights(store.questionStats, { quizId: filter, limit: 4 });
  const diffAcc = difficultyAccuracy(store.questionStats, filter);
  const diffLevels = [1, 2, 3];

  const filterOptions = [`<option value="all" ${filter === 'all' ? 'selected' : ''}>Alle Quizze</option>`]
    .concat(QUIZZES.map((quiz) => `<option value="${quiz.id}" ${filter === quiz.id ? 'selected' : ''}>${quiz.title}</option>`))
    .join('');

  const iqRows = [...store.iqHistory].reverse().slice(0, 6).map((entry) => {
    const position = clamp(((entry.iq - 55) / (145 - 55)) * 100, 2, 100);
    return `
      <div class="iq-history-row">
        <div class="ih-top">
          <div><strong>IQ ${entry.iq}</strong><span>${formatDate(entry.date, { day: '2-digit', month: 'short', year: 'numeric' })} · ${entry.raw} Rohpunkte · ${formatDuration(entry.durationSec)} Min</span></div>
          <span class="ih-ci">95%: ${entry.ciLow}–${entry.ciHigh}</span>
        </div>
        <div class="ih-bar"><div class="ih-fill" style="width:${position}%"></div><span class="ih-dot" style="left:${position}%"></span></div>
        <div class="ih-scale" aria-hidden="true"><span>55</span><span>100</span><span>145</span></div>
      </div>`;
  }).join('');

  const quizStatRows = QUIZZES.map((quiz) => {
    const stat = store.quizStats[quiz.id];
    const roundPlays = stat ? (stat.roundPlays ?? stat.plays ?? 0) : 0;
    const plays = stat && stat.plays ? `${stat.plays}× gespielt` : 'noch nicht';
    const bestParts = [];
    if (stat && roundPlays > 0) bestParts.push(`${stat.best}/${quiz.roundSize}`);
    if (quiz.id === 'tempo' && stat && stat.endlessBest) bestParts.push(`Endlos ${stat.endlessBest}`);
    const bestText = bestParts.length ? bestParts.join(' · ') : '–';
    return `
      <div class="quiz-stat-row">
        <span class="qs-name"><span class="qs-dot accent-${quiz.accent}"></span>${quiz.title}</span>
        <span class="qs-plays">${plays}</span>
        <span class="qs-best">${bestText}</span>
      </div>`;
  }).join('');

  const recentRows = recentHistory.slice(0, 7).map((entry) => `
    <div class="recent-item">
      <div><strong>${entry.title}</strong><span>${formatDate(entry.date, { day: '2-digit', month: 'short', year: 'numeric' })}</span></div>
      <span class="recent-score">${entry.mode === 'endless' ? `${entry.correct} in Folge` : `${entry.correct}/${entry.total}`}</span>
      <span class="recent-pct">${entry.pct}%</span>
    </div>`).join('');

  const topicRows = QUIZZES.filter((quiz) => topicStats[quiz.id]?.attempts).map((quiz) => {
    const topic = topicStats[quiz.id];
    return `
      <div class="topic-row">
        <div class="topic-top"><span class="qs-name"><span class="qs-dot accent-${quiz.accent}"></span>${quiz.title}</span><span class="topic-pct">${topic.pct}%</span></div>
        <div class="topic-bar"><div class="topic-fill accent-${quiz.accent}" style="width:${clamp(topic.pct, 2, 100)}%"></div></div>
        <span class="topic-sub">${topic.correct} von ${topic.attempts} ${topic.attempts === 1 ? 'Antwort' : 'Antworten'} richtig</span>
      </div>`;
  }).join('');

  const wrongRows = QUIZZES.filter((quiz) => wrongByQuiz[quiz.id]).map((quiz) => `
    <div class="wrong-row">
      <span class="qs-name"><span class="qs-dot accent-${quiz.accent}"></span>${quiz.title}</span>
      <span class="wrong-count">${wrongByQuiz[quiz.id]} ${wrongByQuiz[quiz.id] === 1 ? 'Frage' : 'Fragen'}</span>
    </div>`).join('');

  const trendEntries = history.slice(-12);
  const trendBars = trendEntries.map((entry) => {
    const mode = entry.mode === 'daily' ? 'daily' : entry.mode === 'review' ? 'review' : entry.mode === 'endless' ? 'endless' : 'round';
    const day = formatDate(entry.date, { day: '2-digit', month: '2-digit' });
    return `<div class="trend-col" title="${entry.title} · ${day}: ${entry.correct}/${entry.total} (${entry.pct}%)">
      <div class="trend-track"><div class="trend-bar is-${mode}" style="height:${Math.max(6, entry.pct)}%"></div></div>
      <span class="trend-val">${entry.pct}</span>
    </div>`;
  }).join('');

  const calCells = calendar.columns.map((weekCol) => `<div class="cal-week">${weekCol.map((cell) => {
    const date = new Date(`${cell.key}T12:00:00`);
    const label = formatDate(date, { day: '2-digit', month: 'long', year: 'numeric' });
    return `<span class="cal-day${cell.active ? ' is-active' : ''}${cell.today ? ' is-today' : ''}${cell.future ? ' is-future' : ''}" title="${label}${cell.active ? ' · aktiv' : ''}"></span>`;
  }).join('')}</div>`).join('');

  const insightCol = (title, iconName, rows, emptyText, tagClass) => `
    <div class="insight-col">
      <h3 class="recent-title">${icon(iconName)} ${title}</h3>
      ${rows.length
        ? rows.map((row) => `<div class="insight-row"><span class="insight-q">${row.q}</span><span class="insight-pct ${tagClass}">${row.pct}%</span></div>`).join('')
        : `<p class="panel-empty-text">${emptyText}</p>`}
    </div>`;

  const difficultyRows = diffLevels.map((level) => {
    const acc = diffAcc[level];
    return `
      <div class="topic-row">
        <div class="topic-top"><span class="qs-name"><span class="qs-dot difficulty-${level}"></span>${DIFFICULTY_LABELS[level]}</span><span class="topic-pct">${acc.attempts ? `${acc.pct}%` : '–'}</span></div>
        <div class="topic-bar"><div class="topic-fill difficulty-fill-${level}" style="width:${clamp(acc.pct, 2, 100)}%"></div></div>
        <span class="topic-sub">${acc.attempts ? `${acc.correct} von ${acc.attempts} ${acc.attempts === 1 ? 'Antwort' : 'Antworten'} richtig` : 'Noch keine Antworten'}</span>
      </div>`;
  }).join('');

  return `
    <div class="container page-container">
      <header class="page-head">
        <span class="eyebrow"><span class="eyebrow-dot"></span> Dein Fortschritt</span>
        <h1 class="page-title">Was du schon <span class="hl">geschafft hast.</span></h1>
        <p class="page-lead">Alles bleibt lokal in deinem Browser. Kein Konto, kein Server, kein Tracking – du kannst die Daten jederzeit löschen.</p>
        <div class="progress-filter-row">
          <label class="progress-filter-label" for="progress-filter">${icon('grid')} Verlauf filtern</label>
          <select id="progress-filter" class="progress-filter" aria-label="Quiz für den Verlauf auswählen">${filterOptions}</select>
        </div>
      </header>

      <div class="stats-strip progress-stats">
        <div class="stat-card"><span class="stat-label">Letzter IQ</span><strong class="stat-value">${latestIq ? latestIq.iq : '–'}</strong><span class="stat-note">${latestIq ? `95%-Intervall ${latestIq.ciLow}–${latestIq.ciHigh}` : 'Noch kein Test'}</span></div>
        <div class="stat-card"><span class="stat-label">Quizrunden</span><strong class="stat-value">${rounds}</strong><span class="stat-note">${rounds === 1 ? 'Eine Runde gespielt' : 'Runden gespielt'}</span></div>
        <div class="stat-card"><span class="stat-label">Ø Trefferquote</span><strong class="stat-value">${history.length ? `${avgPct}%` : '–'}</strong><span class="stat-note">${history.length ? `aus ${history.length} ${history.length === 1 ? 'Runde' : 'Runden'} · ${filterLabel}` : `Noch keine Quizdaten · ${filterLabel}`}</span></div>
        <div class="stat-card"><span class="stat-label">Serie</span><strong class="stat-value">${streak} ${streak === 1 ? 'Tag' : 'Tage'}</strong><span class="stat-note">${streak > 0 ? 'Aktiv bleiben zahlt sich aus' : 'Heute starten'}</span></div>
      </div>

      ${activeIq ? `<div class="active-banner progress-active"><span class="active-dot"></span><div><strong>IQ-Test läuft noch</strong><span>Aufgabe ${Math.min(activeIq.index + 1, 19)} von 19 ist gespeichert.</span></div><a class="btn btn-primary" href="#/iq/test">Fortsetzen ${icon('arrowRight')}</a></div>` : ''}

      <section class="panel week-panel">
        <div class="panel-head row-head">
          <div><h2 class="panel-title">Wochenrückblick</h2><p class="panel-sub">Die letzten 7 Tage im Vergleich zu den 7 Tagen davor · ${filterLabel}.</p></div>
          <span class="panel-chip">${icon('calendar')} Letzte 7 Tage</span>
        </div>
        <div class="week-grid">
          <div class="week-stat"><span class="week-label">Runden</span><strong class="week-value">${week.current.rounds}</strong>${deltaChip(week.delta.rounds)}<span class="week-prev">davor: ${week.previous.rounds}</span></div>
          <div class="week-stat"><span class="week-label">Ø Trefferquote</span><strong class="week-value">${week.current.pct === null ? '–' : `${week.current.pct}%`}</strong>${deltaChip(week.delta.pct, ' %')}<span class="week-prev">${week.previous.pct === null ? 'davor: –' : `davor: ${week.previous.pct}%`}</span></div>
          <div class="week-stat"><span class="week-label">Richtige Antworten</span><strong class="week-value">${week.current.correct}</strong>${deltaChip(week.delta.correct)}<span class="week-prev">davor: ${week.previous.correct}</span></div>
          <div class="week-stat"><span class="week-label">Aktive Tage</span><strong class="week-value">${week.current.days}</strong>${deltaChip(week.delta.days)}<span class="week-prev">davor: ${week.previous.days}</span></div>
        </div>
        ${week.current.rounds === 0 ? `<p class="panel-footnote">${icon('info')} In den letzten 7 Tagen gibt es noch keine Runde${filter === 'all' ? '' : ' in diesem Quiz'} – Zeit für eine neue.</p>` : ''}
      </section>

      <div class="progress-grid">
        <section class="panel">
          <div class="panel-head row-head"><div><h2 class="panel-title">IQ-Verlauf</h2><p class="panel-sub">Deine letzten Schätzungen mit 95%-Intervall.</p></div><span class="panel-chip">${store.iqHistory.length} ${store.iqHistory.length === 1 ? 'Eintrag' : 'Einträge'}</span></div>
          ${store.iqHistory.length ? `<div class="iq-history-list">${iqRows}</div>${store.iqHistory.length > 1 ? `<p class="panel-footnote">${icon('info')} Mehrere Werte sind keine echte Entwicklung: Übung und Vertrautheit mit dem Test können spätere Ergebnisse erhöhen.</p>` : ''}<div class="panel-cta"><a class="text-link" href="#/iq/ergebnis">Letztes Ergebnis im Detail ${icon('arrowRight')}</a></div>` : `<div class="panel-empty"><p>Noch kein IQ-Test abgeschlossen.</p><a class="btn btn-secondary" href="#/iq">${icon('target')} Test starten</a></div>`}
        </section>

        <section class="panel">
          <div class="panel-head row-head"><div><h2 class="panel-title">Quiz-Bilanz</h2><p class="panel-sub">Bestwerte pro Thema und die letzten Runden${filter === 'all' ? '' : ` · ${filterLabel}`}.</p></div><span class="panel-chip">${rounds} ${rounds === 1 ? 'Runde' : 'Runden'}</span></div>
          ${rounds > 0 ? `<div class="quiz-stat-list">${quizStatRows}</div>${recentHistory.length ? `<div class="recent-block"><h3 class="recent-title">Zuletzt gespielt</h3><div class="recent-list">${recentRows}</div></div>` : `<div class="recent-block"><p class="panel-empty-text">Keine gespeicherten Runden für ${filterLabel}.</p></div>`}` : `<div class="panel-empty"><p>Noch kein Quiz gespielt.</p><a class="btn btn-secondary" href="#/quizze">${icon('grid')} Quiz auswählen</a></div>`}
        </section>
      </div>

      <div class="progress-grid progress-grid-extra">
        <section class="panel">
          <div class="panel-head"><h2 class="panel-title">Starke &amp; wackelige Fragen</h2><p class="panel-sub">Fragen, die du mindestens zweimal beantwortet hast – nach Trefferquote · ${filterLabel}.</p></div>
          ${insights.strong.length || insights.shaky.length
            ? `<div class="insight-columns">
                ${insightCol('Stark', 'check', insights.strong, 'Noch keine Frage mit mindestens 80 % Trefferquote.', 'pos')}
                ${insightCol('Wackelig', 'refresh', insights.shaky, 'Keine Frage unter 50 % – gut so.', 'neg')}
              </div>`
            : `<div class="panel-empty"><p>Beantworte eine Frage zweimal, dann siehst du hier deine stärksten und wackeligsten Fragen${filter === 'all' ? '' : ` aus ${filterLabel}`}.</p><a class="btn btn-secondary" href="#/quizze">${icon('grid')} Quiz spielen</a></div>`}
        </section>

        <section class="panel">
          <div class="panel-head"><h2 class="panel-title">Nach Schwierigkeit</h2><p class="panel-sub">Trefferquote je Schwierigkeitsstufe. Jede Runde mischt leicht, mittel und schwer · ${filterLabel}.</p></div>
          ${diffLevels.some((level) => diffAcc[level].attempts)
            ? `<div class="topic-list">${difficultyRows}</div>`
            : `<div class="panel-empty"><p>Sobald du Fragen beantwortest, siehst du hier, wie gut du leichte, mittlere und schwere Fragen triffst.</p><a class="btn btn-secondary" href="#/quizze">${icon('grid')} Quiz spielen</a></div>`}
        </section>
      </div>

      <div class="progress-grid progress-grid-extra">
        <section class="panel">
          <div class="panel-head"><h2 class="panel-title">Trefferquote pro Thema</h2><p class="panel-sub">Alle Antworten aus deinen Quizrunden, Tagesmixen und Fehlertrainings – nach Thema.</p></div>
          ${topicRows ? `<div class="topic-list">${topicRows}</div>` : `<div class="panel-empty"><p>Sobald du ein Quiz beendest, siehst du hier, welche Themen dir liegen.</p><a class="btn btn-secondary" href="#/quizze">${icon('grid')} Quiz auswählen</a></div>`}
        </section>

        <section class="panel">
          <div class="panel-head row-head"><div><h2 class="panel-title">Fehlertraining</h2><p class="panel-sub">Fragen, deren letzte Antwort falsch war. Eine richtige Antwort im Training hakt sie ab.</p></div><span class="panel-chip">${openWrong} offen</span></div>
          ${openWrong > 0
            ? `<div class="wrong-list">${wrongRows}</div><div class="panel-cta"><a class="btn btn-primary" href="#/quiz/review">${icon('refresh')} Fehlertraining starten (${Math.min(openWrong, REVIEW_LIMIT)})</a></div>`
            : `<div class="panel-empty"><p>${Object.keys(store.questionStats).length ? 'Keine falschen Fragen offen – stark! Beantworte ein Quiz, um neue zu sammeln.' : 'Noch keine Fragen beantwortet. Nach deiner ersten Quizrunde landen falsche Fragen automatisch hier.'}</p><a class="btn btn-secondary" href="#/quizze">${icon('grid')} Quiz spielen</a></div>`}
        </section>
      </div>

      <section class="panel activity-panel">
        <div class="panel-head row-head">
          <div><h2 class="panel-title">Aktivität & Verlauf</h2><p class="panel-sub">Deine letzten ${trendEntries.length} Quizrunden${filter === 'all' ? '' : ` (${filterLabel})`} und die letzten 12 Wochen auf einen Blick.</p></div>
          <span class="panel-chip">${icon('flame')} Längste Serie: ${bestStreak} ${bestStreak === 1 ? 'Tag' : 'Tage'}</span>
        </div>
        <div class="activity-grid">
          <div class="activity-block">
            <h3 class="recent-title">Trefferquote der letzten Runden</h3>
            ${trendEntries.length
              ? `<div class="trend-chart" role="img" aria-label="Balkendiagramm der Trefferquote der letzten ${trendEntries.length} Runden">${trendBars}</div><div class="trend-axis"><span>${formatDate(trendEntries[0].date, { day: '2-digit', month: 'short' })}</span><span>${formatDate(trendEntries[trendEntries.length - 1].date, { day: '2-digit', month: 'short' })}</span></div><div class="trend-legend"><span><i class="is-round"></i>Quiz</span><span><i class="is-daily"></i>Tagesmix</span><span><i class="is-review"></i>Fehlertraining</span><span><i class="is-endless"></i>Endlos</span></div>`
              : `<p class="panel-empty-text">Noch keine Quizrunden${filter === 'all' ? '' : ` für ${filterLabel}`} gespeichert.</p>`}
          </div>
          <div class="activity-block">
            <h3 class="recent-title">Deine letzten 12 Wochen</h3>
            <div class="calendar-wrap">
              <div class="cal-grid" role="img" aria-label="Kalender der letzten 12 Wochen mit ${calendar.activeCount} aktiven Tagen">${calCells}</div>
              <div class="cal-legend"><span class="cal-day"></span> inaktiv <span class="cal-day is-active"></span> aktiv <span class="cal-day is-today"></span> heute</div>
            </div>
            <p class="activity-note">${icon('flame')} ${calendar.activeCount} aktive ${calendar.activeCount === 1 ? 'Tag' : 'Tage'} in 12 Wochen · aktuelle Serie: ${streak} ${streak === 1 ? 'Tag' : 'Tage'}</p>
          </div>
        </div>
      </section>

      <section class="danger-zone">
        <div><h3>Lokale Daten löschen</h3><p>Entfernt IQ-Verlauf, Quiz-Bestwerte, Fragenstatistik, Serie und einen laufenden Test aus diesem Browser. Das lässt sich nicht rückgängig machen.</p></div>
        <button class="btn btn-danger-outline" type="button" data-action="reset-data">${icon('refresh')} Alle Daten löschen</button>
      </section>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Sharing, install, animations                                       */
/* ------------------------------------------------------------------ */

function shareUrl() {
  return `${location.origin}${location.pathname}`;
}

async function shareContent({ title, text }) {
  const url = shareUrl();
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    toast('Ergebnis in die Zwischenablage kopiert.');
  } catch {
    toast('Teilen wird von diesem Browser gerade nicht unterstützt.');
  }
}

function shareIqResult() {
  const record = store.lastIqResult;
  if (!record) return;
  const r = record.result;
  shareContent({
    title: 'Mein Kopfraum-IQ-Ergebnis',
    text: `Mein Kopfraum-IQ-Test: IQ ${r.iq} (95%-Intervall ${r.ciLow}–${r.ciHigh}, Perzentil ${r.percentileText}). Ehrlich gerechnet – mit Unsicherheitsbereich statt Scheingenauigkeit.`
  });
}

function shareQuizResult() {
  const record = store.lastQuizResult;
  if (!record) return;
  const title = record.title || (record.isDaily ? 'Tagesmix' : quizForRecord(record)?.title) || 'Quiz';
  shareContent({
    title: `Kopfraum Quiz – ${title}`,
    text: `Ich habe beim Quiz „${title}“ ${record.correct} von ${record.total} Fragen richtig beantwortet (${record.pct} %). Schaffst du mehr?`
  });
}

function openInstallModal() {
  openModal(`
    <div class="modal install-modal" role="dialog" aria-modal="true" aria-labelledby="install-title">
      <button class="modal-x" data-action="close-modal" aria-label="Schließen">${icon('x')}</button>
      <span class="modal-icon">${icon('download')}</span>
      <h2 class="modal-title" id="install-title">Kopfraum aufs Handy</h2>
      <p class="modal-text">Installiere die Web-App direkt aus dem Browser. Danach startet sie wie eine App und funktioniert auch offline.</p>
      <div class="install-steps">
        <div class="install-step"><span>1</span><div><strong>Android (Chrome)</strong><p>Tippe oben rechts auf das Drei-Punkte-Menü ⋮ und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.</p></div></div>
        <div class="install-step"><span>2</span><div><strong>iPhone (Safari)</strong><p>Tippe auf das Teilen-Symbol und dann auf „Zum Home-Bildschirm“ → „Hinzufügen“.</p></div></div>
        <div class="install-step"><span>3</span><div><strong>Desktop (Chrome / Edge)</strong><p>Klicke in der Adressleiste auf das Installations-Symbol oder öffne das Menü und wähle „App installieren“.</p></div></div>
      </div>
      <button class="btn btn-primary btn-block btn-lg" type="button" data-action="close-modal" data-autofocus>Alles klar</button>
    </div>`);
}

async function handleInstall() {
  if (state.installPrompt) {
    const promptEvent = state.installPrompt;
    state.installPrompt = null;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') toast('Kopfraum wird installiert.');
      return;
    } catch {
      openInstallModal();
      return;
    }
  }
  openInstallModal();
}

function resetAllData() {
  openConfirm({
    title: 'Alle lokalen Daten löschen?',
    text: 'IQ-Verlauf, Quiz-Bestwerte, Fragenstatistik, Serie und ein laufender Test werden aus diesem Browser entfernt. Das lässt sich nicht rückgängig machen.',
    confirmLabel: 'Alles löschen',
    cancelLabel: 'Behalten',
    tone: 'danger',
    onConfirm: () => {
      clearRuntimeTimers();
      clearActiveIq();
      state.quiz = null;
      store = freshStore();
      saveStore();
      toast('Alle lokalen Daten wurden gelöscht.');
      paint();
    }
  });
}

function animateNumber(el, target, duration = 850) {
  if (!el) return;
  if (prefersReducedMotion() || !Number.isFinite(target) || target === 0) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(target * eased));
    if (t < 1) {
      state.lastNumberFrame = requestAnimationFrame(step);
    } else {
      el.textContent = String(target);
      state.lastNumberFrame = null;
    }
  };
  state.lastNumberFrame = requestAnimationFrame(step);
}

function afterPaint() {
  if (currentRoute.name === 'iq-test') startIqTimer();
  if (currentRoute.name === 'quiz-play') startQuizTimer();
  if (currentRoute.name === 'iq-result') {
    const el = document.getElementById('iq-number');
    animateNumber(el, Number(el?.dataset.target || 0), 950);
  }
  if (currentRoute.name === 'quiz-result') {
    const el = document.getElementById('qr-num');
    animateNumber(el, Number(el?.dataset.target || 0), 800);
  }
}

/* ------------------------------------------------------------------ */
/* Event wiring                                                        */
/* ------------------------------------------------------------------ */

app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target || !app.contains(target)) return;
  const action = target.dataset.action;
  switch (action) {
    case 'start-iq': beginIqFlow(); break;
    case 'start-iq-new': confirmNewIq(); break;
    case 'abort-iq': abortIq(); break;
    case 'iq-section-start': acknowledgeSection(); break;
    case 'iq-memory-start': startMemorySequence(); break;
    case 'iq-select': toggleIqOption(target); break;
    case 'iq-continue': if (state.iqSelected.size > 0) commitIqAnswer([...state.iqSelected]); break;
    case 'iq-skip': commitIqAnswer([]); break;
    case 'share-iq': shareIqResult(); break;
    case 'quiz-select': selectQuizAnswer(Number(target.dataset.index)); break;
    case 'quiz-next': nextQuizQuestion(); break;
    case 'quiz-quit': quitQuiz(); break;
    case 'quiz-check-estimate': submitEstimateAnswer(); break;
    case 'match-left': selectMatchLeft(Number(target.dataset.index)); break;
    case 'match-right': assignMatchRight(Number(target.dataset.index)); break;
    case 'quiz-check-match': submitMatchAnswer(); break;
    case 'tempo-time':
      if (state.quiz?.setup) { state.quiz.seconds = Number(target.dataset.seconds); paint(); }
      break;
    case 'tempo-mode':
      if (state.quiz?.setup) { state.quiz.mode = target.dataset.mode; paint(); }
      break;
    case 'tempo-start': startTempoQuiz(); break;
    case 'theme-toggle': openThemeModal(); break;
    case 'set-theme': setThemeMode(target.dataset.mode); break;
    case 'share-quiz': shareQuizResult(); break;
    case 'install': handleInstall(); break;
    case 'reset-data': resetAllData(); break;
    default: break;
  }
});

app.addEventListener('change', (event) => {
  if (event.target && event.target.id === 'progress-filter') {
    state.progressFilter = event.target.value || 'all';
    paint();
  }
});

app.addEventListener('submit', (event) => {
  if (event.target && event.target.id === 'estimate-form') {
    event.preventDefault();
    submitEstimateAnswer();
  }
});

modalRoot.addEventListener('change', (event) => {
  const target = event.target;
  if (!target) return;
  if (target.id === 'theme-from' || target.id === 'theme-to') {
    const prefs = themePrefs();
    if (target.id === 'theme-from') prefs.from = target.value || prefs.from;
    else prefs.to = target.value || prefs.to;
    saveThemePrefs(prefs);
    applyTheme();
  }
});

modalRoot.addEventListener('click', (event) => {
  const themeButton = event.target.closest('[data-action="set-theme"]');
  if (themeButton) {
    setThemeMode(themeButton.dataset.mode);
    return;
  }
  if (event.target.closest('[data-action="modal-confirm"]')) {
    const callback = pendingConfirm;
    closeModal();
    if (callback) callback();
    return;
  }
  if (event.target.closest('[data-action="close-modal"]') || event.target.matches('[data-modal-backdrop]')) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalRoot.innerHTML.trim()) closeModal();
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) checkForUpdate();
  if (!activeIq) return;
  if (document.hidden) {
    pauseIqTimer();
  } else {
    resumeIqTimer();
    const el = document.getElementById('iq-timer');
    if (el) el.textContent = formatDuration(Math.floor(getIqElapsedMs() / 1000));
  }
});

window.addEventListener('online', () => checkForUpdate(true));

window.addEventListener('pagehide', () => {
  if (activeIq) pauseIqTimer();
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  state.installPrompt = event;
});

window.addEventListener('appinstalled', () => {
  state.installPrompt = null;
  toast('Kopfraum wurde installiert.');
});

/* ------------------------------------------------------------------ */
/* Theme (light / dark)                                                */
/* ------------------------------------------------------------------ */

const THEME_MODES = [
  { mode: 'system', label: 'System', note: 'Wie dein Gerät', icon: 'sparkles' },
  { mode: 'light', label: 'Hell', note: 'Papier & Tinte', icon: 'sun' },
  { mode: 'dark', label: 'Dunkel', note: 'Weiches Dunkel', icon: 'moon' },
  { mode: 'oled', label: 'OLED-Schwarz', note: 'Reines Schwarz', icon: 'moon' },
  { mode: 'auto', label: 'Zeitplan', note: 'Dunkel nach Uhrzeit', icon: 'clock' }
];
const DEFAULT_THEME = { mode: 'system', from: '20:00', to: '07:00' };

function sanitizeClock(value, fallback) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(value || '')) ? value : fallback;
}

function themePrefs() {
  const raw = safeRead(THEME_KEY);
  if (raw === 'light' || raw === 'dark') return { ...DEFAULT_THEME, mode: raw };
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_THEME };
  const mode = THEME_MODES.some((entry) => entry.mode === raw.mode) ? raw.mode : 'system';
  return { mode, from: sanitizeClock(raw.from, DEFAULT_THEME.from), to: sanitizeClock(raw.to, DEFAULT_THEME.to) };
}

function saveThemePrefs(prefs) {
  safeWrite(THEME_KEY, prefs);
}

function systemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function clockMinutes(text) {
  const parts = String(text || '').split(':').map(Number);
  return parts.length === 2 && parts.every(Number.isFinite) ? parts[0] * 60 + parts[1] : 0;
}

function inDarkSchedule(from, to, date = new Date()) {
  const now = date.getHours() * 60 + date.getMinutes();
  const start = clockMinutes(from);
  const end = clockMinutes(to);
  if (start === end) return false;
  return start < end ? now >= start && now < end : now >= start || now < end;
}

function effectiveTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme() {
  const prefs = themePrefs();
  let theme = 'light';
  let palette = '';
  if (prefs.mode === 'dark') theme = 'dark';
  else if (prefs.mode === 'oled') { theme = 'dark'; palette = 'oled'; }
  else if (prefs.mode === 'auto') { if (inDarkSchedule(prefs.from, prefs.to)) theme = 'dark'; }
  else if (prefs.mode === 'system') theme = systemTheme();
  document.documentElement.dataset.theme = theme;
  if (palette) document.documentElement.dataset.palette = palette;
  else delete document.documentElement.dataset.palette;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', palette === 'oled' ? '#000000' : theme === 'dark' ? '#0E1512' : '#15231B');
  document.querySelectorAll('[data-action="theme-toggle"]').forEach((button) => {
    button.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
  });
}

function renderThemeButton() {
  const dark = effectiveTheme() === 'dark';
  return `<button class="icon-btn theme-toggle" type="button" data-action="theme-toggle" aria-label="Darstellung wählen" title="Darstellung">${icon(dark ? 'sun' : 'moon')}</button>`;
}

function openThemeModal() {
  const prefs = themePrefs();
  const options = THEME_MODES.map((entry) => `
    <button class="theme-option ${prefs.mode === entry.mode ? 'is-active' : ''}" type="button" data-action="set-theme" data-mode="${entry.mode}" aria-pressed="${prefs.mode === entry.mode}">
      <span class="theme-option-icon">${icon(entry.icon)}</span>
      <strong>${entry.label}</strong>
      <span>${entry.note}</span>
    </button>`).join('');
  openModal(`
    <div class="modal theme-modal" role="dialog" aria-modal="true" aria-labelledby="theme-title">
      <button class="modal-x" data-action="close-modal" aria-label="Schließen">${icon('x')}</button>
      <span class="modal-icon">${icon('moon')}</span>
      <h2 class="modal-title" id="theme-title">Darstellung</h2>
      <p class="modal-text">Wähle, wie Kopfraum aussehen soll. „Zeitplan“ schaltet nach Uhrzeit zwischen hell und dunkel um.</p>
      <div class="theme-options" role="group" aria-label="Darstellung">${options}</div>
      <div class="theme-schedule" ${prefs.mode === 'auto' ? '' : 'hidden'}>
        <label class="theme-time"><span>Dunkel ab</span><input type="time" id="theme-from" value="${prefs.from}"></label>
        <label class="theme-time"><span>Hell ab</span><input type="time" id="theme-to" value="${prefs.to}"></label>
        <p class="theme-note">${icon('info')} Außerhalb dieser Zeiten ist Kopfraum hell. Bei gleicher Uhrzeit bleibt der Zeitplan aus.</p>
      </div>
      <button class="btn btn-primary btn-block" type="button" data-action="close-modal" data-autofocus>Fertig</button>
    </div>`);
}

function setThemeMode(mode) {
  if (!THEME_MODES.some((entry) => entry.mode === mode)) return;
  const prefs = themePrefs();
  prefs.mode = mode;
  saveThemePrefs(prefs);
  applyTheme();
  openThemeModal();
}

function initTheme() {
  applyTheme();
  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
    if (themePrefs().mode === 'system') applyTheme();
  });
  setInterval(() => {
    if (themePrefs().mode === 'auto') applyTheme();
  }, 30000);
}

/* ------------------------------------------------------------------ */
/* Update hint                                                         */
/* ------------------------------------------------------------------ */

let lastUpdateCheck = 0;

function showUpdateBanner() {
  if (document.getElementById('update-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'update-banner';
  banner.className = 'update-banner';
  banner.setAttribute('role', 'status');
  banner.innerHTML = `<span>Neue Version verfügbar.</span><button class="btn btn-lime btn-sm" type="button" data-update-action="reload">Jetzt neu laden</button><button class="icon-btn update-close" type="button" data-update-action="dismiss" aria-label="Hinweis schließen">${icon('x')}</button>`;
  banner.addEventListener('click', (event) => {
    const button = event.target.closest('[data-update-action]');
    if (!button) return;
    if (button.dataset.updateAction === 'reload') location.reload();
    else banner.remove();
  });
  document.body.appendChild(banner);
}

async function checkForUpdate(force = false) {
  const now = Date.now();
  if (!force && now - lastUpdateCheck < 60000) return;
  lastUpdateCheck = now;
  try {
    const response = await fetch(`./version.json?ts=${now}`, { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    if (data && data.version && data.version !== APP_VERSION) showUpdateBanner();
  } catch { /* offline or no version file – nothing to do */ }
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

async function loadAssets() {
  try {
    const [shapesResponse, iconsResponse] = await Promise.all([
      fetch('./assets/iq/shapes.json'),
      fetch('./assets/iq/icons.json')
    ]);
    if (!shapesResponse.ok || !iconsResponse.ok) throw new Error('Testbilder konnten nicht geladen werden.');
    const [shapesRaw, iconsRaw] = await Promise.all([shapesResponse.json(), iconsResponse.json()]);
    const toDataUrl = (value) => (typeof value === 'string' && value.startsWith('data:') ? value : `data:image/png;base64,${value}`);
    const normalize = (map) => Object.fromEntries(Object.entries(map).map(([key, value]) => [key, toDataUrl(value)]));
    state.assets = { shapes: normalize(shapesRaw), icons: normalize(iconsRaw) };
  } catch (error) {
    console.error(error);
    state.assets = null;
    state.assetsError = true;
  }
}

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !['http:', 'https:'].includes(location.protocol)) return;
  try {
    const registration = await navigator.serviceWorker.register('./sw.js');
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) checkForUpdate(true);
      });
    });
    checkForUpdate(true);
  } catch (error) {
    console.warn('Service Worker konnte nicht registriert werden.', error);
  }
}

async function init() {
  initTheme();
  window.addEventListener('hashchange', handleRoute);
  await loadAssets();
  if (!location.hash) history.replaceState(null, '', '#/');
  handleRoute();
  registerServiceWorker();
}

init();

