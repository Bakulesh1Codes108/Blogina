import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sun,
  Moon,
  PenSquare,
  Store,
  Film,
  LayoutGrid,
  ShoppingBag,
  Newspaper,
  UserCheck,
  GitBranch,
  BarChart3,
} from 'lucide-react';
import MoonstarLogo from './MoonstarLogo';
import { useBlog } from '../context/BlogContext';
import { WHATSAPP_COMMUNITY_URL } from '../utils/storeBridge';

export default function Navbar({ onOpenCompose, onOpenSuggestions }) {
  const { storeUrl, theme, toggleTheme, myPersona, reels, listings } = useBlog();
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Feed & Blogs', icon: Newspaper, match: (p) => p === '/' || p.startsWith('/post') },
    { to: '/reels', label: 'Aquarium Reels', icon: Film, badge: reels.length, match: (p) => p.startsWith('/reels') },
    { to: '/pins', label: 'Scapes & Pins', icon: LayoutGrid, match: (p) => p.startsWith('/pins') },
    { to: '/marketplace', label: 'Marketplace', icon: ShoppingBag, badge: listings.length, match: (p) => p.startsWith('/marketplace') },
    { to: '/account', label: 'My Persona', icon: UserCheck, match: (p) => p.startsWith('/account') || p.startsWith('/creator') },
  ];

  return (
    <header className="sticky top-0 z-40 glass-header shadow-xs">
      <div className="bg-[#0B3B2E] px-3 py-1.5 text-center text-[11px] font-bold text-[#ECFDF5]">
        <span>🌊 Blogina — Aquascape Feed, Substack Newsletters, Reels, Pins &amp; Rated Marketplace • </span>
        <a
          href={WHATSAPP_COMMUNITY_URL}
          target="_blank"
          rel="noreferrer"
          className="ml-1 inline-flex items-center rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[10px] font-extrabold text-white hover:bg-[#15803D]"
        >
          Join WhatsApp Community →
        </a>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <MoonstarLogo size={38} className="shrink-0 rounded-xl shadow-sm ring-1 ring-white/50" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-display text-sm font-bold leading-tight text-[#0B3B2E] sm:text-lg">
                Blogina
              </p>
              <span className="rounded-full bg-[#E6F2EC] px-2 py-0.5 text-[10px] font-extrabold text-[#0D5C46]">
                Aqua Hub
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-[#4F6B5E] sm:block">
              Read · Pin · Watch Reels · Buy &amp; Compete
            </p>
          </div>
        </Link>

        {/* Desktop Liquid Pill Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-2xl neu-inset p-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? 'neu-btn-primary text-white shadow-sm'
                    : 'text-[#355246] hover:bg-white/60 hover:text-[#0B3B2E]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] font-extrabold ${
                      active ? 'bg-white/20 text-white' : 'bg-[#0D5C46]/10 text-[#0D5C46]'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="neu-btn flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border text-[#0B3B2E]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#FBBF24]" />
            ) : (
              <Moon className="h-4 w-4 text-[#0D5C46]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSuggestions}
            title="GitHub Repo & Community Suggestions"
            className="neu-btn inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 text-xs font-extrabold text-[#0B3B2E] whitespace-nowrap"
          >
            <GitBranch className="h-3.5 w-3.5 text-[#0284C7]" />
            <span className="hidden sm:inline">Repo &amp; Ideas</span>
          </button>

          <Link
            to="/admin"
            title="Admin Metrics & Behavior Logs"
            className="neu-btn inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 text-xs font-extrabold text-[#0B3B2E] whitespace-nowrap"
          >
            <BarChart3 className="h-3.5 w-3.5 text-[#0D5C46]" />
            <span className="hidden md:inline">Admin</span>
          </Link>

          {storeUrl && (
            <a
              href={storeUrl}
              className="neu-btn hidden xl:inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold text-[#0B3B2E]"
            >
              <Store className="h-3.5 w-3.5 text-[#0D5C46]" />
              <span>Storefront</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenCompose('post')}
            className="neu-btn-emerald inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold text-white whitespace-nowrap"
          >
            <PenSquare className="h-3.5 w-3.5" />
            <span>Create / Sell</span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom-of-Header Pill Switcher */}
      <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-[#DDE7E1]/60 px-3 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.match(location.pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition ${
                active ? 'neu-btn-primary text-white' : 'neu-btn border text-[#355246]'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
