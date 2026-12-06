import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  MousePointerClick,
  Users,
  Download,
  Trash2,
  ShieldCheck,
  Lightbulb,
  Star,
  Smartphone,
  Monitor,
  RefreshCw,
  GitBranch,
  ExternalLink,
  Search,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { REPO_URL } from '../data/communityData';
import {
  clearStoredBehaviorLogs,
  exportLogsCsv,
  getStoredBehaviorLogs,
  summarizeBehaviorLogs,
} from '../utils/analytics';

const ADMIN_PIN = 'lotus123';

export default function AdminPage({ onOpenSuggestions }) {
  const { posts, reels, pins, listings, personas, suggestions, updateSuggestionStatus, showToast } = useBlog();

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem('blogina_admin_unlocked') === '1';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [logs, setLogs] = useState(() => getStoredBehaviorLogs());
  const [logFilter, setLogFilter] = useState('ALL');
  const [logQuery, setLogQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const refreshLogs = async () => {
    const local = getStoredBehaviorLogs();
    try {
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const res = await fetch('/api/analytics/logs');
        if (res.ok) {
          const remote = await res.json();
          if (Array.isArray(remote)) {
            const seen = new Set();
            const merged = [...local, ...remote].filter((item) => {
              if (!item?.id || seen.has(item.id)) return false;
              seen.add(item.id);
              return true;
            });
            merged.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            setLogs(merged);
            return;
          }
        }
      }
    } catch {
      // fallback to local logs
    }
    setLogs(local);
  };

  useEffect(() => {
    refreshLogs();
    const onNewEvent = () => setLogs(getStoredBehaviorLogs());
    window.addEventListener('blogina:analytics', onNewEvent);
    return () => window.removeEventListener('blogina:analytics', onNewEvent);
  }, []);

  const summary = useMemo(() => summarizeBehaviorLogs(logs), [logs]);

  const filteredLogs = useMemo(() => {
    const q = logQuery.trim().toLowerCase();
    return logs.filter((l) => {
      if (logFilter !== 'ALL' && l.category !== logFilter) return false;
      if (!q) return true;
      return (
        String(l.label || '').toLowerCase().includes(q) ||
        String(l.route || '').toLowerCase().includes(q) ||
        String(l.action || '').toLowerCase().includes(q)
      );
    });
  }, [logs, logFilter, logQuery]);

  const totalSales = useMemo(() => personas.reduce((s, p) => s + (p.salesCount || 0), 0), [personas]);
  const totalFollowers = useMemo(() => personas.reduce((s, p) => s + (p.followerCount || 0), 0), [personas]);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setUnlocked(true);
      try {
        sessionStorage.setItem('blogina_admin_unlocked', '1');
      } catch {
        // ignore
      }
      showToast('Admin Analytics unlocked!');
    } else {
      showToast('Invalid Admin PIN (hint: lotus123)', 'error');
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <form onSubmit={handleUnlock} className="rounded-3xl neu-surface p-6 sm:p-8 space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F2EC] text-[#0D5C46]">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0B3B2E]">
            Blogina Admin &amp; Behavior Analytics
          </h1>
          <p className="text-xs text-[#587266]">
            Enter Owner PIN to inspect live metrics, free user click &amp; behavior logs, and community suggestions.
            <br />
            <span className="font-bold text-[#0D5C46]">Default PIN: lotus123</span>
          </p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter Admin PIN"
            className="w-full rounded-xl border px-4 py-2.5 text-center text-sm font-bold"
          />
          <button type="submit" className="neu-btn-primary w-full rounded-xl py-2.5 text-xs font-extrabold text-white">
            Unlock Metrics Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <section className="rounded-3xl neu-surface p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EC] px-3 py-1 text-[11px] font-extrabold text-[#0D5C46]">
            <BarChart3 className="h-3.5 w-3.5" /> Free Built-In Analytics &amp; Behavior Telemetry
          </span>
          <h1 className="font-display mt-1.5 text-2xl font-bold text-[#0B3B2E] sm:text-3xl">
            Blogina Admin Metrics &amp; Click Behavior Logs
          </h1>
          <p className="text-xs text-[#587266]">
            100% free zero-third-party tracking—captures every click, route view, reel play, query search, and buy intent.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={refreshLogs}
            className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold text-[#0B3B2E]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
          <button
            type="button"
            onClick={() => exportLogsCsv(filteredLogs)}
            className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV ({filteredLogs.length})
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Clear all captured behavior & click logs?')) {
                clearStoredBehaviorLogs();
                setLogs([]);
                showToast('Behavior logs cleared');
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-extrabold text-red-700 hover:bg-red-100"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear Logs
          </button>
        </div>
      </section>

      {/* KPI Summary Cards */}
      <section className="grid gap-4 grid-cols-2 lg:grid-cols-5">
        <div className="rounded-3xl neu-surface p-4 space-y-1">
          <p className="text-[11px] font-bold text-[#587266] flex items-center gap-1">
            <MousePointerClick className="h-3.5 w-3.5 text-[#0284C7]" /> Total Clicks &amp; Events
          </p>
          <p className="font-display text-2xl font-bold text-[#0B3B2E]">{summary.totalEvents}</p>
          <p className="text-[10px] text-[#587266]">{summary.uniqueSessions} active session(s)</p>
        </div>

        <div className="rounded-3xl neu-surface p-4 space-y-1">
          <p className="text-[11px] font-bold text-[#587266] flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-[#0D5C46]" /> Device Split
          </p>
          <p className="font-display text-xl font-bold text-[#0B3B2E] flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm"><Monitor className="h-3.5 w-3.5" /> {summary.desktopCount}</span>
            <span className="inline-flex items-center gap-1 text-sm"><Smartphone className="h-3.5 w-3.5" /> {summary.mobileCount}</span>
          </p>
          <p className="text-[10px] text-[#587266]">Desktop vs Mobile events</p>
        </div>

        <div className="rounded-3xl neu-surface p-4 space-y-1">
          <p className="text-[11px] font-bold text-[#587266]">Published Content</p>
          <p className="font-display text-2xl font-bold text-[#0B3B2E]">
            {posts.length + reels.length + pins.length}
          </p>
          <p className="text-[10px] text-[#587266]">
            {posts.length} Blogs · {reels.length} Reels · {pins.length} Pins
          </p>
        </div>

        <div className="rounded-3xl neu-surface p-4 space-y-1">
          <p className="text-[11px] font-bold text-[#587266] flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-amber-500" /> Marketplace &amp; Reach
          </p>
          <p className="font-display text-2xl font-bold text-[#0D5C46]">{totalSales} sold</p>
          <p className="text-[10px] text-[#587266]">
            {listings.length} listings · {totalFollowers} subscribers
          </p>
        </div>

        <div className="rounded-3xl neu-surface p-4 space-y-1">
          <p className="text-[11px] font-bold text-[#587266] flex items-center gap-1">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" /> Repo Suggestions
          </p>
          <p className="font-display text-2xl font-bold text-[#0284C7]">{suggestions.length}</p>
          <button type="button" onClick={onOpenSuggestions} className="text-[10px] font-extrabold text-[#0284C7] hover:underline">
            Open Suggestions Modal →
          </button>
        </div>
      </section>

      {/* Admin Sub-Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl neu-inset p-1.5 w-fit">
        {[
          { id: 'overview', label: 'Behavior Metrics & Top Clicks' },
          { id: 'logs', label: `Live Click Stream (${logs.length})` },
          { id: 'suggestions', label: `Suggestions & Repo (${suggestions.length})` },
          { id: 'creators', label: 'Creators & Sales Leaderboard' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
              activeTab === t.id ? 'neu-btn-primary text-white' : 'text-[#355246] hover:bg-white/60'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Category Breakdown */}
          <div className="rounded-3xl neu-surface p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[#0B3B2E]">Behavior by Category</h2>
            {summary.categoryBreakdown.length === 0 ? (
              <p className="text-xs text-[#587266]">Click around the app to generate live events.</p>
            ) : (
              <div className="space-y-2.5 text-xs">
                {summary.categoryBreakdown.map((row) => {
                  const pct = Math.round((row.count / Math.max(1, summary.totalEvents)) * 100);
                  return (
                    <div key={row.category} className="space-y-1">
                      <div className="flex justify-between font-bold">
                        <span className="capitalize text-[#0B3B2E]">{row.category.replace('_', ' ')}</span>
                        <span className="text-[#0D5C46]">{row.count} ({pct}%)</span>
                      </div>
                      <div className="h-2 rounded-full neu-inset overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#0284C7]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Route Views Breakdown */}
          <div className="rounded-3xl neu-surface p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[#0B3B2E]">Most Visited Pages &amp; Tabs</h2>
            <div className="space-y-2 text-xs">
              {summary.routeBreakdown.map((row) => (
                <div key={row.route} className="flex items-center justify-between rounded-xl bg-white/85 px-3 py-2 shadow-xs">
                  <span className="font-bold text-[#0B3B2E] truncate">{row.route || '/'}</span>
                  <span className="rounded-full bg-[#E6F2EC] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0D5C46]">
                    {row.count} events
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Clicked Elements */}
          <div className="rounded-3xl neu-surface p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[#0B3B2E]">Top Clicked Buttons &amp; Tags</h2>
            <div className="space-y-2 text-xs">
              {summary.topClicked.map((row, idx) => (
                <div key={row.label} className="flex items-center justify-between gap-2 rounded-xl bg-white/85 px-3 py-2 shadow-xs">
                  <span className="truncate font-bold text-[#0B3B2E]">
                    #{idx + 1} {row.label}
                  </span>
                  <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-900">
                    {row.count}x
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="rounded-3xl neu-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {['ALL', 'click', 'navigation', 'reel', 'blog', 'social', 'market', 'query_solver', 'repo_feedback'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setLogFilter(cat)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      logFilter === cat ? 'neu-btn-primary text-white' : 'neu-btn border text-[#355246]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#587266]" />
              <input
                type="text"
                value={logQuery}
                onChange={(e) => setLogQuery(e.target.value)}
                placeholder="Filter click label or route..."
                className="w-60 rounded-xl border py-2 pl-8 pr-3 text-xs font-semibold"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DDE7E1] text-[11px] uppercase text-[#587266]">
                  <th className="py-2 pr-3">Time</th>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Action</th>
                  <th className="py-2 pr-3">Clicked Label / Query</th>
                  <th className="py-2 pr-3">Route</th>
                  <th className="py-2">Device</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF4F1]">
                {filteredLogs.slice(0, 100).map((l) => (
                  <tr key={l.id} className="hover:bg-white/60">
                    <td className="py-2 pr-3 whitespace-nowrap text-[11px] text-[#587266]">
                      {new Date(l.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="py-2 pr-3">
                      <span className="rounded-full bg-[#E6F2EC] px-2 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
                        {l.category}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-semibold text-[#355246]">{l.action}</td>
                    <td className="py-2 pr-3 font-bold text-[#0B3B2E] max-w-xs truncate">{l.label}</td>
                    <td className="py-2 pr-3 text-[#0284C7] font-semibold">{l.route}</td>
                    <td className="py-2 text-[11px] text-[#587266]">{l.device} ({l.viewport})</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'suggestions' && (
        <div className="rounded-3xl neu-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#0B3B2E]">
              User Suggestions &amp; GitHub Repo Queue
            </h2>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="neu-btn-dark inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
            >
              <GitBranch className="h-3.5 w-3.5" /> Open Blogina Repo <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="space-y-3">
            {suggestions.map((sug) => (
              <div key={sug.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/85 p-4 text-xs shadow-xs">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#E6F2EC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
                      {sug.type}
                    </span>
                    <span className="font-bold text-[#0B3B2E]">{sug.title}</span>
                    <span className="text-[11px] text-[#587266]">({sug.voteCount} upvotes · by {sug.author})</span>
                  </div>
                  {sug.details && <p className="text-[#436053]">{sug.details}</p>}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={sug.status}
                    onChange={(e) => updateSuggestionStatus(sug.id, e.target.value)}
                    className="rounded-xl border px-2.5 py-1.5 text-xs font-bold"
                  >
                    <option value="Open">Open</option>
                    <option value="Planned">Planned</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'creators' && (
        <div className="rounded-3xl neu-surface p-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DDE7E1] text-[11px] uppercase text-[#587266]">
                <th className="py-2 pr-3">Creator Persona</th>
                <th className="py-2 pr-3">City</th>
                <th className="py-2 pr-3">Subscribers</th>
                <th className="py-2 pr-3">Attention Score</th>
                <th className="py-2 pr-3">Sales</th>
                <th className="py-2">Verified Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF4F1]">
              {personas.map((per) => (
                <tr key={per.handle} className="hover:bg-white/60">
                  <td className="py-2.5 pr-3 font-extrabold text-[#0B3B2E]">
                    <Link to={`/creator/${per.handle}`} className="hover:underline">
                      {per.avatarEmoji} {per.name}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-3 text-[#587266]">{per.city}</td>
                  <td className="py-2.5 pr-3 font-bold">{per.followerCount}</td>
                  <td className="py-2.5 pr-3 font-bold text-[#0284C7]">{per.attentionScore} pts</td>
                  <td className="py-2.5 pr-3 font-extrabold text-[#0D5C46]">{per.salesCount}</td>
                  <td className="py-2.5 font-extrabold text-amber-600">★ {per.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
