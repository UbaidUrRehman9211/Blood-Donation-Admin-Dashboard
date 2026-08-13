import React from 'react';
import { motion } from 'framer-motion';
import WidgetWrapper from './WidgetWrapper';

const StatCard = ({ title, value, icon, color = 'red' }) => {
  const colorMap = {
    red: 'from-red-500/20 to-rose-500/5 text-red-400 border-red-500/20',
    blue: 'from-blue-500/20 to-indigo-500/5 text-blue-400 border-blue-500/20',
    green: 'from-emerald-500/20 to-teal-500/5 text-emerald-400 border-emerald-500/20',
    purple: 'from-purple-500/20 to-fuchsia-500/5 text-purple-400 border-purple-500/20',
    amber: 'from-amber-500/20 to-orange-500/5 text-amber-400 border-amber-500/20',
  };

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <WidgetWrapper className="relative overflow-hidden flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
          <h3 className="text-3xl font-bold tracking-tight text-white">{value}</h3>
        </div>
        <div className={`p-4 rounded-xl bg-gradient-to-br ${colorMap[color]} border`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </WidgetWrapper>
    </motion.div>
  );
};

export default StatCard;