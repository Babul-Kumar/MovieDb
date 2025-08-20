import React from 'react';
import { MovieCard } from './MovieCard';
import { Movie } from '../types/movie';

interface MovieGridProps {
  movies: Movie[];
  watchlist: number[];
  onMovieClick: (movieId: number) => void;
  onToggleWatchlist: (movieId: number) => void;
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  watchlist,
  onMovieClick,
  onToggleWatchlist,
}) => {
  if (movies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-500 dark:text-gray-400">
          No movies found. Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isInWatchlist={watchlist.includes(movie.id)}
          onClick={() => onMovieClick(movie.id)}
          onToggleWatchlist={() => onToggleWatchlist(movie.id)}
        />
      ))}
    </div>
  );
};