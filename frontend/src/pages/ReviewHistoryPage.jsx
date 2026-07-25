import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Filter,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Code,
  Calendar,
  Award,
  Copy,
  Plus,
  RefreshCw,
  Clock
} from 'lucide-react';
import { getReviewHistory, deleteReview, getReviewById } from '../services/reviewService';
import { SUPPORTED_LANGUAGES } from '../utils/constants';
import { formatDate, getScoreBadgeColor } from '../utils/helpers';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import ReviewMarkdownViewer from '../components/ReviewMarkdownViewer';
import SkeletonLoader from '../components/SkeletonLoader';
import toast from 'react-hot-toast';

// Helper to extract a clean summary from the Executive Summary
const extractSummary = (markdown) => {
  if (!markdown) return 'No review summary available.';
  
  const execMatch = markdown.match(/(?:#\s*1\.\s*Executive Summary)([\s\S]*?)(?=#\s*2\.\s*Overall Score|#\s*2\.|#\s*3\.|#\s*Bug|$)/i);
  if (execMatch && execMatch[1]) {
    const text = execMatch[1].replace(/[*#`_\-]/g, '').trim();
    if (text.length > 130) {
      return text.substring(0, 130) + '...';
    }
    return text || 'No summary details found.';
  }
  return 'Review generated. Click View to inspect full details.';
};

const ReviewHistoryPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [allReviews, setAllReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [language, setLanguage] = useState('all');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  // Sync search state with query parameter changes
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Modals state
  const [selectedReview, setSelectedReview] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await getReviewHistory({ page: 1, limit: 100, sort: 'newest' });
      if (res.success && Array.isArray(res.reviews)) {
        setAllReviews(res.reviews);
      } else {
        setAllReviews([]);
      }
    } catch (error) {
      console.error('Failed to load review history:', error);
      toast.error('Failed to load review history');
      setAllReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Auto-open detail modal if `id` parameter is present in URL
  useEffect(() => {
    const reviewId = searchParams.get('id');
    if (reviewId) {
      const match = allReviews.find((r) => r._id === reviewId || r.id === reviewId);
      if (match) {
        setSelectedReview(match);
      } else if (!loading) {
        // Fallback fetch if not present in cached array
        getReviewById(reviewId)
          .then((res) => {
            if (res.success && res.review) {
              setSelectedReview(res.review);
            }
          })
          .catch((err) => console.error('Failed to fetch target review by ID:', err));
      }
    }
  }, [searchParams, allReviews, loading]);

  // Filter logic
  useEffect(() => {
    let result = Array.isArray(allReviews) ? [...allReviews] : [];

    // Search query match (in code or review content)
    if (search && search.trim() !== '') {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          (r.sourceCode || '').toLowerCase().includes(q) ||
          (r.aiReview || '').toLowerCase().includes(q) ||
          (r.language || '').toLowerCase().includes(q)
      );
    }

    // Filter by Language
    if (language !== 'all') {
      result = result.filter((r) => (r.language || '').toLowerCase() === language.toLowerCase());
    }

    // Filter by Score
    if (scoreFilter !== 'all') {
      if (scoreFilter === 'high') {
        result = result.filter((r) => r.score >= 8);
      } else if (scoreFilter === 'medium') {
        result = result.filter((r) => r.score >= 5 && r.score < 8);
      } else if (scoreFilter === 'low') {
        result = result.filter((r) => r.score < 5);
      }
    }

    // Filter by Date
    if (dateFilter !== 'all') {
      const now = new Date();
      result = result.filter((r) => {
        const reviewDate = new Date(r.createdAt);
        const diffTime = Math.abs(now - reviewDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (dateFilter === 'today') {
          return diffDays <= 1 && now.getDate() === reviewDate.getDate();
        } else if (dateFilter === 'week') {
          return diffDays <= 7;
        } else if (dateFilter === 'month') {
          return diffDays <= 30;
        }
        return true;
      });
    }

    setFilteredReviews(result);
    setCurrentPage(1);
  }, [allReviews, search, language, scoreFilter, dateFilter]);

  const handleDeleteConfirm = async () => {
    if (!deleteTargetId) return;
    try {
      setIsDeleting(true);
      const res = await deleteReview(deleteTargetId);
      if (res.success) {
        toast.success('Review deleted successfully');
        setDeleteTargetId(null);
        fetchHistory();
      }
    } catch (error) {
      toast.error('Failed to delete review');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDuplicate = (rev) => {
    // Navigate to editor page with prefilled code and language
    navigate('/new-review', {
      state: {
        sourceCode: rev.sourceCode,
        language: rev.language,
      },
    });
    toast.success('Code loaded into editor!');
  };

  const handleCopyMarkdown = (rev) => {
    navigator.clipboard.writeText(rev.aiReview);
    toast.success('Copied full markdown review!');
  };

  // Pagination bounds
  const totalPages = Math.ceil(filteredReviews.length / itemsPerPage) || 1;
  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text tracking-tight">
            Review History & Archive
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted">
            Search, filter, view, copy, duplicate or delete your past code reviews.
          </p>
        </div>
        
        <Link
          to="/new-review"
          className="px-4 py-2.5 rounded-xl bg-brand-primary text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-2 self-start md:self-auto"
        >
          <Plus size={16} />
          <span>New Review</span>
        </Link>
      </div>

      {/* Toolbar Filter & Search Controls */}
      <div className="p-6 rounded-3xl border border-brand-border bg-brand-card shadow-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            type="text"
            placeholder="Search code or text..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSearchParams(e.target.value ? { search: e.target.value } : {});
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary transition-all"
          />
        </div>

        {/* Filter Language */}
        <div className="relative">
          <Filter size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-xs font-bold text-brand-text focus:outline-none focus:border-brand-primary transition-all cursor-pointer capitalize"
          >
            <option value="all">All Languages</option>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {/* Filter Score */}
        <div className="relative">
          <Award size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
          <select
            value={scoreFilter}
            onChange={(e) => setScoreFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-xs font-bold text-brand-text focus:outline-none focus:border-brand-primary transition-all cursor-pointer"
          >
            <option value="all">All Scores</option>
            <option value="high">High (&gt;= 8.0)</option>
            <option value="medium">Medium (5.0 - 7.9)</option>
            <option value="low">Low (&lt; 5.0)</option>
          </select>
        </div>

        {/* Filter Date */}
        <div className="relative">
          <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" />
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-bg border border-brand-border text-xs font-bold text-brand-text focus:outline-none focus:border-brand-primary transition-all cursor-pointer"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>

        {/* Reset Filter Button */}
        <button
          onClick={() => {
            setSearch('');
            setLanguage('all');
            setScoreFilter('all');
            setDateFilter('all');
          }}
          className="w-full py-2.5 px-4 rounded-xl border border-brand-border bg-brand-bg text-brand-muted hover:text-brand-text hover:bg-brand-border/30 transition-colors text-xs font-bold flex items-center justify-center gap-2"
        >
          <RefreshCw size={14} />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* History Grid Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkeletonLoader height="h-56" className="rounded-3xl" />
          <SkeletonLoader height="h-56" className="rounded-3xl" />
          <SkeletonLoader height="h-56" className="rounded-3xl" />
          <SkeletonLoader height="h-56" className="rounded-3xl" />
        </div>
      ) : paginatedReviews.length === 0 ? (
        <div className="p-16 text-center border border-dashed border-brand-border rounded-3xl bg-brand-card/40 space-y-3">
          <Code size={44} className="mx-auto text-brand-muted opacity-40" />
          <h3 className="text-lg font-bold text-brand-text">
            {allReviews.length === 0 ? "No Reviews Found" : "No matching reviews found."}
          </h3>
          <p className="text-xs text-brand-muted max-w-sm mx-auto">
            {allReviews.length === 0
              ? "Start by requesting your first AI code audit to begin archiving reviews."
              : "Try adjusting your search criteria or resetting filters to find matching audits."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedReviews.map((rev) => {
            const summaryText = extractSummary(rev.aiReview);
            const reviewTitle = `Review #${rev._id.substring(0, 5).toUpperCase()}`;

            return (
              <div
                key={rev._id}
                className="p-6 rounded-3xl border border-brand-border bg-brand-card shadow-xl flex flex-col justify-between hover:border-brand-primary/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="space-y-3">
                  {/* Card Header Title & Language */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-brand-text tracking-tight">
                        {reviewTitle}
                      </h3>
                      <p className="text-[10px] text-brand-muted font-semibold flex items-center gap-1">
                        <Clock size={11} />
                        {formatDate(rev.createdAt)}
                      </p>
                    </div>

                    <span className="px-2 py-0.5 rounded-lg bg-brand-bg border border-brand-border text-[10px] font-mono font-bold text-brand-primary uppercase">
                      {rev.language}
                    </span>
                  </div>

                  {/* Summary paragraph */}
                  <div className="p-3 rounded-xl bg-brand-bg/50 border border-brand-border/30 text-xs text-brand-muted leading-relaxed min-h-[70px]">
                    {summaryText}
                  </div>

                  {/* Score badge & preview */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-extrabold flex items-center gap-1 ${getScoreBadgeColor(
                        rev.score
                      )}`}
                    >
                      <Award size={12} className="fill-current" />
                      <span>{rev.score} / 10</span>
                    </span>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="mt-4 pt-4 border-t border-brand-border flex items-center justify-between">
                  <button
                    onClick={() => setSelectedReview(rev)}
                    className="px-2.5 py-1.5 rounded-lg bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 transition-colors text-xs font-bold flex items-center gap-1"
                  >
                    <Eye size={13} />
                    <span>View</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleCopyMarkdown(rev)}
                      className="p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-brand-border/40 transition-colors"
                      title="Copy Markdown"
                    >
                      <Copy size={14} />
                    </button>
                    
                    <button
                      onClick={() => handleDuplicate(rev)}
                      className="p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-brand-border/40 transition-colors"
                      title="Duplicate Review"
                    >
                      <RefreshCw size={14} />
                    </button>

                    <button
                      onClick={() => setDeleteTargetId(rev._id)}
                      className="p-2 rounded-lg text-brand-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Delete Review"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-xl border border-brand-border bg-brand-card text-brand-text disabled:opacity-40 hover:bg-brand-border/40 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-xs font-bold text-brand-muted">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-xl border border-brand-border bg-brand-card text-brand-text disabled:opacity-40 hover:bg-brand-border/40 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* Review Detail Modal */}
      <Modal
        isOpen={!!selectedReview}
        onClose={() => setSelectedReview(null)}
        title={`Review Details - ${selectedReview?.language.toUpperCase()}`}
      >
        {selectedReview && (
          <ReviewMarkdownViewer
            markdown={selectedReview.aiReview}
            score={selectedReview.score}
          />
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Review History"
        message="Are you sure you want to delete this code review from your history?"
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ReviewHistoryPage;
