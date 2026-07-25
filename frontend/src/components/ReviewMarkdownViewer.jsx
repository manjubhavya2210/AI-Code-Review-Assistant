import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  Copy, Check, Star, Sparkles, ChevronDown, ChevronUp, 
  Download, FileText, FileJson, ArrowRight, Eye, Code2,
  Bug, Zap, Shield, Award, Activity, Heart, ThumbsUp
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getScoreBadgeColor } from '../utils/helpers';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

// Helper to match section icons
const getSectionIcon = (key) => {
  switch (key) {
    case 'executive_summary':
      return <Sparkles className="text-amber-400" size={18} />;
    case 'overall_score':
      return <Award className="text-indigo-400" size={18} />;
    case 'bug_detection':
      return <Bug className="text-rose-400" size={18} />;
    case 'performance_analysis':
      return <Zap className="text-emerald-400" size={18} />;
    case 'security_analysis':
      return <Shield className="text-orange-400" size={18} />;
    case 'code_quality':
      return <Code2 className="text-blue-400" size={18} />;
    case 'best_practices':
      return <ThumbsUp className="text-teal-400" size={18} />;
    case 'complexity_analysis':
      return <Activity className="text-fuchsia-400" size={18} />;
    case 'optimization_suggestions':
      return <Heart className="text-pink-400" size={18} />;
    case 'refactored_code':
      return <Code2 className="text-violet-400" size={18} />;
    case 'final_verdict':
      return <Award className="text-emerald-400" size={18} />;
    default:
      return <Sparkles className="text-brand-primary" size={18} />;
  }
};

