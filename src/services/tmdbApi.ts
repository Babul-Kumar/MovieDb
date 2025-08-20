import { ApiResponse, Movie, Genre, MovieDetails } from '../types/movie';

const API_KEY = '4e44d9029b1270a757cddc766a1bcb63'; // Demo key - replace with your own
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

class TMDBApi {
  private async request<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.append('api_key', API_KEY);
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }
    
    return response.json();
  }

  async getPopularMovies(): Promise<ApiResponse<Movie>> {
    return this.request<ApiResponse<Movie>>('/movie/popular');
  }

  async getTopRatedMovies(): Promise<ApiResponse<Movie>> {
    return this.request<ApiResponse<Movie>>('/movie/top_rated');
  }

  async getUpcomingMovies(): Promise<ApiResponse<Movie>> {
    return this.request<ApiResponse<Movie>>('/movie/upcoming');
  }

  async getGenres(): Promise<{ genres: Genre[] }> {
    return this.request<{ genres: Genre[] }>('/genre/movie/list');
  }

  async getMoviesByGenre(genreId: number, sortBy: string = 'popularity.desc'): Promise<ApiResponse<Movie>> {
    return this.request<ApiResponse<Movie>>('/discover/movie', {
      with_genres: genreId.toString(),
      sort_by: sortBy
    });
  }

  async searchMovies(query: string): Promise<ApiResponse<Movie>> {
    return this.request<ApiResponse<Movie>>('/search/movie', {
      query: encodeURIComponent(query)
    });
  }

  async getMovieDetails(movieId: number): Promise<MovieDetails> {
    return this.request<MovieDetails>(`/movie/${movieId}`, {
      append_to_response: 'credits,videos'
    });
  }

  getImageUrl(path: string | null, size: string = 'w500'): string {
    if (!path) return '/api/placeholder/300/450';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  }

  getYouTubeUrl(key: string): string {
    return `https://www.youtube.com/embed/${key}`;
  }
}

export const tmdbApi = new TMDBApi();