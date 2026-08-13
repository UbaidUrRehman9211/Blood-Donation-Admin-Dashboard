import React from 'react';
import WidgetWrapper from '../components/UI/WidgetWrapper';
import { MdOutlineRemoveRedEye, MdOutlineModeEdit, MdOutlineDeleteOutline } from 'react-icons/md';

const dummyDonors = [
  { id: 1, name: 'Ahmad Hassan', blood: 'A+', city: 'Lahore', phone: '+92 300 1234567', status: 'Active', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
  { id: 2, name: 'Sana Khan', blood: 'O-', city: 'Karachi', phone: '+92 321 7654321', status: 'On Hold', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
  { id: 3, name: 'Zainab Bibi', blood: 'B+', city: 'Islamabad', phone: '+92 333 4567890', status: 'Active', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
];

const ManageDonors = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">Donor Registries</h2>
          <p className="text-sm text-slate-400 mt-1">Manage, audit, and modify active verified donor metrics.</p>
        </div>
      </div>

      <WidgetWrapper className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 border-b border-slate-800/80">
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Profile</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Blood Type</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Contact</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {dummyDonors.map((donor) => (
                <tr key={donor.id} className="hover:bg-slate-900/20 transition-colors">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-xl object-cover" src={donor.img} alt={donor.name} />
                      <span className="text-sm font-semibold text-slate-200">{donor.name}</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="px-2.5 py-1 text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20 rounded-md">{donor.blood}</span>
                  </td>
                  <td className="p-5 text-sm text-slate-400">{donor.city}</td>
                  <td className="p-5 text-sm font-mono text-slate-400">{donor.phone}</td>
                  <td className="p-5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full ${donor.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${donor.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      {donor.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-all"><MdOutlineRemoveRedEye size={18} /></button>
                      <button className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/5 rounded-lg transition-all"><MdOutlineModeEdit size={18} /></button>
                      <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-all"><MdOutlineDeleteOutline size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WidgetWrapper>
    </div>
  );
};

export default ManageDonors;