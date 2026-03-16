import { Link } from 'react-router-dom';

const EmptyReviews = () => {
    return (
        <div className="flex h-full items-center justify-center p-6">
            <div className="max-w-md rounded-2xl border border-amber-100 bg-white p-10 text-center shadow-md dark:border-gray-700 dark:bg-gray-800">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 dark:bg-gray-700 text-2xl text-amber-400">
                    <i className="ri-film-line"></i>
                </div>
                <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">No Reviews Yet</h2>
                <p className="mb-7 text-sm text-gray-500 dark:text-gray-400">
                    Start building your personal movie journal. Add a film, drop your rating, and keep track of everything you've watched.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Link
                        to="/add"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-500 focus:outline-none transition"
                    >
                        <i className="ri-add-line"></i>
                        Add a Movie
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EmptyReviews;
