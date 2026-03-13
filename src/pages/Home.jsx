import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { movies } from '../data/movies';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';
import HeroCarousel from '../components/HeroCarousel';
import SkeletonCard from '../components/SkeletonCard';
import { Filter, Sparkles, Coffee, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  // Fake network delay for premium feel
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedGenre]);

  const allGenres = useMemo(() => {
    const genres = new Set();
    movies.forEach(m => m.genre.forEach(g => genres.add(g)));
    return ['All', ...Array.from(genres)].sort();
  }, []);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
  }, [searchQuery, selectedGenre]);

  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const newReleases = [...movies].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)).slice(0, 8);
  const heroMovies = [...movies].slice(0, 5); // first 5 for the big slider

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good Morning", icon: <Coffee className="w-5 h-5 text-amber-600" /> };
    if (hour < 17) return { text: "Good Afternoon", icon: <Sun className="w-5 h-5 text-amber-500" /> };
    return { text: "Good Evening", icon: <Moon className="w-5 h-5 text-indigo-400" /> };
  };

  const greeting = getGreeting();

  return (
    <div className="w-full bg-bms-bg min-h-screen">
      
      {/* Search results hide hero slider, otherwise show it */}
      {!searchQuery && selectedGenre === 'All' && (
        <HeroCarousel movies={heroMovies} />
      )}

      {/* Smart Personalized Greeting */}
      <div className="bg-white border-b border-slate-100 flex items-center justify-center py-4 relative z-20">
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-6 py-2 rounded-full shadow-sm">
          {greeting.icon}
          <span className="text-slate-600 font-medium">
            {greeting.text}, <span className="font-bold text-bms-textDark">{user ? user.name.split(' ')[0] : 'Movie Buff'}</span>! 
          </span>
          <span className="text-sm text-slate-400 font-medium hidden sm:inline-block ml-2 border-l border-slate-300 pl-4">
            Ready for your next cinematic adventure?
          </span>
          <Sparkles className="w-4 h-4 text-bms-red animate-pulse hidden sm:inline-block" />
        </div>
      </div>

      {/* Genre Categories Bar */}
      <div className="bg-white border-b border-slate-200 shadow-sm relative z-20">
        <div className="w-full px-4 md:px-8 py-3 flex flex-wrap gap-2 md:gap-4 items-center justify-center sm:justify-start">
          <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
          {allGenres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                selectedGenre === genre
                  ? 'bg-bms-red text-white shadow-lg shadow-bms-red/30 border-bms-red'
                  : 'text-slate-600 hover:text-bms-red hover:bg-red-50 bg-white border-slate-200'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full px-4 md:px-8 py-8 space-y-12">
        {/* Main Content Area */}
        {searchQuery || selectedGenre !== 'All' ? (
          <section>
            <h2 className="text-2xl font-bold text-bms-textDark mb-6">
              {searchQuery ? `Search Results for "${searchQuery}"` : `${selectedGenre} Movies`}
            </h2>
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-6">
                {[...Array(10)].map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : filteredMovies.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-6">
                {filteredMovies.map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-xl border border-slate-200 flex flex-col items-center">
                <span className="text-6xl mb-4">🎬</span>
                <p className="text-xl text-slate-800 font-medium">No movies found matching your criteria.</p>
                <p className="text-slate-500 mt-2">Try adjusting your filters or search query.</p>
              </div>
            )}
          </section>
        ) : (
          <>
            <section>
              <Carousel movies={newReleases} title="Recommended Movies" autoPlay={true} isLoading={isLoading} />
            </section>
            <section>
              <Carousel movies={topRated} title="Top Rated Picks" isLoading={isLoading} />
            </section>
            <section>
              <h2 className="text-2xl font-bold text-bms-textDark mb-6">Explore All Movies</h2>
              {isLoading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-6">
                  {[...Array(14)].map((_, i) => <SkeletonCard key={i} />)}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-6">
                  {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
