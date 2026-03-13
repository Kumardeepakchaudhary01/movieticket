import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getBookings } from '../utils/storage';
import { User, Ticket, Calendar, Clock, LogOut, CheckCircle2 } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const userBookings = getBookings(user.email);
    setBookings(userBookings.sort((a, b) => new Date(b.date) - new Date(a.date)));
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="bg-bms-bg min-h-screen">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Profile Details Sidebar */}
          <div className="w-full lg:w-96 shrink-0">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
              <div className="w-28 h-28 bg-bms-red rounded-full flex items-center justify-center mx-auto mb-5 border-4 border-white shadow-xl">
                <User className="w-14 h-14 text-white" />
              </div>
              <h2 className="text-3xl font-extrabold text-bms-textDark tracking-tight">{user.name}</h2>
              <p className="text-slate-500 mb-8 mt-1 font-medium">{user.email}</p>
              
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-slate-200 text-slate-600 hover:text-bms-red hover:bg-red-50 hover:border-red-200 transition-all font-bold shadow-sm hover:shadow"
              >
                <LogOut className="w-5 h-5" />
                Sign Out from Account
              </button>
            </div>
          </div>

          {/* Booking History */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-sm">
              <h2 className="text-3xl font-extrabold text-bms-textDark mb-8 flex items-center gap-3">
                <Ticket className="text-bms-red w-8 h-8" />
                My Ticket Bookings
              </h2>

              {bookings.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                  <Ticket className="w-16 h-16 text-slate-300 mx-auto mb-5" />
                  <h3 className="text-2xl font-bold text-slate-700">No bookings yet</h3>
                  <p className="text-slate-500 mt-2 text-lg">It looks empty here. Book a movie to populate your history.</p>
                  <button 
                    onClick={() => navigate('/')}
                    className="mt-8 px-8 py-3 bg-bms-red hover:bg-bms-redHover text-white rounded-xl font-bold transition-transform transform hover:-translate-y-1 shadow-lg shadow-bms-red/20 inline-block"
                  >
                    Browse Now Showing
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="flex flex-col sm:flex-row gap-6 bg-white p-5 rounded-2xl border border-slate-200 hover:border-bms-red/50 hover:shadow-md transition-all group">
                      <img 
                        src={booking.posterUrl} 
                        alt={booking.movieTitle} 
                        className="w-28 h-40 object-cover rounded-xl shadow-md mx-auto sm:mx-0 group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-2">
                            <h3 className="text-2xl font-bold text-bms-textDark group-hover:text-bms-red transition-colors">{booking.movieTitle}</h3>
                            <span className="self-start flex items-center gap-1.5 bg-green-50 text-green-600 text-xs px-3 py-1.5 rounded-full border border-green-200 font-bold uppercase tracking-wide">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Confirmed
                            </span>
                          </div>
                          <p className="text-slate-500 text-sm mt-2 font-medium">Booking ID: <span className="text-slate-700 font-mono tracking-wider font-bold">{booking.id}</span></p>
                          
                          <div className="flex flex-wrap items-center gap-5 mt-5 text-sm font-semibold text-slate-600">
                            <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full">
                              <Calendar className="w-4 h-4 text-bms-red" />
                              {booking.showDate || new Date(booking.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full">
                              <Clock className="w-4 h-4 text-bms-red" />
                              {booking.showTime || new Date(booking.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </div>
                          </div>
                        </div>

                        <div className="flex max-sm:flex-col justify-between items-start sm:items-end mt-6 pt-5 border-t border-slate-100 gap-4">
                          <div className="w-full">
                            <p className="text-xs text-slate-400 mb-2 font-bold uppercase tracking-wider">Seats Reserved ({booking.seats.length})</p>
                            <div className="flex flex-wrap gap-1.5">
                              {booking.seats.map(s => (
                                <span key={s.id} className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-1 rounded border border-slate-200">
                                  {s.id}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="sm:text-right shrink-0">
                            <p className="text-xs text-slate-400 mb-1 font-bold uppercase tracking-wider">Total Paid</p>
                            <p className="font-extrabold text-bms-textDark text-3xl tracking-tight">₹{booking.totalAmount.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Profile;
