import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  MdDashboard, MdBloodtype, MdBiotech, MdPeople, 
  MdPlace, MdCollections, MdRssFeed, MdRateReview, 
  MdMessage, MdAssessment, MdSettings, MdLogout, MdClose 
} from 'react-icons/md';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  
  const menuItems = [
    { path: '/admin/dashboard', name: 'Dashboard', icon: <MdDashboard /> },
    { path: '/admin/donors', name: 'Manage Donors', icon: <MdBloodtype /> },
    { path: '/admin/blood-requests', name: 'Blood Requests', icon: <MdBiotech /> },
    { path: '/admin/volunteers', name: 'Manage Volunteers', icon: <MdPeople /> },
    { path: '/admin/camps', name: 'Blood Camps', icon: <MdPlace /> },
    { path: '/admin/reports', name: 'Reports & Analytics', icon: <MdAssessment /> },
    { path: '/admin/settings', name: 'System Settings', icon: <MdSettings /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) => `
    flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group
    ${isActive 
      ? 'bg-gradient-to-r from-red-600 to-rose-500 text-white shadow-lg shadow-red-600/20 font-medium' 
      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'}
  `;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 flex flex-col w-72 
        bg-slate-900/80 backdrop-blur-xl border-r border-slate-800/60 
        transition-transform duration-300 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header Block */}
        <div className="flex items-center justify-between px-6 h-20 border-b border-slate-800/60">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-600/10 rounded-xl border border-red-500/20">
              <MdBloodtype className="text-2xl text-red-500 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">Qalb Welfare</h1>
              <p className="text-xs text-red-500 font-medium">Control Suite</p>
            </div>
          </div>
          <button onClick={toggleSidebar} className="p-2 rounded-lg lg:hidden hover:bg-slate-800 text-slate-400">
            <MdClose size={20} />
          </button>
        </div>

        {/* Navigation Core */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1.5">
          {menuItems.map((item) => (
            <NavLink key={item.path} to={item.path} onClick={() => window.innerWidth < 1024 && toggleSidebar()} className={navLinkClass}>
              <span className="text-xl transition-transform group-hover:scale-110">{item.icon}</span>
              <span className="text-sm">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout Station */}
        <div className="p-4 border-t border-slate-800/60">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all duration-200"
          >
            <MdLogout className="text-xl" />
            <span>Terminate Session</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;