import { Percent, Tag } from 'lucide-react';

const PromoBanner = () => {
  return (
    <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-bms-textDark overflow-hidden py-3 relative border-b border-indigo-950/50 shadow-inner">
      <div className="flex w-max animate-marquee whitespace-nowrap items-center hover:pause hover:cursor-crosshair">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="flex items-center gap-2 text-white/90 font-bold text-sm tracking-wide mr-16">
              <Percent className="w-4 h-4 text-emerald-400" />
              GET 50% OFF WITH HDFC CREDIT CARDS. USE CODE: <span className="bg-indigo-950/50 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-mono">HDFC50</span>
            </span>
            <span className="flex items-center gap-2 text-white/90 font-bold text-sm tracking-wide mr-16">
              <Tag className="w-4 h-4 text-amber-400" />
              BUY 1 GET 1 FREE ON WEEKEND SHOWS. USE CODE: <span className="bg-indigo-950/50 text-amber-400 px-2 py-0.5 rounded border border-amber-500/30 font-mono">BOGO</span>
            </span>
            <span className="flex items-center gap-2 text-red-100 font-bold text-sm tracking-wide mr-16">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
              LIMITED TIME: ZERO CONVENIENCE FEES ON UPI PAYMENTS
            </span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee.pause {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default PromoBanner;
