import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { movies } from '../data/movies';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import SeatMap from '../components/SeatMap';
import { ArrowLeft, ArrowRight, Info, Calendar, Clock } from 'lucide-react';

const SeatSelection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const movie = movies.find(m => m.id === id);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const mockDates = [
    { id: 'd1', day: 'Today', date: '14 Mar' },
    { id: 'd2', day: 'Tomorrow', date: '15 Mar' },
    { id: 'd3', day: 'Saturday', date: '16 Mar' }
  ];
  const mockTimes = ['10:30 AM', '01:15 PM', '05:00 PM', '09:30 PM'];
  
  const [selectedDate, setSelectedDate] = useState(mockDates[0].id);
  const [selectedTime, setSelectedTime] = useState(mockTimes[0]);

  if (!movie) {
    return <div className="p-8 text-center text-bms-textDark text-2xl bg-bms-bg min-h-screen">Movie not found</div>;
  }

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleProceedToPayment = () => {
    if (selectedSeats.length === 0) return;
    
    sessionStorage.setItem('pendingBooking', JSON.stringify({
      movie,
      seats: selectedSeats,
      totalAmount: totalPrice,
      date: mockDates.find(d => d.id === selectedDate).date,
      time: selectedTime
    }));
    
    if (!user) {
      toastInfo("Please log in to proceed with payment.", 4000);
      navigate('/login');
      return;
    }

    navigate('/payment');
  };

  return (
    <div className="bg-bms-bg min-h-[90vh]">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col xl:flex-row gap-8">
        
        {/* Left side: Seat Map */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-200 flex items-center gap-4 bg-slate-50">
            <Link to={`/movie/${movie.id}`} className="text-slate-500 hover:text-bms-red transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-bms-textDark">{movie.title}</h1>
              <p className="text-bms-red text-sm font-bold mt-1 uppercase tracking-wide">Select date, time & seats</p>
            </div>
          </div>

          {/* Date and Time Selection */}
          <div className="p-6 border-b border-slate-200 bg-white">
            <div className="mb-6">
              <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2"><Calendar className="w-4 h-4"/> Select Date</h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {mockDates.map(date => (
                  <button
                    key={date.id}
                    onClick={() => setSelectedDate(date.id)}
                    className={`flex flex-col items-center justify-center min-w-[70px] py-2 rounded-xl border-2 transition-all ${
                      selectedDate === date.id 
                        ? 'border-bms-red bg-bms-red text-white shadow-md' 
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-bms-red/50 hover:bg-red-50'
                    }`}
                  >
                    <span className={`text-[11px] uppercase font-bold tracking-wider ${selectedDate === date.id ? 'text-white/90' : 'text-slate-400'}`}>{date.day}</span>
                    <span className="text-lg font-black mt-0.5 leading-none">{date.date.split(' ')[0]}</span>
                    <span className={`text-[10px] uppercase font-bold ${selectedDate === date.id ? 'text-white/80' : 'text-slate-400'}`}>{date.date.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2"><Clock className="w-4 h-4"/> Select Time Format</h3>
              <div className="flex flex-wrap gap-3">
                {mockTimes.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${
                      selectedTime === time 
                        ? 'border-bms-red text-bms-red bg-red-50 shadow-sm' 
                        : 'border-slate-200 text-slate-600 hover:border-bms-red/50 hover:text-bms-red hover:bg-red-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex-1 p-6 md:p-12 flex items-center justify-center bg-slate-50/50">
            <SeatMap 
              movieId={movie.id} 
              selectedSeats={selectedSeats} 
              onSeatToggle={setSelectedSeats} 
            />
          </div>
        </div>

        {/* Right side: Summary */}
        <div className="w-full xl:w-[400px] shrink-0 flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm sticky top-24">
            <div className="flex gap-6 mb-8 pb-8 border-b border-slate-200">
              <img 
                src={movie.posterUrl} 
                alt={movie.title} 
                className="w-24 h-36 object-cover rounded-xl shadow-md border border-slate-200"
              />
              <div className="flex flex-col justify-center">
                <h3 className="font-bold text-xl text-bms-textDark mb-2">{movie.title}</h3>
                <p className="text-slate-500 text-sm font-medium mb-1.5">{movie.language} • {movie.duration}</p>
                <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700 bg-slate-100 w-fit px-2.5 py-1 rounded-lg border border-slate-200">
                  <Calendar className="w-4 h-4 text-bms-red" />
                  <span>{mockDates.find(d => d.id === selectedDate)?.date}</span>
                  <span className="text-slate-300 mx-0.5">|</span>
                  <Clock className="w-4 h-4 text-bms-red" />
                  <span>{selectedTime}</span>
                </div>
                <div className="mt-3 text-xs bg-slate-50 text-slate-600 inline-block px-3 py-1.5 rounded-full border border-slate-200 font-bold whitespace-wrap w-fit">
                  {movie.genre.join(', ')}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <h4 className="font-bold text-bms-textDark text-lg">Booking Summary</h4>
              
              <div className="flex items-start justify-between text-slate-600">
                <span className="font-medium">Selected Seats ({selectedSeats.length})</span>
                <div className="flex flex-wrap gap-1.5 max-w-[50%] justify-end">
                  {selectedSeats.length > 0 ? (
                    selectedSeats.map(s => (
                      <span key={s.id} className="text-xs font-bold bg-slate-100 border border-slate-200 text-slate-700 px-2 py-1 rounded">
                        {s.id}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-slate-400 border border-dashed border-slate-300 px-3 py-1 rounded">None</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center text-slate-600">
                <span className="font-medium">Ticketing Price</span>
                <span className="font-medium">₹250.00</span>
              </div>

              <div className="border-t border-slate-200 pt-5 mt-5 flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                <span className="font-bold text-slate-700 text-lg">Amount Payable</span>
                <span className="font-extrabold text-bms-red text-2xl">₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {!user && (
              <div className="mt-6 flex items-start gap-3 text-amber-600 bg-amber-50 p-4 rounded-xl border border-amber-200 text-sm shadow-sm">
                <Info className="w-5 h-5 shrink-0" />
                <p className="font-medium tracking-wide">You must be logged in to proceed to payment.</p>
              </div>
            )}

            <button
              onClick={handleProceedToPayment}
              disabled={selectedSeats.length === 0}
              className={`w-full mt-8 py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-300 shadow-md ${
                selectedSeats.length > 0 
                  ? 'bg-bms-red hover:bg-bms-redHover text-white shadow-bms-red/30 transform hover:-translate-y-1' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              <span className="text-lg">Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
