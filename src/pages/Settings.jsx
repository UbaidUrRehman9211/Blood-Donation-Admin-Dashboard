import React, { useState } from 'react';
import WidgetWrapper from '../components/UI/WidgetWrapper';

const Settings = () => {
  const [dark, setDark] = useState(true);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">System Settings</h2>
        <p className="text-sm text-slate-400 mt-1">Configure global platform constants and interface tokens.</p>
      </div>

      <WidgetWrapper className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Foundation Moniker</label>
            <input type="text" defaultValue="Qalb Welfare Foundation" className="w-full px-4 py-3 bg-slate-950/40 border border-slate-800 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-red-500/50" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">System Communications Mailbox</label>
            <input type="email" defaultValue="contact@qalb.org" className="w-full px-4 py-3 bg-slate-950/40 border border-slate-800 rounded-xl text-slate-200 text-sm focus:outline-none focus:border-red-500/50" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Visual Core Mode</label>
          <div className="flex items-center justify-between p-4 bg-slate-950/40 border border-slate-800 rounded-xl">
            <div>
              <p className="text-sm font-medium text-slate-200">Obsidian Theme Configuration</p>
              <p className="text-xs text-slate-500">Locks panel to high-contrast dark spectrum parameters</p>
            </div>
            <button onClick={() => setDark(!dark)} className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${dark ? 'bg-red-500' : 'bg-slate-700'}`}>
              <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${dark ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        <button className="px-6 py-3 text-xs font-semibold bg-gradient-to-r from-red-600 to-rose-500 text-white rounded-xl shadow-md hover:from-red-500 transition-all">
          Commit System Constants
        </button>
      </WidgetWrapper>
    </div>
  );
};

export default Settings;
export { Settings }; // Avoids common import issues