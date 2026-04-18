const PRIORITY_ORDER = { high: 1, medium: 2, low: 3 };

const PRIORITY_META = {
  high: { label: 'Cao', className: 'bg-rose-100 text-rose-700 border border-rose-200' },
  medium: { label: 'Trung binh', className: 'bg-amber-100 text-amber-700 border border-amber-200' },
  low: { label: 'Thap', className: 'bg-emerald-100 text-emerald-700 border border-emerald-200' }
};

const STATUS_META = {
  pending: { label: 'Cho xu ly', className: 'bg-slate-100 text-slate-700 border border-slate-200' },
  in_progress: { label: 'Dang lam', className: 'bg-sky-100 text-sky-700 border border-sky-200' },
  completed: { label: 'Hoan thanh', className: 'bg-violet-100 text-violet-700 border border-violet-200' }
};

function parseValidDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function sortDeadlines(deadlines) {
  return [...deadlines].sort((a, b) => {
    const dateA = parseValidDate(a.due_date);
    const dateB = parseValidDate(b.due_date);

    if (!dateA && !dateB) return 0;
    if (!dateA) return 1;
    if (!dateB) return -1;

    const dateCompare = dateA - dateB;
    if (dateCompare !== 0) return dateCompare;

    return (PRIORITY_ORDER[a.priority] || 99) - (PRIORITY_ORDER[b.priority] || 99);
  });
}

function toDateValue(dateString) {
  const date = parseValidDate(dateString);
  return date ? date.toISOString().split('T')[0] : '';
}

function formatDate(dateString) {
  const date = parseValidDate(dateString);
  if (!date) return 'Khong hop le';

  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(date);
}

function daysLeft(dateString) {
  const due = parseValidDate(dateString);
  if (!due) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  return Math.round((due - today) / 86400000);
}

function getDeadlineProgressMeta(dateString, status) {
  if (status === 'completed') {
    return { label: 'Da hoan thanh', className: 'text-violet-700' };
  }

  const diff = daysLeft(dateString);

  if (diff === null) {
    return { label: 'Han chot khong hop le', className: 'text-slate-500' };
  }

  if (diff < 0) {
    return { label: `Qua han ${Math.abs(diff)} ngay`, className: 'text-rose-600' };
  }
  if (diff === 0) {
    return { label: 'Den han hom nay', className: 'text-amber-600' };
  }
  if (diff <= 3) {
    return { label: `Con ${diff} ngay`, className: 'text-amber-600' };
  }
  return { label: `Con ${diff} ngay`, className: 'text-emerald-600' };
}

function enrichDeadline(deadline) {
  return {
    ...deadline,
    dueDateLabel: formatDate(deadline.due_date),
    dueDateValue: toDateValue(deadline.due_date),
    priorityMeta: PRIORITY_META[deadline.priority] || PRIORITY_META.low,
    statusMeta: STATUS_META[deadline.status] || STATUS_META.pending,
    progressMeta: getDeadlineProgressMeta(deadline.due_date, deadline.status)
  };
}

function buildSummary(deadlines) {
  const overdue = deadlines.filter(item => {
    const diff = daysLeft(item.due_date);
    return item.status !== 'completed' && diff !== null && diff < 0;
  }).length;

  const highPriority = deadlines.filter(item => item.priority === 'high').length;

  return {
    total: deadlines.length,
    pending: deadlines.filter(item => item.status === 'pending').length,
    in_progress: deadlines.filter(item => item.status === 'in_progress').length,
    completed: deadlines.filter(item => item.status === 'completed').length,
    overdue,
    highPriority
  };
}

module.exports = {
  PRIORITY_META,
  STATUS_META,
  sortDeadlines,
  enrichDeadline,
  buildSummary,
  formatDate,
  toDateValue,
  daysLeft
};