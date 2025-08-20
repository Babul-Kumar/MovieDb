# 🎬 Movie Discovery Platform

A modern, feature-rich web application for discovering and exploring movies from The Movie Database (TMDB). Built with React, TypeScript, and Tailwind CSS for an exceptional user experience.

## ✨ Features

### 🎬 Movie Discovery
- **Multi-category browsing**: Popular, Top Rated, and Upcoming movies
- **Advanced search**: Real-time search across movie titles
- **Genre filtering**: Dynamic genre-based filtering with single-click selection
- **Sorting options**: Sort by popularity, release date, rating, or title
- **Responsive design**: Optimized for desktop, tablet, and mobile devices

### 📱 User Experience
- **Dark/Light mode**: Persistent theme preference with system detection
- **Personal watchlist**: Local storage-based movie collection management
- **Modal-based details**: Non-disruptive movie information viewing
- **Loading states**: Skeleton screens and spinners for perceived performance
- **Error handling**: Graceful fallbacks for API failures

### 🔍 Rich Movie Information
- **Detailed movie cards**: Posters, ratings, release dates, and overviews
- **Comprehensive details**: Runtime, budget, revenue, production companies
- **Cast and crew**: Complete credits with profile images
- **Video content**: Embedded YouTube trailers and promotional videos
- **External links**: IMDb integration and official websites

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd movie-discovery-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1** - UI library
- **TypeScript 5.5.3** - Type safety
- **Vite 5.4.2** - Build tool
- **Tailwind CSS 3.4.1** - Styling
- **Lucide React** - Icons

### API & Data
- **TMDB API** - Movie data source
- **Custom TypeScript service layer** - API integration
- **Local Storage** - Watchlist persistence

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── GenreFilter.tsx  # Genre selection interface
│   ├── Header.tsx      # Navigation and search
│   ├── LoadingSpinner.tsx # Loading states
│   ├── MovieCard.tsx   # Individual movie display
│   ├── MovieGrid.tsx   # Grid layout container
│   └── MovieModal.tsx  # Movie details modal
├── services/
│   └── tmdbApi.ts    # TMDB API service
├── types/
│   └── movie.ts      # TypeScript definitions
├── App.tsx           # Main application
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## 🎯 Usage Guide

### Browsing Movies
1. **Home Page**: View popular movies by default
2. **Categories**: Switch between Popular, Top Rated, and Upcoming
3. **Search**: Use the search bar to find specific movies
4. **Genres**: Filter movies by selecting genres from the filter panel

### Managing Your Watchlist
1. **Add to Watchlist**: Click the bookmark icon on any movie card
2. **View Watchlist**: Movies are marked with a filled bookmark icon
3. **Remove from Watchlist**: Click the bookmark icon again to remove

### Viewing Movie Details
1. **Click any movie card** to open detailed information
2. **Modal includes**: Full description, cast, crew, trailers, and more
3. **Close modal**: Click outside or use the close button

## 🎨 Customization

### Theme Configuration
- **Dark Mode**: Toggle between dark and light themes
- **System Preference**: Automatically detects system theme preference
- **Persistent**: Theme choice is saved to local storage

### API Configuration
To use your own TMDB API key:
1. Get your API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Replace the demo key in `src/services/tmdbApi.ts`:
   ```typescript
   const API_KEY = 'your-api-key-here';
   ```

## 🧪 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Development Features
- **Hot Module Replacement**: Instant updates during development
- **TypeScript Support**: Full type checking and IntelliSense
- **ESLint Integration**: Code quality and consistency
- **Responsive Design**: Mobile-first approach

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in `dist/` can be deployed to any static hosting service:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions for CI/CD

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the API
- [React](https://react.dev/) for the amazing UI library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Support

For support, email [your-email] or open an issue in the GitHub repository.
