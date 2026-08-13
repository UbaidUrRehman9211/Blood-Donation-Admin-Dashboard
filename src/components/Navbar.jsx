import React from 'react';
import { Link } from 'react-router-dom';
import { MdMenu, MdNotificationsNone } from 'react-icons/md';

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 lg:px-10 bg-slate-950/40 backdrop-blur-md border-b border-slate-800/40">
      <button onClick={onMenuClick} className="p-2 rounded-xl lg:hidden hover:bg-slate-800 text-slate-400 transition-colors">
        <MdMenu size={24} />
      </button>

      <div className="hidden sm:block text-sm text-slate-400 font-medium">
        Systems Online: <span className="text-emerald-400">Operational</span>
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <button className="relative p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-all">
          <MdNotificationsNone size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="h-8 w-px bg-slate-800" />

        <Link to="/admin/dashboard" className="flex items-center gap-3 group">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">Ubaid Malik</p>
            <p className="text-xs text-slate-400">Master Authority</p>
          </div>
          <img 
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-800 group-hover:ring-red-500/50 transition-all" 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
            alt="Admin Avatar"
          />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;