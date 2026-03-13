import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Film } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { error: toastError, success: toastSuccess } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      toastSuccess(`Welcome back!`);
      navigate('/');
    } else {
      toastError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-bms-bg flex flex-col justify-center items-center px-4 -mt-16">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-slate-200">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 shadow-inner">
            <Film className="w-8 h-8 text-bms-red drop-shadow-sm" />
          </div>
          <h2 className="text-3xl font-extrabold text-bms-textDark tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 mt-2 font-medium">Log in to book your favorite shows</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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
            <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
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
            Sign In Securely
          </button>
        </form>

        <p className="mt-8 text-center text-slate-500 font-medium">
          New to MovieTickets?{' '}
          <Link to="/signup" className="text-bms-red hover:text-bms-redHover font-bold underline transition-colors">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