const parseSections = (markdown) => {
  const sections = [
    { title: 'Executive Summary', key: 'executive_summary', matchPattern: /(?:^|\n)#\s*1\.\s*Executive Summary/i },
    { title: 'Overall Score', key: 'overall_score', matchPattern: /(?:^|\n)#\s*2\.\s*Overall Score/i },
    { title: 'Bug Detection', key: 'bug_detection', matchPattern: /(?:^|\n)#\s*3\.\s*Bug/i },
    { title: 'Performance Analysis', key: 'performance_analysis', matchPattern: /(?:^|\n)#\s*4\.\s*Performance/i },
    { title: 'Security Analysis', key: 'security_analysis', matchPattern: /(?:^|\n)#\s*5\.\s*Security/i },
    { title: 'Code Quality', key: 'code_quality', matchPattern: /(?:^|\n)#\s*6\.\s*Code\s*Quality|(?:^|\n)#\s*4\.\s*Code\s*Smells/i },
    { title: 'Best Practices', key: 'best_practices', matchPattern: /(?:^|\n)#\s*7\.\s*Best/i },
    { title: 'Complexity Analysis', key: 'complexity_analysis', matchPattern: /(?:^|\n)#\s*8\.\s*Complexity|(?:^|\n)#\s*8\.\s*Time/i },
    { title: 'Optimization Suggestions', key: 'optimization_suggestions', matchPattern: /(?:^|\n)#\s*9\.\s*Optimization/i },
    { title: 'Refactored Code', key: 'refactored_code', matchPattern: /(?:^|\n)#\s*10\.\s*Refactored/i },
    { title: 'Final Verdict', key: 'final_verdict', matchPattern: /(?:^|\n)#\s*11\.\s*Final/i },
  ];

  if (!markdown) return [];

  const indices = sections.map(sec => {
    const match = markdown.match(sec.matchPattern);
    return {
      ...sec,
      index: match ? match.index : -1,
      matchLen: match ? match[0].length : 0
    };
  });

  const sorted = [...indices].filter(x => x.index !== -1).sort((a, b) => a.index - b.index);

  const parsed = [];
  for (let i = 0; i < sorted.length; i++) {
    const current = sorted[i];
    const next = sorted[i + 1];
    const startPos = current.index + current.matchLen;
    const endPos = next ? next.index : markdown.length;
    let content = markdown.substring(startPos, endPos).trim();

    // Clean up "null" occurrences inside content
    if (!content || content.toLowerCase() === 'null' || content === '') {
      content = 'No example available.';
    }

    parsed.push({
      title: current.title,
      key: current.key,
      content
    });
  }

  sections.forEach(sec => {
    if (!parsed.some(p => p.key === sec.key)) {
      parsed.push({
        title: sec.title,
        key: sec.key,
        content: 'No example available.'
      });
    }
  });

  return sections.map(sec => parsed.find(p => p.key === sec.key));
};

const ReviewMarkdownViewer = ({ markdown, score }) => {
  const [copied, setCopied] = useState(false);
  const [parsedSections, setParsedSections] = useState([]);
  const [openSections, setOpenSections] = useState({});

  useEffect(() => {
    const sections = parseSections(markdown);
    setParsedSections(sections);
    
    // Default open all sections initially
    const initialOpenState = {};
    sections.forEach(sec => {
      initialOpenState[sec.key] = true;
    });
    setOpenSections(initialOpenState);
  }, [markdown]);

  const toggleSection = (key) => {
    setOpenSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCopyMarkdown = () => {
    if (!markdown) return;
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    toast.success('Full Markdown review copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([markdown], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = "code-review-audit.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Markdown downloaded successfully!");
  };

  const downloadJSON = () => {
    const data = JSON.stringify({ score, markdown, sections: parsedSections }, null, 2);
    const element = document.createElement("a");
    const file = new Blob([data], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = "code-review-audit.json";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("JSON export completed!");
  };

  const downloadPDF = async () => {
    toast.loading("Generating PDF...", { id: "pdf-download" });
    try {
      const element = document.getElementById("review-content-capture");
      if (!element) {
        throw new Error("Target capture element not found");
      }

      // Temporarily set high height and expand all sections for screenshotting
      const originalOpenState = { ...openSections };
      const allOpen = {};
      parsedSections.forEach(sec => {
        allOpen[sec.key] = true;
      });
      setOpenSections(allOpen);
      
      await new Promise(r => setTimeout(r, 500));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0f172a',
        logging: false,
      });

      // Restore states
      setOpenSections(originalOpenState);

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      const imgWidth = 595.28;
      const pageHeight = 841.89;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("code-review-report.pdf");
      toast.success("PDF Report generated successfully!", { id: "pdf-download" });
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate PDF document.", { id: "pdf-download" });
    }
  };

  return (
    <div className="rounded-3xl border border-brand-border bg-brand-card shadow-2xl overflow-hidden flex flex-col">
      {/* Header Banner */}
      <div className="px-6 py-5 border-b border-brand-border bg-gradient-to-r from-brand-card via-brand-bg to-brand-card flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary">
            <Sparkles size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-text">AI Principal Code Review</h3>
            <p className="text-xs text-brand-muted">Automated Code Audit Report</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {score !== undefined && (
            <div
              className={`px-4 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 shadow-sm ${getScoreBadgeColor(
                score
              )}`}
            >
              <Star size={14} className="fill-current" />
              <span>Score: {score} / 10</span>
            </div>
          )}

          <button
            onClick={handleCopyMarkdown}
            className="px-3 py-2 rounded-xl border border-brand-border bg-brand-bg text-brand-text text-xs font-semibold hover:bg-brand-border/40 transition-colors flex items-center gap-1.5"
            title="Copy entire review markdown"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>Copy Review</span>
          </button>

          <button
            onClick={downloadMarkdown}
            className="p-2 rounded-xl border border-brand-border bg-brand-bg text-brand-text hover:bg-brand-border/40 transition-colors"
            title="Download MD file"
          >
            <FileText size={16} />
          </button>

          <button
            onClick={downloadJSON}
            className="p-2 rounded-xl border border-brand-border bg-brand-bg text-brand-text hover:bg-brand-border/40 transition-colors"
            title="Download JSON data"
          >
            <FileJson size={16} />
          </button>

          <button
            onClick={downloadPDF}
            className="px-3 py-2 rounded-xl bg-brand-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5"
            title="Download PDF report"
          >
            <Download size={14} />
            <span>PDF Report</span>
          </button>
        </div>
      </div>

      {/* Collapsible Sections Area */}
      <div id="review-content-capture" className="p-6 md:p-8 space-y-4 overflow-y-auto max-h-[750px] bg-brand-bg/20">
        {parsedSections.map((sec) => {
          const isOpen = !!openSections[sec.key];
          
          return (
            <div 
              key={sec.key} 
              className="rounded-2xl border border-brand-border bg-brand-card shadow-sm overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleSection(sec.key)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-brand-text hover:bg-brand-border/10 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-brand-bg border border-brand-border/40">
                    {getSectionIcon(sec.key)}
                  </div>
                  <span className="text-sm md:text-base">{sec.title}</span>
                </div>
                <div>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-brand-border/40 prose-custom text-sm text-brand-text/90">
                  {sec.content.includes("No example available.") ? (
                    <div className="p-4 rounded-xl border border-dashed border-brand-border bg-brand-bg/40 text-center text-brand-muted text-xs font-semibold">
                      No example available.
                    </div>
                  ) : (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ node, inline, className, children, ...props }) {
                          const match = /language-(\w+)/.exec(className || '');
                          const codeString = String(children).replace(/\n$/, '');
                          
                          if (codeString.trim() === 'null') {
                            return (
                              <div className="p-4 rounded-xl border border-dashed border-brand-border bg-brand-bg/40 text-center text-brand-muted text-xs font-semibold">
                                No example available.
                              </div>
                            );
                          }

                          return !inline ? (
                            <div className="relative my-4 rounded-xl border border-brand-border/60 overflow-hidden bg-[#0d1117]">
                              <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-brand-border/40 text-xs font-mono text-brand-muted">
                                <span>{match ? match[1].toUpperCase() : 'CODE'}</span>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(codeString);
                                    toast.success('Snippet copied to clipboard!');
                                  }}
                                  className="hover:text-brand-text flex items-center gap-1"
                                >
                                  <Copy size={12} />
                                  <span>Copy</span>
                                </button>
                              </div>
                              <pre className="p-4 text-sm font-mono text-emerald-300 overflow-x-auto m-0 bg-[#0d1117]">
                                <code className={className} {...props}>
                                  {children}
                                </code>
                              </pre>
                            </div>
                          ) : (
                            <code className="px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary font-mono text-xs font-semibold" {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {sec.content}
                    </ReactMarkdown>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReviewMarkdownViewer;
