export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const formatShortDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const getScoreBadgeColor = (score) => {
  if (score >= 8.5) {
    return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
  } else if (score >= 6.5) {
    return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
  } else {
    return 'bg-red-500/10 text-red-400 border-red-500/30';
  }
};

export const truncateText = (text, maxLength = 80) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
