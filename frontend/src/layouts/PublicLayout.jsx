import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Bot, ArrowRight, Github } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PublicLayout = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col justify-between selection:bg-brand-primary selection:text-white">
      {/* Sticky Glass Navbar */}
      <nav className="sticky top-0 z-50 bg-brand-card/70 backdrop-blur-xl border-b border-brand-border px-6 lg:px-16 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-white shadow-glow">
            <Bot size={24} />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-text via-blue-200 to-brand-primary bg-clip-text text-transparent">
            AI Code Reviewer
          </span>
        </Link>

        {/* Action Links */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold text-sm hover:opacity-90 shadow-glow transition-all flex items-center gap-2"
            >
              <span>Go to Dashboard</span>
              <ArrowRight size={16} />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-brand-muted hover:text-brand-text transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold text-sm hover:opacity-90 shadow-glow transition-all flex items-center gap-2"
              >
                <span>Get Started Free</span>
                <ArrowRight size={16} />
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Page Body */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-brand-border bg-brand-card py-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
              <Bot size={20} />
            </div>
            <p className="text-sm text-brand-muted">
              © {new Date().getFullYear()} AI Code Review Assistant. Production-Ready Commercial SaaS.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-brand-muted">
            <a href="#features" className="hover:text-brand-text transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-brand-text transition-colors">How It Works</a>
            <a href="#faq" className="hover:text-brand-text transition-colors">FAQ</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-text transition-colors flex items-center gap-1">
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
