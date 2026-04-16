import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import ChatWidget from './components/layout/ChatWidget';
import Dashboard from './components/screens/Dashboard';
import ProspectSearch from './components/screens/ProspectSearch';
import CompanyProfile from './components/screens/CompanyProfile';
import PreMeetingBrief from './components/screens/PreMeetingBrief';
import AlertFeed from './components/screens/AlertFeed';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-bg-secondary">
        <Sidebar />
        <div className="flex-1 flex flex-col ml-60">
          <Header />
          <main className="flex-1 overflow-auto mt-14">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/search" element={<ProspectSearch />} />
              <Route path="/company/:companyId" element={<CompanyProfile />} />
              <Route path="/meeting/:companyId" element={<PreMeetingBrief />} />
              <Route path="/alerts" element={<AlertFeed />} />
            </Routes>
          </main>
        </div>
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;
