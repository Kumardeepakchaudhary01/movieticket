import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, Star, Calendar, Clock, ArrowLeft } from 'lucide-react';
import { movies } from '../data/movies';
import { useTrailer } from '../context/TrailerContext';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { openTrailer } = useTrailer();
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-bms-textDark bg-bms-bg">
        <h2 className="text-2xl font-bold mb-4">Movie not found</h2>
        <button onClick={() => navigate('/')} className="text-bms-red hover:text-bms-redHover flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="pb-12 bg-bms-bg min-h-screen">
      {/* Hero Banner Backdrop */}
      <div className="relative h-[40vh] md:h-[60vh] w-full bg-slate-900">
        <button 
          onClick={() => navigate('/')} 
          className="absolute top-6 left-4 md:top-8 md:left-8 xl:left-12 z-50 flex items-center gap-2 text-white bg-black/40 hover:bg-black/80 backdrop-blur-md px-4 py-2 rounded-lg font-bold transition-all shadow-xl"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </button>
        <img 
          src={movie.backdropUrl || movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover object-center opacity-60 md:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bms-bg via-transparent to-transparent z-10" />
      </div>

      {/* Content Layer */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-30 -mt-32 md:-mt-48 flex flex-col md:flex-row gap-8 lg:gap-12">
        
        {/* Poster */}
        <div className="w-48 md:w-72 lg:w-80 shrink-0 mx-auto md:mx-0">
          <img 
            src={movie.posterUrl} 
            alt={movie.title} 
            className="w-full rounded-2xl shadow-2xl border-4 border-white hover:scale-105 transition-transform duration-500 bg-white"
          />
        </div>

        {/* Details */}
        <div className="flex-1 pt-4 md:pt-16 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-bms-textDark md:text-white mb-4 tracking-tight drop-shadow-sm">{movie.title}</h1>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-700 md:text-slate-200 text-sm mb-6 font-semibold">
            <span className="flex items-center gap-1">
              <Star className="w-6 h-6 text-bms-red fill-current drop-shadow-sm" />
              <span className="font-bold text-bms-textDark md:text-white text-xl">{movie.rating}</span>
            </span>
            <span className="opacity-50">•</span>
            <span className="flex items-center gap-1 bg-white md:bg-white/20 backdrop-blur-md px-3 py-1 rounded border border-slate-200 md:border-white/20 shadow-sm md:shadow-none">
              <Clock className="w-4 h-4 text-slate-500 md:text-white" />
              {movie.duration}
            </span>
            <span className="opacity-50">•</span>
            <span className="flex items-center gap-1 bg-white md:bg-white/20 backdrop-blur-md px-3 py-1 rounded border border-slate-200 md:border-white/20 shadow-sm md:shadow-none">
              <Calendar className="w-4 h-4 text-slate-500 md:text-white" />
              {new Date(movie.releaseDate).getFullYear()}
            </span>
            <span className="opacity-50">•</span>
            <span className="bg-white md:bg-white/20 backdrop-blur-md px-3 py-1 rounded border border-slate-200 md:border-white/20 shadow-sm md:shadow-none">{movie.language}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-8">
            {movie.genre.map(g => (
              <span key={g} className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-sm font-bold text-slate-700 shadow-sm text-center">
                {g}
              </span>
            ))}
          </div>

          <div className="mb-10 max-w-3xl mx-auto md:mx-0">
            <h3 className="text-xl font-bold text-bms-textDark mb-3">About the Movie</h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              {movie.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <Link 
              to={`/book/${movie.id}`}
              className="w-full sm:w-auto px-10 py-4 bg-bms-red hover:bg-bms-redHover text-white font-bold rounded-xl transition-all shadow-xl shadow-bms-red/30 flex items-center justify-center gap-2 transform hover:scale-105 text-lg"
            >
              Book Tickets
            </Link>
            <button 
              onClick={() => openTrailer(movie.trailerUrl)}
              className="w-full sm:w-auto px-10 py-4 bg-white hover:bg-slate-50 text-bms-textDark font-bold rounded-xl transition-colors border-2 border-slate-200 flex items-center justify-center gap-2 shadow-sm text-lg"
            >
              <Play className="w-5 h-5 fill-current" /> Watch Trailer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
