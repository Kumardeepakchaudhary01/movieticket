import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
  return (
    <div className="group relative bg-bms-card rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-slate-200">
      <div className="aspect-[2/3] overflow-hidden relative">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
          loading="lazy"
        />
        {/* Subtle overlay to make text pop if needed, but here we mainly use it for the button */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <Link
            to={`/book/${movie.id}`}
            className="w-full bg-bms-red shadow-lg shadow-bms-red/40 hover:bg-bms-redHover text-white text-center font-bold py-2.5 rounded-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 block"
          >
            Book Now
          </Link>
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col bg-bms-card">
        <h3 className="font-bold text-lg text-bms-textDark truncate group-hover:text-bms-red transition-colors" title={movie.title}>
          <Link to={`/movie/${movie.id}`}>
            {movie.title}
          </Link>
        </h3>
        
        <div className="flex items-center mt-2 text-sm text-bms-textGray font-medium">
          <Star className="w-4 h-4 text-bms-red fill-current mr-1 drop-shadow-md" />
          <span className="text-slate-700 font-bold text-sm">{movie.rating}</span>
          <span className="mx-2 text-slate-300">•</span>
          <span>{movie.duration}</span>
        </div>

        <div className="mt-3 text-sm text-slate-500 truncate flex-1">
          {movie.genre.join(', ')}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
