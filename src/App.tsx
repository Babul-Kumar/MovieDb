import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MovieGrid } from './components/MovieGrid';
import { GenreFilter } from './components/GenreFilter';
import { MovieModal } from './components/MovieModal';
import { LoadingSpinner } from './components/LoadingSpinner';
import { tmdbApi } from './services/tmdbApi';
import { Movie, Genre, MovieDetails } from './types/movie';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true' || 
             (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return true;
  });
  const [watchlist, setWatchlist] = useState<number[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('watchlist');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [currentCategory, setCurrentCategory] = useState('popular');
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity.desc');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      handleSearch(searchQuery);
    } else {
      loadMovies();
    }
  }, [currentCategory, selectedGenre, sortBy, searchQuery]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [moviesData, genresData] = await Promise.all([
        tmdbApi.getPopularMovies(),
        tmdbApi.getGenres()
      ]);
      setMovies(moviesData.results);
      setGenres(genresData.genres);
    } catch (error) {
      console.error('Failed to load initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMovies = async () => {
    try {
      setLoading(true);
      let moviesData;
      
      if (selectedGenre) {
        moviesData = await tmdbApi.getMoviesByGenre(selectedGenre, sortBy);
      } else {
        switch (currentCategory) {
          case 'top_rated':
            moviesData = await tmdbApi.getTopRatedMovies();
            break;
          case 'upcoming':
            moviesData = await tmdbApi.getUpcomingMovies();
            break;
          default:
            moviesData = await tmdbApi.getPopularMovies();
        }
      }
      
      setMovies(moviesData.results);
    } catch (error) {
      console.error('Failed to load movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      if (query.trim()) {
        const searchResults = await tmdbApi.searchMovies(query);
        setMovies(searchResults.results);
      } else {
        loadMovies();
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const openMovieDetails = async (movieId: number) => {
    try {
      const movieDetails = await tmdbApi.getMovieDetails(movieId);
      setSelectedMovie(movieDetails);
    } catch (error) {
      console.error('Failed to load movie details:', error);
    }
  };

  const toggleWatchlist = (movieId: number) => {
    setWatchlist(prev => 
      prev.includes(movieId) 
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  const handleCategoryChange = (category: string) => {
    setCurrentCategory(category);
    setSelectedGenre(null);
    setSearchQuery('');
  };

  const handleGenreChange = (genreId: number | null) => {
    setSelectedGenre(genreId);
    setSearchQuery('');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
        currentCategory={currentCategory}
        onCategoryChange={handleCategoryChange}
      />
      
      <main className="container mx-auto px-4 py-8">
        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onGenreChange={handleGenreChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        
        {loading ? (
          <LoadingSpinner />
        ) : (
          <MovieGrid
            movies={movies}
            watchlist={watchlist}
            onMovieClick={openMovieDetails}
            onToggleWatchlist={toggleWatchlist}
          />
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          isInWatchlist={watchlist.includes(selectedMovie.id)}
          onClose={() => setSelectedMovie(null)}
          onToggleWatchlist={() => toggleWatchlist(selectedMovie.id)}
        />
      )}
    </div>
  );
}

export default App;