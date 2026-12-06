import React, { useState } from 'react';
import { X, GitBranch, Lightbulb, ThumbsUp, ExternalLink, Send } from 'lucide-react';
import { REPO_URL } from '../data/communityData';
import { useBlog } from '../context/BlogContext';

export default function SuggestionsModal({ open, onClose }) {
  const { suggestions, submitSuggestion, upvoteSuggestion, myPersona } = useBlog();
  const [form, setForm] = useState({
    type: 'Feature Idea',
    title: '',
    details: '',
  });

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    submitSuggestion({ ...form, author: myPersona.name });
    setForm({ type: 'Feature Idea', title: '', details: '' });
  };

  const githubIssueUrl = `${REPO_URL}/issues/new?title=${encodeURIComponent(
    form.title.trim() ? `[${form.type}] ${form.title.trim()}` : '[Suggestion] Blogina Community Idea'
  )}&body=${encodeURIComponent(
    `${form.details.trim() || 'Share your suggestion for Blogina aquascaping community...'}\n\nSubmitted by: ${myPersona.name} (@${myPersona.handle})`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl neu-surface p-5 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-3 border-b border-[#DDE7E1] pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
              <GitBranch className="h-3 w-3" /> Open Repo &amp; Community Suggestions
            </span>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0B3B2E]">
              Share Suggestions or Contribute on GitHub Repo
            </h2>
          </div>
          <button type="button" onClick={onClose} className="neu-btn rounded-xl p-2 text-[#4F6B5E]" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Direct GitHub Repo Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl neu-inset p-4 text-xs">
          <div>
            <p className="font-extrabold text-[#0B3B2E]">Bakulesh1Codes108 / Blogina</p>
            <p className="text-[11px] text-[#587266]">
              View source code, submit pull requests, or file feature requests straight on GitHub.
            </p>
          </div>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="neu-btn-dark inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white"
          >
            <GitBranch className="h-3.5 w-3.5" /> Open GitHub Repo <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Submit Suggestion Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div className="grid gap-2.5 sm:grid-cols-[170px_1fr]">
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="rounded-xl border px-3 py-2 font-bold"
            >
              <option value="Feature Idea">Feature Idea</option>
              <option value="Aquascape Topic">Aquascape Topic</option>
              <option value="Marketplace Idea">Marketplace Idea</option>
              <option value="Bug / UX">Bug / UX</option>
            </select>
            <input
              required
              type="text"
              placeholder="Short suggestion headline (e.g. Add CO₂ bubble counter calculator)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border px-3 py-2 font-bold"
            />
          </div>

          <textarea
            rows={3}
            placeholder="Describe how this improves Blogina for aquascapers & sellers..."
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
            className="w-full rounded-xl border px-3 py-2"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <a
              href={githubIssueUrl}
              target="_blank"
              rel="noreferrer"
              className="neu-btn inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-extrabold text-[#0B3B2E]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#0284C7]" /> Post as GitHub Repo Issue
            </a>
            <button
              type="submit"
              className="neu-btn-primary inline-flex items-center gap-1.5 rounded-xl px-5 py-2 font-extrabold text-white"
            >
              <Send className="h-3.5 w-3.5" /> Submit Suggestion Here
            </button>
          </div>
        </form>

        {/* Live Community Suggestion Board */}
        <div className="space-y-2.5 pt-2 border-t border-[#E5ECE8]">
          <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B3B2E]">
            <Lightbulb className="h-4 w-4 text-amber-500" /> Top Community Suggestions ({suggestions.length})
          </p>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {suggestions.map((sug) => (
              <div key={sug.id} className="flex items-start justify-between gap-3 rounded-2xl bg-white/85 p-3 text-xs shadow-xs">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#E6F2EC] px-2 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
                      {sug.type}
                    </span>
                    <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-900">
                      {sug.status}
                    </span>
                    <span className="text-[10px] text-[#587266]">by {sug.author}</span>
                  </div>
                  <p className="font-extrabold text-[#0B3B2E]">{sug.title}</p>
                  {sug.details && <p className="text-[11px] text-[#436053]">{sug.details}</p>}
                </div>

                <button
                  type="button"
                  onClick={() => upvoteSuggestion(sug.id)}
                  className={`shrink-0 inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 font-extrabold transition ${
                    sug.isVoted ? 'neu-btn-primary text-white' : 'neu-btn border text-[#0B3B2E]'
                  }`}
                >
                  <ThumbsUp className="h-3 w-3" /> {sug.voteCount}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
