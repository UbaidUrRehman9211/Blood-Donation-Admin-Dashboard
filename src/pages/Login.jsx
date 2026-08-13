import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdBloodtype, MdEmail, MdLock, MdErrorOutline } from 'react-icons/md';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email === 'admin@gmail.com' && password === '1234Admin') {
        localStorage.setItem('isAdminAuthenticated', 'true');
        navigate('/admin/dashboard');
      } else {
        setError('Invalid email or password.');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-red-600/10 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-8 rounded-3xl shadow-2xl shadow-slate-950/50"
      >
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="p-3 bg-red-600/10 rounded-2xl border border-red-500/20 mb-3">
            <MdBloodtype className="text-4xl text-red-500" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Qalb Foundation</h2>
          <p className="text-sm text-slate-400 mt-1">Authorized Command Suite Login</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-4 mb-6 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
            <MdErrorOutline size={18} className="shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Access Email</label>
            <div className="relative">
              <MdEmail className="absolute left-4 top-3.5 text-slate-500 text-lg" />
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/40 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all text-sm"
                placeholder="identity@qalb.org"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Security Key</label>
            <div className="relative">
              <MdLock className="absolute left-4 top-3.5 text-slate-500 text-lg" />
              <input 
                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/40 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-red-600 to-rose-500 text-white rounded-xl font-medium shadow-lg shadow-red-600/20 hover:from-red-500 hover:to-rose-400 focus:outline-none active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none text-sm"
          >
            {loading ? 'Decrypting Credentials...' : 'Authenticate'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;