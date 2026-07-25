import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Sun, Moon, User, Mail, Shield, LogOut, CheckCircle2, 
  Trash2, Download, AlertTriangle, Eye, Settings, Palette, Save
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { updateSettings, clearReviewHistory, exportReviews, deleteAccount } from '../services/profileService';
import ConfirmDialog from '../components/ConfirmDialog';
import toast from 'react-hot-toast';

const ACCENT_COLORS = [
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Amber', value: '#f59e0b' },
];

const SettingsPage = () => {
  const { user, setUser, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  // Dialog states
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleToggleTheme = async (selectedTheme) => {
    try {
      setTheme(selectedTheme);
      const res = await updateSettings({ theme: selectedTheme });
      if (res.success) {
        setUser(res.user);
        toast.success(`Theme updated to ${selectedTheme}`);
      }
    } catch (error) {
      toast.error('Failed to save theme setting');
    }
  };

  const handleAccentChange = async (color) => {
    try {
      const res = await updateSettings({ accentColor: color });
      if (res.success) {
        setUser(res.user);
        toast.success('Accent color updated');
      }
    } catch (error) {
      toast.error('Failed to save accent color');
    }
  };

  const handleAutoSaveToggle = async () => {
    try {
      const nextVal = !user?.autoSave;
      const res = await updateSettings({ autoSave: nextVal });
      if (res.success) {
        setUser(res.user);
        toast.success(nextVal ? 'Auto save enabled' : 'Auto save disabled');
      }
    } catch (error) {
      toast.error('Failed to save preference');
    }
  };

  const handleClearHistory = async () => {
    try {
      setIsClearing(true);
      const res = await clearReviewHistory();
      if (res.success) {
        toast.success('All review history cleared');
        setShowClearConfirm(false);
      }
    } catch (error) {
      toast.error('Failed to clear review history');
    } finally {
      setIsClearing(false);
    }
  };

  const handleExportReviews = async () => {
    try {
      const res = await exportReviews();
      if (res.success) {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(res.reviews, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "exported-reviews.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        toast.success('Export downloaded successfully!');
      }
    } catch (error) {
      toast.error('Failed to export reviews');
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setIsDeletingAccount(true);
      const res = await deleteAccount();
      if (res.success) {
        toast.success('Your account has been deleted');
        logout();
        navigate('/register');
      }
    } catch (error) {
      toast.error('Failed to delete account');
    } finally {
      setIsDeletingAccount(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight flex items-center gap-2">
          <Settings className="text-brand-primary" />
          <span>Application Settings</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-muted">
          Manage your account preferences, visual themes, and export or delete options.
        </p>
      </div>

      {/* Theme Settings Card */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-primary/10 text-brand-primary">
            {theme === 'dark' ? <Moon size={22} /> : <Sun size={22} />}
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-text">Appearance & Theme</h2>
            <p className="text-xs text-brand-muted">Switch between dark and light UI themes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Dark Option */}
          <button
            onClick={() => handleToggleTheme('dark')}
            className={`p-5 rounded-2xl border text-left flex items-center justify-between transition-all ${
              theme === 'dark'
                ? 'border-brand-primary bg-brand-primary/10 ring-1 ring-brand-primary'
                : 'border-brand-border bg-brand-bg/50 hover:border-brand-border/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon size={20} className="text-brand-primary" />
              <div>
                <p className="text-sm font-bold text-brand-text">Dark Mode</p>
                <p className="text-xs text-brand-muted">Deep slate & high contrast</p>
              </div>
            </div>
            {theme === 'dark' && <CheckCircle2 size={20} className="text-brand-primary" />}
          </button>

          {/* Light Option */}
          <button
            onClick={() => handleToggleTheme('light')}
            className={`p-5 rounded-2xl border text-left flex items-center justify-between transition-all ${
              theme === 'light'
                ? 'border-brand-primary bg-brand-primary/10 ring-1 ring-brand-primary'
                : 'border-brand-border bg-brand-bg/50 hover:border-brand-border/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sun size={20} className="text-amber-400" />
              <div>
                <p className="text-sm font-bold text-brand-text">Light Mode</p>
                <p className="text-xs text-brand-muted">Clean bright interface</p>
              </div>
            </div>
            {theme === 'light' && <CheckCircle2 size={20} className="text-brand-primary" />}
          </button>
        </div>
      </div>

      {/* Accent Color Selection */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Palette size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-text">Accent Color</h2>
            <p className="text-xs text-brand-muted">Customize the main highlights of the application</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {ACCENT_COLORS.map((col) => {
            const isSelected = user?.accentColor === col.value;
            return (
              <button
                key={col.value}
                onClick={() => handleAccentChange(col.value)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 ${
                  isSelected
                    ? 'border-brand-primary bg-brand-primary/10 text-brand-text ring-1 ring-brand-primary'
                    : 'border-brand-border bg-brand-bg/50 text-brand-muted hover:text-brand-text hover:border-brand-border/80'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full inline-block" style={{ backgroundColor: col.value }} />
                <span>{col.name}</span>
                {isSelected && <CheckCircle2 size={14} className="text-brand-primary shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Auto Save Toggle */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Save size={22} />
          </div>
          <div>
            <h2 className="text-base font-bold text-brand-text">Enable Auto Save</h2>
            <p className="text-xs text-brand-muted">Automatically save review outcomes to your History archive</p>
          </div>
        </div>

        <button
          onClick={handleAutoSaveToggle}
          className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
            user?.autoSave ? 'bg-brand-primary' : 'bg-brand-border'
          }`}
        >
          <div
            className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
              user?.autoSave ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Account Info Card */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400">
            <User size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-text">Account Information</h2>
            <p className="text-xs text-brand-muted">Your personal profile credentials</p>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="p-4 rounded-2xl bg-brand-bg/60 border border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User size={18} className="text-brand-muted" />
              <div>
                <p className="text-xs text-brand-muted uppercase font-semibold">Full Name</p>
                <p className="text-sm font-bold text-brand-text">{user?.name}</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-bg/60 border border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-brand-muted" />
              <div>
                <p className="text-xs text-brand-muted uppercase font-semibold">Email Address</p>
                <p className="text-sm font-bold text-brand-text">{user?.email}</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-brand-bg/60 border border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield size={18} className="text-emerald-400" />
              <div>
                <p className="text-xs text-brand-muted uppercase font-semibold">Authentication</p>
                <p className="text-sm font-bold text-brand-text">JWT Encrypted Bearer Token</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Account Tools Section */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-6">
        <div>
          <h2 className="text-lg font-bold text-brand-text">Account Tools</h2>
          <p className="text-xs text-brand-muted">Backup, clear history or manage active session</p>
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleExportReviews}
            className="px-5 py-3 rounded-xl border border-brand-border bg-brand-bg text-brand-text hover:bg-brand-border/40 transition-colors text-xs font-bold flex items-center gap-2"
          >
            <Download size={16} />
            <span>Export All Reviews (JSON)</span>
          </button>

          <button
            onClick={() => setShowClearConfirm(true)}
            className="px-5 py-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 transition-colors text-xs font-bold flex items-center gap-2"
          >
            <Trash2 size={16} />
            <span>Clear Review History</span>
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="p-8 rounded-3xl border border-red-500/30 bg-red-500/5 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400">
            <AlertTriangle size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-red-400">Danger Zone</h2>
            <p className="text-xs text-brand-muted">Permanently delete your profile and all review metadata</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs text-brand-muted max-w-md">
            Once you delete your account, there is no going back. All generated reviews and source code will be wiped out from the server immediately.
          </p>

          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold transition-colors flex items-center gap-2 self-start sm:self-auto"
          >
            <Trash2 size={16} />
            <span>Delete Account</span>
          </button>
        </div>
      </div>

      {/* Sign Out Card */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-xl flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-brand-text">Sign Out</h2>
          <p className="text-xs text-brand-muted">Terminate active JWT session on this device</p>
        </div>

        <button
          onClick={handleLogout}
          className="px-6 py-3 rounded-xl bg-brand-bg border border-brand-border hover:bg-brand-border/40 text-brand-text text-xs font-extrabold transition-colors flex items-center gap-2"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>

      {/* Confirm Dialogs */}
      <ConfirmDialog
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={handleClearHistory}
        title="Clear Review History"
        message="Are you sure you want to delete all saved code reviews? This cannot be undone."
        isLoading={isClearing}
      />

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Account Permanently"
        message="Are you sure you want to delete your account? This will wipe your profile and review archives permanently."
        isLoading={isDeletingAccount}
      />
    </div>
  );
};

export default SettingsPage;
