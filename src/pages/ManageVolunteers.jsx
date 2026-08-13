import React from 'react';
import WidgetWrapper from '../components/UI/WidgetWrapper';
import { MdPhone, MdLocationOn } from 'react-icons/md';

const mockvols = [
  { name: 'Bilal Farooq', city: 'Islamabad', phone: '+92 300 9876543', active: true, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { name: 'Ayesha Umar', city: 'Rawalpindi', phone: '+92 312 3456789', active: true, img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
];

const ManageVolunteers = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Personnel Squad</h2>
        <p className="text-sm text-slate-400 mt-1">Review active civilian deployment profiles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockvols.map((v, idx) => (
          <WidgetWrapper key={idx} className="flex gap-5 items-center">
            <img className="w-20 h-20 rounded-2xl object-cover ring-2 ring-slate-800" src={v.img} alt={v.name} />
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-200">{v.name}</h4>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Active</span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1"><MdLocationOn size={14} /> {v.city}</p>
              <p className="text-xs text-slate-400 flex items-center gap-1 font-mono"><MdPhone size={14} /> {v.phone}</p>
            </div>
          </WidgetWrapper>
        ))}
      </div>
    </div>
  );
};

export default ManageVolunteers;