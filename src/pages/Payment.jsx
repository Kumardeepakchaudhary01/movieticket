import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { saveBooking } from '../utils/storage';
import { CreditCard, CheckCircle2, Ticket, Smartphone, Calendar, Clock } from 'lucide-react';

const Payment = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bookingData, setBookingData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const data = sessionStorage.getItem('pendingBooking');
    if (!data) {
      navigate('/');
      return;
    }

    setBookingData(JSON.parse(data));
  }, [user, navigate]);

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      saveBooking({
        userEmail: user.email,
        movieId: bookingData.movie.id,
        movieTitle: bookingData.movie.title,
        posterUrl: bookingData.movie.posterUrl,
        seats: bookingData.seats,
        totalAmount: bookingData.totalAmount,
        paymentMethod: paymentMethod,
        showDate: bookingData.date,
        showTime: bookingData.time
      });
      
      sessionStorage.removeItem('pendingBooking');
      setLoading(false);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/profile');
      }, 3000);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 bg-bms-bg">
        <div className="bg-white p-10 rounded-2xl border border-green-100 shadow-xl text-center max-w-md w-full transform scale-105 transition-all">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-14 h-14 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-bms-textDark mb-3">Payment Successful!</h2>
          <p className="text-slate-500 mb-8 font-medium">Your tickets have been confirmed. Enjoy your movie!</p>
          <div className="flex items-center justify-center gap-2 text-bms-red font-bold">
            <Ticket className="w-5 h-5 animate-bounce" />
            <span>Redirecting to your tickets...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!bookingData) return null;

  return (
    <div className="bg-bms-bg min-h-screen">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-3xl lg:text-4xl font-extrabold text-bms-textDark mb-10 tracking-tight">Checkout Securely</h1>
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Payment Form */}
          <div className="flex-1 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-bms-textDark mb-6 flex items-center gap-3">
              Payment Options <span className="text-sm font-normal text-slate-400 ml-2">(Mock Mode)</span>
            </h2>

            {/* Payment Tabs */}
            <div className="flex gap-4 mb-8">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-all font-bold ${
                  paymentMethod === 'card' 
                    ? 'border-bms-red text-bms-red bg-red-50' 
                    : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white'
                }`}
              >
                <CreditCard className="w-6 h-6" />
                Credit/Debit Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-all font-bold ${
                  paymentMethod === 'upi' 
                    ? 'border-bms-red text-bms-red bg-red-50' 
                    : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white'
                }`}
              >
                <Smartphone className="w-6 h-6" />
                UPI
              </button>
            </div>
            
            <form onSubmit={handlePayment} className="space-y-5 transition-all">
              {paymentMethod === 'card' ? (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Card Number</label>
                    <input 
                      type="text" 
                      required
                      maxLength="19"
                      placeholder="0000 0000 0000 0000"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red text-slate-800 outline-none transition-all shadow-sm font-medium"
                    />
                  </div>
                  <div className="flex gap-5">
                    <div className="flex-1">
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Expiry Date</label>
                      <input 
                        type="text" 
                        required
                        placeholder="MM/YY"
                        maxLength="5"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red text-slate-800 outline-none transition-all shadow-sm font-medium"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">CVV</label>
                      <input 
                        type="text" 
                        required
                        placeholder="123"
                        maxLength="4"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red text-slate-800 outline-none transition-all shadow-sm font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Name on Card</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      defaultValue={user?.name || ''}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red text-slate-800 outline-none transition-all shadow-sm font-medium"
                    />
                  </div>
                </>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <p className="text-sm text-blue-800 font-medium">Enter your UPI ID and approve the payment request on your UPI app (Google Pay, PhonePe, Paytm, etc.)</p>
                  </div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">UPI ID / VPA</label>
                  <input 
                    type="text" 
                    required
                    placeholder="username@ybl"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-bms-red/20 focus:border-bms-red text-slate-800 outline-none transition-all shadow-sm font-medium"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-8 bg-bms-red hover:bg-bms-redHover text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-bms-red/30 flex justify-center items-center text-lg transform hover:-translate-y-1"
              >
                {loading ? (
                  <div className="w-7 h-7 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  `Pay ₹${bookingData.totalAmount.toFixed(2)}`
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[450px] bg-white rounded-2xl p-8 border border-slate-200 shadow-sm h-fit">
            <h2 className="text-xl font-bold text-bms-textDark mb-6 border-b border-slate-200 pb-6">Order Summary</h2>
            
            <div className="flex gap-5 mb-8">
              <img 
                src={bookingData.movie.posterUrl} 
                alt={bookingData.movie.title} 
                className="w-20 h-28 object-cover rounded-xl shadow-md border border-slate-200"
              />
              <div className="flex flex-col justify-center py-1">
                <h3 className="font-bold text-lg text-bms-textDark leading-tight">{bookingData.movie.title}</h3>
                <p className="text-slate-500 text-sm mt-1.5 font-medium mb-1.5">
                  {bookingData.seats.length} {bookingData.seats.length === 1 ? 'Seat' : 'Seats'}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 w-fit px-2.5 py-1 rounded-md border border-slate-200 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-bms-red" />
                  <span>{bookingData.date}</span>
                  <span className="text-slate-300 mx-0.5">|</span>
                  <Clock className="w-3.5 h-3.5 text-bms-red" />
                  <span>{bookingData.time}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                   {bookingData.seats.map(s => (
                     <span key={s.id} className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded uppercase font-bold border border-slate-200">
                       {s.id}
                     </span>
                   ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 text-sm border-b border-slate-200 pb-6 mb-6">
              <div className="flex justify-between text-slate-600 font-medium">
                <span>Tickets Subtotal</span>
                <span>₹{bookingData.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Convenience Fees</span>
                <span>₹0.00</span>
              </div>
            </div>

            <div className="flex justify-between items-center bg-red-50 p-5 rounded-xl border border-red-100">
              <span className="font-bold text-slate-800 text-lg">Total Amount</span>
              <span className="font-extrabold text-bms-red text-2xl">₹{bookingData.totalAmount.toFixed(2)}</span>
            </div>
            
            <p className="text-xs text-center text-slate-400 mt-6 font-medium">By proceeding, you agree to our Terms & Conditions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
