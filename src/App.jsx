import React, { useState } from 'react';
import { HashRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { BlogProvider, useBlog } from './context/BlogContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ComposeModal from './components/ComposeModal';
import HomePage from './pages/HomePage';
import PostDetailPage from './pages/PostDetailPage';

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
  const [composeOpen, setComposeOpen] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const { posts } = useBlog();
  const navigate = useNavigate();

  const savedCount = posts.filter((p) => p.isBookmarked).length;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        onOpenCompose={() => setComposeOpen(true)}
        savedOnly={savedOnly}
        setSavedOnly={setSavedOnly}
        savedCount={savedCount}
      />
      <ToastBanner />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenCompose={() => setComposeOpen(true)}
                savedOnly={savedOnly}
                setSavedOnly={setSavedOnly}
              />
            }
          />
          <Route path="/post/:slug" element={<PostDetailPage />} />
          <Route
            path="*"
            element={
              <HomePage
                onOpenCompose={() => setComposeOpen(true)}
                savedOnly={savedOnly}
                setSavedOnly={setSavedOnly}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
      <ComposeModal
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        onCreated={(created) => {
          if (created?.slug) navigate(`/post/${created.slug}`);
        }}
      />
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
