const LOGS_STORAGE_KEY = 'blogina_behavior_logs_v1';
const SESSION_KEY = 'blogina_session_id_v1';
const MAX_LOCAL_LOGS = 500;

function getSessionId() {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = `sess-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return 'sess-anon';
  }
}

export function getStoredBehaviorLogs() {
  try {
    const raw = localStorage.getItem(LOGS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function clearStoredBehaviorLogs() {
  try {
    localStorage.removeItem(LOGS_STORAGE_KEY);
  } catch {
    // ignore
  }
  fetch('/api/analytics/logs', { method: 'DELETE' }).catch(() => {});
}

export function trackEvent(category, action, label = '', meta = {}) {
  if (typeof window === 'undefined') return null;

  const entry = {
    id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sessionId: getSessionId(),
    category: String(category || 'interaction'),
    action: String(action || 'click'),
    label: String(label || '').slice(0, 120),
    route: window.location.hash ? window.location.hash.replace(/^#/, '') : window.location.pathname,
    device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    meta,
    timestamp: new Date().toISOString(),
  };

  try {
    const prev = getStoredBehaviorLogs();
    const next = [entry, ...prev].slice(0, MAX_LOCAL_LOGS);
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('blogina:analytics', { detail: entry }));
  } catch {
    // ignore storage quota errors
  }

  // Sync silently to local Node server if running (ignored gracefully on GitHub Pages)
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    fetch('/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
      keepalive: true,
    }).catch(() => {});
  }

  return entry;
}

export function attachGlobalClickTracker() {
  if (typeof window === 'undefined') return () => {};

  const handler = (e) => {
    const target = e.target?.closest?.('button, a, [data-track]');
    if (!target) return;
    if (target.dataset.trackIgnore === 'true') return;

    const explicitTrack = target.dataset.track || '';
    const text = (target.getAttribute('aria-label') || target.innerText || target.title || '')
      .replace(/\s+/g, ' ')
      .trim();
    const label = explicitTrack || text || target.tagName.toLowerCase();
    const category = target.dataset.trackCategory || (target.tagName === 'A' ? 'navigation' : 'click');

    trackEvent(category, 'ui_click', label, {
      tag: target.tagName.toLowerCase(),
      href: target.getAttribute('href') || '',
    });
  };

  document.addEventListener('click', handler, { capture: true });
  return () => document.removeEventListener('click', handler, { capture: true });
}

export function summarizeBehaviorLogs(logs) {
  const byCategory = {};
  const byRoute = {};
  const topLabels = {};
  const sessions = new Set();
  let mobileCount = 0;
  let desktopCount = 0;

  for (const log of logs) {
    sessions.add(log.sessionId || 'anon');
    byCategory[log.category] = (byCategory[log.category] || 0) + 1;
    byRoute[log.route || '/'] = (byRoute[log.route || '/'] || 0) + 1;
    if (log.label) {
      topLabels[log.label] = (topLabels[log.label] || 0) + 1;
    }
    if (log.device === 'Mobile') mobileCount += 1;
    else desktopCount += 1;
  }

  const topClicked = Object.entries(topLabels)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([label, count]) => ({ label, count }));

  const routeBreakdown = Object.entries(byRoute)
    .sort((a, b) => b[1] - a[1])
    .map(([route, count]) => ({ route, count }));

  const categoryBreakdown = Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .map(([category, count]) => ({ category, count }));

  return {
    totalEvents: logs.length,
    uniqueSessions: sessions.size,
    mobileCount,
    desktopCount,
    topClicked,
    routeBreakdown,
    categoryBreakdown,
  };
}

export function exportLogsCsv(logs) {
  const header = ['timestamp', 'sessionId', 'category', 'action', 'label', 'route', 'device', 'viewport'];
  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = logs.map((l) =>
    [l.timestamp, l.sessionId, l.category, l.action, l.label, l.route, l.device, l.viewport]
      .map(escapeCsv)
      .join(',')
  );
  const csv = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `blogina-behavior-logs-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
