import React from 'react';
import { Link } from 'react-router-dom';
import { Bot, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-brand-bg text-brand-text text-center">
      <div className="space-y-6 max-w-md">
        <div className="inline-flex p-4 rounded-3xl bg-brand-primary/10 text-brand-primary">
          <Bot size={48} />
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-black text-brand-primary">404</h1>
          <h2 className="text-2xl font-bold">Page Not Found</h2>
          <p className="text-sm text-brand-muted">
            The page or route you are looking for does not exist or has been moved.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-sm hover:opacity-90 shadow-glow transition-all"
        >
          <ArrowLeft size={16} />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
