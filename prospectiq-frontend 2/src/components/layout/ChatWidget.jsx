import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TriggerCard from '../common/TriggerCard';
import { acmeFinancial, stubCompanies } from '../../data/mockData';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState('empty'); // 'empty' | 'loading' | 'result'
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const recentCompanies = [acmeFinancial, ...stubCompanies];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setState('loading');

    // Simulate loading
    setTimeout(() => {
      setState('result');
    }, 2000);
  };

  const handleViewProfile = () => {
    navigate(`/company/${acmeFinancial.id}`);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg flex items-center justify-center text-2xl transition-all z-50"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[320px] h-[500px] bg-white rounded-panel shadow-2xl border border-gray-200 flex flex-col z-50">
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200">
            <h3 className="font-semibold text-text-primary">Company Intelligence</h3>
            <p className="text-xs text-text-tertiary mt-0.5">Search any company to analyze</p>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {state === 'empty' && (
              <div className="space-y-4">
                <p className="text-sm text-text-secondary">Recent searches:</p>
                {recentCompanies.map((company) => (
                  <button
                    key={company.id}
                    onClick={() => {
                      setSearchQuery(company.name);
                      setState('loading');
                      setTimeout(() => setState('result'), 2000);
                    }}
                    className="w-full p-3 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary-light/30 transition-all text-left"
                  >
                    <div className="font-medium text-sm text-text-primary">{company.name}</div>
                    <div className="text-xs text-text-tertiary mt-1">{company.sector}</div>
                  </button>
                ))}
              </div>
            )}

            {state === 'loading' && (
              <div className="space-y-3">
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
                <p className="text-sm text-primary font-medium mt-4">🔍 Searching database...</p>
                <div className="animate-pulse space-y-2 mt-2">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
                <p className="text-sm text-primary font-medium mt-4">📊 Fetching compliance profile...</p>
                <div className="animate-pulse space-y-2 mt-2">
                  <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
                <p className="text-sm text-primary font-medium mt-4">🎯 Running KYC gap analysis...</p>
              </div>
            )}

            {state === 'result' && (
              <div className="space-y-4">
                <TriggerCard
                  company={acmeFinancial}
                  expanded={expanded}
                  onExpand={() => setExpanded(!expanded)}
                />

                {/* Action Buttons */}
                <div className="space-y-2 mt-4">
                  <button
                    onClick={handleViewProfile}
                    className="w-full px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
                  >
                    Full Profile ↗
                  </button>
                  <button className="w-full px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Draft Email
                  </button>
                  <button className="w-full px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Pre-meeting Brief
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-200">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark"
              >
                →
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
