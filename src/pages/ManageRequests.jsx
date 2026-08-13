import React from 'react';
import WidgetWrapper from '../components/UI/WidgetWrapper';
import { MdOutlineRemoveRedEye, MdCheck, MdClose } from 'react-icons/md';

const dummyRequests = [
  { id: 1, patient: 'Kamran Shah', blood: 'O+', hospital: 'Mayo Hospital', city: 'Lahore', critical: 'CRITICAL', status: 'Pending' },
  { id: 2, patient: 'Asma Khan', blood: 'AB-', hospital: 'Civil Hospital', city: 'Karachi', critical: 'MODERATE', status: 'Dispatched' },
];

const ManageRequests = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Blood Despatches</h2>
        <p className="text-sm text-slate-400 mt-1">Monitor high-priority emergency demands and active distribution status.</p>
      </div>

      <WidgetWrapper className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 border-b border-slate-800/80">
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Patient Info</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Medical Facility</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Level</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="p-5 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {dummyRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-900/20 transition-colors">
                  <td className="p-5 text-sm font-semibold text-slate-200">{req.patient}</td>
                  <td className="p-5">
                    <span className="px-2.5 py-1 text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md">{req.blood}</span>
                  </td>
                  <td className="p-5 text-sm text-slate-400">{req.hospital}, <span className="text-xs text-slate-500">{req.city}</span></td>
                  <td className="p-5">
                    <span className={`text-xs font-bold tracking-wide ${req.critical === 'CRITICAL' ? 'text-rose-500' : 'text-amber-500'}`}>{req.critical}</span>
                  </td>
                  <td className="p-5">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-md ${req.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-indigo-500/10 text-indigo-400'}`}>{req.status}</span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-all"><MdOutlineRemoveRedEye size={18} /></button>
                      <button className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/5 rounded-lg transition-all"><MdCheck size={18} /></button>
                      <button className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-all"><MdClose size={18} /></button>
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

export default ManageRequests;