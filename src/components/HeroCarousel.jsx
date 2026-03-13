import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useTrailer } from '../context/TrailerContext';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroCarousel = ({ movies }) => {
  const { openTrailer } = useTrailer();
  
  if (!movies || movies.length === 0) return null;

  return (
    <div className="w-full relative h-[60vh] md:h-[80vh] bg-[#000]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="w-full h-full hero-swiper"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id} className="w-full h-full relative">
            {/* Background Image Container with Gradient Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-full w-full">
              <img 
                src={movie.backdropUrl || movie.posterUrl} 
                alt={movie.title}
                className="w-full h-full object-cover object-center"
              />
              {/* Fade gradients - Dark gradient for text visibility without white washing */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 md:via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent z-10 w-full md:w-3/4 hidden md:block"></div>
              <div className="absolute inset-0 bg-black/20 z-10"></div>
            </div>

            {/* Content overlay */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end md:justify-center h-full pb-16 md:pb-0">
                <div className="w-full md:max-w-2xl transform transition-transform duration-700 translate-y-0">
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-2 md:mb-4 tracking-tight drop-shadow-lg">
                    {movie.title}
                  </h2>
                  
                  <div className="flex flex-wrap items-center gap-3 text-sm md:text-base text-slate-200 mb-4 md:mb-6 font-semibold">
                    <span className="bg-yellow-500/20 text-yellow-400 px-2.5 py-1 rounded backdrop-blur-md border border-yellow-500/30">
                      ★ {movie.rating}
                    </span>
                    <span>•</span>
                    <span className="text-white/90">{new Date(movie.releaseDate).getFullYear()}</span>
                    <span>•</span>
                    <span className="text-white/90">{movie.duration}</span>
                    <span>•</span>
                    <span className="text-white/90">{movie.language}</span>
                  </div>

                  <p className="text-slate-300 text-sm md:text-lg mb-8 line-clamp-3 md:line-clamp-4 leading-relaxed max-w-xl font-medium drop-shadow-md">
                    {movie.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link 
                      to={`/book/${movie.id}`}
                      className="px-8 py-3.5 bg-bms-red hover:bg-bms-redHover text-white font-bold rounded-lg transition-transform hover:scale-105 shadow-[0_0_20px_rgba(248,68,100,0.4)] flex items-center justify-center gap-2"
                    >
                      Book Tickets
                    </Link>
                    <button 
                      onClick={() => openTrailer(movie.trailerUrl)}
                      className="px-8 py-3.5 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold rounded-lg border border-white/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                      Watch Trailer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Add custom styles for swiper pagination */}
      <style>{`
        .hero-swiper .swiper-pagination-bullet { width: 10px; height: 10px; background: rgba(255,255,255,0.5); opacity: 1; margin: 0 6px !important; }
        .hero-swiper .swiper-pagination-bullet-active { background: #F84464; width: 30px; border-radius: 5px; }
        .hero-swiper .swiper-button-next, .hero-swiper .swiper-button-prev { color: white; text-shadow: 0 2px 10px rgba(0,0,0,0.5); transform: scale(0.8); }
        .hero-swiper .swiper-button-next:hover, .hero-swiper .swiper-button-prev:hover { color: #F84464; }
      `}</style>
    </div>
  );
};

export default HeroCarousel;
