import { useNavigate } from 'react-router-dom';
import { dashboardData, alertsFeed } from '../../data/mockData';
import BadgePill from '../common/BadgePill';

const Dashboard = () => {
  const navigate = useNavigate();
  const { kpis, priorityAccounts } = dashboardData;
  const recentAlerts = alertsFeed.slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="text-3xl font-bold text-primary">{kpis.meetingsToday}</div>
          <div className="text-sm text-text-secondary mt-1">Meetings Today</div>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="text-3xl font-bold text-warning">{kpis.pipelineAlerts}</div>
          <div className="text-sm text-text-secondary mt-1">Pipeline Alerts</div>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="text-3xl font-bold text-danger">{kpis.accountsNeedingAttention}</div>
          <div className="text-sm text-text-secondary mt-1">Needs Attention</div>
        </div>
        <div className="bg-white rounded-lg p-5 border border-gray-200">
          <div className="text-3xl font-bold text-success">{kpis.newIcpMatches}</div>
          <div className="text-sm text-text-secondary mt-1">New ICP Matches</div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-[60%_40%] gap-6">
        {/* Priority Accounts */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary">Today's Priority Accounts</h2>
            <button className="text-sm text-primary hover:underline">View all →</button>
          </div>

          <div className="space-y-3">
            {priorityAccounts.map((account) => (
              <div
                key={account.id}
                className="bg-white border border-gray-200 rounded-lg p-5 hover:border-primary hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-text-primary text-lg">{account.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <BadgePill variant="primary">{account.sector}</BadgePill>
                      <span className="text-sm text-text-tertiary">{account.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{account.scores.icpScore}</div>
                    <div className="text-xs text-text-tertiary">ICP Score</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-danger font-semibold">{account.scores.gapCount.critical}</span>
                    <span className="text-xs text-text-secondary">Critical</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-warning font-semibold">{account.scores.gapCount.urgent}</span>
                    <span className="text-xs text-text-secondary">Urgent</span>
                  </div>
                  <div className="text-sm text-text-tertiary">• {account.lastActivity}</div>
                </div>

                <div className="p-3 bg-red-50 border-l-4 border-danger rounded mb-4">
                  <div className="text-xs text-danger font-semibold mb-1">TOP GAP</div>
                  <div className="text-sm text-text-primary">
                    {account.topGap || account.gaps?.[0]?.title}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  {account.nextMeeting && (
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <span>📅</span>
                      <span>{account.nextMeeting}</span>
                    </div>
                  )}
                  <button
                    onClick={() => navigate(`/company/${account.id}`)}
                    className="ml-auto px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alert Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary">Recent Alerts</h2>
            <button
              onClick={() => navigate('/alerts')}
              className="text-sm text-primary hover:underline"
            >
              View all →
            </button>
          </div>

          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors"
              >
                <div className="flex items-start gap-2 mb-2">
                  {alert.isNew && (
                    <span className="px-2 py-0.5 bg-danger text-white text-xs rounded font-medium">
                      NEW
                    </span>
                  )}
                  <BadgePill variant={
                    alert.type === 'compliance' ? 'danger' :
                    alert.type === 'funding' ? 'success' :
                    alert.type === 'hiring' ? 'primary' :
                    'default'
                  }>
                    {alert.type.toUpperCase()}
                  </BadgePill>
                </div>

                <div className="mb-2">
                  <div className="text-sm font-semibold text-text-primary">{alert.companyName}</div>
                  <div className="text-sm text-text-primary mt-1">{alert.title}</div>
                </div>

                <div className="text-xs text-text-tertiary mb-3">{alert.body}</div>

                {alert.kycImpact && (
                  <div className="text-xs text-primary italic pt-2 border-t border-gray-100">
                    {alert.kycImpact}
                  </div>
                )}

                <button
                  onClick={() => navigate(`/company/${alert.companyId}`)}
                  className="text-xs text-primary hover:underline mt-2"
                >
                  View company profile →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
