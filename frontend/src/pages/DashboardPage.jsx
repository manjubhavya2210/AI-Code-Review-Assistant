import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code,
  FileCheck2,
  Calendar,
  Award,
  ArrowRight,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Terminal,
  Activity,
  History,
  Languages,
  Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getProfileStats } from '../services/profileService';
import { getReviewHistory } from '../services/reviewService';
import StatCard from '../components/StatCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { formatDate, getScoreBadgeColor } from '../utils/helpers';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  Cell
} from 'recharts';

const CHART_COLORS = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#f43f5e', '#14b8a6'];

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [reviewsList, setReviewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Chart data states
  const [languageData, setLanguageData] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [weeklyActivityData, setWeeklyActivityData] = useState([]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, historyRes] = await Promise.all([
        getProfileStats(),
        getReviewHistory({ page: 1, limit: 100, sort: 'newest' }),
      ]);

      if (profileRes.success) {
        setStats(profileRes.profile);
      }
      
      if (historyRes.success && Array.isArray(historyRes.reviews)) {
        const reviews = historyRes.reviews;
        setReviewsList(reviews);

        const reviewsChronological = [...reviews].reverse();

        // Process Programming Language Usage
        const langCounts = {};
        reviews.forEach(r => {
          const rawLang = r.language ? String(r.language) : 'javascript';
          const lang = rawLang.charAt(0).toUpperCase() + rawLang.slice(1);
          langCounts[lang] = (langCounts[lang] || 0) + 1;
        });
        const processedLang = Object.keys(langCounts).map(name => ({
          name,
          value: langCounts[name]
        }));
        setLanguageData(processedLang);

        // Process Average Score Trend (chronological)
        const processedTrend = reviewsChronological.map((r, idx) => ({
          index: idx + 1,
          score: r.score,
          language: r.language || 'javascript'
        }));
        setTrendData(processedTrend);

        // Process Reviews per Day/Date (chronological)
        const dateCounts = {};
        reviewsChronological.forEach(r => {
          const dateStr = new Date(r.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
          dateCounts[dateStr] = (dateCounts[dateStr] || 0) + 1;
        });
        const processedActivity = Object.keys(dateCounts).map(date => ({
          date,
          reviews: dateCounts[date]
        })).slice(-10);
        setWeeklyActivityData(processedActivity);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-brand-card via-brand-bg to-brand-card border border-brand-border shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-xl z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Developer Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight">
            Welcome back, {user?.name || 'Developer'}! 👋
          </h1>
          <p className="text-sm text-brand-muted">
            Run instant automated code reviews with principal-level security, performance, and Big-O architectural insight.
          </p>
        </div>

        <Link
          to="/new-review"
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-sm hover:opacity-90 shadow-glow transition-all flex items-center gap-2 shrink-0 z-10"
        >
          <Code size={18} />
          <span>New Code Review</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Metrics Grid */}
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
              value={stats?.totalReviews ?? 0}
              icon={FileCheck2}
              color="text-brand-primary"
              bg="bg-brand-primary/10"
            />
            <StatCard
              title="Average Review Score"
              value={`${stats?.averageScore ?? 0} / 10`}
              icon={Award}
              color="text-indigo-400"
              bg="bg-indigo-500/10"
            />
            <StatCard
              title="Highest Review Score"
              value={`${stats?.highestScore ?? 0} / 10`}
              icon={TrendingUp}
              color="text-emerald-400"
              bg="bg-emerald-500/10"
            />
            <StatCard
              title="Lowest Review Score"
              value={`${stats?.lowestScore ?? 0} / 10`}
              icon={TrendingDown}
              color="text-rose-400"
              bg="bg-rose-500/10"
            />
          </>
        )}
      </div>

      {/* Secondary Metrics Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {loading ? (
          <>
            <SkeletonLoader height="h-24" className="rounded-2xl" />
            <SkeletonLoader height="h-24" className="rounded-2xl" />
            <SkeletonLoader height="h-24" className="rounded-2xl" />
          </>
        ) : (
          <>
            <div className="p-5 rounded-2xl border border-brand-border bg-brand-card shadow-md flex items-center gap-4">
              <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-muted uppercase">Reviews This Week</p>
                <h4 className="text-lg font-bold text-brand-text">{stats?.reviewsThisWeek ?? 0}</h4>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-brand-border bg-brand-card shadow-md flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                <Languages size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-muted uppercase">Favourite Language</p>
                <h4 className="text-lg font-bold text-brand-text capitalize">{stats?.favouriteLanguage || 'None'}</h4>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-brand-border bg-brand-card shadow-md flex items-center gap-4">
              <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400">
                <Terminal size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-muted uppercase">Recent Languages</p>
                <h4 className="text-sm font-bold text-brand-text truncate">
                  {stats?.recentlyReviewedLanguages && stats.recentlyReviewedLanguages.length > 0
                    ? stats.recentlyReviewedLanguages.join(', ')
                    : 'None'}
                </h4>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Analytics Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Reviews Over Time */}
        <div className="lg:col-span-2 p-6 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-4">
          <div>
            <h3 className="text-base font-bold text-brand-text flex items-center gap-2">
              <Activity size={18} className="text-brand-primary" />
              <span>Reviews Activity Trend</span>
            </h3>
            <p className="text-xs text-brand-muted">Number of reviews run per day</p>
          </div>
          <div className="h-72 w-full">
            {loading ? (
              <SkeletonLoader height="h-full" className="rounded-xl" />
            ) : weeklyActivityData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-brand-muted">
                No activity data available.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivityData}>
                  <defs>
                    <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', borderRadius: '12px' }}
                    labelStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="reviews" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorReviews)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Chart 2: Language usage */}
        <div className="p-6 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-4">
          <div>
            <h3 className="text-base font-bold text-brand-text flex items-center gap-2">
              <Languages size={18} className="text-indigo-400" />
              <span>Language Distribution</span>
            </h3>
            <p className="text-xs text-brand-muted">Review count by programming language</p>
          </div>
          <div className="h-72 w-full">
            {loading ? (
              <SkeletonLoader height="h-full" className="rounded-xl" />
            ) : languageData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-brand-muted">
                No language data available.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={languageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', borderRadius: '12px' }}
                    labelStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]}>
                    {languageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Chart 3: Score Trend */}
      <div className="p-6 rounded-3xl border border-brand-border bg-brand-card shadow-xl space-y-4">
        <div>
          <h3 className="text-base font-bold text-brand-text flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-400" />
            <span>Score Quality Timeline</span>
          </h3>
          <p className="text-xs text-brand-muted">Sequential progression of audit scores</p>
        </div>
        <div className="h-64 w-full">
          {loading ? (
            <SkeletonLoader height="h-full" className="rounded-xl" />
          ) : trendData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-brand-muted">
              No score data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="index" stroke="#94a3b8" fontSize={10} tickLine={false} label={{ value: 'Review Sequence', position: 'insideBottomRight', offset: -5 }} />
                <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', borderRadius: '12px' }}
                  labelStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2.5} activeDot={{ r: 6 }} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent Reviews Table Section */}
      <div className="rounded-3xl border border-brand-border bg-brand-card p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-brand-text flex items-center gap-2">
              <Sparkles className="text-brand-primary" size={20} />
              <span>Recent Code Reviews</span>
            </h3>
            <p className="text-xs text-brand-muted">Your latest code auditing reports</p>
          </div>
          <Link
            to="/history"
            className="px-4 py-2 rounded-xl border border-brand-border text-xs font-bold text-brand-muted hover:text-brand-text hover:bg-brand-border/30 transition-all"
          >
            View History
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border text-xs font-bold text-brand-muted uppercase">
                <th className="py-3 px-4">Language</th>
                <th className="py-3 px-4">Snippet Preview</th>
                <th className="py-3 px-4">Score</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/40 text-sm">
              {reviewsList.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-xs text-brand-muted">
                    No recent reviews found.
                  </td>
                </tr>
              ) : (
                reviewsList.slice(0, 5).map((rev) => (
                  <tr key={rev.id || rev._id} className="hover:bg-brand-border/20 transition-colors">
                    <td className="py-4 px-4 font-bold text-brand-text capitalize">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-bg border border-brand-border text-xs font-mono">
                        {rev.language}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-brand-muted max-w-xs truncate">
                      {(rev.sourceCode || '').substring(0, 60)}...
                    </td>
                    <td className="py-4 px-4 font-bold text-brand-text">
                      <span className={`px-2 py-0.5 rounded text-xs font-extrabold ${getScoreBadgeColor(rev.score)}`}>
                        {rev.score}/10
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-brand-muted">
                      {formatDate(rev.createdAt)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        to={`/history?id=${rev._id || rev.id}`}
                        className="px-3 py-1.5 rounded-lg bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 transition-all text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Eye size={12} />
                        <span>Details</span>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
