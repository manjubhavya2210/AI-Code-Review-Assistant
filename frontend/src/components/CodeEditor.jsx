import React, { useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Copy,
  Clipboard,
  Trash2,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Sparkles,
  Code2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';

const CodeEditor = ({
  language,
  value,
  onChange,
  onFormat,
  height = '500px',
  readOnly = false,
}) => {
  const editorRef = useRef(null);
  const containerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const editorTheme = theme === 'dark' ? 'vs-dark' : 'light';

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleCopy = () => {
    if (!value) {
      toast.error('Nothing to copy!');
      return;
    }
    navigator.clipboard.writeText(value);
    toast.success('Code copied to clipboard!');
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onChange(text);
        toast.success('Pasted from clipboard!');
      }
    } catch (err) {
      toast.error('Failed to read clipboard.');
    }
  };

  const handleClear = () => {
    if (!value) return;
    onChange('');
    toast.success('Editor cleared.');
  };

  const handleFormatCode = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument')?.run();
      toast.success('Formatted code.');
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl border border-brand-border bg-brand-card overflow-hidden shadow-xl flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen' : ''
      }`}
    >
      {/* Editor Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md gap-2">
        <div className="flex items-center gap-2">
          <Code2 size={18} className="text-brand-primary" />
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Monaco Editor • {language}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={handleCopy}
            title="Copy Code"
            className="p-2 text-brand-muted hover:text-brand-text hover:bg-brand-border/40 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
          >
            <Copy size={15} />
            <span className="hidden md:inline">Copy</span>
          </button>

          {!readOnly && (
            <>
              <button
                type="button"
                onClick={handlePaste}
                title="Paste Code"
                className="p-2 text-brand-muted hover:text-brand-text hover:bg-brand-border/40 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
              >
                <Clipboard size={15} />
                <span className="hidden md:inline">Paste</span>
              </button>

              <button
                type="button"
                onClick={handleClear}
                title="Clear Editor"
                className="p-2 text-brand-muted hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
              >
                <Trash2 size={15} />
                <span className="hidden md:inline">Clear</span>
              </button>

              <button
                type="button"
                onClick={handleFormatCode}
                title="Format Code"
                className="p-2 text-brand-primary hover:bg-brand-primary/10 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium"
              >
                <Sparkles size={15} />
                <span className="hidden md:inline">Format</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            title="Toggle Editor Theme"
            className="p-2 text-brand-muted hover:text-brand-text hover:bg-brand-border/40 rounded-lg transition-colors"
          >
            {editorTheme === 'vs-dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            className="p-2 text-brand-muted hover:text-brand-text hover:bg-brand-border/40 rounded-lg transition-colors"
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </div>

      {/* Monaco Instance */}
      <div className="flex-1 min-h-[350px]">
        <Editor
          height={isFullscreen ? 'calc(100vh - 50px)' : height}
          language={language === 'c' || language === 'cpp' ? 'cpp' : language}
          value={value}
          onChange={onChange}
          theme={editorTheme}
          onMount={handleEditorDidMount}
          options={{
            readOnly,
            fontSize: 14,
            fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 12, bottom: 12 },
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            wordWrap: 'on',
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
