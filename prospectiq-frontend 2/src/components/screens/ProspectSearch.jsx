import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { acmeFinancial, stubCompanies } from '../../data/mockData';
import BadgePill from '../common/BadgePill';

const ProspectSearch = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    industry: 'all',
    companySize: 'all',
    geography: [],
    complianceStatus: 'all'
  });

  const allCompanies = [acmeFinancial, ...stubCompanies];

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Search Bar */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <input
          type="text"
          placeholder="Search companies by name, sector, or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Industry</label>
            <select
              value={filters.industry}
              onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Industries</option>
              <option value="nbfc">NBFC</option>
              <option value="insurance">Insurance</option>
              <option value="fintech">Fintech</option>
              <option value="banking">Banking</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Company Size</label>
            <select
              value={filters.companySize}
              onChange={(e) => setFilters({ ...filters, companySize: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Sizes</option>
              <option value="small">1-100</option>
              <option value="medium">100-500</option>
              <option value="large">500-1000</option>
              <option value="xlarge">1000+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Geography</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Locations</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
              <option>Delhi NCR</option>
              <option>Pune</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">KYC Compliance</label>
            <select
              value={filters.complianceStatus}
              onChange={(e) => setFilters({ ...filters, complianceStatus: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="compliant">Compliant</option>
              <option value="at-risk">At Risk</option>
              <option value="non-compliant">Non-Compliant</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">{allCompanies.length} Companies Found</h2>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <span>Sort by:</span>
            <select className="px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option>ICP Score (High to Low)</option>
              <option>Gap Count (High to Low)</option>
              <option>Recent Activity</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {allCompanies.map((company) => (
            <div
              key={company.id}
              className="bg-white border border-gray-200 rounded-lg p-5 hover:border-primary hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                  {getInitials(company.name)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-text-primary text-lg">{company.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <BadgePill variant="primary">{company.sector}</BadgePill>
                        <BadgePill>{company.regulator}</BadgePill>
                        <span className="text-sm text-text-tertiary">{company.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{company.scores.icpScore}</div>
                      <div className="text-xs text-text-tertiary">ICP Score</div>
                    </div>
                  </div>

                  {/* Signals */}
                  {company.signals && (
                    <div className="flex items-center gap-2 mb-3">
                      {company.signals.slice(0, 2).map((signal, index) => (
                        <BadgePill key={index} variant="success">
                          {signal}
                        </BadgePill>
                      ))}
                      {company.signals.length > 2 && (
                        <span className="text-xs text-text-tertiary">+{company.signals.length - 2} more</span>
                      )}
                    </div>
                  )}

                  {/* Gaps */}
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-danger font-semibold">{company.scores.gapCount.critical}</span>
                      <span className="text-xs text-text-secondary">Critical</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-warning font-semibold">{company.scores.gapCount.urgent}</span>
                      <span className="text-xs text-text-secondary">Urgent</span>
                    </div>
                    {company.scores.gapCount.opportunity > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 font-semibold">{company.scores.gapCount.opportunity}</span>
                        <span className="text-xs text-text-secondary">Opportunity</span>
                      </div>
                    )}
                  </div>

                  {/* Top Gap */}
                  {company.topGap && (
                    <div className="p-2 bg-red-50 border-l-2 border-danger rounded mb-3 text-sm text-text-primary">
                      {company.topGap}
                    </div>
                  )}

                  {/* Action Button */}
                  <button
                    onClick={() => navigate(`/company/${company.id}`)}
                    className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProspectSearch;
