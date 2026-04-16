import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Prospect Search', path: '/search', icon: '🔍' },
    { name: 'Saved Prospects', path: '/saved', icon: '⭐' },
    { name: 'Alerts & Signals', path: '/alerts', icon: '🔔' },
    { name: 'Integrations', path: '/integrations', icon: '🔗' },
    { name: 'Settings', path: '/settings', icon: '⚙️' }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="text-2xl">📈</div>
          <span className="text-xl font-bold text-primary">ProspectIQ</span>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive(item.path)
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
            SG
          </div>
          <div>
            <div className="text-sm font-medium text-text-primary">Shlok Goel</div>
            <div className="text-xs text-text-tertiary">Sales Rep</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
