import React from 'react';

const WidgetWrapper = ({ children, className = '' }) => (
  <div className={`bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 shadow-xl shadow-slate-950/20 ${className}`}>
    {children}
  </div>
);

export default WidgetWrapper;