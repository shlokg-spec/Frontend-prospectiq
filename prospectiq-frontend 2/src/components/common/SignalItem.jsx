const SignalItem = ({ signal }) => {
  const typeColors = {
    funding: 'bg-green-100 text-success',
    hiring: 'bg-blue-100 text-primary',
    compliance: 'bg-red-100 text-danger',
    news: 'bg-purple-100 text-purple-700',
    product: 'bg-amber-100 text-warning'
  };

  const typeIcons = {
    funding: '💰',
    hiring: '👥',
    compliance: '⚖️',
    news: '📰',
    product: '📱'
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors">
      <div className="flex items-start gap-3">
        <div className="text-2xl">{typeIcons[signal.type]}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${typeColors[signal.type]}`}>
              {signal.type.toUpperCase()}
            </span>
            <span className="text-xs text-text-tertiary">{formatDate(signal.date)}</span>
          </div>
          <h4 className="font-semibold text-text-primary mb-2">{signal.title}</h4>
          <p className="text-sm text-text-secondary leading-relaxed">{signal.body}</p>
          {signal.kycImpact && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-sm text-primary italic">
                <span className="font-medium">KYC Impact:</span> {signal.kycImpact}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignalItem;
