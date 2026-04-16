import { useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getPageTitle = () => {
    if (location.pathname === '/') return 'Dashboard';
    if (location.pathname === '/search') return 'Prospect Search';
    if (location.pathname.startsWith('/company/')) return 'Company Intelligence';
    if (location.pathname.startsWith('/meeting/')) return 'Pre-Meeting Brief';
    if (location.pathname === '/alerts') return 'Alerts & Signals';
    return 'ProspectIQ';
  };

  return (
    <header className="fixed top-0 right-0 left-60 h-14 bg-white border-b border-gray-200 z-10">
      <div className="h-full px-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-text-primary">{getPageTitle()}</h1>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search companies..."
              className="w-80 px-4 py-1.5 pl-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              onFocus={() => navigate('/search')}
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100">
            <span className="text-xl">🔔</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
