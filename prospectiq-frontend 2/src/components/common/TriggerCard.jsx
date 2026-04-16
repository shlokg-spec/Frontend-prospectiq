const TriggerCard = ({ company, expanded, onExpand }) => {
  const { scores, gaps, signals, openingLine } = company;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
      {/* Header */}
      <div>
        <h3 className="font-semibold text-text-primary">{company.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="px-2 py-0.5 bg-blue-100 text-primary text-xs rounded">{company.sector}</span>
          <span className="text-xs text-text-tertiary">{company.location}</span>
        </div>
      </div>

      {/* 2x2 Score Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-primary-light p-3 rounded-lg">
          <div className="text-2xl font-bold text-primary">{scores.icpScore}</div>
          <div className="text-xs text-text-secondary mt-1">ICP Score</div>
        </div>
        <div className="bg-primary-light p-3 rounded-lg">
          <div className="text-2xl font-bold text-danger">
            {scores.gapCount.critical + scores.gapCount.urgent}
          </div>
          <div className="text-xs text-text-secondary mt-1">KYC Gaps</div>
        </div>
        <div className="bg-amber-50 p-3 rounded-lg">
          <div className="text-sm font-semibold text-warning capitalize">{scores.complianceRisk}</div>
          <div className="text-xs text-text-secondary mt-1">Compliance Risk</div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <div className="text-sm font-semibold text-success">{signals.length}</div>
          <div className="text-xs text-text-secondary mt-1">Active Signals</div>
        </div>
      </div>

      {/* Top Gap */}
      <div className="border-l-4 border-danger bg-red-50 p-3 rounded">
        <div className="text-xs font-semibold text-danger uppercase mb-1">Top Gap</div>
        <div className="text-sm text-text-primary font-medium">{gaps[0].title}</div>
      </div>

      {/* Expanded Gap List */}
      {expanded && (
        <div className="space-y-2 mt-4 pt-4 border-t border-gray-200">
          <div className="text-xs font-semibold text-text-secondary uppercase">All Gaps</div>
          {gaps.map((gap) => (
            <div key={gap.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
              <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                gap.severity === 'critical' ? 'bg-danger text-white' :
                gap.severity === 'urgent' ? 'bg-warning text-white' :
                'bg-gray-400 text-white'
              }`}>
                {gap.severity}
              </span>
              <div className="flex-1 text-sm text-text-primary">{gap.title}</div>
            </div>
          ))}

          {/* AI Opening Line */}
          <div className="mt-4 p-3 bg-primary-light rounded-lg border border-primary/20">
            <div className="text-xs font-semibold text-primary mb-2">💡 Opening Line</div>
            <div className="text-sm text-text-primary italic">{openingLine}</div>
          </div>
        </div>
      )}

      {/* Expand Button */}
      <button
        onClick={onExpand}
        className="w-full py-2 text-sm text-primary font-medium hover:bg-primary-light rounded transition-colors"
      >
        {expanded ? '↑ Collapse' : '↓ Expand to see all gaps'}
      </button>
    </div>
  );
};

export default TriggerCard;
