import React from 'react';
import { X, Star, Calendar, Clock, Heart, Play, Users, Award } from 'lucide-react';
import { MovieDetails } from '../types/movie';
import { tmdbApi } from '../services/tmdbApi';

interface MovieModalProps {
  movie: MovieDetails;
  isInWatchlist: boolean;
  onClose: () => void;
  onToggleWatchlist: () => void;
}

export const MovieModal: React.FC<MovieModalProps> = ({
  movie,
  isInWatchlist,
  onClose,
  onToggleWatchlist,
}) => {
  const trailer = movie.videos.results.find(
    video => video.type === 'Trailer' && video.site === 'YouTube'
  );

  const director = movie.credits.crew.find(person => person.job === 'Director');
  const mainCast = movie.credits.cast.slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-200"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Hero Section */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={tmdbApi.getImageUrl(movie.backdrop_path, 'w1280')}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="text-lg text-gray-300 italic">{movie.tagline}</p>
            )}
          </div>
        </div>

        <div className="p-6">
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={onToggleWatchlist}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isInWatchlist
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-red-600 hover:text-white text-gray-700 dark:text-gray-300'
              }`}
            >
              <Heart className={`w-5 h-5 ${isInWatchlist ? 'fill-current' : ''}`} />
              <span>{isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}</span>
            </button>
            
            {trailer && (
              <a
                href={tmdbApi.getYouTubeUrl(trailer.key)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200"
              >
                <Play className="w-5 h-5" />
                <span>Watch Trailer</span>
              </a>
            )}
          </div>

          {/* Movie Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Overview</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {movie.overview}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {movie.vote_average.toFixed(1)}/10
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {movie.vote_count.toLocaleString()} votes
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Release Date</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(movie.release_date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Runtime</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {movie.runtime} minutes
                  </p>
                </div>
              </div>

              {director && (
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-orange-500" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Director</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {director.name}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cast */}
          {mainCast.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Cast</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {mainCast.map((actor) => (
                  <div key={actor.id} className="text-center">
                    <div className="aspect-square mb-2 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
                      <img
                        src={tmdbApi.getImageUrl(actor.profile_path, 'w185')}
                        alt={actor.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                      {actor.name}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {actor.character}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};