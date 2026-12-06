import React, { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { BlogProvider, useBlog } from './context/BlogContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ComposeModal from './components/ComposeModal';
import SuggestionsModal from './components/SuggestionsModal';
import HomePage from './pages/HomePage';
import PostDetailPage from './pages/PostDetailPage';
import ReelsPage from './pages/ReelsPage';
import PinsPage from './pages/PinsPage';
import MarketplacePage from './pages/MarketplacePage';
import PersonaPage from './pages/PersonaPage';
import AdminPage from './pages/AdminPage';
import { attachGlobalClickTracker, trackEvent } from './utils/analytics';

function ToastBanner() {
  const { toast } = useBlog();
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed left-1/2 top-4 z-50 -translate-x-1/2 px-4">
      <div
        className={`rounded-2xl px-4 py-2.5 text-xs font-extrabold text-white shadow-xl ${
          toast.type === 'error' ? 'bg-[#B91C1C]' : 'bg-[#0B3B2E]'
        }`}
      >
        {toast.message}
      </div>
    </div>
  );
}

function AppShell() {
  const [composeState, setComposeState] = useState({ open: false, mode: 'post' });
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    return attachGlobalClickTracker();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    trackEvent('navigation', 'page_view', pathname || '/');
  }, [pathname]);

  const openCompose = (mode = 'post') => {
    trackEvent('composer', 'open_composer', mode);
    setComposeState({ open: true, mode });
  };

  const openSuggestions = () => {
    trackEvent('repo_feedback', 'open_suggestions_modal', 'Repo & Ideas');
    setSuggestionsOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenCompose={openCompose} onOpenSuggestions={openSuggestions} />
      <ToastBanner />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenCompose={openCompose} onOpenSuggestions={openSuggestions} />} />
          <Route path="/post/:slug" element={<PostDetailPage />} />
          <Route path="/reels" element={<ReelsPage onOpenCompose={openCompose} />} />
          <Route path="/pins" element={<PinsPage onOpenCompose={openCompose} />} />
          <Route path="/marketplace" element={<MarketplacePage onOpenCompose={openCompose} />} />
          <Route path="/account" element={<PersonaPage onOpenCompose={openCompose} />} />
          <Route path="/creator/:handle" element={<PersonaPage onOpenCompose={openCompose} />} />
          <Route path="/admin" element={<AdminPage onOpenSuggestions={openSuggestions} />} />
          <Route path="*" element={<HomePage onOpenCompose={openCompose} onOpenSuggestions={openSuggestions} />} />
        </Routes>
      </main>
      <Footer onOpenSuggestions={openSuggestions} />
      <ComposeModal
        open={composeState.open}
        initialMode={composeState.mode}
        onClose={() => setComposeState((s) => ({ ...s, open: false }))}
        onCreated={(mode, created) => {
          if (mode === 'post' && created?.slug) navigate(`/post/${created.slug}`);
          else if (mode === 'reel') navigate('/reels');
          else if (mode === 'pin') navigate('/pins');
          else if (mode === 'market') navigate('/marketplace');
        }}
      />
      <SuggestionsModal open={suggestionsOpen} onClose={() => setSuggestionsOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BlogProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </BlogProvider>
  );
}
