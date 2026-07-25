import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SUPPORTED_LANGUAGES,
  STARTER_SNIPPETS,
} from '../utils/constants';
import CodeEditor from '../components/CodeEditor';
import ReviewMarkdownViewer from '../components/ReviewMarkdownViewer';
import { createReview } from '../services/reviewService';
import { Play, Sparkles, Loader2, RefreshCw, FileCode, CheckCircle2, Circle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  "Parsing Source Code",
  "Detecting Language",
  "Finding Bugs",
  "Analysing Performance",
  "Security Analysis",
  "Complexity Analysis",
  "Best Practices",
  "Generating Suggestions",
  "Preparing Report"
];

const NewReviewPage = () => {
  const location = useLocation();
  const [language, setLanguage] = useState('javascript');
  const [sourceCode, setSourceCode] = useState(STARTER_SNIPPETS['javascript']);
  const [reviewResult, setReviewResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [userPrompt, setUserPrompt] = useState('');

  // Handle duplication preloading
  useEffect(() => {
    if (location.state?.sourceCode) {
      setSourceCode(location.state.sourceCode);
    }
    if (location.state?.language) {
      setLanguage(location.state.language.toLowerCase());
    }
  }, [location]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    if (STARTER_SNIPPETS[newLang]) {
      setSourceCode(STARTER_SNIPPETS[newLang]);
    }
  };

  const handleResetSnippet = () => {
    if (STARTER_SNIPPETS[language]) {
      setSourceCode(STARTER_SNIPPETS[language]);
      toast.success(`Reset to starter ${language.toUpperCase()} snippet.`);
    }
  };

  const handleSubmitReview = async () => {
    if (!sourceCode || sourceCode.trim().length < 5) {
      toast.error('Please enter at least 5 characters of source code.');
      return;
    }

    try {
      setIsSubmitting(true);
      setReviewResult(null);
      setCurrentStepIndex(0);

      // Start loading step simulation
      const interval = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev < LOADING_STEPS.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 1200);

      const res = await createReview(language, sourceCode, userPrompt);
      clearInterval(interval);

      if (res.success) {
        setReviewResult(res.review);
        toast.success(`Review saved successfully at ${new Date().toLocaleTimeString()}`);
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to generate AI code review.';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight flex items-center gap-3">
            <Sparkles className="text-brand-primary" />
            <span>AI Code Review Generator</span>
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted">
            Submit your source code for principal-level security, performance, logic, and Big-O audit.
          </p>
        </div>
      </div>

      {/* Editor & Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Code Editor Input */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-brand-card border border-brand-border flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FileCode size={18} className="text-brand-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                Language & Editor Config
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Language Selector Above Editor */}
              <select
                value={language}
                onChange={handleLanguageChange}
                className="px-3 py-1.5 rounded-xl bg-brand-bg border border-brand-border text-xs font-bold text-brand-text focus:outline-none focus:border-brand-primary transition-all cursor-pointer capitalize"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name}
                  </option>
                ))}
              </select>

              {/* Reset starter snippet */}
              <button
                onClick={handleResetSnippet}
                className="p-1.5 rounded-xl border border-brand-border bg-brand-bg text-brand-muted hover:text-brand-text hover:border-brand-primary transition-all"
                title="Load Starter Snippet"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>

          <CodeEditor
            language={language}
            value={sourceCode}
            onChange={(val) => setSourceCode(val || '')}
            height="550px"
          />

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-brand-muted uppercase tracking-wider block">
              Focus Areas / Custom Instructions (Optional)
            </label>
            <textarea
              placeholder="e.g. Focus on memory usage, check for thread-safety, verify edge cases..."
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="w-full p-3 rounded-xl bg-brand-card border border-brand-border text-xs text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary transition-all resize-y min-h-[80px]"
            />
          </div>

          <button
            onClick={handleSubmitReview}
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-extrabold text-base hover:opacity-90 shadow-glow disabled:opacity-50 transition-all flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Auditing Code Base...</span>
              </>
            ) : (
              <>
                <Play size={20} className="fill-current" />
                <span>Run AI Code Audit</span>
              </>
            )}
          </button>
        </div>

        {/* Right: AI Output Panel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-muted flex items-center gap-2">
              <Sparkles size={16} className="text-brand-secondary" />
              Review Audit Report
            </span>
          </div>

          <AnimatePresence mode="wait">
            {isSubmitting ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="min-h-[550px] rounded-2xl border border-brand-border bg-brand-card p-8 flex flex-col justify-center space-y-6 shadow-xl"
              >
                <div className="text-center space-y-2">
                  <Loader2 size={36} className="animate-spin text-brand-primary mx-auto" />
                  <h3 className="text-lg font-bold text-brand-text">AI Auditor Running</h3>
                  <p className="text-xs text-brand-muted max-w-xs mx-auto">
                    Scanning source code structure against premium engineering rulesets...
                  </p>
                </div>

                {/* Animated loading step list */}
                <div className="max-w-xs mx-auto w-full space-y-2.5 pt-4">
                  {LOADING_STEPS.map((step, idx) => {
                    const isDone = idx < currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    
                    return (
                      <div
                        key={step}
                        className={`flex items-center gap-3 text-xs transition-all duration-300 ${
                          isDone 
                            ? "text-emerald-400 font-semibold" 
                            : isCurrent 
                            ? "text-brand-primary font-bold scale-102" 
                            : "text-brand-muted opacity-40"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                        ) : isCurrent ? (
                          <Loader2 size={16} className="shrink-0 animate-spin text-brand-primary" />
                        ) : (
                          <Circle size={16} className="shrink-0 text-brand-muted" />
                        )}
                        <span>{step}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ) : reviewResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                key="result"
              >
                <ReviewMarkdownViewer
                  markdown={reviewResult.aiReview}
                  score={reviewResult.score}
                />
              </motion.div>
            ) : (
              <div className="min-h-[550px] rounded-2xl border border-dashed border-brand-border bg-brand-bg/40 p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 rounded-2xl bg-brand-border/30 text-brand-muted">
                  <FileCode size={36} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-brand-text">Ready for Review</h3>
                  <p className="text-xs text-brand-muted max-w-xs mx-auto">
                    Configure your language, type or paste code, then click <strong>"Run AI Code Audit"</strong> to generate a comprehensive 11-point report.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default NewReviewPage;
