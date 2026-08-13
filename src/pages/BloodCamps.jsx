import React from 'react';
import WidgetWrapper from '../components/UI/WidgetWrapper';
import { MdCalendarToday, MdLocationOn, MdPeopleOutline } from 'react-icons/md';

const mockCamps = [
  { title: 'Mega Donation Phase I', city: 'Lahore Medical Suite', date: 'July 15, 2026', count: 140, img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=400&q=80' },
  { title: 'Emergency Frontier Response', city: 'Karachi Coastal Wing', date: 'August 02, 2026', count: 89, img: 'https://images.unsplash.com/photo-1615461066841-6116ecdccd04?auto=format&fit=crop&w=400&q=80' },
];

const BloodCamps = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Donation Encampments</h2>
        <p className="text-sm text-slate-400 mt-1">Review schedules and public operations metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockCamps.map((c, i) => (
          <WidgetWrapper key={i} className="!p-0 overflow-hidden flex flex-col group">
            <div className="h-44 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={c.img} alt={c.title} />
            </div>
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-slate-200">{c.title}</h4>
                <div className="mt-2 space-y-1.5 text-xs text-slate-400">
                  <p className="flex items-center gap-1.5"><MdLocationOn size={14} className="text-red-500" /> {c.city}</p>
                  <p className="flex items-center gap-1.5"><MdCalendarToday size={14} className="text-slate-500" /> {c.date}</p>
                  <p className="flex items-center gap-1.5"><MdPeopleOutline size={14} className="text-slate-500" /> {c.count} Registrations</p>
                </div>
              </div>
              <button className="w-full py-2.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-colors">Inspection Framework</button>
            </div>
          </WidgetWrapper>
        ))}
      </div>
    </div>
  );
};

export default BloodCamps;