import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Film, User, LogIn, LogOut, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import PromoBanner from './PromoBanner';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate(`/`);
    }
  };

  return (
    <nav className={`sticky top-0 z-[100] w-full transition-all duration-300 border-b border-transparent ${
      isScrolled 
        ? 'bg-white/80 backdrop-blur-lg border-slate-200/50 shadow-md py-1' 
        : 'bg-white border-slate-200 py-3'
    }`}>
      <div className="w-full px-4 md:px-8 max-w-[1920px] mx-auto">
        <div className={`flex flex-col sm:flex-row justify-between items-center gap-4 transition-all duration-300 ${isScrolled ? 'h-auto sm:h-14' : 'h-auto sm:h-16'}`}>
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <Film className="w-8 h-8 text-bms-red" />
            <span className="text-xl font-bold tracking-tight text-bms-textDark hidden md:block">
              Movie<span className="text-bms-red">Tickets</span>
            </span>
          </Link>

          {/* Search Bar in Navbar */}
          <form onSubmit={handleSearch} className="flex-1 w-full max-w-2xl mx-auto relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-bms-red transition-colors" />
            <input
              type="text"
              placeholder="Search for Movies, Events, Plays, Sports and Activities"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 text-slate-900 border border-transparent rounded-md focus:bg-white focus:border-bms-red/30 focus:ring-4 focus:ring-bms-red/10 focus:outline-none text-sm placeholder:text-slate-500 transition-all font-medium"
            />
          </form>

          {/* User Actions */}
          <div className="flex items-center gap-4 shrink-0">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="flex items-center gap-2 hover:text-bms-red transition-colors">
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center">
                    <User className="w-4 h-4 text-slate-600 group-hover:text-bms-red" />
                  </div>
                  <span className="hidden sm:block font-medium text-sm text-slate-800">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="text-slate-500 hover:text-bms-red transition-colors ml-1" title="Logout">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="flex items-center gap-1 text-slate-600 hover:text-bms-red transition-colors text-sm font-medium">
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:block">Sign In</span>
                </Link>
                <Link to="/signup" className="bg-bms-red shadow-lg shadow-bms-red/20 hover:bg-bms-redHover text-white px-5 py-1.5 rounded text-sm font-bold transition-all transform hover:scale-105">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {!isScrolled && <PromoBanner />}
    </nav>
  );
};

export default Navbar;
