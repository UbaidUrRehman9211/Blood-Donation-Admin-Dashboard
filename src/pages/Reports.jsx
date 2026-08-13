import React from 'react';
import WidgetWrapper from '../components/UI/WidgetWrapper';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const bData = [{ name: 'LHR', counts: 540 }, { name: 'KHI', counts: 420 }, { name: 'ISL', counts: 310 }, { name: 'PEW', counts: 150 }];
const pData = [{ name: 'O+', value: 400 }, { name: 'A+', value: 300 }, { name: 'B+', value: 200 }, { name: 'Negatives', value: 100 }];
const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];

const Reports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">System Analytics</h2>
        <p className="text-sm text-slate-400 mt-1">Cross-sectional metric distributions and volume assessments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WidgetWrapper>
          <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Regional Metrics</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bData} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="counts" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </WidgetWrapper>

        <WidgetWrapper>
          <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Serum Distribution Variant</h4>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 text-xs">
              {pData.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-400">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span>{d.name} ({d.value})</span>
                </div>
              ))}
            </div>
          </div>
        </WidgetWrapper>
      </div>
    </div>
  );
};

export default Reports;