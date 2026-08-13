import React from 'react';
import { MdBloodtype, MdBiotech, MdPeople, MdPlace, MdMessage, MdTrendingUp } from 'react-icons/md';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../components/UI/StatCard';
import WidgetWrapper from '../components/UI/WidgetWrapper';

const data = [
  { name: 'Jan', donations: 40 }, { name: 'Feb', donations: 55 },
  { name: 'Mar', donations: 48 }, { name: 'Apr', donations: 70 },
  { name: 'May', donations: 88 }, { name: 'Jun', donations: 110 },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Dashboard Overview</h2>
        <p className="text-sm text-slate-400 mt-1">Real-time telemetry and resource management data models.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <StatCard title="Total Donors" value="1,420" icon={<MdBloodtype />} color="red" />
        <StatCard title="Active Blood Requests" value="38" icon={<MdBiotech />} color="blue" />
        <StatCard title="Enrolled Volunteers" value="245" icon={<MdPeople />} color="green" />
        <StatCard title="Active Camps" value="12" icon={<MdPlace />} color="purple" />
        <StatCard title="Pending Messages" value="18" icon={<MdMessage />} color="amber" />
        <StatCard title="Retention Rate" value="94.2%" icon={<MdTrendingUp />} color="blue" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <WidgetWrapper className="xl:col-span-2">
          <h4 className="text-base font-semibold text-slate-200 mb-6">Operations Scale Tracker</h4>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="donations" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorDonations)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </WidgetWrapper>

        <WidgetWrapper>
          <h4 className="text-base font-semibold text-slate-200 mb-4">Recent Transmissions</h4>
          <div className="space-y-4">
            {[
              { label: 'Emergency request filled (O+)', time: '4 mins ago', type: 'system' },
              { label: 'New donor registration: Ali Khan', time: '12 mins ago', type: 'donor' },
              { label: 'Camp registration: Peshawar Central', time: '1 hr ago', type: 'camp' }
            ].map((act, i) => (
              <div key={i} className="flex items-start justify-between p-3.5 bg-slate-950/40 rounded-xl border border-slate-800/60">
                <div>
                  <p className="text-sm font-medium text-slate-300">{act.label}</p>
                  <p className="text-xs text-slate-500 mt-1">{act.time}</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5" />
              </div>
            ))}
          </div>
        </WidgetWrapper>
      </div>
    </div>
  );
};

export default Dashboard;