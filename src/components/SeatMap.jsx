import { useState, useEffect } from 'react';
import { Armchair } from 'lucide-react';

const generateMockSeats = (rows = 10, cols = 12, seedStr) => {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed += seedStr.charCodeAt(i);
  }
  
  const random = () => {
    let x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  const layout = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const isBooked = random() < 0.3;
      row.push({
        id: `${String.fromCharCode(65 + r)}${c + 1}`,
        row: String.fromCharCode(65 + r),
        number: c + 1,
        status: isBooked ? 'booked' : 'available',
        price: 250 // Changed to INR 250
      });
    }
    layout.push(row);
  }
  return layout;
};

const SeatMap = ({ movieId, selectedSeats, onSeatToggle, maxSeats = 10 }) => {
  const [seats, setSeats] = useState([]);

  useEffect(() => {
    if (movieId) {
      setSeats(generateMockSeats(10, 12, movieId));
    }
  }, [movieId]);

  const handleSeatClick = (seat) => {
    if (seat.status === 'booked') return;

    const isSelected = selectedSeats.some(s => s.id === seat.id);
    
    if (isSelected) {
      onSeatToggle(selectedSeats.filter(s => s.id !== seat.id));
    } else {
      if (selectedSeats.length >= maxSeats) {
        alert(`You can only select up to ${maxSeats} seats.`);
        return;
      }
      onSeatToggle([...selectedSeats, seat]);
    }
  };

  if (seats.length === 0) return <div>Loading seats...</div>;

  return (
    <div className="flex flex-col items-center select-none overflow-x-auto pb-4 hide-scrollbar w-full">
      {/* Screen Curve */}
      <div className="w-full max-w-2xl mb-16 relative flex flex-col items-center">
        <div className="w-full h-8 border-t-[8px] border-slate-300 rounded-[50%] shadow-[0_-10px_20px_rgba(0,0,0,0.05)]"></div>
        <p className="text-slate-400 text-sm mt-4 uppercase tracking-[0.5em] font-bold">Screen This Way</p>
      </div>

      <div className="flex flex-col gap-3 md:gap-4 lg:gap-5 bg-white p-6 md:p-10 rounded-2xl border border-slate-200 shadow-sm">
        {seats.map((row, rIndex) => (
          <div key={rIndex} className="flex items-center gap-3 sm:gap-6">
            {/* Row Label */}
            <span className="w-6 text-center text-slate-500 font-bold text-sm">
              {row[0].row}
            </span>
            
            <div className="flex items-center gap-2 sm:gap-3">
              {row.map((seat, cIndex) => {
                const isAisle = cIndex === 5;
                const isSelected = selectedSeats.some(s => s.id === seat.id);
                
                let seatColor = "text-bms-red border-slate-300 hover:border-bms-red hover:bg-red-50 bg-white shadow-sm";
                
                if (seat.status === 'booked') {
                  seatColor = "text-slate-300 bg-slate-100 border-transparent cursor-not-allowed shadow-none";
                } else if (isSelected) {
                  seatColor = "text-white bg-bms-red border-bms-red shadow-lg shadow-bms-red/30";
                }

                return (
                  <div key={seat.id} className={`flex items-center ${isAisle ? 'mr-8 sm:mr-12' : ''}`}>
                    <button
                      onClick={() => handleSeatClick(seat)}
                      disabled={seat.status === 'booked'}
                      className={`relative w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-t-xl rounded-b-md flex items-center justify-center border transition-all duration-200 ${seatColor} group`}
                      title={`${seat.row}${seat.number} - ₹${seat.price}`}
                    >
                      <Armchair className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 ${isSelected ? 'fill-current' : ''}`} strokeWidth={1.5} />
                    </button>
                  </div>
                );
              })}
            </div>
            
            {/* Row Label Right */}
            <span className="w-6 text-center text-slate-500 font-bold text-sm">
              {row[0].row}
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-12 bg-white py-4 px-8 rounded-full border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md border border-slate-300 bg-white flex items-center justify-center text-bms-red">
             <Armchair className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold text-slate-700">Available</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md border border-bms-red bg-bms-red flex items-center justify-center text-white">
             <Armchair className="w-4 h-4 fill-current" />
          </div>
          <span className="text-sm font-bold text-slate-700">Selected</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md border border-transparent bg-slate-100 flex items-center justify-center text-slate-300">
             <Armchair className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold text-slate-700">Sold</span>
        </div>
      </div>
    </div>
  );
};

export default SeatMap;
