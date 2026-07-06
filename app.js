// Movie Database (Hardcoded for demonstration)
const movies = [
    {
        id: 1,
        title: "Interstellar Journey",
        director: "Elena Vance",
        genres: ["Sci-Fi", "Drama", "Adventure"],
        image: "https://picsum.photos/seed/cine1/800/800"
    },
    {
        id: 2,
        title: "The Silent Echo",
        director: "Marcus Thorne",
        genres: ["Thriller", "Mystery", "Crime"],
        image: "https://picsum.photos/seed/cine2/800/800"
    },
    {
        id: 3,
        title: "Neon Nights",
        director: "Sarah Chen",
        genres: ["Action", "Sci-Fi", "Cyberpunk"],
        image: "https://picsum.photos/seed/cine3/800/800"
    },
    {
        id: 4,
        title: "Heartstrings",
        director: "David Miller",
        genres: ["Romance", "Drama", "Comedy"],
        image: "https://picsum.photos/seed/cine4/800/800"
    },
    {
        id: 5,
        title: "The Last Samurai",
        director: "Kenji Sato",
        genres: ["Action", "History", "Drama"],
        image: "https://picsum.photos/seed/cine5/800/800"
    },
    {
        id: 6,
        title: "Laugh Out Loud",
        director: "Jenny Sparks",
        genres: ["Comedy", "Family"],
        image: "https://picsum.photos/seed/cine6/800/800"
    },
    {
        id: 7,
        title: "Deep Blue Mystery",
        director: "Arthur Pendelton",
        genres: ["Documentary", "Mystery"],
        image: "https://picsum.photos/seed/cine7/800/800"
    },
    {
        id: 8,
        title: "Galactic Wars",
        director: "Elena Vance",
        genres: ["Action", "Sci-Fi", "Adventure"],
        image: "https://picsum.photos/seed/cine8/800/800"
    },
    {
        id: 9,
        title: "Midnight in Paris",
        director: "Luc Dubois",
        genres: ["Romance", "Fantasy", "Comedy"],
        image: "https://picsum.photos/seed/cine9/800/800"
    },
    {
        id: 10,
        title: "Shadows of the Past",
        director: "Marcus Thorne",
        genres: ["Horror", "Thriller", "Mystery"],
        image: "https://picsum.photos/seed/cine10/800/800"
    }
];


// State
let selectedGenres = new Set();
let allGenres = [];

// DOM Elements
const genreContainer = document.getElementById('genre-container');
const recommendBtn = document.getElementById('recommend-btn');
const movieGrid = document.getElementById('movie-grid');
const emptyState = document.getElementById('empty-state');
const sectionTitle = document.getElementById('section-title');

// Initialize Application
function init() {
    extractGenres();
    renderGenres();
    renderMovies(movies); // Show all movies initially
    
    recommendBtn.addEventListener('click', generateRecommendations);
}

// Extract unique genres from movie database
function extractGenres() {
    const genresSet = new Set();
    movies.forEach(movie => {
        movie.genres.forEach(genre => genresSet.add(genre));
    });
    allGenres = Array.from(genresSet).sort();
}

// Render genre tags
function renderGenres() {
    genreContainer.innerHTML = '';
    allGenres.forEach(genre => {
        const tag = document.createElement('div');
        tag.className = 'genre-tag';
        tag.textContent = genre;
        
        tag.addEventListener('click', () => {
            if (selectedGenres.has(genre)) {
                selectedGenres.delete(genre);
                tag.classList.remove('selected');
            } else {
                selectedGenres.add(genre);
                tag.classList.add('selected');
            }
        });
        
        genreContainer.appendChild(tag);
    });
}

// Generate recommendations based on content-based filtering
function generateRecommendations() {
    if (selectedGenres.size === 0) {
        // If no genres selected, show all but maybe alert user
        sectionTitle.textContent = "All Movies (Select genres to filter)";
        renderMovies(movies);
        return;
    }

    sectionTitle.textContent = "Top Picks For You";
    
    // Calculate match score for each movie
    const scoredMovies = movies.map(movie => {
        let matchCount = 0;
        movie.genres.forEach(genre => {
            if (selectedGenres.has(genre)) {
                matchCount++;
            }
        });
        
        // Score is percentage of selected genres that are in the movie, or percentage of movie genres that match?
        // Let's use simple match count, and normalize it as a Match Percentage based on selected genres length
        // but cap it at 100%. Actually, (matchCount / selectedGenres.size) * 100 is good, but if a movie has 1 matching genre out of 1 selected, it's 100%.
        
        const matchPercentage = selectedGenres.size > 0 ? Math.round((matchCount / selectedGenres.size) * 100) : 0;
        
        return {
            ...movie,
            matchScore: matchCount,
            matchPercentage: matchPercentage
        };
    });

    // Filter out movies with 0 score, then sort descending by score
    const recommendedMovies = scoredMovies
        .filter(m => m.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore);

    renderMovies(recommendedMovies, true);
}

// Render movies to the DOM
function renderMovies(moviesToRender, showMatchBadge = false) {
    movieGrid.innerHTML = '';
    
    if (moviesToRender.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        
        moviesToRender.forEach((movie, index) => {
            const card = document.createElement('div');
            card.className = 'movie-card animate-fade-in';
            card.style.animationDelay = `${index * 0.05}s`;
            
            // Build genres HTML
            const genresHtml = movie.genres.map(g => `<span class="genre-badge">${g}</span>`).join('');
            
            // Build match badge HTML if applicable
            const matchBadgeHtml = showMatchBadge && movie.matchPercentage > 0 
                ? `<div class="movie-match-badge">${movie.matchPercentage}% Match</div>` 
                : '';

            card.innerHTML = `
                <div class="movie-image-container">
                    ${matchBadgeHtml}
                    <img src="${movie.image}" alt="${movie.title}" class="movie-image" loading="lazy">
                </div>
                <div class="movie-content">
                    <h3 class="movie-title">${movie.title}</h3>
                    <p class="movie-director">Directed by ${movie.director}</p>
                    <div class="movie-genres">
                        ${genresHtml}
                    </div>
                </div>
            `;
            
            movieGrid.appendChild(card);
        });
    }
}

// Run init when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
