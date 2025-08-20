import React from 'react';
import { Star, Heart, Calendar } from 'lucide-react';
import { Movie } from '../types/movie';
import { tmdbApi } from '../services/tmdbApi';

interface MovieCardProps {
  movie: Movie;
  isInWatchlist: boolean;
  onClick: () => void;
  onToggleWatchlist: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isInWatchlist,
  onClick,
  onToggleWatchlist,
}) => {
  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWatchlist();
  };

  return (
    <div
      className="group relative bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      {/* Watchlist Heart */}
      <button
        onClick={handleWatchlistClick}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-200 ${
          isInWatchlist
            ? 'bg-red-500 text-white shadow-lg scale-110'
            : 'bg-black/50 text-white hover:bg-red-500 hover:scale-110'
        }`}
      >
        <Heart className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
      </button>

      {/* Movie Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={tmdbApi.getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Movie Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 leading-tight">
          {movie.title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 mb-2">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date(movie.release_date).getFullYear()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3">
          {movie.overview}
        </p>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
};