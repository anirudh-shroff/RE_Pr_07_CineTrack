import { Link } from 'react-router-dom';

const ReviewsGrid = ({ movies = [], deleteMovie }) => {
    const getGenre = genreId => {
        // prettier-ignore
        switch (genreId) {
            case '1': return 'Action / Adventure';
            case '2': return 'Comedy';
            case '3': return 'Drama';
            case '4': return 'Biography / History';
            case '5': return 'Thriller / Crime';
            case '6': return 'Sci-Fi / Fantasy';
            case '7': return 'Horror';
            case '8': return 'Animation';
            case '9': return 'Documentary';
            case '10': return 'Romance';
            default: return 'N/A';
        }
    };

    const renderStars = rating => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`text-xl ${i < Number(rating) ? 'text-amber-400' : 'text-gray-200 dark:text-gray-700'}`}>
                ★
            </span>
        ));
    };

    const statusConfig = {
        watched:   { label: 'Watched',   classes: 'bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800' },
        watchlist: { label: 'Watchlist', classes: 'bg-sky-50 text-sky-600 border border-sky-200 dark:bg-sky-900/30 dark:text-sky-400 dark:border-sky-800' },
        rewatched: { label: 'Rewatched', classes: 'bg-amber-50 text-amber-600 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800' },
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-8 flex flex-col items-center gap-1">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">My Movie Reviews</h3>
                <p className="text-sm text-gray-400 dark:text-gray-500">{movies.length} {movies.length === 1 ? 'film' : 'films'} logged</p>
            </div>

            {/* Cards Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {movies.map(mv => (
                    <div
                        key={mv.id}
                        className="group relative flex flex-col rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                    >
                        {/* Colored top accent bar based on rating */}
                        <div className={`h-1 w-full ${Number(mv.mv_rating) >= 4 ? 'bg-amber-400' : Number(mv.mv_rating) === 3 ? 'bg-sky-400' : 'bg-gray-300'}`} />

                        <div className="flex flex-col gap-3 p-5 flex-1">
                            {/* Title row */}
                            <div className="flex items-start justify-between gap-2">
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                                    {mv.mv_title}
                                </h4>
                                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${(statusConfig[mv.mv_status] || statusConfig.watched).classes}`}>
                                    {(statusConfig[mv.mv_status] || statusConfig.watched).label}
                                </span>
                            </div>

                            {/* Director & year */}
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Directed by <span className="font-medium text-gray-700 dark:text-gray-300">{mv.mv_director}</span> · {mv.mv_year}
                            </p>

                            {/* Stars */}
                            <div className="flex items-center gap-0.5 leading-none">
                                {renderStars(mv.mv_rating)}
                            </div>

                            {/* Meta pills */}
                            <div className="flex flex-wrap gap-2">
                                <span className="rounded-full bg-gray-100 dark:bg-gray-700 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                                    {getGenre(mv.mv_genre)}
                                </span>
                                <span className="rounded-full bg-gray-100 dark:bg-gray-700 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                                    {mv.mv_runtime} min
                                </span>
                                <span className="rounded-full bg-gray-100 dark:bg-gray-700 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                                    {mv.mv_date}
                                </span>
                            </div>

                            {/* Review text */}
                            <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-3 flex-1">
                                "{mv.mv_review}"
                            </p>
                        </div>

                        {/* Card footer actions */}
                        <div className="flex items-center justify-end gap-1 border-t border-gray-100 dark:border-gray-700 px-5 py-3">
                            <Link
                                to={`/update/${mv.id}`}
                                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-900/30 transition"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => deleteMovie(mv.id)}
                                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewsGrid;