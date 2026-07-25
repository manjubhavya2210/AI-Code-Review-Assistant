import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProfileStats, updateProfile } from '../services/profileService';
import { 
  User, Mail, Calendar, FileCheck2, Award, Sparkles, 
  ShieldCheck, Languages, Lock, Camera, Save, Loader2, Eye, EyeOff
} from 'lucide-react';
import StatCard from '../components/StatCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { formatShortDate } from '../utils/helpers';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Edit fields
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [avatar, setAvatar] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await getProfileStats();
      if (res.success) {
        setProfile(res.profile);
        setName(res.profile.name);
        setAvatar(res.profile.avatarUrl || '');
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        toast.error("Avatar image must be smaller than 1MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (password && password.trim() !== '') {
      if (password.length < 8) {
        toast.error("New password must be at least 8 characters long");
        return;
      }
      if (password !== confirmPassword) {
        toast.error("New passwords do not match");
        return;
      }
      if (!currentPassword) {
        toast.error("Current password is required to change password");
        return;
      }
    }

    try {
      setIsUpdating(true);
      const updatePayload = {
        name,
        avatarUrl: avatar
      };

      if (password && password.trim() !== '') {
        updatePayload.password = password;
        updatePayload.currentPassword = currentPassword;
      }

      const res = await updateProfile(updatePayload);
      if (res.success) {
        setUser(res.user);
        toast.success("Profile updated successfully!");
        setPassword('');
        setConfirmPassword('');
        setCurrentPassword('');
        fetchProfile();
      }
    } catch (error) {
      const msg = error.response?.data?.message || "Failed to update profile";
      toast.error(msg);
    } finally {
      setIsUpdating(false);
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight flex items-center gap-2">
          <User className="text-brand-primary" />
          <span>User Profile & Analytics</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-muted">
          Update account details, change passwords, and inspect code-audit analytics.
        </p>
      </div>

      {/* Main Profile Header Card */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-2xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        {/* Glow Graphic */}
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-primary/20 rounded-full blur-3xl pointer-events-none" />

        {/* Profile Picture / Avatar */}
        <div className="relative group shrink-0">
          {avatar ? (
            <img 
              src={avatar} 
              alt="Profile avatar" 
              className="w-24 h-24 rounded-3xl object-cover border-2 border-brand-primary shadow-glow" 
            />
          ) : (
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-brand-primary to-brand-secondary text-white font-black text-3xl flex items-center justify-center shadow-glow">
              {getInitials(user?.name)}
            </div>
          )}

          <label className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 rounded-3xl cursor-pointer transition-opacity">
            <Camera className="text-white" size={20} />
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload} 
              className="hidden" 
            />
          </label>
        </div>

        {/* Account Info */}
        <div className="space-y-3 text-center md:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <h2 className="text-2xl font-extrabold text-brand-text">{user?.name}</h2>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
              <ShieldCheck size={14} />
              <span>Verified Pro Engineer</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-xs text-brand-muted">
            <div className="flex items-center gap-2">
              <Mail size={15} className="text-brand-primary" />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={15} className="text-brand-secondary" />
              <span>Joined {formatShortDate(user?.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <>
            <SkeletonLoader height="h-32" className="rounded-2xl" />
            <SkeletonLoader height="h-32" className="rounded-2xl" />
            <SkeletonLoader height="h-32" className="rounded-2xl" />
            <SkeletonLoader height="h-32" className="rounded-2xl" />
          </>
        ) : (
          <>
            <StatCard
              title="Total Reviews"
              value={profile?.totalReviews ?? 0}
              icon={FileCheck2}
              color="text-brand-primary"
              bg="bg-brand-primary/10"
            />
            <StatCard
              title="Reviews This Week"
              value={profile?.reviewsThisWeek ?? 0}
              icon={Calendar}
              color="text-indigo-400"
              bg="bg-indigo-500/10"
            />
            <StatCard
              title="Average Score"
              value={`${profile?.averageScore ?? 0} / 10`}
              icon={Award}
              color="text-amber-400"
              bg="bg-amber-500/10"
            />
            <StatCard
              title="Favourite Language"
              value={profile?.favouriteLanguage || 'None'}
              icon={Languages}
              color="text-emerald-400"
              bg="bg-emerald-500/10"
            />
          </>
        )}
      </div>

      {/* Edit Profile Form */}
      <div className="p-8 rounded-3xl border border-brand-border bg-brand-card shadow-2xl space-y-6">
        <div>
          <h2 className="text-lg font-bold text-brand-text flex items-center gap-2">
            <Sparkles className="text-brand-primary" size={20} />
            <span>Update Account Profile</span>
          </h2>
          <p className="text-xs text-brand-muted">Modify name, change password, or profile avatar settings</p>
        </div>

        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-muted uppercase">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-sm text-brand-text focus:outline-none focus:border-brand-primary transition-all"
                  required
                />
              </div>
            </div>

            {/* Email field (readonly) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-muted uppercase">Email Address (Read-only)</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
                <input 
                  type="email" 
                  value={user?.email || ''} 
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-bg/50 border border-brand-border text-sm text-brand-muted cursor-not-allowed focus:outline-none"
                  readOnly 
                />
              </div>
            </div>
          </div>

          <hr className="border-brand-border" />

          {/* Change Password fields */}
          <div className="space-y-4">
            <div className="space-y-1.5 max-w-md">
              <label className="text-xs font-bold text-brand-muted uppercase">Current Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
                <input 
                  type={showCurrentPassword ? 'text' : 'password'} 
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-sm text-brand-text focus:outline-none focus:border-brand-primary transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text focus:outline-none transition-colors"
                >
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-muted uppercase">New Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
                  <input 
                    type={showNewPassword ? 'text' : 'password'} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-sm text-brand-text focus:outline-none focus:border-brand-primary transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text focus:outline-none transition-colors"
                  >
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-muted uppercase">Confirm Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'} 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-sm text-brand-text focus:outline-none focus:border-brand-primary transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text focus:outline-none transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isUpdating}
            className="px-6 py-3.5 rounded-xl bg-brand-primary text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-glow disabled:opacity-50"
          >
            {isUpdating ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            <span>Save Profile Settings</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
