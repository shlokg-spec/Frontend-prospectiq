import { useState } from 'react';

const GapCard = ({ gap }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const severityColor = {
    critical: 'border-danger bg-red-50',
    urgent: 'border-warning bg-amber-50',
    opportunity: 'border-gray-400 bg-gray-50'
  };

  const severityBadge = {
    critical: 'bg-danger text-white',
    urgent: 'bg-warning text-white',
    opportunity: 'bg-gray-400 text-white'
  };

  return (
    <div className={`border-l-4 ${severityColor[gap.severity]} rounded-lg overflow-hidden`}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 text-left hover:bg-white/50 transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase ${severityBadge[gap.severity]}`}>
                {gap.severity}
              </span>
              {gap.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 bg-blue-100 text-primary text-xs rounded">
                  {tag}
                </span>
              ))}
            </div>
            <h4 className="font-semibold text-text-primary">{gap.title}</h4>
            <p className="text-sm text-text-secondary mt-1">{gap.source}</p>
          </div>
          <span className="text-xl text-text-tertiary">{isExpanded ? '−' : '+'}</span>
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 bg-white">
          {/* Evidence */}
          <div>
            <h5 className="text-xs font-semibold text-text-secondary uppercase mb-2">Evidence</h5>
            <p className="text-sm text-text-primary leading-relaxed">{gap.evidence}</p>
          </div>

          {/* Regulation */}
          <div>
            <h5 className="text-xs font-semibold text-text-secondary uppercase mb-2">Regulatory Reference</h5>
            <div className="bg-primary-light p-3 rounded">
              <p className="text-sm font-medium text-primary">{gap.regulation}</p>
              <p className="text-sm text-text-primary mt-2">{gap.regulationDetail}</p>
            </div>
          </div>

          {/* Your Solution */}
          <div>
            <h5 className="text-xs font-semibold text-text-secondary uppercase mb-2">Your Solution</h5>
            <div className="bg-green-50 p-3 rounded border border-success/20">
              <p className="text-sm text-text-primary">{gap.yourSolution}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GapCard;
