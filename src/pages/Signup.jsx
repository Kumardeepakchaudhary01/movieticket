import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Film } from 'lucide-react';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useAuth();
  const { error: toastError, success: toastSuccess } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (password.length < 6) {
      return toastError('Password must be at least 6 characters for security.');
    }

    const result = signup({ name, email, password });
    if (result.success) {
      toastSuccess(`Account created! Welcome, ${name}.`);
      navigate('/');
    } else {
      toastError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-bms-bg flex flex-col justify-center items-center px-4 py-12 -mt-16">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 shadow-inner">
            <Film className="w-8 h-8 text-bms-red drop-shadow-sm" />
          </div>
          <h2 className="text-3xl font-extrabold text-bms-textDark tracking-tight">Create Account</h2>
          <p className="text-slate-500 mt-2 font-medium">Join us for a premium booking experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red focus:bg-white text-slate-800 outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red focus:bg-white text-slate-800 outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Password (Min 6 chars)</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red focus:bg-white text-slate-800 outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-bms-red hover:bg-bms-redHover text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-bms-red/20 transform hover:-translate-y-1 text-lg"
          >
            Create Free Account
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 font-medium">
          Already a member?{' '}
          <Link to="/login" className="text-bms-red hover:text-bms-redHover font-bold underline transition-colors">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
