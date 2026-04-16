import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { acmeFinancial } from '../../data/mockData';
import GapCard from '../common/GapCard';
import SignalItem from '../common/SignalItem';
import ProductCard from '../common/ProductCard';
import BadgePill from '../common/BadgePill';
import ScoreBar from '../common/ScoreBar';

const CompanyProfile = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('gaps');
  const [industryContextOpen, setIndustryContextOpen] = useState(false);
  const [emailTab, setEmailTab] = useState('pain');

  // For demo, always use Acme Financial
  const company = acmeFinancial;

  const tabs = [
    { id: 'gaps', label: 'KYC Gap Analysis' },
    { id: 'compliance', label: 'Compliance Map' },
    { id: 'signals', label: 'Signals' },
    { id: 'industry', label: 'Industry Context' }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="flex">
      {/* Main Content Area */}
      <div className="flex-1 p-6 pr-0 max-w-[calc(100%-280px)]">
        <div className="pr-6 space-y-6">
          {/* Decision Topbar - Sticky */}
          <div className="sticky top-14 z-10 bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-text-primary">{company.name}</h1>
                <div className="flex items-center gap-2 mt-2">
                  <BadgePill variant="primary">{company.sector}</BadgePill>
                  <BadgePill>{company.regulator}</BadgePill>
                  <span className="text-sm text-text-tertiary">{company.location}</span>
                  <span className="text-sm text-text-tertiary">• {company.employeeCount} employees</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{company.scores.icpScore}</div>
                  <div className="text-xs text-text-tertiary">ICP Score</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">{company.scores.dealPotentialScore}</div>
                  <div className="text-xs text-text-tertiary">Deal Potential</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-danger">
                    ₹{(company.dealPotential.leakageMin / 100000).toFixed(1)}-{(company.dealPotential.leakageMax / 100000).toFixed(1)}L
                  </div>
                  <div className="text-xs text-text-tertiary">Annual Leakage</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/meeting/${company.id}`)}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark"
                >
                  Pre-Meeting Brief
                </button>
                <button className="px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50">
                  Draft Email
                </button>
                <button className="px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50">
                  Export PDF
                </button>
              </div>
            </div>
          </div>

          {/* Section 1: What You Need to Know */}
          <section className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-text-primary mb-4">What You Need to Know</h2>
            <p className="text-text-secondary leading-relaxed mb-6">{company.aiSummary}</p>

            <div className="grid grid-cols-3 gap-4">
              {company.keyInsights.map((insight, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${
                    insight.severity === 'critical' ? 'bg-red-50 border-danger' :
                    insight.severity === 'urgent' ? 'bg-amber-50 border-warning' :
                    'bg-green-50 border-success'
                  }`}
                >
                  <h3 className="font-semibold text-text-primary mb-2">{insight.title}</h3>
                  <p className="text-sm text-text-secondary">{insight.body}</p>
                </div>
              ))}
            </div>

            {/* Top Pain */}
            <div className="mt-6 p-4 bg-red-50 border-l-4 border-danger rounded-lg">
              <div className="text-xs font-semibold text-danger uppercase mb-2">TOP PAIN POINT</div>
              <h3 className="font-semibold text-text-primary mb-2">{company.topPain.title}</h3>
              <p className="text-sm text-text-secondary mb-2">{company.topPain.body}</p>
              <div className="text-xs text-danger font-medium mt-2">
                📊 {company.topPain.quantified}
              </div>
            </div>
          </section>

          {/* Section 2: Tabs Content */}
          <section>
            <div className="flex gap-2 mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'bg-white text-text-secondary hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* KYC Gap Analysis Tab */}
            {activeTab === 'gaps' && (
              <div className="space-y-4">
                {company.gaps.map((gap) => (
                  <GapCard key={gap.id} gap={gap} />
                ))}
              </div>
            )}

            {/* Compliance Map Tab */}
            {activeTab === 'compliance' && (
              <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                {company.complianceMap.map((item, index) => (
                  <div key={index} className="border-l-4 border-gray-300 pl-4 py-2">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <BadgePill variant="primary">{item.regulator}</BadgePill>
                        <h3 className="font-semibold text-text-primary mt-2">{item.regulation}</h3>
                      </div>
                      <BadgePill variant={
                        item.status === 'violation_confirmed' ? 'danger' :
                        item.status === 'violation_likely' ? 'warning' :
                        item.status === 'likely_compliant' ? 'success' : 'default'
                      }>
                        {item.status.replace(/_/g, ' ').toUpperCase()}
                      </BadgePill>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">{item.requirement}</p>
                    {item.deadline && item.deadline !== 'Ongoing' && (
                      <p className="text-xs text-danger font-medium">⏰ Deadline: {item.deadline}</p>
                    )}
                    <p className="text-xs text-text-tertiary mt-2 italic">{item.evidence}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Signals Tab */}
            {activeTab === 'signals' && (
              <div className="space-y-4">
                {company.signals.map((signal) => (
                  <SignalItem key={signal.id} signal={signal} />
                ))}
              </div>
            )}

            {/* Industry Context Tab */}
            {activeTab === 'industry' && (
              <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">Sector Trends</h3>
                  <p className="text-sm text-text-secondary">{company.industryContext.sectorTrends}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">Peer Comparison</h3>
                  <p className="text-sm text-text-secondary">{company.industryContext.peerComparison}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">Competitive Landscape</h3>
                  <p className="text-sm text-text-secondary">{company.industryContext.competitiveLandscape}</p>
                </div>
              </div>
            )}
          </section>

          {/* Section 3: Recommended Products */}
          <section className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-text-primary mb-4">Recommended Products</h2>
            <div className="grid grid-cols-3 gap-4">
              {company.recommendedProducts.map((product, index) => (
                <ProductCard key={index} product={product} />
              ))}
            </div>
          </section>

          {/* Section 4: Deal Potential Breakdown */}
          <section className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-text-primary mb-4">Deal Potential Breakdown</h2>

            {/* Segmented Bar */}
            <div className="mb-6">
              <div className="flex h-8 rounded-lg overflow-hidden">
                <div
                  className="bg-success flex items-center justify-center text-white text-xs font-medium"
                  style={{ width: `${company.dealPotential.breakdown.revenue}%` }}
                >
                  R {company.dealPotential.breakdown.revenue}%
                </div>
                <div
                  className="bg-danger flex items-center justify-center text-white text-xs font-medium"
                  style={{ width: `${company.dealPotential.breakdown.cost}%` }}
                >
                  C {company.dealPotential.breakdown.cost}%
                </div>
                <div
                  className="bg-warning flex items-center justify-center text-white text-xs font-medium"
                  style={{ width: `${company.dealPotential.breakdown.penalty}%` }}
                >
                  P {company.dealPotential.breakdown.penalty}%
                </div>
                <div
                  className="bg-primary flex items-center justify-center text-white text-xs font-medium"
                  style={{ width: `${company.dealPotential.breakdown.scale}%` }}
                >
                  S {company.dealPotential.breakdown.scale}%
                </div>
              </div>
              <div className="flex justify-between text-xs text-text-tertiary mt-2">
                <span>Revenue Leakage</span>
                <span>Ops Cost</span>
                <span>Penalty Risk</span>
                <span>Scale Impact</span>
              </div>
            </div>

            {/* Multipliers */}
            <div className="flex gap-2 mb-4">
              {company.dealPotential.multipliers.map((multiplier, index) => (
                <BadgePill key={index} variant="primary">{multiplier}</BadgePill>
              ))}
            </div>

            {/* Top Drivers */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-text-secondary">Top 3 Leakage Drivers</h3>
              {company.dealPotential.drivers.map((driver, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="text-primary font-bold">{index + 1}.</span>
                  <span className="text-sm text-text-primary">{driver}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Email Generator */}
          <section className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-text-primary mb-4">Email Generator</h2>

            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setEmailTab('pain')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  emailTab === 'pain' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary'
                }`}
              >
                Pain-Based
              </button>
              <button
                onClick={() => setEmailTab('regulation')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  emailTab === 'regulation' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary'
                }`}
              >
                Regulation-Based
              </button>
              <button
                onClick={() => setEmailTab('buildvsbuy')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  emailTab === 'buildvsbuy' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary'
                }`}
              >
                Build vs Buy
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Subject</label>
                <input
                  type="text"
                  defaultValue={
                    emailTab === 'pain' ? company.emailGenerator.painBased.subject :
                    emailTab === 'regulation' ? company.emailGenerator.regulationBased.subject :
                    company.emailGenerator.buildVsBuy.subject
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Body</label>
                <textarea
                  rows={12}
                  defaultValue={
                    emailTab === 'pain' ? company.emailGenerator.painBased.body :
                    emailTab === 'regulation' ? company.emailGenerator.regulationBased.body :
                    company.emailGenerator.buildVsBuy.body
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono"
                />
              </div>

              <button
                onClick={() => copyToClipboard(
                  emailTab === 'pain' ? company.emailGenerator.painBased.body :
                  emailTab === 'regulation' ? company.emailGenerator.regulationBased.body :
                  company.emailGenerator.buildVsBuy.body
                )}
                className="px-4 py-2 bg-success text-white rounded-lg text-sm font-medium hover:bg-success/90"
              >
                📋 Copy to Clipboard
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Fixed Right Sidebar */}
      <div className="fixed right-0 top-14 w-[280px] h-[calc(100vh-56px)] bg-bg-secondary p-6 overflow-y-auto border-l border-gray-200">
        {/* Opening Line */}
        <div className="bg-primary-light p-4 rounded-lg border border-primary/20 mb-6">
          <div className="text-xs font-semibold text-primary mb-2">💡 OPENING LINE</div>
          <p className="text-sm text-text-primary italic">{company.openingLine}</p>
        </div>

        {/* Best Contact */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
          <div className="text-xs font-semibold text-text-secondary uppercase mb-3">BEST CONTACT</div>
          <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-semibold mb-3">
            {company.bestContact.name.split(' ').map(n => n[0]).join('')}
          </div>
          <h4 className="font-semibold text-text-primary">{company.bestContact.name}</h4>
          <p className="text-sm text-text-secondary mt-1">{company.bestContact.title}</p>
          <p className="text-xs text-text-tertiary mt-3">{company.bestContact.reasoning}</p>
        </div>

        {/* Quick Products */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-6">
          <div className="text-xs font-semibold text-text-secondary uppercase mb-3">RECOMMENDED</div>
          <div className="space-y-2">
            {company.recommendedProducts.map((product, index) => (
              <div key={index} className="text-sm">
                <div className="font-medium text-text-primary">{product.product}</div>
                <div className="text-xs text-success mt-1">{product.pricing}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <button
            onClick={() => navigate(`/meeting/${company.id}`)}
            className="w-full px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark"
          >
            Pre-Meeting Brief
          </button>
          <button className="w-full px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50">
            Draft Email
          </button>
          <button className="w-full px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50">
            Add to Pipeline
          </button>
          <button className="w-full px-4 py-2 border border-gray-300 text-text-primary rounded-lg text-sm font-medium hover:bg-gray-50">
            Export PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
