import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Code,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Star,
  Terminal,
  Cpu,
  BarChart,
} from 'lucide-react';

const LandingPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const features = [
    {
      icon: Zap,
      title: 'Sub-Second Code Audits',
      description:
        'Instant principal-level code reviews analyzing logic, performance bottlenecks, and time complexity in real-time.',
    },
    {
      icon: ShieldCheck,
      title: 'Automated Security Scanner',
      description:
        'Detect OWASP Top 10 vulnerabilities, unvalidated inputs, SQL injection risks, and sensitive data leaks.',
    },
    {
      icon: Code,
      title: '11+ Languages Supported',
      description:
        'Full syntax and structural evaluation across JavaScript, TypeScript, Python, Java, C++, Go, Rust, and more.',
    },
    {
      icon: Terminal,
      title: 'Refactored Output Snippets',
      description:
        'Receive production-ready refactored code adhering to idiomatic clean code guidelines and modern design patterns.',
    },
    {
      icon: Cpu,
      title: 'Complexity & Big-O Analysis',
      description:
        'Clear mathematical evaluation of Time $O(N)$ and Auxiliary Space $O(1)$ complexity breakdown.',
    },
    {
      icon: BarChart,
      title: 'Persistent Review History',
      description:
        'Store, search, filter, and track code quality growth across your entire software engineering team over time.',
    },
  ];

  const statistics = [
    { label: 'Code Lines Audited', value: '10M+' },
    { label: 'Security Vulnerabilities Caught', value: '85,000+' },
    { label: 'Average Review Speed', value: '< 2.4s' },
    { label: 'Developer Satisfaction', value: '99.4%' },
  ];

  const testimonials = [
    {
      quote:
        'This AI Code Reviewer caught a severe memory leak in our C++ service before it ever hit production staging.',
      author: 'Sarah Jenkins',
      role: 'Staff Software Architect @ CloudScale',
      rating: 5,
    },
    {
      quote:
        'The Big-O complexity breakdown and instant refactored snippets saved our engineering team dozens of review hours every sprint.',
      author: 'David Chen',
      role: 'VP of Engineering @ TechFlow',
      rating: 5,
    },
    {
      quote:
        'Monaco editor integration coupled with structured 11-point security audits makes this an indispensable tool for senior engineers.',
      author: 'Elena Rostova',
      role: 'Lead DevOps Engineer @ CyberGuard',
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: 'How does the AI Code Review Assistant analyze my source code?',
      answer:
        'Our system formats your code payload alongside custom principal-engineer prompts sent to state-of-the-art LLMs, evaluating execution flow, security risks, code smells, and performance bottlenecks.',
    },
    {
      question: 'Which programming languages are supported?',
      answer:
        'We support JavaScript, TypeScript, Python, Java, C, C++, Go, Rust, HTML, CSS, and JSON out of the box with custom syntax highlighting.',
    },
    {
      question: 'Is my proprietary source code kept secure?',
      answer:
        'Yes. We encrypt code in transit using TLS 1.3, isolate user records by JWT token authentication, and never train public models on your private snippets.',
    },
    {
      question: 'Can I test the application without an OpenAI API key?',
      answer:
        'Yes! The platform includes a fallback AI engine that generates realistic, detailed 11-point code reviews for instant demonstration.',
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 px-6 lg:px-16 text-center overflow-hidden">
        {/* Glow backdrop graphics */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-primary/30 to-brand-secondary/30 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-primary/40 bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles size={15} />
            <span>Commercial SaaS Edition v4.0</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-brand-text leading-tight"
          >
            Principal-Level AI Code Reviews <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-primary via-indigo-300 to-brand-secondary bg-clip-text text-transparent">
              In Seconds, Not Hours
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed"
          >
            Paste your code, detect hidden security bugs, optimize Big-O complexity, and receive instant refactored code snippets formatted in Markdown.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-base hover:opacity-90 shadow-glow transition-all flex items-center justify-center gap-3"
            >
              <span>Start Free Review Now</span>
              <ArrowRight size={18} />
            </Link>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-brand-border bg-brand-card text-brand-text font-bold text-base hover:bg-brand-border/40 transition-all flex items-center justify-center"
            >
              Explore Features
            </a>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl border border-brand-border bg-brand-card/60 backdrop-blur-md shadow-2xl">
          {statistics.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
                {stat.value}
              </h3>
              <p className="text-xs sm:text-sm text-brand-muted font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section id="features" className="px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-text">
            Engineered for Modern Engineering Teams
          </h2>
          <p className="text-brand-muted max-w-xl mx-auto text-sm sm:text-base">
            Everything you need for comprehensive code quality, security audits, and architectural improvements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-4 hover:border-brand-primary/50 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-text">{feat.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-text">
            How It Works in 3 Simple Steps
          </h2>
          <p className="text-brand-muted max-w-xl mx-auto text-sm">
            From raw code paste to principal engineer insight in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl border border-brand-border bg-brand-card space-y-4 relative">
            <span className="text-4xl font-black text-brand-primary/30">01</span>
            <h3 className="text-xl font-bold text-brand-text">Paste Your Code</h3>
            <p className="text-sm text-brand-muted">
              Use our built-in Monaco Editor with full syntax support across 11 programming languages.
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-brand-border bg-brand-card space-y-4 relative">
            <span className="text-4xl font-black text-brand-secondary/30">02</span>
            <h3 className="text-xl font-bold text-brand-text">Trigger AI Audit</h3>
            <p className="text-sm text-brand-muted">
              Our backend sends your code through principal review prompts assessing security, logic, and Big-O specs.
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-brand-border bg-brand-card space-y-4 relative">
            <span className="text-4xl font-black text-emerald-500/30">03</span>
            <h3 className="text-xl font-bold text-brand-text">Receive Report & Refactor</h3>
            <p className="text-sm text-brand-muted">
              Inspect structured Markdown sections, copy refactored code blocks, and track your history.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 lg:px-16 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-text">
            Loved by Developers Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-8 rounded-3xl border border-brand-border bg-brand-card space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-current" />
                  ))}
                </div>
                <p className="text-sm text-brand-muted italic">"{t.quote}"</p>
              </div>

              <div>
                <h4 className="font-bold text-brand-text text-sm">{t.author}</h4>
                <p className="text-xs text-brand-muted">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="px-6 lg:px-16 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-brand-text">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-brand-border bg-brand-card overflow-hidden">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-6 text-left font-bold text-brand-text flex items-center justify-between gap-4"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-brand-muted transition-transform duration-200 ${
                    openFaq === idx ? 'rotate-180 text-brand-primary' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 text-sm text-brand-muted border-t border-brand-border/50 pt-4 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="p-12 sm:p-16 rounded-3xl bg-gradient-to-r from-brand-primary via-indigo-600 to-brand-secondary text-white text-center space-y-6 shadow-glow relative overflow-hidden">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Ready to Elevate Your Code Quality?
          </h2>
          <p className="max-w-xl mx-auto text-blue-100 text-sm sm:text-base">
            Join thousands of software engineers using AI Code Review Assistant to audit code and fix security flaws.
          </p>
          <div className="pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-brand-bg font-extrabold text-base hover:bg-slate-100 shadow-xl transition-all"
            >
              <span>Get Started Free</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
