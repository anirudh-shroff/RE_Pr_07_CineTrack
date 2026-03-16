import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import DummyMovies from './components/DummyMovies';
import HomePage from './pages/HomePage';
import ReviewsPage from './pages/ReviewsPage';
import AddReview from './pages/AddReview';
import EditReview from './pages/EditReview';
import AboutPage from './pages/AboutPage';
import NotFound from './pages/NotFound';

const STORAGE_KEY = 'cinetrack_movies';

const App = () => {
    const [movies, setMovies] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : DummyMovies;
        } catch {
            return DummyMovies;
        }
    });

    const navigate = useNavigate();

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    }, [movies]);

    const addMovie = movie => {
        setMovies(prev => [movie, ...prev]);
        navigate('/reviews');
    };

    const updateMovie = updatedMovie => {
        setMovies(prev => prev.map(m => (m.id === updatedMovie.id ? updatedMovie : m)));
        navigate('/reviews');
    };

    const deleteMovie = id => {
        setMovies(prev => prev.filter(m => m.id !== id));
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800">
            <div className="mx-auto max-w-screen-xl px-4 md:px-8">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/reviews" element={<ReviewsPage movies={movies} deleteMovie={deleteMovie} />} />
                        <Route path="/add" element={<AddReview addMovie={addMovie} />} />
                        <Route path="/update/:id" element={<EditReview movies={movies} updateMovie={updateMovie} />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default App;