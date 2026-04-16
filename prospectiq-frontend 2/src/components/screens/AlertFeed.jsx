import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { alertsFeed } from '../../data/mockData';
import BadgePill from '../common/BadgePill';

const AlertFeed = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const typeCounts = {
    all: alertsFeed.length,
    compliance: alertsFeed.filter(a => a.type === 'compliance').length,
    funding: alertsFeed.filter(a => a.type === 'funding').length,
    hiring: alertsFeed.filter(a => a.type === 'hiring').length,
    news: alertsFeed.filter(a => a.type === 'news').length,
    product: alertsFeed.filter(a => a.type === 'product').length,
  };

  const filteredAlerts = activeFilter === 'all'
    ? alertsFeed
    : alertsFeed.filter(a => a.type === activeFilter);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const typeColors = {
    compliance: 'danger',
    funding: 'success',
    hiring: 'primary',
    news: 'purple',
    product: 'warning'
  };

  const urgencyColors = {
    critical: 'bg-danger',
    high: 'bg-warning',
    medium: 'bg-blue-500',
    low: 'bg-gray-400'
  };

  return (
    <div className="p-6 space-y-6">
      {/* Filter Tabs */}
      <div className="bg-white border border-gray-200 rounded-lg p-2 flex gap-2">
        {[
          { id: 'all', label: 'All' },
          { id: 'compliance', label: 'Compliance' },
          { id: 'funding', label: 'Funding' },
          { id: 'hiring', label: 'Hiring' },
          { id: 'news', label: 'News' },
          { id: 'product', label: 'Product' }
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveFilter(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeFilter === id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-gray-100'
            }`}
          >
            <span>{label}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeFilter === id
                ? 'bg-white/20 text-white'
                : 'bg-gray-200 text-text-tertiary'
            }`}>
              {typeCounts[id]}
            </span>
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">
            {filteredAlerts.length} {activeFilter === 'all' ? 'Total' : activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Alerts
          </h2>
          <button className="text-sm text-primary hover:underline">Mark all as read</button>
        </div>

        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-white border border-gray-200 rounded-lg p-5 hover:border-primary hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Urgency Indicator */}
              <div className={`w-1 h-full ${urgencyColors[alert.urgency]} rounded-full flex-shrink-0`} />

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {alert.isNew && (
                        <span className="px-2 py-0.5 bg-danger text-white text-xs rounded font-medium">
                          NEW
                        </span>
                      )}
                      <BadgePill variant={typeColors[alert.type]}>
                        {alert.type.toUpperCase()}
                      </BadgePill>
                      <span className="text-xs text-text-tertiary">{formatDate(alert.date)}</span>
                    </div>
                    <h3 className="font-semibold text-text-primary text-lg mb-1">{alert.companyName}</h3>
                  </div>
                  <div className="flex-shrink-0 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      alert.urgency === 'critical' ? 'bg-red-100 text-danger' :
                      alert.urgency === 'high' ? 'bg-amber-100 text-warning' :
                      alert.urgency === 'medium' ? 'bg-blue-100 text-primary' :
                      'bg-gray-100 text-text-tertiary'
                    }`}>
                      {alert.urgency.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Alert Content */}
                <div className="mb-3">
                  <h4 className="font-semibold text-text-primary mb-2">{alert.title}</h4>
                  <p className="text-sm text-text-secondary leading-relaxed">{alert.body}</p>
                </div>

                {/* KYC Impact */}
                {alert.kycImpact && (
                  <div className="p-3 bg-primary-light rounded-lg border border-primary/20 mb-4">
                    <div className="text-xs font-semibold text-primary mb-1">💡 KYC IMPACT</div>
                    <p className="text-sm text-text-primary italic">{alert.kycImpact}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigate(`/company/${alert.companyId}`)}
                    className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
                  >
                    View Company Profile →
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Snooze
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Add to Agenda
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertFeed;
