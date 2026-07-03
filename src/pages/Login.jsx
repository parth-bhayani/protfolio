import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { ShieldAlert, User, KeyRound, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      showToast('Please fill out all credentials fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      await login(username, password);
      showToast('Authentication successful!', 'success');
      navigate('/admin');
    } catch (error) {
      showToast(error.message || 'Invalid administrator credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-6 relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-md w-full relative">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Site
        </Link>

        {/* Card wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 glassmorphism rounded-3xl border border-gray-900 shadow-2xl"
        >
          <div className="text-center mb-8">
            <span className="p-3 bg-purple-500/10 text-purple-400 rounded-2xl inline-block mb-4">
              <ShieldAlert size={28} />
            </span>
            <h2 className="text-xl md:text-2xl font-bold font-outfit text-white mb-2">Admin Security</h2>
            <p className="text-xs text-gray-500">Sign in to manage your portfolio collections.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                <User size={16} />
              </span>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-xs text-white transition-all font-outfit"
                required
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500 pointer-events-none">
                <KeyRound size={16} />
              </span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-900/60 border border-gray-800 focus:border-purple-500 focus:outline-none rounded-xl text-xs text-white transition-all font-outfit"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-bold transition-all"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
export default Login;
